import { getOracaoById } from "@/app/actions/oracoes";
import Link from "next/link";
import { notFound } from "next/navigation";
import CompletePrayerButton from "@/components/CompletePrayerButton";

export default async function OracaoPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const id = parseInt(resolvedParams.id, 10);
  const prayer = await getOracaoById(id);

  if (!prayer) {
    notFound();
  }

  return (
    <main className="pt-24 pb-32 px-6 max-w-2xl mx-auto min-h-screen">
      {/* Header */}
      <div className="mb-8 flex items-center gap-4">
        <Link href="/" className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface hover:bg-surface-container-high transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </Link>
        <span className="text-[10px] font-inter uppercase tracking-[0.2em] text-secondary font-semibold">
          Momento de Oração
        </span>
      </div>

      {/* Title & Theme */}
      <div className="mb-12">
        <h1 className="font-noto-serif text-4xl md:text-5xl text-on-surface mb-4 leading-tight">
          {prayer.titulo}
        </h1>
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary-container text-on-secondary-container text-sm font-medium shadow-sm">
          <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>folded_hands</span>
          {prayer.tema}
        </div>
      </div>

      {/* Content */}
      <div className="space-y-10">
        <section className="relative">
          <div className="absolute -left-4 -top-6 text-surface-container-highest opacity-40">
            <span className="material-symbols-outlined text-7xl" style={{ fontVariationSettings: "'FILL' 1" }}>format_quote</span>
          </div>
          <div className="bg-surface-container-low/50 rounded-2xl p-6 md:p-8 border border-outline-variant/5 shadow-sm relative z-10 backdrop-blur-sm">
            <p className="font-noto-serif text-xl md:text-2xl text-on-surface leading-relaxed text-justify whitespace-pre-wrap">
              {prayer.texto}
            </p>
          </div>
        </section>

        {prayer.tags && prayer.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-8">
            {prayer.tags.map((tag, idx) => (
              <span key={idx} className="text-xs bg-surface-container-high px-4 py-1.5 rounded-full text-on-surface-variant font-medium">
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Footer Actions */}
      <div className="mt-16 pt-8 border-t border-outline-variant/10">
        <CompletePrayerButton id={prayer.id} />
      </div>
    </main>
  );
}
