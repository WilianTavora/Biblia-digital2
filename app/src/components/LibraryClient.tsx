"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface Book {
  name: string;
  testament: "Velho Testamento" | "Novo Testamento";
  chaptersCount: number;
  versesPerChapter: number[];
  fileName: string;
}

export default function LibraryClient({ books }: { books: Book[] }) {
  const [query, setQuery] = useState("");
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [selectedChapter, setSelectedChapter] = useState<number | null>(null);
  const router = useRouter();

  const normalize = (s: string) =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

  const filtered = query.length > 0
    ? books.filter((b) => {
        const q = normalize(query);
        return normalize(b.name).includes(q) || normalize(b.testament).includes(q);
      })
    : books;

  const oldTestament = filtered.filter((b) => b.testament === "Velho Testamento");
  const newTestament = filtered.filter((b) => b.testament === "Novo Testamento");

  const handleBookClick = (book: Book) => {
    setSelectedBook(book);
    setSelectedChapter(null);
  };

  const handleChapterClick = (chapterNum: number) => {
    setSelectedChapter(chapterNum);
  };

  const handleVerseClick = (verseNum: number) => {
    if (!selectedBook || !selectedChapter) return;
    router.push(`/ler?livro=${encodeURIComponent(selectedBook.fileName)}&testamento=${encodeURIComponent(selectedBook.testament)}&capitulo=${selectedChapter}&versiculo=${verseNum}`);
  };

  const closeModals = () => {
    setSelectedBook(null);
    setSelectedChapter(null);
  };

  return (
    <>
      {/* Search Bar */}
      <section className="mb-8">
        <div className="relative group">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-on-surface-variant group-focus-within:text-secondary transition-colors duration-300">
            <span className="material-symbols-outlined text-lg">search</span>
          </div>
          <input
            className="w-full h-14 bg-surface-container-highest/50 border-none rounded-xl pl-12 pr-12 text-on-surface placeholder:text-on-surface-variant/50 focus:ring-1 focus:ring-secondary/50 transition-all duration-300 outline-none"
            placeholder="Encontre um livro ou testamento..."
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute inset-y-0 right-4 flex items-center text-on-surface-variant hover:text-on-surface transition-colors"
            >
              <span className="material-symbols-outlined text-lg">close</span>
            </button>
          )}
        </div>
        {query && (
          <p className="mt-3 text-xs text-on-surface-variant px-2">
            {filtered.length} livro{filtered.length !== 1 ? "s" : ""} encontrado{filtered.length !== 1 ? "s" : ""}
          </p>
        )}
      </section>

      {/* Books List */}
      <div className="space-y-12">
        {oldTestament.length > 0 && (
          <section>
            <h2 className="font-noto-serif text-2xl text-secondary mb-6 flex items-center gap-3">
              <span className="material-symbols-outlined">history_edu</span>
              Velho Testamento
              {query && <span className="text-sm text-on-surface-variant font-inter font-normal">({oldTestament.length})</span>}
            </h2>
            <div className="space-y-4">
              {oldTestament.map((book) => (
                <BookItem key={book.fileName} book={book} query={query} onClick={() => handleBookClick(book)} />
              ))}
            </div>
          </section>
        )}

        {newTestament.length > 0 && (
          <section>
            <h2 className="font-noto-serif text-2xl text-primary mb-6 flex items-center gap-3">
              <span className="material-symbols-outlined">auto_awesome</span>
              Novo Testamento
              {query && <span className="text-sm text-on-surface-variant font-inter font-normal">({newTestament.length})</span>}
            </h2>
            <div className="space-y-4">
              {newTestament.map((book) => (
                <BookItem key={book.fileName} book={book} query={query} onClick={() => handleBookClick(book)} />
              ))}
            </div>
          </section>
        )}

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <span className="material-symbols-outlined text-5xl text-on-surface-variant/30 mb-4 block">menu_book</span>
            <p className="text-on-surface-variant text-lg">Nenhum livro encontrado para &quot;{query}&quot;</p>
            <button
              onClick={() => setQuery("")}
              className="mt-4 text-secondary text-sm hover:underline"
            >
              Limpar pesquisa
            </button>
          </div>
        )}
      </div>

      {/* Chapter & Verse Modals */}
      {selectedBook && (
        <div className="fixed inset-0 z-50 flex flex-col bg-background animate-in fade-in slide-in-from-bottom-4 duration-300">
          {/* Modal Header */}
          <div className="flex items-center justify-between p-4 border-b border-outline-variant/10 bg-surface shadow-sm">
            <button 
              onClick={() => selectedChapter ? setSelectedChapter(null) : closeModals()} 
              className="p-2 rounded-full hover:bg-surface-container transition-colors text-on-surface"
            >
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
            
            <div className="text-center flex-1">
              <h2 className="font-noto-serif text-xl font-bold text-on-surface tracking-tight">
                {selectedBook.name} {selectedChapter ? ` Cap. ${selectedChapter}` : ""}
              </h2>
              <span className="text-xs text-secondary font-inter uppercase tracking-[0.2em] font-semibold">
                {selectedChapter ? "Escolha o Versículo" : "Escolha o Capítulo"}
              </span>
            </div>
            
            <button onClick={closeModals} className="p-2 rounded-full hover:bg-surface-container transition-colors text-on-surface">
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
          
          {/* Modal Grid */}
          <div className="flex-1 overflow-y-auto p-6 bg-surface-container-lowest">
            {!selectedChapter ? (
              /* Chapters Grid */
              <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-4 max-w-4xl mx-auto pb-12">
                {Array.from({ length: selectedBook.chaptersCount }, (_, i) => i + 1).map(num => (
                  <button
                    key={num}
                    onClick={() => handleChapterClick(num)}
                    className="aspect-square bg-surface-container-low border border-outline-variant/10 text-on-surface rounded-2xl font-serif text-xl hover:bg-primary hover:text-on-primary hover:border-primary transition-all hover:scale-105 shadow-sm flex items-center justify-center"
                  >
                    {num}
                  </button>
                ))}
              </div>
            ) : (
              /* Verses Grid */
              <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-4 max-w-4xl mx-auto pb-12">
                {Array.from({ length: selectedBook.versesPerChapter[selectedChapter - 1] || 1 }, (_, i) => i + 1).map(num => (
                  <button
                    key={num}
                    onClick={() => handleVerseClick(num)}
                    className="aspect-square bg-surface-container-low border border-outline-variant/10 text-on-surface rounded-2xl font-serif text-xl hover:bg-secondary hover:text-on-secondary hover:border-secondary transition-all hover:scale-105 shadow-sm flex items-center justify-center"
                  >
                    {num}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

function BookItem({ book, query, onClick }: { book: Book; query: string; onClick: () => void }) {
  const highlightMatch = (text: string) => {
    if (!query) return text;

    const normalize = (s: string) =>
      s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

    const normalizedText = normalize(text);
    const normalizedQuery = normalize(query);
    const index = normalizedText.indexOf(normalizedQuery);

    if (index === -1) return text;

    const before = text.slice(0, index);
    const match = text.slice(index, index + query.length);
    const after = text.slice(index + query.length);

    return (
      <>
        {before}
        <span className="text-secondary font-semibold">{match}</span>
        {after}
      </>
    );
  };

  return (
    <div
      onClick={onClick}
      className="flex items-center justify-between p-4 bg-surface-container rounded-xl hover:bg-surface-container-high transition-colors duration-300 cursor-pointer group shadow-sm hover:shadow-md"
    >
      <div className="flex items-center gap-5">
        <div className="w-12 h-12 flex items-center justify-center bg-primary-container/30 rounded-xl text-primary group-hover:bg-secondary/20 group-hover:text-secondary transition-colors duration-300 border border-primary/10">
          <span className="font-noto-serif italic text-xl font-bold">{book.name[0]}</span>
        </div>
        <div>
          <h3 className="text-on-surface font-semibold text-lg">{highlightMatch(book.name)}</h3>
          <p className="text-on-surface-variant text-xs mt-0.5">{book.testament}</p>
        </div>
      </div>
      <div className="text-right">
        <span className="text-on-surface-variant text-xs font-inter font-medium">{book.chaptersCount} Capítulos</span>
        <span className="material-symbols-outlined block text-on-surface-variant/40 text-sm mt-1 transition-transform group-hover:translate-x-1">chevron_right</span>
      </div>
    </div>
  );
}
