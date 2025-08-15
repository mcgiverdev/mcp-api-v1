import { z } from "zod";
import { createUser } from "../services/userService.js";

/**
 * Definición del esquema de entrada para la herramienta de creación de usuarios
 * Todos los campos son obligatorios con mensajes de error personalizados
 */
export const createUserInputSchema = {
  nombre: z.string()
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .describe("Nombre del usuario"),
  apellido: z.string()
    .min(2, "El apellido debe tener al menos 2 caracteres")
    .describe("Apellido del usuario"),
  dni: z.string()
    .min(8, "El DNI debe tener al menos 8 caracteres")
    .describe("Documento Nacional de Identidad")
};

/**
 * Manejador para la herramienta de creación de usuarios
 * @param params Parámetros de entrada para crear un usuario
 * @returns Resultado formateado para MCP
 */
export async function createUserToolHandler(params: any) {
  const { nombre, apellido, dni } = params;
  
  try {
    // Intentamos crear el usuario usando el servicio
    const user = await createUser(nombre, apellido, dni);
    
    // Si todo sale bien, devolvemos un mensaje de éxito
    return {
      content: [
        {
          type: "text" as const,
          text: `Usuario creado correctamente:\n- Nombre: ${user.nombre}\n- Apellido: ${user.apellido}\n- DNI: ${user.dni}\n- ID: ${user.id}`
        }
      ]
    };
  } catch (error: any) {
    // Si hay un error, lo devolvemos como mensaje de error
    return {
      content: [
        {
          type: "text" as const,
          text: `Error al crear usuario: ${error.message}`
        }
      ],
      isError: true
    };
  }
}
