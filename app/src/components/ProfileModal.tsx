"use client";

import { useState, useEffect, useRef } from "react";

interface ProfileData {
  name: string;
  photo: string;
}

export default function ProfileModal({ 
  isOpen, 
  onClose 
}: { 
  isOpen: boolean; 
  onClose: () => void;
}) {
  const [name, setName] = useState("Usuário");
  const [photo, setPhoto] = useState<string | null>(null);
  const [isEditingName, setIsEditingName] = useState(false);
  const [stats, setStats] = useState({
    notes: 0,
    favorites: 0,
    booksRead: 0,
    readingDays: 0
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const savedProfile = localStorage.getItem("biblia_profile");
    if (savedProfile) {
      const data: ProfileData = JSON.parse(savedProfile);
      setName(data.name || "Usuário");
      setPhoto(data.photo);
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const savedNotes = localStorage.getItem("biblia_notas");
    const savedFavorites = localStorage.getItem("biblia_favoritos");
    const savedProgress = localStorage.getItem("readingProgress");

    let notesCount = 0;
    let favoritesCount = 0;
    let booksRead = 0;
    const readingDaysSet = new Set<string>();

    if (savedNotes) {
      try {
        const notes = JSON.parse(savedNotes);
        notesCount = notes.length || 0;
      } catch {}
    }

    if (savedFavorites) {
      try {
        const favorites = JSON.parse(savedFavorites);
        favoritesCount = favorites.length || 0;
      } catch {}
    }

    if (savedProgress) {
      try {
        const progress = JSON.parse(savedProgress);
        Object.values(progress).forEach((book: any) => {
          if (book.readChapters && book.totalChapters) {
            if (book.readChapters.length >= book.totalChapters) {
              booksRead++;
            }
            book.readChapters.forEach(() => {
              readingDaysSet.add(new Date().toDateString());
            });
          }
        });
      } catch {}
    }

    setStats({
      notes: notesCount,
      favorites: favoritesCount,
      booksRead: booksRead,
      readingDays: readingDaysSet.size || 0
    });
  }, [isOpen]);

  const saveProfile = (newName: string, newPhoto: string | null) => {
    const data: ProfileData = { name: newName, photo: newPhoto || "" };
    localStorage.setItem("biblia_profile", JSON.stringify(data));
    setName(newName);
    setPhoto(newPhoto);
  };

  const handleNameSubmit = () => {
    if (name.trim()) {
      saveProfile(name.trim(), photo);
    }
    setIsEditingName(false);
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        saveProfile(name, base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const defaultPhoto = "https://lh3.googleusercontent.com/aida-public/AB6AXuCv9v5LBSP9SlUSgHhp-xiSzHcvsuSuHLyxIOWDFAUiTpyOc2VngvFm1OgzhnOTi7xtqBOHHvRJmpDEZuTo5jcPn6YEQzYHFDU-xDDasxaJ3QGxb4nH0GISJn9aZ7Hp11gO9AgkHUyzbs19x_9V11WH2LC4C_emCWkvIff97RENSIONS";

  const statsData = [
    { icon: "edit_note", value: stats.notes.toString(), label: "Notas" },
    { icon: "bookmark", value: stats.favorites.toString(), label: "Favoritos" },
    { icon: "menu_book", value: stats.booksRead.toString(), label: "Livros Lidos" },
    { icon: "auto_stories", value: stats.readingDays.toString(), label: "Dias de Leitura" },
  ];

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 animate-in fade-in duration-200"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-surface w-full sm:max-w-lg sm:rounded-2xl max-h-[85vh] sm:max-h-[90vh] flex flex-col animate-in slide-in-from-bottom-4 sm:slide-in-from-bottom-0 sm:zoom-in-95 duration-300 overflow-hidden rounded-t-2xl sm:rounded-2xl">
        {/* Header */}
        <div className="flex-shrink-0 bg-surface border-b border-outline-variant/10 p-4 flex items-center justify-between rounded-t-2xl">
          <h2 className="font-noto-serif text-xl font-bold text-on-surface">
            Meu Perfil
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-surface-container transition-colors"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 min-h-0">
          {/* Profile Photo */}
          <div className="flex flex-col items-center mb-8">
            <div className="relative group">
              <div className="w-28 h-28 rounded-full bg-surface-container overflow-hidden border-4 border-secondary/20">
                <img 
                  alt="Perfil" 
                  src={photo || defaultPhoto}
                  className="w-full h-full object-cover"
                />
              </div>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-0 right-0 w-10 h-10 rounded-full bg-secondary text-on-secondary flex items-center justify-center shadow-lg hover:bg-secondary/90 transition-colors"
              >
                <span className="material-symbols-outlined text-lg">camera_alt</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="hidden"
              />
            </div>
            <p className="text-xs text-on-surface-variant mt-3">Toque na câmera para alterar a foto</p>
          </div>

          {/* Name */}
          <div className="mb-8">
            <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2">
              Nome
            </label>
            {isEditingName ? (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="flex-1 h-12 px-4 bg-surface-container-low rounded-xl text-on-surface placeholder:text-on-surface-variant/50 outline-none focus:ring-2 focus:ring-secondary/50 border border-outline-variant/20"
                  placeholder="Seu nome"
                  autoFocus
                />
                <button
                  onClick={handleNameSubmit}
                  className="h-12 px-4 rounded-xl bg-secondary text-on-secondary font-medium hover:bg-secondary/90 transition-colors"
                >
                  <span className="material-symbols-outlined">check</span>
                </button>
              </div>
            ) : (
              <div 
                onClick={() => setIsEditingName(true)}
                className="flex items-center justify-between h-12 px-4 bg-surface-container-low rounded-xl border border-outline-variant/20 cursor-pointer hover:bg-surface-container transition-colors"
              >
                <span className="font-noto-serif text-lg text-on-surface">{name}</span>
                <span className="material-symbols-outlined text-on-surface-variant">edit</span>
              </div>
            )}
          </div>

          {/* Stats */}
          <div className="mb-6">
            <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-4">
              Estatísticas
            </label>
            <div className="grid grid-cols-2 gap-4">
              {statsData.map((stat, index) => (
                <div 
                  key={index}
                  className="bg-surface-container rounded-xl p-4 flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
                    <span className="material-symbols-outlined text-lg">{stat.icon}</span>
                  </div>
                  <div>
                    <p className="text-xl font-bold text-on-surface">{stat.value}</p>
                    <p className="text-xs text-on-surface-variant">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="bg-surface-container rounded-xl p-4 mb-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="material-symbols-outlined text-secondary">info</span>
              <span className="text-sm font-medium text-on-surface">Sobre o app</span>
            </div>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Este é seu diário de leitura bíblica. Continue lendo e refletindo sobre a palavra de Deus.
            </p>
          </div>

          {/* Version */}
          <div className="text-center pb-6">
            <p className="text-xs text-on-surface-variant/50">Escrituras Sagradas v1.0.0</p>
          </div>
        </div>
      </div>
    </div>
  );
}
