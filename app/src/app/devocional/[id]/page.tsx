import { getDevocionalById } from "@/app/actions/devocionais";
import Link from "next/link";
import { notFound } from "next/navigation";
import CompleteDevotionalButton from "@/components/CompleteDevotionalButton";

function parseReference(reference: string): { book: string; chapter: number; verse?: number } | null {
  const match = reference.match(/^([A-Za-z\u00C0-\u00FF\s]+)\s+(\d+)(?::(\d+))?$/);
  if (!match) return null;
  
  const book = match[1].trim();
  const chapter = parseInt(match[2], 10);
  const verse = match[3] ? parseInt(match[3], 10) : undefined;
  
  return { book, chapter, verse };
}

function getBookFile(bookName: string): string | null {
  const bookMap: Record<string, string> = {
    "Gênesis": "01_Gênesis.json",
    "Êxodo": "02_Êxodo.json",
    "Levítico": "03_Levítico.json",
    "Números": "04_Números.json",
    "Deuteronômio": "05_Deuteronômio.json",
    "Josué": "06_Josué.json",
    "Juízes": "07_Juízes.json",
    "Rute": "08_Rute.json",
    "1 Samuel": "09_1 Samuel.json",
    "2 Samuel": "10_2 Samuel.json",
    "1 Reis": "11_1 Reis.json",
    "2 Reis": "12_2 Reis.json",
    "1 Crônicas": "13_1 Crônicas.json",
    "2 Crônicas": "14_2 Crônicas.json",
    "Esdras": "15_Esdras.json",
    "Neemias": "16_Neemias.json",
    "Ester": "17_Ester.json",
    "Jó": "18_Jó.json",
    "Salmos": "19_Salmos.json",
    "Provérbios": "20_Provérbios.json",
    "Eclesiastes": "21_Eclesiastes.json",
    "Cânticos": "22_Cânticos.json",
    "Isaías": "23_Isaías.json",
    "Jeremias": "24_Jeremias.json",
    "Lamentações": "25_Lamentações de Jeremias.json",
    "Ezequiel": "26_Ezequiel.json",
    "Daniel": "27_Daniel.json",
    "Oséias": "28_Oséias.json",
    "Joel": "29_Joel.json",
    "Amós": "30_Amós.json",
    "Obadias": "31_Obadias.json",
    "Jonas": "32_Jonas.json",
    "Miquéias": "33_Miquéias.json",
    "Naum": "34_Naum.json",
    "Habacuque": "35_Habacuque.json",
    "Sofonias": "36_Sofonias.json",
    "Ageu": "37_Ageu.json",
    "Zacarias": "38_Zacarias.json",
    "Malaquias": "39_Malaquias.json",
    "Mateus": "40_Mateus.json",
    "Marcos": "41_Marcos.json",
    "Lucas": "42_Lucas.json",
    "João": "43_João.json",
    "Atos": "44_Atos.json",
    "Romanos": "45_Romanos.json",
    "1 Coríntios": "46_1 Coríntios.json",
    "2 Coríntios": "47_2 Coríntios.json",
    "Gálatas": "48_Gálatas.json",
    "Efésios": "49_Efésios.json",
    "Filipenses": "50_Filipenses.json",
    "Colossenses": "51_Colossenses.json",
    "1 Tessalonicenses": "52_1 Tessalonicenses.json",
    "2 Tessalonicenses": "53_2 Tessalonicenses.json",
    "1 Timóteo": "54_1 Timóteo.json",
    "2 Timóteo": "55_2 Timóteo.json",
    "Tito": "56_Tito.json",
    "Filemom": "57_Filemom.json",
    "Hebreus": "58_Hebreus.json",
    "Tiago": "59_Tiago.json",
    "1 Pedro": "60_1 Pedro.json",
    "2 Pedro": "61_2 Pedro.json",
    "1 João": "62_1 João.json",
    "2 João": "63_2 João.json",
    "3 João": "64_3 João.json",
    "Judas": "65_Judas.json",
    "Apocalipse": "66_Apocalipse.json",
  };
  
  return bookMap[bookName] || null;
}

