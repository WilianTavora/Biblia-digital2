"use client";

import { useState, useEffect, useCallback } from "react";

interface Props {
  bookFile: string;
  testament: string;
  chapter: number;
  totalChapters: number;
  bookName: string;
}

export default function MarkAsReadButton({ bookFile, testament, chapter, totalChapters, bookName }: Props) {
  const [isRead, setIsRead] = useState(false);
  const [mounted, setMounted] = useState(false);

  const checkReadStatus = useCallback(() => {
    try {
      const saved = localStorage.getItem("readingProgress");
      if (saved) {
        const progress = JSON.parse(saved);
        const bookProgress = progress[bookFile];
        if (bookProgress && bookProgress.readChapters.includes(chapter)) {
          setIsRead(true);
        } else {
          setIsRead(false);
        }
      } else {
        setIsRead(false);
      }
    } catch (e) {
      setIsRead(false);
    }
  }, [bookFile, chapter]);

  useEffect(() => {
    setMounted(true);
    checkReadStatus();
  }, [checkReadStatus]);

  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === "readingProgress") {
        checkReadStatus();
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, [checkReadStatus]);

  const toggleRead = () => {
    try {
      const saved = localStorage.getItem("readingProgress");
      const progress = saved ? JSON.parse(saved) : {};
      
      if (!progress[bookFile]) {
        progress[bookFile] = {
          bookName,
          testament,
          totalChapters,
          readChapters: [],
          lastUpdated: Date.now()
        };
      }

      const currentBook = progress[bookFile];
      
      if (isRead) {
        currentBook.readChapters = currentBook.readChapters.filter((c: number) => c !== chapter);
        setIsRead(false);
      } else {
        if (!currentBook.readChapters.includes(chapter)) {
          currentBook.readChapters.push(chapter);
        }
        setIsRead(true);
      }
      
      currentBook.lastUpdated = Date.now();
      localStorage.setItem("readingProgress", JSON.stringify(progress));
    } catch (e) {
      console.error("Failed to save progress", e);
    }
  };

  if (!mounted) return <div className="p-3 w-10 h-10"></div>;

  return (
    <button 
      onClick={toggleRead}
      className={`p-3 rounded-full transition-colors duration-300 flex items-center gap-2 ${isRead ? 'bg-primary text-on-primary' : 'bg-surface-container-high text-on-surface hover:bg-surface-container-highest'}`}
      title={isRead ? "Remover de lido" : "Marcar como lido"}
    >
      <span className="material-symbols-outlined text-[20px]">
        {isRead ? "menu_book" : "book"}
      </span>
      <span className="text-sm font-medium mr-1 hidden md:block">
        {isRead ? "Lido" : "Marcar como Lido"}
      </span>
    </button>
  );
}
