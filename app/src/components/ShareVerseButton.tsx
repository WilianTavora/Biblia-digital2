"use client";

import { useState } from "react";

interface DailyVerse {
  text: string;
  reference: string;
}

interface ShareVerseButtonProps {
  verse: DailyVerse;
  bgImage: string;
}

export default function ShareVerseButton({ verse, bgImage }: ShareVerseButtonProps) {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleShare = async () => {
    try {
      setIsGenerating(true);
      
      const canvas = document.createElement("canvas");
      canvas.width = 1080;
      canvas.height = 1080;
      const ctx = canvas.getContext("2d");
      
      if (!ctx) throw new Error("Canvas 2D context not available");

      // Load background image
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = bgImage;
      
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
      });

      // 1. Draw background image (Cover)
      const ratio = Math.max(1080 / img.width, 1080 / img.height);
      const w = img.width * ratio;
      const h = img.height * ratio;
      ctx.drawImage(img, (1080 - w) / 2, (1080 - h) / 2, w, h);

      // 2. Draw dark overlay
      ctx.fillStyle = "rgba(15, 23, 42, 0.7)"; 
      ctx.fillRect(0, 0, 1080, 1080);

      // 3. Draw gradient overlay at bottom
      const gradient = ctx.createLinearGradient(0, 500, 0, 1080);
      gradient.addColorStop(0, "transparent");
      gradient.addColorStop(1, "rgba(15, 23, 42, 0.95)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 1080, 1080);

      // 4. Draw Quote Icon
      ctx.fillStyle = "#E4C590"; // Secondary color (Gold/Sand)
      ctx.font = 'bold 160px "Noto Serif", serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText('"', 540, 180);

      // 5. Draw Verse Text (with text wrapping)
      ctx.fillStyle = "#FFFFFF";
      ctx.font = '55px "Noto Serif", serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const words = verse.text.split(" ");
      let line = "";
      let y = 420;
      const lineHeight = 80;
      const maxWidth = 800;

      for (let i = 0; i < words.length; i++) {
        const testLine = line + words[i] + " ";
        const metrics = ctx.measureText(testLine);
        if (metrics.width > maxWidth && i > 0) {
          ctx.fillText(line, 540, y);
          line = words[i] + " ";
          y += lineHeight;
        } else {
          line = testLine;
        }
      }
      ctx.fillText(line, 540, y);

      // 6. Draw Reference
      y += 140;
      
      // Draw lines next to reference
      ctx.strokeStyle = "rgba(228, 197, 144, 0.5)"; // Secondary with opacity
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(350, y);
      ctx.lineTo(430, y);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(650, y);
      ctx.lineTo(730, y);
      ctx.stroke();

      ctx.fillStyle = "#E4C590";
      ctx.font = 'italic 45px "Noto Serif", serif';
      ctx.fillText(verse.reference, 540, y);

      // 7. Draw bottom branding
      ctx.fillStyle = "#94A3B8"; // Surface variant
      ctx.font = 'bold 24px "Inter", sans-serif';
      // simple letter spacing simulation by inserting spaces
      const brandText = "ESCRITURAS SAGRADAS".split("").join(String.fromCharCode(8202)); 
      ctx.fillText(brandText, 540, 960);

      ctx.fillStyle = "#E4C590";
      ctx.font = '500 20px "Inter", sans-serif';
      ctx.fillText("Bíblia Digital", 540, 1000);

      // 8. Generate JPEG
      const dataUrl = canvas.toDataURL("image/jpeg", 0.95);
      
      // Trigger a download
      const link = document.createElement("a");
      link.download = `versiculo-do-dia-${new Date().toISOString().split('T')[0]}.jpg`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Erro ao gerar imagem para compartilhamento", err);
      alert("Ocorreu um erro ao gerar a imagem. Tente novamente.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <button 
      onClick={handleShare}
      disabled={isGenerating}
      className="bg-primary text-on-primary px-8 py-4 rounded-xl font-semibold flex items-center gap-2 hover:opacity-90 transition-all active:scale-95 disabled:opacity-70"
    >
      <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
        {isGenerating ? "hourglass_empty" : "share"}
      </span>
      {isGenerating ? "Gerando Imagem..." : "Compartilhar Luz"}
    </button>
  );
}
