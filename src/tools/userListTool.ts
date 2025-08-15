import { z } from "zod";
import { getUsers } from "../services/userService.js";

/**
 * Definición del esquema de entrada para la herramienta de listar usuarios
 * (No requiere parámetros de entrada)
 */
export const listUsersInputSchema = {};

/**
 * Manejador para la herramienta de listar usuarios
 * @returns Resultado formateado con la lista de usuarios
 */
export async function listUsersToolHandler() {
  // Obtener la lista de usuarios
  const users = await getUsers();
  
  // Formateamos la lista de usuarios para mostrarla
  let usersList = users.map(user => 
    `- ID: ${user.id}\n  Nombre: ${user.nombre} ${user.apellido}\n  DNI: ${user.dni}\n  Creado: ${user.createdAt.toLocaleString()}`
  ).join('\n\n');
  
  // Si no hay usuarios, mostrar un mensaje adecuado
  if (users.length === 0) {
    usersList = "No hay usuarios registrados en el sistema.";
  } else {
    usersList = `Se encontraron ${users.length} usuario(s):\n\n${usersList}`;
  }
  
  // Devolvemos el resultado formateado para MCP
  return {
    content: [
      {
        type: "text" as const,
        text: usersList
      }
    ]
  };
}
