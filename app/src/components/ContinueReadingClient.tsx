"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface ReadingProgress {
  bookName: string;
  testament: string;
  totalChapters: number;
  readChapters: number[];
  lastUpdated: number;
}

export default function ContinueReadingClient() {
  const [recentBooks, setRecentBooks] = useState<({ bookFile: string } & ReadingProgress)[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem("readingProgress");
      if (saved) {
        const progress = JSON.parse(saved);
        const sorted = Object.entries(progress)
          .map(([bookFile, data]: [string, any]) => ({ bookFile, ...data }))
          .filter((b: any) => b.readChapters.length > 0)
          .sort((a: any, b: any) => b.lastUpdated - a.lastUpdated)
          .slice(0, 2);
        
        setRecentBooks(sorted as any);
      }
    } catch (e) {}
  }, []);

  if (!mounted) {
    return <div className="h-40 bg-surface-container-low rounded-xl animate-pulse"></div>;
  }

  if (recentBooks.length === 0) {
    return (
      <div className="text-center py-8 text-on-surface-variant bg-surface-container-low rounded-xl border border-outline-variant/5">
        <span className="material-symbols-outlined text-4xl mb-2 opacity-50">auto_stories</span>
        <p className="font-medium text-lg text-on-surface">Comece sua leitura</p>
        <p className="text-sm opacity-80 mt-1 max-w-sm mx-auto">Sua jornada de leitura e progresso aparecerá aqui assim que você marcar um capítulo como lido.</p>
        <Link href="/livros" className="inline-block mt-4 px-6 py-2 bg-primary text-on-primary rounded-full text-sm font-medium">
          Explorar Livros
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {recentBooks.map((book: any, idx) => {
        const percent = Math.round((book.readChapters.length / book.totalChapters) * 100) || 0;
        // Pega o último capítulo do array de lidos para sugerir, ou o próximo se houver
        const latestChapter = [...book.readChapters].sort((a,b)=>a-b).slice(-1)[0] || 1;
        const nextChapter = latestChapter < book.totalChapters ? latestChapter + 1 : latestChapter;

        return (
          <Link 
            key={book.bookFile}
            href={`/ler?livro=${encodeURIComponent(book.bookFile)}&testamento=${encodeURIComponent(book.testament)}&capitulo=${nextChapter}`}
            className="group relative overflow-hidden rounded-xl bg-surface-container-low p-6 transition-all hover:bg-surface-container border border-transparent hover:border-outline-variant/10"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${idx === 0 ? 'bg-primary-container text-primary' : 'bg-surface-container-highest text-on-surface-variant'}`}>
                  <span className="material-symbols-outlined">{idx === 0 ? 'menu_book' : 'import_contacts'}</span>
                </div>
                <div>
                  <h4 className="font-semibold text-on-surface">{book.bookName}</h4>
                  <p className="text-xs text-on-surface-variant">
                    {book.readChapters.length} de {book.totalChapters} caps. • {percent}% Concluído
                  </p>
                </div>
              </div>
              {idx === 0 && <span className="text-[10px] bg-secondary-container text-on-secondary-container px-2 py-1 rounded">ATIVO</span>}
            </div>
            <div className="w-full bg-surface-container-highest h-1 rounded-full overflow-hidden">
              <div className={idx === 0 ? 'bg-primary h-full' : 'bg-outline-variant h-full'} style={{ width: `${percent}%` }}></div>
            </div>
            <button className="mt-6 w-full py-3 rounded-lg bg-surface-container-highest text-on-surface text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
              Retomar Leitura (Cap {nextChapter})
            </button>
          </Link>
        );
      })}
    </div>
  );
}
