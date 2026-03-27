"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Devocional } from "@/app/actions/devocionais";

interface Props {
  devocionais: Devocional[];
}

export default function DailyDevotionalCard({ devocionais }: Props) {
  const [dailyDevocional, setDailyDevocional] = useState<Devocional | null>(null);
  const [isCompletedToday, setIsCompletedToday] = useState(false);

  useEffect(() => {
    if (!devocionais || devocionais.length === 0) return;

    const todayStr = new Date().toISOString().split("T")[0];
    const statusStr = localStorage.getItem("dailyDevotionalStatus");
    let dailyStatus = statusStr ? JSON.parse(statusStr) : null;

    let todaysId: number;
    let completedDevotionals: number[] = [];
    
    const savedCompleted = localStorage.getItem("completedDevotionals");
    if (savedCompleted) {
      completedDevotionals = JSON.parse(savedCompleted);
    }

    if (dailyStatus && dailyStatus.date === todayStr) {
      todaysId = dailyStatus.devocionalId;
      setIsCompletedToday(dailyStatus.completed || false);
    } else {
      let unread = devocionais.filter(d => !completedDevotionals.includes(d.id));
      if (unread.length === 0) {
        unread = devocionais;
        completedDevotionals = [];
        localStorage.setItem("completedDevotionals", "[]");
      }

      const index = Math.floor(Math.random() * unread.length);
      todaysId = unread[index].id;
      
      dailyStatus = { date: todayStr, devocionalId: todaysId, completed: false };
      localStorage.setItem("dailyDevotionalStatus", JSON.stringify(dailyStatus));
      setIsCompletedToday(false);
    }

    const devocional = devocionais.find(d => d.id === todaysId) || devocionais[0];
    setDailyDevocional(devocional);
  }, [devocionais]);

  if (!dailyDevocional) {
    return (
      <div className="absolute inset-0 p-6 flex flex-col justify-end opacity-0"></div>
    );
  }

  return (
    <>
      <div className="absolute inset-0 bg-surface-container-high/60 backdrop-blur-[2px]"></div>
      {isCompletedToday ? (
        <div className="absolute inset-0 p-6 flex flex-col justify-end z-10 transition-colors">
          <span className="text-secondary text-[10px] uppercase font-bold tracking-widest shadow-sm">Devocionais</span>
          <h4 className="font-noto-serif text-xl text-on-surface mb-1 drop-shadow-md mt-1 opacity-70">
            {dailyDevocional.titulo}
          </h4>
          <p className="text-on-surface-variant text-xs mb-3 font-medium drop-shadow-sm flex items-center gap-2 opacity-70">
            <span className="material-symbols-outlined text-[14px]">timer</span>
            Leitura de 5 min
          </p>
          <div className="flex items-center text-on-secondary bg-secondary/90 w-fit px-4 py-1.5 rounded-full mt-2 shadow-sm">
            <span className="material-symbols-outlined mr-1 text-sm">check_circle</span>
            <span className="text-xs font-semibold uppercase tracking-wider">Devocional Concluído</span>
          </div>
        </div>
      ) : (
        <Link href={`/devocional/${dailyDevocional.id}`} className="absolute inset-0 p-6 flex flex-col justify-end group cursor-pointer z-10 transition-colors hover:bg-white/5">
          <span className="text-secondary text-[10px] uppercase font-bold tracking-widest shadow-sm">Devocionais</span>
          <h4 className="font-noto-serif text-xl text-on-surface mb-1 drop-shadow-md group-hover:text-secondary transition-colors mt-1">
            {dailyDevocional.titulo}
          </h4>
          <p className="text-on-surface-variant text-xs mb-3 font-medium drop-shadow-sm flex items-center gap-2">
            <span className="material-symbols-outlined text-[14px]">timer</span>
            Leitura de 5 min
          </p>
          <div className="flex items-center text-secondary transform translate-y-2 group-hover:translate-y-0 transition-all opacity-80 group-hover:opacity-100">
            <span className="material-symbols-outlined mr-1 shadow-sm">play_circle</span>
            <span className="text-xs font-semibold uppercase tracking-wider">Ler Agora</span>
          </div>
        </Link>
      )}
    </>
  );
}
