"use client";

import { useState, useEffect, useRef, useTransition } from "react";
import { searchBible } from "@/app/actions/search";
import Link from "next/link";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SearchResult {
  book: string;
  chapter: number;
  verse: number;
  text: string;
  testament: string;
  file: string;
}

const SUGGESTIONS = [
  "salvação",
  "fé",
  "direção",
  "compaixão",
  "amizade",
  "amor",
  "esperança",
];

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isPending, startTransition] = useTransition();
  const inputRef = useRef<HTMLInputElement>(null);
  const [favoritedRefs, setFavoritedRefs] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = "hidden";
      
      // Carregar favoritos
      const saved = localStorage.getItem("biblia_favoritos");
      if (saved) {
        try {
          const favs = JSON.parse(saved);
          const refs = new Set(favs.map((n: any) => n.reference));
          setFavoritedRefs(refs as Set<string>);
        } catch {}
      }
    } else {
      document.body.style.overflow = "unset";
    }
    return () => { document.body.style.overflow = "unset"; };
  }, [isOpen]);

  const handleFavorite = (e: React.MouseEvent, res: SearchResult) => {
    e.preventDefault();
    e.stopPropagation();

    const reference = `${res.book} ${res.chapter}:${res.verse}`;
    const saved = localStorage.getItem("biblia_favoritos");
    let favs: any[] = [];
    if (saved) {
      try {
        favs = JSON.parse(saved);
      } catch {}
    }

    if (favoritedRefs.has(reference)) {
      favs = favs.filter((n: any) => n.reference !== reference);
      const newRefs = new Set(favoritedRefs);
      newRefs.delete(reference);
      setFavoritedRefs(newRefs);
    } else {
      const today = new Date();
      const dateStr = today.toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "short"
      });
      const newFav = {
        id: Date.now().toString(),
        verse: res.text,
        reference: reference,
        date: `Adicionado em ${dateStr}`,
      };
      favs.unshift(newFav);
      const newRefs = new Set(favoritedRefs);
      newRefs.add(reference);
      setFavoritedRefs(newRefs);
    }

    localStorage.setItem("biblia_favoritos", JSON.stringify(favs));
  };

  const handleShare = async (e: React.MouseEvent, res: SearchResult) => {
    e.preventDefault();
    e.stopPropagation();
    const text = `"${res.text}" - ${res.book} ${res.chapter}:${res.verse}`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Versículo',
          text: text,
        });
      } catch (err) {
        console.error('Erro ao compartilhar:', err);
      }
    } else {
      await navigator.clipboard.writeText(text);
      alert('Versículo copiado para a área de transferência!');
    }
  };

  // Debounced search logic
  useEffect(() => {
    if (searchQuery.length < 2) {
      setResults([]);
      return;
    }

    const timer = setTimeout(() => {
      startTransition(async () => {
        const data = await searchBible(searchQuery);
        setResults(data);
      });
    }, 400);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-10 sm:pt-20 px-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-[#0a0e14]/85 backdrop-blur-md" onClick={onClose} />

      {/* Modal Content */}
      <div className="relative w-full max-w-2xl bg-[#1c2026] rounded-3xl border border-white/10 shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300 max-h-[85vh] flex flex-col">
        <div className="p-6 pb-0 flex-shrink-0">
          <div className="relative flex items-center mb-6">
            <span className="material-symbols-outlined absolute left-4 text-[#908f9d]">search</span>
            <input
              ref={inputRef}
              type="text"
              placeholder="Pesquisar na Bíblia..."
              className="w-full bg-[#10141a] border border-white/10 rounded-2xl py-4 pl-12 pr-12 text-[#dfe2eb] outline-none focus:border-[#e9c176]/50 transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Escape" && onClose()}
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery("")} className="absolute right-4 text-[#908f9d] hover:text-[#dfe2eb]">
                <span className="material-symbols-outlined text-sm">close</span>
              </button>
            )}
          </div>

          <div className="mb-6">
            <h3 className="text-[10px] uppercase tracking-widest text-[#908f9d] font-semibold mb-3 px-2">Sugestões</h3>
            <div className="flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    const finalQuery = s === "fé" ? s + " " : s;
                    setSearchQuery(finalQuery);
                    startTransition(async () => {
                      const data = await searchBible(finalQuery);
                      setResults(data);
                    });
                  }}
                  className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-[#c6c5d4] hover:bg-[#e9c176]/10 hover:text-[#e9c176] transition-all"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Area */}
        <div className="flex-grow overflow-y-auto px-6 pb-6 custom-scrollbar">
          {isPending && (
            <div className="flex items-center gap-3 text-[#908f9d] py-4">
              <span className="material-symbols-outlined animate-spin text-sm">sync</span>
              <p className="text-sm italic">Buscando por "{searchQuery}" nas Escrituras...</p>
            </div>
          )}

          {!isPending && searchQuery.length >= 2 && results.length === 0 && (
            <div className="text-[#908f9d] text-center py-10">
              <span className="material-symbols-outlined text-4xl mb-2">sentiment_dissatisfied</span>
              <p>Nenhum resultado encontrado para "{searchQuery}"</p>
            </div>
          )}

          <div className="space-y-4">
            {results.map((res, index) => (
              <Link
                key={index}
                href={`/ler?livro=${encodeURIComponent(res.file)}&testamento=${encodeURIComponent(res.testament)}&capitulo=${res.chapter}`}
                onClick={onClose}
                className="block p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-[#e9c176]/30 hover:bg-[#e9c176]/5 transition-all group"
              >
                <div className="flex justify-between items-start mb-2 text-[10px] uppercase tracking-wider font-semibold">
                  <span className="text-[#e9c176]">{res.book} {res.chapter}:{res.verse}</span>
                  <span className="text-[#908f9d] group-hover:text-[#dfe2eb] transition-colors">{res.testament}</span>
                </div>
                <p className="text-sm text-[#c6c5d4] group-hover:text-[#dfe2eb] leading-relaxed line-clamp-3 mb-2">
                  {res.text}
                </p>
                
                {/* Actions */}
                <div className="flex items-center gap-2 mt-3 pt-3 border-t border-white/5">
                  <button 
                    onClick={(e) => handleFavorite(e, res)}
                    className={`p-2 rounded-full hover:bg-white/10 transition-colors ${favoritedRefs.has(`${res.book} ${res.chapter}:${res.verse}`) ? 'text-[#e9c176]' : 'text-[#908f9d] hover:text-[#dfe2eb]'}`}
                    title="Adicionar aos favoritos"
                  >
                    <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: favoritedRefs.has(`${res.book} ${res.chapter}:${res.verse}`) ? "'FILL' 1" : "'FILL' 0" }}>
                      favorite
                    </span>
                  </button>
                  <button 
                    onClick={(e) => handleShare(e, res)}
                    className="p-2 rounded-full hover:bg-white/10 text-[#908f9d] hover:text-[#dfe2eb] transition-colors"
                    title="Compartilhar"
                  >
                    <span className="material-symbols-outlined text-lg">
                      share
                    </span>
                  </button>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
