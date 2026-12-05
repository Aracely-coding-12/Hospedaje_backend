require("dotenv/config");
const express = require("express"); // Forma clásica de importar Express con Node
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
const openapi = require("./docs/openapi");
const prisma = require("./src/lib/prisma");
const { notFound, errorHandler } = require("./src/middlewares/errorHandler");

const app = express();
const PORT = process.env.PORT || 3000;

// Permite que el frontend, aunque esté en otro dominio, consuma la API.
app.use(cors());

// Permite recibir JSON en el cuerpo de las peticiones (POST y PUT)
app.use(express.json());

// Documentación de la API con Swagger
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(openapi));

// req(request) res(response) res.json(respuesta en formato JSON)
// arrow function
app.get("/api/saludo", (req, res) => {
  res.json({ mensaje: "Hola desde mi API" });
});

// Ejercicio 01
app.get("/api/yo", (req, res) => {
  res.json({ Nombre: "Susan Ñauinripa", Carrera: "Ingeniería en software" });
});

// Ejercicio 02
app.get("/api/edad/:anio", (req, res) => {
  const anioActual = new Date().getFullYear();
  const anio = Number(req.params.anio);

  if (!Number.isInteger(anio) || anio < 1900 || anio > anioActual) {
    return res.status(400).json({
      error: "Año inválido",
    });
  }

  const edad = anioActual - anio;

  res.json({
    edad: edad,
    año: anio,
  });
});

// Comprueba que la API y la base de datos respondan.
app.get("/api/health", async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ estado: "ok", baseDeDatos: "conectada" });
  } catch (error) {
    console.error("Health check falló:", error.message);
    res.status(503).json({ estado: "error", baseDeDatos: "no conectada" });
  }
});

// ------------------------- CRUD -------------------------
// Las rutas viven en src/routes. Así las validaciones y controladores
// se mantienen en un solo lugar y no se duplican en este archivo.
app.use("/api", require("./src/routes"));

// Respuestas para rutas inexistentes y errores controlados
app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`API escuchando en http://localhost:${PORT}`);
  console.log(`Documentación disponible en http://localhost:${PORT}/api-docs`);
});
