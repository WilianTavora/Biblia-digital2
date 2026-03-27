"use client";

import { useState, useEffect } from "react";

interface FavoriteVerseButtonProps {
  verse: string;
  reference: string;
}

export default function FavoriteVerseButton({ verse, reference }: FavoriteVerseButtonProps) {
  const [isFavorited, setIsFavorited] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("biblia_favoritos");
    if (saved) {
      try {
        const favs = JSON.parse(saved);
        setIsFavorited(favs.some((f: any) => f.reference === reference));
      } catch {}
    }
  }, [reference]);

  const handleToggle = () => {
    const saved = localStorage.getItem("biblia_favoritos");
    let favs: any[] = [];
    if (saved) {
      try {
        favs = JSON.parse(saved);
      } catch {}
    }

    if (isFavorited) {
      favs = favs.filter((f: any) => f.reference !== reference);
      setIsFavorited(false);
    } else {
      const today = new Date();
      const dateStr = today.toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "short"
      });
      favs.unshift({
        id: Date.now().toString(),
        verse,
        reference,
        date: `Adicionado em ${dateStr}`,
      });
      setIsFavorited(true);
    }

    localStorage.setItem("biblia_favoritos", JSON.stringify(favs));
  };

  return (
    <button
      onClick={handleToggle}
      className={`glass-panel border border-white/5 px-6 py-4 rounded-xl flex items-center justify-center hover:bg-white/10 transition-all active:scale-95 ${
        isFavorited ? "text-red-400" : "text-on-surface"
      }`}
      title={isFavorited ? "Remover dos favoritos" : "Adicionar aos favoritos"}
    >
      <span
        className="material-symbols-outlined"
        style={{ fontVariationSettings: isFavorited ? "'FILL' 1" : "'FILL' 0" }}
      >
        favorite
      </span>
    </button>
  );
}
