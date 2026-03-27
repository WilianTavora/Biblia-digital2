import { getBooks } from "@/lib/bible";
import LibraryClient from "@/components/LibraryClient";

export default async function LibraryPage() {
  const books = await getBooks();

  return (
    <main className="pt-4 pb-24 px-6 max-w-2xl mx-auto">
      {/* Featured Section */}
      <div className="grid grid-cols-1 gap-6 mb-8">
        <div className="relative overflow-hidden rounded-xl bg-surface-container-low p-6 group cursor-pointer border border-white/5">
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="material-symbols-outlined text-8xl">auto_stories</span>
          </div>
          <div className="relative z-10">
            <span className="text-secondary text-xs font-bold tracking-[0.2em] uppercase mb-2 block">Leitura Diária</span>
            <h2 className="font-noto-serif text-3xl text-on-surface mb-2">O Livro de Gênesis</h2>
            <p className="text-on-surface-variant text-sm max-w-[70%]">50 Capítulos • Comece sua jornada da origem de todas as coisas.</p>
          </div>
        </div>
      </div>

      <LibraryClient books={books} />
    </main>
  );
}
