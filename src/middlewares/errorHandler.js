const { Prisma } = require("../../generated/prisma");
const { ValidationError } = require("../lib/validation");

// Se ejecuta cuando ninguna ruta coincide con la petición.
function notFound(req, res) {
  res.status(404).json({
    error: `Ruta no encontrada: ${req.method} ${req.originalUrl}`,
  });
}

// Traduce los errores de validación y de Prisma a respuestas HTTP claras.
function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  if (error instanceof ValidationError) {
    return res.status(400).json({ error: error.message });
  }

  if (error.type === "entity.parse.failed") {
    return res.status(400).json({
      error: "El cuerpo de la solicitud no es un JSON válido",
    });
  }

  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2002") {
      const campos = Array.isArray(error.meta?.target)
        ? error.meta.target.join(", ")
        : error.meta?.target;
      return res.status(409).json({
        error: `Ya existe un registro con el mismo valor en: ${campos || "un campo único"}`,
      });
    }

    if (error.code === "P2025") {
      return res.status(404).json({ error: "Registro no encontrado" });
    }

    if (error.code === "P2003" || error.code === "P2014") {
      return res.status(400).json({
        error: "La operación hace referencia a un registro que no existe o está en uso",
      });
    }
  }

  if (error instanceof Prisma.PrismaClientValidationError) {
    return res.status(400).json({
      error: "Los datos enviados no son válidos para la base de datos",
    });
  }

  console.error(error);
  return res.status(500).json({ error: "Error interno del servidor" });
}

module.exports = { notFound, errorHandler };
