import Link from "next/link";
import { getDailyData } from "@/app/actions/daily";
import { getDevocionais } from "@/app/actions/devocionais";
import { getOracoes } from "@/app/actions/oracoes";
import ShareVerseButton from "@/components/ShareVerseButton";
import FavoriteVerseButton from "@/components/FavoriteVerseButton";
import DailyDevotionalCard from "@/components/DailyDevotionalCard";
import DailyPrayerCard from "@/components/DailyPrayerCard";
import ContinueReadingClient from "@/components/ContinueReadingClient";

export default async function HomePage() {
  const { psalmVerse, ntVerse, heroImage, devotionalImage, secondaryImage } = await getDailyData();
  const devocionais = await getDevocionais();
  const oracoes = await getOracoes();

  return (
    <div className="-mt-16">
      {/* Hero Section: Versículo do Dia */}
      <section className="relative h-[751px] w-full flex items-center justify-center px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            alt="Imagem do Dia" 
            className="w-full h-full object-cover scale-105" 
            src={heroImage}
          />
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent"></div>
        </div>
        <div className="relative z-10 w-full max-w-2xl mt-12">
          <div className="flex flex-col gap-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 w-fit">
              <span className="text-[10px] font-inter uppercase tracking-[0.2em] text-secondary font-semibold">Versículo do Dia</span>
            </div>
            <div>
              <h2 className="font-noto-serif text-3xl md:text-4xl lg:text-5xl text-on-surface leading-tight tracking-tight drop-shadow-[0_5px_15px_rgba(0,0,0,0.8)]">
                &quot;{ntVerse.text}&quot;
              </h2>
              <div className="mt-8 flex items-center gap-6">
                <Link 
                  href={`/ler?livro=${encodeURIComponent(ntVerse.file)}&testamento=${encodeURIComponent(ntVerse.testament)}&capitulo=${ntVerse.chapter}`}
                  className="font-noto-serif italic text-xl text-secondary hover:underline"
                >
                  {ntVerse.reference}
                </Link>
                <div className="h-[1px] flex-grow bg-gradient-to-r from-secondary/40 to-transparent"></div>
              </div>
            </div>
            <div className="flex gap-4 mt-4">
              <ShareVerseButton verse={ntVerse} bgImage={heroImage} />
              <FavoriteVerseButton verse={ntVerse.text} reference={ntVerse.reference} />
            </div>
          </div>
        </div>
      </section>

      {/* Seção Continuar Lendo */}
      <section className="px-6 -mt-16 relative z-20">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between mb-6">
            <div>
              <p className="text-[10px] font-inter uppercase tracking-[0.2em] text-on-surface-variant mb-1">Sua Jornada</p>
              <h3 className="font-noto-serif text-2xl text-on-surface">Continuar Lendo</h3>
            </div>
            <button className="text-secondary text-sm font-medium hover:underline">Ver Histórico</button>
          </div>
          <ContinueReadingClient />
        </div>
      </section>

      {/* Destaques de Devocionais Diários (Bento Grid) */}
      <section className="px-6 mt-16 mb-20">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <p className="text-[10px] font-inter uppercase tracking-[0.2em] text-on-surface-variant mb-1">Caminhos Iluminados</p>
            <h3 className="font-noto-serif text-2xl text-on-surface">Devocionais Diários</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 h-auto md:h-[500px]">
            <div className="md:col-span-2 md:row-span-2 relative rounded-2xl overflow-hidden group">
              <img 
                alt="Reflexão Matinal" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                src={devotionalImage}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-dim via-surface-dim/40 to-transparent"></div>
              <DailyPrayerCard oracoes={oracoes} />
            </div>
            <div className="relative rounded-2xl overflow-hidden group aspect-square md:aspect-auto">
              <img 
                alt="Oração na Montanha" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                src={secondaryImage}
              />
              <DailyDevotionalCard devocionais={devocionais} />
            </div>
            <div className="bg-surface-container-low rounded-2xl p-6 flex flex-col justify-center border border-outline-variant/5">
              <div className="text-secondary mb-4">
                <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>format_quote</span>
              </div>
              <Link 
                href={`/ler?livro=${encodeURIComponent(psalmVerse.file)}&testamento=${encodeURIComponent(psalmVerse.testament)}&capitulo=${psalmVerse.chapter}`}
                className="hover:opacity-80 transition-opacity"
              >
                <p className="font-noto-serif italic text-on-surface-variant mb-4 leading-relaxed">
                  &quot;{psalmVerse.text}&quot;
                </p>
                <p className="text-[10px] font-inter uppercase tracking-widest text-on-surface">{psalmVerse.reference}</p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAB (Only for Home/Mobile) */}
      <div className="fixed bottom-24 right-6 z-40 md:hidden">
        <button className="w-14 h-14 rounded-full bg-secondary text-on-secondary shadow-lg flex items-center justify-center active:scale-95 transition-transform duration-300">
          <span className="material-symbols-outlined">edit</span>
        </button>
      </div>
    </div>
  );
}
