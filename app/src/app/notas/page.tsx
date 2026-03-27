import { getBookContent } from "@/lib/bible";
import NotasTabsClient from "@/components/NotasTabsClient";

export default async function NotesPage() {
  const salmos = await getBookContent("Velho Testamento", "19_Salmos.json");
  const allVerses: { chapter: number; verseNumber: number; text: string }[] = [];

  if (salmos) {
    salmos.capitulos.forEach((capitulo: any) => {
      capitulo.versiculos.forEach((texto: string, index: number) => {
        const verseText = texto.replace(/^\d+\.\s*/, "");
        allVerses.push({
          chapter: capitulo.capitulo,
          verseNumber: index + 1,
          text: verseText
        });
      });
    });
  }

  let dailyVerse = { chapter: 23, verseNumber: 1, text: "O Senhor é o meu pastor, nada me faltará." };

  if (allVerses.length > 0) {
    const daysSinceEpoch = Math.floor(Date.now() / 86400000);
    const dailyIndex = daysSinceEpoch % allVerses.length;
    dailyVerse = allVerses[dailyIndex];
  }

  const initialNotes = [
    {
      id: "1",
      title: "Romanos 8:28",
      verse: "Sabemos que todas as coisas contribuem juntamente para o bem daqueles que amam a Deus...",
      reference: "Romanos 8:28",
      annotation: "Refletindo sobre como 'todas as coisas contribuem juntamente para o bem'. Em estações difíceis, é difícil ver o padrão, mas a tapeçaria está sendo tecida pelo lado avesso...",
      date: "04 Out",
      tags: []
    },
    {
      id: "2",
      title: "Gênesis 1:1",
      verse: "No princípio, criou Deus os céus e a terra.",
      reference: "Gênesis 1:1",
      annotation: "'No princípio...' A importância da origem. Deus fala e a ordem emerge do caos. Aplicação: Profetizar vida nas partes caóticas da minha semana.",
      date: "30 Set",
      tags: []
    }
  ];

  return (
    <main className="pt-8 pb-32 px-6 max-w-4xl mx-auto">
      {/* Tab Navigation */}
      <div className="flex items-end gap-8 mb-12">
        <button className="group">
          <span className="block font-noto-serif text-3xl font-bold text-secondary tracking-tight">Biblioteca</span>
          <span className="block h-1 w-8 bg-secondary mt-1 rounded-full"></span>
        </button>
        <button className="group opacity-40 hover:opacity-100 transition-opacity duration-300">
          <span className="block font-noto-serif text-xl font-medium text-on-surface tracking-tight">Recentes</span>
        </button>
      </div>

      <NotasTabsClient initialNotes={initialNotes} dailyVerse={dailyVerse} />
    </main>
  );
}