function getTestament(bookName: string): string {
  const oldTestament = ["Gênesis", "Êxodo", "Levítico", "Números", "Deuteronômio", "Josué", "Juízes", "Rute", "1 Samuel", "2 Samuel", "1 Reis", "2 Reis", "1 Crônicas", "2 Crônicas", "Esdras", "Neemias", "Ester", "Jó", "Salmos", "Provérbios", "Eclesiastes", "Cânticos", "Isaías", "Jeremias", "Lamentações", "Ezequiel", "Daniel", "Oséias", "Joel", "Amós", "Obadias", "Jonas", "Miquéias", "Naum", "Habacuque", "Sofonias", "Ageu", "Zacarias", "Malaquias"];
  return oldTestament.includes(bookName) ? "Velho Testamento" : "Novo Testamento";
}

export default async function DevocionalPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const id = parseInt(resolvedParams.id, 10);
  const devocional = await getDevocionalById(id);

  if (!devocional) {
    notFound();
  }

  const parsedRef = parseReference(devocional.referencia);
  let verseHref = null;
  
  if (parsedRef) {
    const bookFile = getBookFile(parsedRef.book);
    if (bookFile) {
      const testament = getTestament(parsedRef.book);
      verseHref = `/ler?livro=${encodeURIComponent(bookFile)}&testamento=${encodeURIComponent(testament)}&capitulo=${parsedRef.chapter}${parsedRef.verse ? `&versiculo=${parsedRef.verse}` : ''}`;
    }
  }

  return (
    <main className="pt-24 pb-32 px-6 max-w-2xl mx-auto min-h-screen">
      {/* Header */}
      <div className="mb-8 flex items-center gap-4">
        <Link href="/" className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface hover:bg-surface-container-high transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </Link>
        <span className="text-[10px] font-inter uppercase tracking-[0.2em] text-secondary font-semibold">
          Momento Devocional
        </span>
      </div>

      {/* Title & Reference */}
      <div className="mb-12">
        <h1 className="font-noto-serif text-4xl md:text-5xl text-on-surface mb-4 leading-tight">
          {devocional.titulo}
        </h1>
        {verseHref ? (
          <Link href={verseHref} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary-container text-on-secondary-container text-sm font-medium hover:bg-secondary-container-high transition-colors cursor-pointer">
            <span className="material-symbols-outlined text-sm">menu_book</span>
            {devocional.referencia}
          </Link>
        ) : (
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary-container text-on-secondary-container text-sm font-medium">
            <span className="material-symbols-outlined text-sm">menu_book</span>
            {devocional.referencia}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="space-y-10">
        {/* Texto principal */}
        <section className="relative">
          <div className="absolute -left-4 top-0 text-surface-container-highest opacity-50">
            <span className="material-symbols-outlined text-6xl" style={{ fontVariationSettings: "'FILL' 1" }}>format_quote</span>
          </div>
          <p className="font-noto-serif text-xl md:text-2xl text-on-surface leading-relaxed relative z-10 pl-6 border-l-4 border-secondary/30">
            {devocional.texto}
          </p>
        </section>

        {/* Aplicação Prática */}
        <section className="bg-surface-container-low rounded-2xl p-6 md:p-8 border border-outline-variant/10 shadow-sm">
          <h2 className="text-sm font-bold uppercase tracking-widest text-secondary mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-lg">lightbulb</span>
            Aplicação Prática
          </h2>
          <p className="text-on-surface-variant leading-relaxed">
            {devocional.aplicacao}
          </p>
        </section>

        {/* Oração */}
        <section className="bg-primary-container/10 rounded-2xl p-6 md:p-8 border border-primary/20">
          <h2 className="text-sm font-bold uppercase tracking-widest text-primary mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-lg">folded_hands</span>
            Oração
          </h2>
          <p className="font-noto-serif italic text-lg text-on-surface leading-relaxed">
            &quot;{devocional.oracao}&quot;
          </p>
        </section>
      </div>

      {/* Footer Actions */}
      <div className="mt-16 pt-8 border-t border-outline-variant/20">
        <CompleteDevotionalButton id={devocional.id} />
      </div>
    </main>
  );
}
