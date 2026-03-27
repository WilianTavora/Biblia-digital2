"use server";

import fs from "fs/promises";
import path from "path";

interface DailyVerse {
  text: string;
  reference: string;
  book: string;
  chapter: number;
  verse: number;
  testament: string;
  file: string;
}

interface DailyData {
  psalmVerse: DailyVerse;
  ntVerse: DailyVerse;
  heroImage: string;
  devotionalImage: string;
  secondaryImage: string;
}

const BOOKS_DIR = path.join(process.cwd(), "..", "livros");

// Simple seeded pseudo-random number generator based on the day
function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function getDaySeed(): number {
  const now = new Date();
  // Create a unique seed for each day (changes every 24h)
  return now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
}

async function getRandomVerseFromBook(filePath: string, rng: () => number): Promise<DailyVerse | null> {
  try {
    const content = await fs.readFile(filePath, "utf-8");
    const bookData = JSON.parse(content);
    
    // Pick a random chapter
    const chapterIndex = Math.floor(rng() * bookData.capitulos.length);
    const chapter = bookData.capitulos[chapterIndex];
    
    // Pick a random verse
    const verseIndex = Math.floor(rng() * chapter.versiculos.length);
    const verseText = chapter.versiculos[verseIndex];
    
    // Extract verse number and text
    const match = verseText.match(/^(\d+)\.\s*(.*)/);
    const verseNum = match ? parseInt(match[1]) : verseIndex + 1;
    const cleanText = match ? match[2] : verseText;
    
    return {
      text: cleanText,
      reference: `${bookData.livro} ${chapter.capitulo}:${verseNum}`,
      book: bookData.livro,
      chapter: chapter.capitulo,
      verse: verseNum,
      testament: bookData.testamento,
      file: path.basename(filePath),
    };
  } catch {
    return null;
  }
}

async function getRandomNTVerse(rng: () => number): Promise<DailyVerse | null> {
  const ntPath = path.join(BOOKS_DIR, "Novo Testamento");
  try {
    const files = (await fs.readdir(ntPath)).filter(f => f.endsWith(".json"));
    const fileIndex = Math.floor(rng() * files.length);
    return getRandomVerseFromBook(path.join(ntPath, files[fileIndex]), rng);
  } catch {
    return null;
  }
}

const IMAGES = [
  "16a25b24f70eede6c3698a453b73b7bd.jpg",
  "24057525-ascensao-dia-do-jesus-cristo-ou-ressurreicao-dia-do-filho-do-deus-boa-sexta-feira-ascensao-dia-conceito-de-ai-gerado-gratis-foto.jpg",
  "360d9d12b5ff25f5e1d951aa2cb2a43d.jpg",
  "5021369-palavra-de-jesus-com-cubos-de-madeira-gratis-foto.jpg",
  "57734cc4b54dfb57845edc6d7adb5349.jpg",
  "6f331cccd2494b0c727a61f7c68786c4.jpg",
  "8e594d7cac7529a0f4ee885a25582341.jpg",
  "9e31a4de837495b514a2cc23286bfed4.jpg",
  "cdfe578518c0e06d1f15ab33d0f8fad8.jpg",
  "d0466676cfd86f1f1ede96d77c10c9d3.jpg",
  "download_(1).png",
  "download_(2).png",
  "download_(3).png",
  "download_(4).png",
  "download_(5).png",
  "download.png",
  "e606f5a891bc0f0245c5b3aab72a598f.jpg",
  "f1e729cff62fcf1d6760bc022b5cbe14.jpg",
  "f83c07addcabac3801cde6cdc04971f5.jpg",
];

export async function getDailyData(): Promise<DailyData> {
  const seed = getDaySeed();
  const rng = seededRandom(seed);

  // Get psalm verse
  const psalmPath = path.join(BOOKS_DIR, "Velho Testamento", "19_Salmos.json");
  const psalmVerse = await getRandomVerseFromBook(psalmPath, rng);

  // Get NT verse
  const ntVerse = await getRandomNTVerse(rng);

  // Pick 3 different random images for the page
  const shuffled = [...IMAGES].sort(() => rng() - 0.5);
  const heroImage = `/imagens/${shuffled[0]}`;
  const devotionalImage = `/imagens/${shuffled[1]}`;
  const secondaryImage = `/imagens/${shuffled[2]}`;

  return {
    psalmVerse: psalmVerse || {
      text: "O Senhor é o meu pastor, nada me faltará.",
      reference: "Salmos 23:1",
      book: "Salmos",
      chapter: 23,
      verse: 1,
      testament: "Velho Testamento",
      file: "19_Salmos.json",
    },
    ntVerse: ntVerse || {
      text: "Porque Deus amou ao mundo de tal maneira que deu o seu Filho unigênito, para que todo o que nele crê não pereça, mas tenha a vida eterna.",
      reference: "João 3:16",
      book: "João",
      chapter: 3,
      verse: 16,
      testament: "Novo Testamento",
      file: "43_João.json",
    },
    heroImage,
    devotionalImage,
    secondaryImage,
  };
}
