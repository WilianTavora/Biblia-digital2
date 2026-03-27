"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CompleteDevotionalButton({ id }: { id: number }) {
  const [completed, setCompleted] = useState(false);
  const router = useRouter();

  const handleComplete = () => {
    // Save to completedDevotionals array
    const saved = localStorage.getItem("completedDevotionals");
    const completedList: number[] = saved ? JSON.parse(saved) : [];
    
    if (!completedList.includes(id)) {
      completedList.push(id);
      localStorage.setItem("completedDevotionals", JSON.stringify(completedList));
    }
    
    // Mark today as completed
    const todayStr = new Date().toISOString().split("T")[0];
    const statusStr = localStorage.getItem("dailyDevotionalStatus");
    if (statusStr) {
      let dailyStatus = JSON.parse(statusStr);
      if (dailyStatus.date === todayStr && dailyStatus.devocionalId === id) {
        dailyStatus.completed = true;
        localStorage.setItem("dailyDevotionalStatus", JSON.stringify(dailyStatus));
      }
    }
    
    setCompleted(true);
    
    // Redirect back home after a short delay
    setTimeout(() => {
      router.push("/");
    }, 1500);
  };

  if (completed) {
    return (
      <button disabled className="w-full bg-secondary text-on-secondary px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transform transition-all shadow-md">
        <span className="material-symbols-outlined font-bold">check_circle</span>
        Devocional Concluído!
      </button>
    );
  }

  return (
    <button 
      onClick={handleComplete}
      className="w-full bg-primary text-on-primary px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-all active:scale-95 shadow-md"
    >
      <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>task_alt</span>
      Concluir Leitura
    </button>
  );
}
