import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

//crear el servidor
const server = new McpServer({
  name: "My MCP Server",
  version: "1.0.0"
});

server.registerTool(
  "obtener-clima",
  {
    description: "Herramienta para obtener clima",
    inputSchema: {
      city: z.string().describe("Ciudad para obtener el clima")
    },
  },
  async({ city }) => {
    // Lógica para obtener el clima de la ciudad
    return {
      content: [
        {
          type: "text",
          text: `El clima en ${city} es soleado con una temperatura de 25°C.`
        }
      ]
    }
  }
);

const transport = new StdioServerTransport();
await server.server.connect(transport);