"use client";

import React, { useState, useRef } from 'react';
import { domToJpeg } from 'modern-screenshot';

interface Props {
  verse: string;
  reference: string;
  date: string;
}

export default function DailyPsalmCard({ verse, reference, date }: Props) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const [isSharing, setIsSharing] = useState(false);

  const handleShare = async () => {
    if (!cardRef.current || isSharing) return;
    setIsSharing(true);
    
    try {
      const textToShare = `"${verse}"\n— ${reference}`;
      
      const dataUrl = await domToJpeg(cardRef.current, {
        quality: 0.95,
        filter: (node) => {
          if (node instanceof HTMLElement) {
            return node.id !== 'share-actions';
          }
          return true;
        }
      });
      const blob = await (await fetch(dataUrl)).blob();
      const file = new File([blob], 'salmo.jpg', { type: 'image/jpeg' });
      
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: 'Versículo do Dia - Salmos',
          text: textToShare,
          files: [file],
        });
      } else {
        // Fallback to downloading image and copying text
        const link = document.createElement('a');
        link.download = 'salmo.jpg';
        link.href = dataUrl;
        link.click();
        
        await navigator.clipboard.writeText(textToShare);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch (error) {
      if ((error as any).name !== 'AbortError') {
        console.error('Error sharing:', error);
      }
    } finally {
      setIsSharing(false);
    }
  };

  return (
    <div ref={cardRef} className="md:col-span-8 bg-surface-container-low rounded-xl overflow-hidden relative group">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-container/20 to-transparent pointer-events-none"></div>
      <div className="p-8 relative">
        <div className="flex justify-between items-start mb-6">
          <span className="text-xs font-inter uppercase tracking-widest text-secondary font-semibold">{date}</span>
          <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
        </div>
        <blockquote className="font-noto-serif text-2xl md:text-3xl leading-relaxed text-on-surface mb-6 italic">
          "{verse}"
        </blockquote>
        <div className="flex items-center justify-between">
          <p className="font-inter text-sm text-on-surface-variant font-medium">{reference}</p>
          <div id="share-actions" className="flex gap-4">
            <button 
              onClick={handleShare}
              disabled={isSharing}
              className={`text-on-surface-variant transition-colors duration-300 relative ${isSharing ? 'opacity-50 cursor-not-allowed' : 'hover:text-secondary'}`}
              title="Compartilhar"
            >
              <span className={`material-symbols-outlined ${isSharing ? 'animate-pulse' : ''}`}>
                {copied ? 'check' : 'share'}
              </span>
              {copied && (
                <span className="absolute -top-8 -left-4 bg-surface-container text-xs px-2 py-1 rounded">
                  Copiado!
                </span>
              )}
            </button>
            <button disabled={isSharing} className="text-on-surface-variant hover:text-secondary transition-colors duration-300">
              <span className="material-symbols-outlined">more_vert</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
