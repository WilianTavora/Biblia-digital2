"use server";

import fs from "fs/promises";
import path from "path";

export interface Devocional {
  id: number;
  titulo: string;
  referencia: string;
  texto: string;
  aplicacao: string;
  oracao: string;
}

const DEVOCIONAIS_DIR = path.join(process.cwd(), "..", "Devocionais");

export async function getDevocionais(): Promise<Devocional[]> {
  try {
    const files = await fs.readdir(DEVOCIONAIS_DIR);
    const jsonFiles = files.filter(f => f.endsWith(".json"));
    
    let allDevocionais: Devocional[] = [];
    
    for (const fileName of jsonFiles) {
      const data = await fs.readFile(path.join(DEVOCIONAIS_DIR, fileName), "utf-8");
      const parsed = JSON.parse(data);
      if (parsed.devocionais && Array.isArray(parsed.devocionais)) {
        allDevocionais = allDevocionais.concat(parsed.devocionais);
      }
    }
    
    return allDevocionais;
  } catch (error) {
    console.error("Erro ao carregar devocionais:", error);
    return [];
  }
}

export async function getDevocionalById(id: number): Promise<Devocional | null> {
  const devocionais = await getDevocionais();
  return devocionais.find(d => d.id === id) || null;
}
