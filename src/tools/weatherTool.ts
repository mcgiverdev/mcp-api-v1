import { z } from "zod";
import { getWeather } from "../services/weatherService.js";

/**
 * Definición del esquema de entrada para la herramienta de clima
 */
export const weatherInputSchema = {
  city: z.string().describe("Ciudad para obtener el clima")
};

/**
 * Manejador para la herramienta de clima
 * @param params Parámetros de la herramienta
 * @returns Resultado formateado
 */
export async function weatherToolHandler(params: any) {
  const { city } = params;
  
  // Utilizamos el servicio de clima
  const weatherData = await getWeather(city);
  
  // Devolvemos el resultado formateado para MCP
  return {
    content: [
      {
        type: "text" as const,
        text: `El clima en ${weatherData.city} es ${weatherData.condition} con una temperatura de ${weatherData.temperature}.`
      }
    ]
  };
}
