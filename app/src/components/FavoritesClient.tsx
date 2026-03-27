"use client";

import { useState, useEffect } from "react";

interface Favorite {
  id: string;
  verse: string;
  reference: string;
  date: string;
}

export default function FavoritesClient() {
  const [favorites, setFavorites] = useState<Favorite[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("biblia_favoritos");
    if (saved) {
      try {
        setFavorites(JSON.parse(saved));
      } catch {}
    }
  }, []);

  const saveFavorites = (newFavs: Favorite[]) => {
    setFavorites(newFavs);
    localStorage.setItem("biblia_favoritos", JSON.stringify(newFavs));
  };

  const handleDelete = (id: string) => {
    saveFavorites(favorites.filter((f) => f.id !== id));
  };

  const handleShare = async (fav: Favorite) => {
    const text = `"${fav.verse}" - ${fav.reference}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: "Versículo", text });
      } catch (err) {
        console.error("Erro ao compartilhar:", err);
      }
    } else {
      await navigator.clipboard.writeText(text);
      alert("Versículo copiado para a área de transferência!");
    }
  };

  if (favorites.length === 0) {
    return (
      <div className="text-center py-16 bg-surface-container rounded-xl">
        <span className="material-symbols-outlined text-5xl text-on-surface-variant/30 mb-4 block">
          bookmark
        </span>
        <p className="text-on-surface-variant text-lg">
          Nenhum favorito ainda
        </p>
        <p className="text-on-surface-variant/60 text-sm mt-2">
          Use a busca para encontrar versículos e adicione aos favoritos com o ícone de coração
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {favorites.map((fav) => (
        <div
          key={fav.id}
          className="bg-surface-container-low hover:bg-surface-container transition-colors duration-300 rounded-xl p-6 group"
        >
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <div className="flex-1">
              <p className="font-noto-serif text-xl text-on-surface mb-2">
                &quot;{fav.verse}&quot;
              </p>
              <div className="flex items-center gap-4">
                <span className="text-sm font-inter text-secondary font-medium italic">
                  {fav.reference}
                </span>
                <span className="w-1 h-1 rounded-full bg-outline-variant"></span>
                <span className="text-xs text-on-surface-variant">
                  {fav.date}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button
                onClick={() => handleShare(fav)}
                className="p-2 rounded-full hover:bg-surface-container-highest text-on-surface-variant transition-colors"
                title="Compartilhar"
              >
                <span className="material-symbols-outlined">share</span>
              </button>
              <button
                onClick={() => handleDelete(fav.id)}
                className="p-2 rounded-full hover:bg-error-container text-error/80 transition-colors"
                title="Remover dos favoritos"
              >
                <span className="material-symbols-outlined">delete</span>
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
