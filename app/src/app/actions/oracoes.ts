"use server";

import fs from "fs/promises";
import path from "path";

export interface Oracao {
  id: number;
  titulo: string;
  texto: string;
  tags?: string[];
  tema: string;
}

const ORACOES_DIR = path.join(process.cwd(), "..", "oracao");

export async function getOracoes(): Promise<Oracao[]> {
  try {
    const files = await fs.readdir(ORACOES_DIR);
    const jsonFiles = files.filter(f => f.endsWith(".json"));
    
    let allOracoes: Oracao[] = [];
    
    for (const fileName of jsonFiles) {
      const data = await fs.readFile(path.join(ORACOES_DIR, fileName), "utf-8");
      const parsed = JSON.parse(data);
      if (parsed.oracoes && Array.isArray(parsed.oracoes)) {
        const comTema = parsed.oracoes.map((o: any) => ({
          ...o,
          tema: parsed.tema_principal || fileName.replace(".json", ""),
        }));
        allOracoes = allOracoes.concat(comTema);
      }
    }
    
    return allOracoes;
  } catch (error) {
    console.error("Erro ao carregar orações:", error);
    return [];
  }
}

export async function getOracaoById(id: number): Promise<Oracao | null> {
  const oracoes = await getOracoes();
  return oracoes.find(o => o.id === id) || null;
}
