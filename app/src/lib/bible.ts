import fs from "fs";
import path from "path";

const BIBLE_PATH = path.join(process.cwd(), "..", "livros");

export interface Book {
  name: string;
  testament: "Velho Testamento" | "Novo Testamento";
  chaptersCount: number;
  versesPerChapter: number[];
  fileName: string;
}

export async function getBooks(): Promise<Book[]> {
  const books: Book[] = [];
  const testaments = ["Velho Testamento", "Novo Testamento"] as const;

  for (const testament of testaments) {
    const testamentPath = path.join(BIBLE_PATH, testament);
    if (!fs.existsSync(testamentPath)) continue;

    const files = fs.readdirSync(testamentPath).filter(f => f.endsWith(".json"));
    for (const file of files) {
      const filePath = path.join(testamentPath, file);
      const content = JSON.parse(fs.readFileSync(filePath, "utf-8"));
      books.push({
        name: content.livro,
        testament: testament,
        chaptersCount: content.capitulos.length,
        versesPerChapter: content.capitulos.map((c: any) => c.versiculos.length),
        fileName: file,
      });
    }
  }

  return books;
}

export async function getBookContent(testament: string, fileName: string) {
  const filePath = path.join(BIBLE_PATH, testament, fileName);
  if (!fs.existsSync(filePath)) return null;
  return JSON.parse(fs.readFileSync(filePath, "utf-8"));
}

export async function getChapter(testament: string, fileName: string, chapterNumber: number) {
  const book = await getBookContent(testament, fileName);
  if (!book) return null;
  return book.capitulos.find((c: any) => c.capitulo === chapterNumber);
}
