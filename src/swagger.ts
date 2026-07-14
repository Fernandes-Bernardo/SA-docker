import swaggerJsdoc from "swagger-jsdoc";

const swaggerDefinition = {
  openapi: "3.0.0",
  info: {
    title: "SA Docker API",
    version: "1.0.0",
    description: "API for people, roles, and access records.",
  },
  servers: [
    {
      url: "http://localhost:3000",
      description: "Local development server",
    },
  ],
  components: {
    schemas: {
      User: {
        type: "object",
        properties: {
          id: { type: "integer", example: 1 },
          username: { type: "string", example: "Ana Souza" },
          age: { type: "integer", example: 29 },
          role: { type: "string", example: "Administracao" },
        },
      },
      CreateUser: {
        type: "object",
        required: ["username", "age", "role"],
        properties: {
          username: { type: "string", example: "Ana Souza" },
          age: { type: "integer", example: 29 },
          role: { type: "string", example: "Administracao" },
        },
      },
      Role: {
        type: "object",
        properties: {
          id: { type: "integer", example: 1 },
          name: { type: "string", example: "Laboratorio" },
          description: {
            type: "string",
            example: "Area de testes e analise tecnica",
          },
        },
      },
      CreateRole: {
        type: "object",
        required: ["name", "description"],
        properties: {
          name: { type: "string", example: "Laboratorio" },
          description: {
            type: "string",
            example: "Area de testes e analise tecnica",
          },
        },
      },
      Access: {
        type: "object",
        properties: {
          id: { type: "integer", example: 1 },
          pessoaId: { type: "integer", example: 1 },
          areaId: { type: "integer", example: 1 },
          tipo: { type: "string", example: "entrada" },
          dataHora: {
            type: "string",
            format: "date-time",
            example: "2026-07-14T16:35:19.356Z",
          },
        },
      },
      CreateAccess: {
        type: "object",
        required: ["pessoaId", "areaId", "tipo"],
        properties: {
          pessoaId: { type: "integer", example: 1 },
          areaId: { type: "integer", example: 1 },
          tipo: { type: "string", example: "entrada" },
        },
      },
    },
  },
  paths: {
    "/": {
      get: {
        summary: "API status",
        responses: {
          "200": {
            description: "API status and endpoint list.",
          },
        },
      },
    },
    "/pessoas": {
      get: {
        summary: "List people",
        responses: {
          "200": {
            description: "List of people.",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/User" },
                },
              },
            },
          },
        },
      },
      post: {
        summary: "Create a person",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/CreateUser" },
            },
          },
        },
        responses: {
          "201": {
            description: "Person created.",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/User" },
              },
            },
          },
          "400": { description: "Invalid fields." },
        },
      },
    },
    "/pessoas/{id}": {
      get: {
        summary: "Get a person by id",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" },
          },
        ],
        responses: {
          "200": {
            description: "Person found.",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/User" },
              },
            },
          },
          "400": { description: "Invalid ID." },
          "404": { description: "User not found." },
        },
      },
    },
    "/role": {
      post: {
        summary: "Create a role",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/CreateRole" },
            },
          },
        },
        responses: {
          "201": {
            description: "Role created.",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Role" },
              },
            },
          },
          "400": { description: "Invalid fields." },
        },
      },
    },
    "/role/{id}": {
      get: {
        summary: "Get a role by id",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" },
          },
        ],
        responses: {
          "200": {
            description: "Role found.",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Role" },
              },
            },
          },
          "400": { description: "Invalid ID." },
          "404": { description: "Role not found." },
        },
      },
    },
    "/accesso": {
      post: {
        summary: "Create an access record",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/CreateAccess" },
            },
          },
        },
        responses: {
          "201": {
            description: "Access record created.",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Access" },
              },
            },
          },
          "400": { description: "Invalid fields." },
          "404": { description: "User or role not found." },
        },
      },
    },
  },
};

export const swaggerSpec = swaggerJsdoc({
  definition: swaggerDefinition,
  apis: [],
});
