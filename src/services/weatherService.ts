/**
 * Servicio para obtener información del clima
 */

/**
 * Interfaz para los datos del clima
 */
export interface WeatherData {
  city: string;
  temperature: string;
  condition: string;
}

/**
 * Obtiene el clima para una ciudad específica
 * @param city Nombre de la ciudad
 * @returns Datos del clima
 */
export async function getWeather(city: string): Promise<WeatherData> {
  // En un caso real, aquí se haría una llamada a una API de clima
  // Por ahora, devolvemos datos estáticos
  return {
    city,
    temperature: "25°C",
    condition: "soleado"
  };
}
