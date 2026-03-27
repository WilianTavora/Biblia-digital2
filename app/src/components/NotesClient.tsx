"use client";

import { useState, useEffect } from "react";

interface Note {
  id: string;
  title: string;
  verse: string;
  reference: string;
  annotation: string;
  date: string;
  tags: string[];
}

interface NotesClientProps {
  initialNotes: Note[];
}

export default function NotesClient({ initialNotes }: NotesClientProps) {
  const [notes, setNotes] = useState<Note[]>(initialNotes);
  const [showModal, setShowModal] = useState(false);
  const [verseInput, setVerseInput] = useState("");
  const [referenceInput, setReferenceInput] = useState("");
  const [annotationInput, setAnnotationInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("biblia_notas");
    if (saved) {
      try {
        setNotes(JSON.parse(saved));
      } catch {
        setNotes(initialNotes);
      }
    }
  }, [initialNotes]);

  const saveNotes = (newNotes: Note[]) => {
    setNotes(newNotes);
    localStorage.setItem("biblia_notas", JSON.stringify(newNotes));
  };

  const handleSaveNote = () => {
    if (!verseInput.trim() || !annotationInput.trim()) return;

    const today = new Date();
    const dateStr = today.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "short"
    });

    const newNote: Note = {
      id: Date.now().toString(),
      title: referenceInput || `Nota ${notes.length + 1}`,
      verse: verseInput,
      reference: referenceInput || "Sem referência",
      annotation: annotationInput,
      date: dateStr,
      tags: []
    };

    saveNotes([newNote, ...notes]);
    setVerseInput("");
    setReferenceInput("");
    setAnnotationInput("");
    setShowModal(false);
  };

  const handleDeleteNote = (id: string) => {
    saveNotes(notes.filter((n) => n.id !== id));
  };

  const filteredNotes = searchQuery
    ? notes.filter(
        (n) =>
          n.verse.toLowerCase().includes(searchQuery.toLowerCase()) ||
          n.annotation.toLowerCase().includes(searchQuery.toLowerCase()) ||
          n.reference.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : notes;

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <div className="relative flex-1 max-w-md">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-sm text-on-surface-variant">
            search
          </span>
          <input
            type="text"
            placeholder="Buscar nas notas..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-10 pl-10 pr-4 bg-surface-container-low rounded-lg text-sm text-on-surface placeholder:text-on-surface-variant/50 outline-none focus:ring-1 focus:ring-secondary/50"
          />
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="bg-secondary-container text-on-secondary-container px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-secondary-container-high transition-colors ml-4"
        >
          <span className="material-symbols-outlined text-sm">add</span>
          Nova Nota
        </button>
      </div>

      {filteredNotes.length === 0 ? (
        <div className="text-center py-16 bg-surface-container rounded-xl">
          <span className="material-symbols-outlined text-5xl text-on-surface-variant/30 mb-4 block">
            note_add
          </span>
          <p className="text-on-surface-variant text-lg">
            {searchQuery ? "Nenhuma nota encontrada" : "Nenhuma nota ainda"}
          </p>
          {!searchQuery && (
            <p className="text-on-surface-variant/60 text-sm mt-2">
              Clique em "Nova Nota" para criar sua primeira reflexão
            </p>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredNotes.map((note) => (
            <div
              key={note.id}
              className="bg-surface-container rounded-xl p-8 flex flex-col h-full border border-outline-variant/10 group hover:border-secondary/30 transition-colors"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-primary-container/30 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-xl">menu_book</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-on-surface">{note.reference}</p>
                  <p className="text-[10px] text-on-surface-variant uppercase tracking-tighter">
                    {note.date}
                  </p>
                </div>
              </div>

              <div className="bg-surface-container-low rounded-lg p-4 mb-4 border-l-4 border-secondary">
                <p className="font-noto-serif text-sm text-on-surface italic leading-relaxed">
                  "{note.verse}"
                </p>
              </div>

              <p className="font-inter text-on-surface-variant text-sm leading-relaxed flex-1">
                {note.annotation}
              </p>

              <div className="mt-auto pt-6 border-t border-outline-variant/10 flex justify-end items-center">
                <button
                  onClick={() => handleDeleteNote(note.id)}
                  className="opacity-0 group-hover:opacity-100 p-2 rounded-full hover:bg-error-container text-error/80 transition-all duration-300"
                >
                  <span className="material-symbols-outlined text-xl">delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 animate-in fade-in duration-200">
          <div 
            className="bg-surface w-full sm:max-w-lg sm:rounded-2xl max-h-[85vh] sm:max-h-[90vh] flex flex-col animate-in slide-in-from-bottom-4 sm:slide-in-from-bottom-0 sm:zoom-in-95 duration-300 overflow-hidden rounded-t-2xl sm:rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header - always visible */}
            <div className="flex-shrink-0 bg-surface border-b border-outline-variant/10 p-4 flex items-center justify-between rounded-t-2xl">
              <h2 className="font-noto-serif text-xl font-bold text-on-surface">
                Nova Reflexão
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="p-2 rounded-full hover:bg-surface-container transition-colors"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {/* Form + Footer - scrollable together */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 min-h-0">
              <div>
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2">
                  Referência Bíblica
                </label>
                <input
                  type="text"
                  placeholder="Ex: João 3:16"
                  value={referenceInput}
                  onChange={(e) => setReferenceInput(e.target.value)}
                  className="w-full h-12 px-4 bg-surface-container-low rounded-xl text-on-surface placeholder:text-on-surface-variant/50 outline-none focus:ring-2 focus:ring-secondary/50 border border-outline-variant/20"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2">
                  Versículo
                </label>
                <textarea
                  placeholder="Cole ou digite o versículo..."
                  value={verseInput}
                  onChange={(e) => setVerseInput(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 bg-surface-container-low rounded-xl text-on-surface placeholder:text-on-surface-variant/50 outline-none focus:ring-2 focus:ring-secondary/50 border border-outline-variant/20 resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2">
                  Suas Anotações
                </label>
                <textarea
                  placeholder="Escreva suas reflexões e insights sobre este versículo..."
                  value={annotationInput}
                  onChange={(e) => setAnnotationInput(e.target.value)}
                  rows={5}
                  className="w-full px-4 py-3 bg-surface-container-low rounded-xl text-on-surface placeholder:text-on-surface-variant/50 outline-none focus:ring-2 focus:ring-secondary/50 border border-outline-variant/20 resize-none"
                />
              </div>

              {/* Footer buttons - inside scroll */}
              <div className="flex gap-3 pt-2 pb-8">
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 h-12 rounded-xl border border-outline-variant/20 text-on-surface font-medium hover:bg-surface-container transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleSaveNote}
                  disabled={!verseInput.trim() || !annotationInput.trim()}
                  className="flex-1 h-12 rounded-xl bg-secondary text-on-secondary font-bold hover:bg-secondary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Salvar Nota
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
