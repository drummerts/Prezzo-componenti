import { GoogleGenAI } from "@google/genai";

// Recupera la chiave API provando entrambi i formati (Vite standard e AI Studio)
const apiKey = import.meta.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.warn("ATTENZIONE: GEMINI_API_KEY non trovata. Verifica le variabili d'ambiente.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || "" });

export interface ComponentResult {
  site: string;
  price: string;
  totalPrice: string;
  availability: string;
  url: string;
  currency: string;
  numericPrice: number;
  numericTotalPrice: number;
}

export interface ComparisonResponse {
  results: ComponentResult[];
  cheapestSite: string;
}

export async function searchComponentPrice(partNumber: string, quantity: number = 1): Promise<ComparisonResponse> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Cerca il prezzo e la disponibilità del componente elettronico "${partNumber}" per una quantità di ${quantity} pezzi sui seguenti siti italiani:
    1. it.farnell.com
    2. digikey.it
    3. mouser.it
    4. it.rs-online.com
    
    IMPORTANTE: Considera gli sconti per quantità (price breaks). Trova il prezzo unitario specifico per l'acquisto di ${quantity} pezzi.
    
    Per ogni sito, trova:
    - Prezzo unitario per ${quantity} pezzi
    - Prezzo totale per ${quantity} pezzi
    - Disponibilità immediata
    - URL diretto alla pagina del prodotto
    
    Restituisci i dati in formato JSON con questa struttura:
    {
      "results": [
        {
          "site": "Farnell",
          "price": "€ 1.23",
          "numericPrice": 1.23,
          "totalPrice": "€ 36.90",
          "numericTotalPrice": 36.90,
          "availability": "In stock",
          "url": "https://...",
          "currency": "EUR"
        },
        ...
      ],
      "cheapestSite": "Nome del sito con il TOTALE più basso"
    }
    
    Assicurati di cercare i prezzi in Euro (€) e sui siti italiani.`,
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
    },
  });

  try {
    const data = JSON.parse(response.text || "{}");
    return data as ComparisonResponse;
  } catch (error) {
    console.error("Error parsing Gemini response:", error);
    throw new Error("Impossibile analizzare i dati dei prezzi.");
  }
}
