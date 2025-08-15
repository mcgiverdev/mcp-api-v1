import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { weatherInputSchema, weatherToolHandler } from "./tools/weatherTool.js";
import { createUserInputSchema, createUserToolHandler } from "./tools/userTool.js";
import { listUsersInputSchema, listUsersToolHandler } from "./tools/userListTool.js";

/**
 * Función principal para iniciar el servidor MCP
 */
async function startServer() {
  // Crear el servidor
  const server = new McpServer({
    name: "My MCP Server",
    version: "1.0.0"
  });

  // Registrar la herramienta de clima
  server.registerTool(
    "obtener-clima",
    {
      description: "Herramienta para obtener clima",
      inputSchema: weatherInputSchema
    },
    weatherToolHandler
  );

  // Registrar la herramienta de creación de usuarios
  server.registerTool(
    "crear-usuario",
    {
      description: "Herramienta para crear un nuevo usuario",
      inputSchema: createUserInputSchema
    },
    createUserToolHandler
  );

  // Registrar la herramienta de listar usuarios
  server.registerTool(
    "listar-usuarios",
    {
      description: "Herramienta para listar todos los usuarios registrados",
      inputSchema: listUsersInputSchema
    },
    listUsersToolHandler
  );

  // Iniciar el servidor
  const transport = new StdioServerTransport();
  await server.server.connect(transport);
}

// Iniciar el servidor
await startServer();
