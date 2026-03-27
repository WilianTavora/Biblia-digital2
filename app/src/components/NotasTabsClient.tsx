"use client";

import { useState } from "react";
import NotesClient from "@/components/NotesClient";
import FavoritesClient from "@/components/FavoritesClient";
import DailyPsalmCard from "@/components/DailyPsalmCard";

interface Note {
  id: string;
  title: string;
  verse: string;
  reference: string;
  annotation: string;
  date: string;
  tags: string[];
}

interface NotasTabsClientProps {
  initialNotes: Note[];
  dailyVerse: {
    chapter: number;
    verseNumber: number;
    text: string;
  };
}

export default function NotasTabsClient({ initialNotes, dailyVerse }: NotasTabsClientProps) {
  const [activeTab, setActiveTab] = useState<"favoritos" | "notas">("favoritos");

  return (
    <>
      {/* Section Switcher */}
      <div className="flex gap-4 mb-10 overflow-x-auto no-scrollbar">
        <button
          onClick={() => setActiveTab("favoritos")}
          className={`px-6 py-2 rounded-full font-medium text-sm flex items-center gap-2 transition-colors duration-300 ${
            activeTab === "favoritos"
              ? "bg-primary-container text-on-primary-container"
              : "bg-surface-container text-on-surface-variant hover:bg-surface-container-high"
          }`}
        >
          <span
            className="material-symbols-outlined text-sm"
            style={{ fontVariationSettings: activeTab === "favoritos" ? "'FILL' 1" : "'FILL' 0" }}
          >
            bookmark
          </span>
          Favoritos
        </button>
        <button
          onClick={() => setActiveTab("notas")}
          className={`px-6 py-2 rounded-full font-medium text-sm flex items-center gap-2 transition-colors duration-300 ${
            activeTab === "notas"
              ? "bg-primary-container text-on-primary-container"
              : "bg-surface-container text-on-surface-variant hover:bg-surface-container-high"
          }`}
        >
          <span className="material-symbols-outlined text-sm">edit_note</span>
          Notas
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === "favoritos" && (
        <>
          {/* Daily Psalm + Stats */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-8">
            <DailyPsalmCard
              verse={dailyVerse.text}
              reference={`Salmo ${dailyVerse.chapter}:${dailyVerse.verseNumber}`}
              date="Reflexão de Hoje"
            />
          </div>

          {/* Favorites List */}
          <FavoritesClient />
        </>
      )}

      {activeTab === "notas" && (
        <div className="mt-0">
          <NotesClient initialNotes={initialNotes} />
        </div>
      )}
    </>
  );
}
