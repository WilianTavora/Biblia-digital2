"use server";

import fs from "fs/promises";
import path from "path";

interface SearchResult {
  book: string;
  chapter: number;
  verse: number;
  text: string;
  testament: string;
  file: string;
}

const BOOKS_DIR = path.join(process.cwd(), "..", "livros");

export async function searchBible(query: string): Promise<SearchResult[]> {
  if (!query || query.length < 2) return [];

  const results: SearchResult[] = [];
  const queryLower = query.toLowerCase();
  
  const testaments = ["Velho Testamento", "Novo Testamento"];

  try {
    for (const testament of testaments) {
      const testamentPath = path.join(BOOKS_DIR, testament);
      const files = await fs.readdir(testamentPath);
      
      for (const file of files) {
        if (!file.endsWith(".json")) continue;
        
        const filePath = path.join(testamentPath, file);
        const content = await fs.readFile(filePath, "utf-8");
        const bookData = JSON.parse(content);
        
        for (const chapter of bookData.capitulos) {
          for (let i = 0; i < chapter.versiculos.length; i++) {
            const verseText = chapter.versiculos[i];
            if (verseText.toLowerCase().includes(queryLower)) {
              results.push({
                book: bookData.livro,
                chapter: chapter.capitulo,
                verse: i + 1,
                text: verseText,
                testament: bookData.testament || testament,
                file: file
              });
            }
          }
        }
        
        // Limit results to avoid overloading the client
        if (results.length >= 50) break;
      }
      if (results.length >= 50) break;
    }
  } catch (error) {
    console.error("Search error:", error);
    return [];
  }

  return results;
}
