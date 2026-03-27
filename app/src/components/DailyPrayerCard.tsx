"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Oracao } from "@/app/actions/oracoes";

interface Props {
  oracoes: Oracao[];
}

export default function DailyPrayerCard({ oracoes }: Props) {
  const [dailyPrayer, setDailyPrayer] = useState<Oracao | null>(null);
  const [isCompletedToday, setIsCompletedToday] = useState(false);

  useEffect(() => {
    if (!oracoes || oracoes.length === 0) return;

    const todayStr = new Date().toISOString().split("T")[0];
    const statusStr = localStorage.getItem("dailyPrayerStatus");
    let dailyStatus = statusStr ? JSON.parse(statusStr) : null;

    let todaysId: number;
    let completedPrayers: number[] = [];
    
    const savedCompleted = localStorage.getItem("completedPrayers");
    if (savedCompleted) {
      completedPrayers = JSON.parse(savedCompleted);
    }

    if (dailyStatus && dailyStatus.date === todayStr) {
      todaysId = dailyStatus.prayerId;
      setIsCompletedToday(dailyStatus.completed || false);
    } else {
      // Pick a new one
      let unread = oracoes.filter(o => !completedPrayers.includes(o.id));
      if (unread.length === 0) {
        unread = oracoes; // Reset if all are done
        completedPrayers = [];
        localStorage.setItem("completedPrayers", "[]");
      }
      
      const index = Math.floor(Math.random() * unread.length);
      todaysId = unread[index].id;
      
      dailyStatus = { date: todayStr, prayerId: todaysId, completed: false };
      localStorage.setItem("dailyPrayerStatus", JSON.stringify(dailyStatus));
      setIsCompletedToday(false);
    }

    const prayer = oracoes.find(o => o.id === todaysId) || oracoes[0];
    setDailyPrayer(prayer);
  }, [oracoes]);

  if (!dailyPrayer) {
    return <div className="absolute inset-0 p-8 flex flex-col justify-end opacity-0"></div>;
  }

  return (
    <>
      <div className="absolute inset-0 bg-gradient-to-t from-surface-dim via-surface-dim/40 to-transparent"></div>
      <div className="absolute bottom-0 left-0 p-8 z-10 w-full">
        <span className="text-secondary text-xs font-bold tracking-widest uppercase mb-2 block shadow-sm">
          {dailyPrayer.tema}
        </span>
        <h4 className="font-noto-serif text-3xl text-on-surface mb-4 drop-shadow-md">
          {dailyPrayer.titulo}
        </h4>
        <p className="text-on-surface-variant line-clamp-2 max-w-md mb-6 drop-shadow-sm font-medium">
          {dailyPrayer.texto}
        </p>
        
        {isCompletedToday ? (
          <div className="w-fit bg-secondary/90 backdrop-blur-md border border-white/20 text-on-secondary px-6 py-2 rounded-full text-sm font-medium flex items-center gap-2 shadow-md">
            <span className="material-symbols-outlined text-sm">check_circle</span>
            Oração Feita Hoje
          </div>
        ) : (
          <Link 
            href={`/oracao/${dailyPrayer.id}`} 
            className="w-fit bg-white/10 backdrop-blur-md border border-white/20 text-white px-6 py-2 rounded-full text-sm font-medium flex items-center gap-2 hover:bg-white/20 transition-all"
          >
            Começar Oração
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </Link>
        )}
      </div>
    </>
  );
}
