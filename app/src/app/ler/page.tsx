import { getBookContent } from "@/lib/bible";
import Link from "next/link";
import VerseList from "@/components/VerseList";
import MarkAsReadButton from "@/components/MarkAsReadButton";

export default async function ReaderPage({
  searchParams,
}: {
  searchParams: Promise<{ livro?: string; testamento?: string; capitulo?: string; versiculo?: string }>;
}) {
  const { livro, testamento, capitulo: capituloStr, versiculo: versiculoStr } = await searchParams;

  if (!livro || !testamento) {
    return (
      <main className="pt-24 pb-32 px-6 max-w-2xl mx-auto text-center">
        <h2 className="font-noto-serif text-2xl mb-4">Selecione um livro na biblioteca</h2>
        <Link href="/livros" className="text-secondary underline">Ir para Biblioteca</Link>
      </main>
    );
  }

  const bookData = await getBookContent(testamento, livro);
  if (!bookData) {
    return (
      <main className="pt-24 pb-32 px-6 max-w-2xl mx-auto text-center">
        <h2 className="font-noto-serif text-2xl mb-4">Livro não encontrado</h2>
        <Link href="/livros" className="text-secondary underline">Voltar para Biblioteca</Link>
      </main>
    );
  }

  const currentChapterIndex = capituloStr ? parseInt(capituloStr) - 1 : 0;
  const chapter = bookData.capitulos[currentChapterIndex] || bookData.capitulos[0];
  const capitulo = chapter.capitulo;
  const targetVerse = versiculoStr ? parseInt(versiculoStr, 10) : undefined;

  return (
    <main className="pt-8 pb-32 min-h-screen px-6 md:px-0 max-w-2xl mx-auto">
      {/* Reader Controls */}
      <div className="flex items-center justify-between mb-12">
        <div className="flex flex-col">
          <span className="font-inter text-[10px] uppercase tracking-[0.2em] text-on-surface-variant mb-1">{bookData.testamento}</span>
          <h2 className="font-noto-serif text-3xl font-bold text-secondary tracking-tight">
            {bookData.livro} {capitulo}
          </h2>
        </div>
        <div className="flex gap-2">
          <button className="p-3 rounded-full bg-surface-container-high text-on-surface hover:bg-surface-container-highest transition-colors duration-300">
            <span className="material-symbols-outlined text-[20px]">format_size</span>
          </button>
          <button className="p-3 rounded-full bg-surface-container-high text-on-surface hover:bg-surface-container-highest transition-colors duration-300">
            <span className="material-symbols-outlined text-[20px]">palette</span>
          </button>
        </div>
      </div>

      {/* Scripture Canvas */}
      <VerseList verses={chapter.versiculos} targetVerse={targetVerse} />

      {/* Chapter Navigation */}
      <nav className="mt-20 flex justify-between items-center py-10 border-t border-outline-variant/10">
        {currentChapterIndex > 0 ? (
          <Link 
            href={`/ler?livro=${encodeURIComponent(livro)}&testamento=${encodeURIComponent(testamento)}&capitulo=${capitulo - 1}`}
            className="flex flex-col items-start group transition-all"
          >
            <span className="font-inter text-[10px] uppercase tracking-widest text-on-surface-variant group-hover:text-primary transition-colors">Anterior</span>
            <span className="font-noto-serif text-lg text-on-surface group-hover:text-primary transition-colors">Capítulo {capitulo - 1}</span>
          </Link>
        ) : <div />}

        <div className="flex flex-col items-center flex-1 justify-center z-10 px-4">
          <MarkAsReadButton 
            bookFile={livro}
            testament={testamento}
            chapter={capitulo}
            totalChapters={bookData.capitulos.length}
            bookName={bookData.livro}
          />
        </div>

        {currentChapterIndex < bookData.capitulos.length - 1 ? (
          <Link 
            href={`/ler?livro=${encodeURIComponent(livro)}&testamento=${encodeURIComponent(testamento)}&capitulo=${capitulo + 1}`}
            className="flex flex-col items-end group text-right transition-all"
          >
            <span className="font-inter text-[10px] uppercase tracking-widest text-on-surface-variant group-hover:text-primary transition-colors">Próximo</span>
            <span className="font-noto-serif text-lg text-on-surface group-hover:text-primary transition-colors">Capítulo {capitulo + 1}</span>
          </Link>
        ) : <div />}
      </nav>
    </main>
  );
}
