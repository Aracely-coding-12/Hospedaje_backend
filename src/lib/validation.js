// Utilidades sencillas para validar los datos que llegan en las peticiones.
class ValidationError extends Error {
  constructor(mensaje) {
    super(mensaje);
    this.name = "ValidationError";
    this.statusCode = 400;
  }
}

function esVacio(valor) {
  return (
    valor === undefined ||
    valor === null ||
    (typeof valor === "string" && valor.trim() === "")
  );
}

function requerido(valor, campo) {
  if (esVacio(valor)) {
    throw new ValidationError(`El campo "${campo}" es obligatorio`);
  }
  return valor;
}

function cuerpo(valor) {
  if (valor === null || typeof valor !== "object" || Array.isArray(valor)) {
    throw new ValidationError("El cuerpo de la solicitud debe ser un objeto JSON");
  }
  return valor;
}

function texto(valor, campo) {
  requerido(valor, campo);
  if (typeof valor !== "string") {
    throw new ValidationError(`El campo "${campo}" debe ser un texto`);
  }
  return valor.trim();
}

function textoOpcional(valor, campo) {
  if (valor === undefined || valor === null) {
    return valor;
  }
  if (typeof valor !== "string") {
    throw new ValidationError(`El campo "${campo}" debe ser un texto`);
  }
  return valor.trim();
}

function enteroPositivo(valor, campo) {
  const numero = typeof valor === "number" ? valor : Number(valor);
  if (!Number.isInteger(numero) || numero <= 0) {
    throw new ValidationError(
      `El campo "${campo}" debe ser un número entero mayor que cero`,
    );
  }
  return numero;
}

function decimalPositivo(valor, campo) {
  const numero = typeof valor === "number" ? valor : Number(valor);
  if (!Number.isFinite(numero) || numero <= 0) {
    throw new ValidationError(`El campo "${campo}" debe ser un número mayor que cero`);
  }
  // Prisma recibe los Decimal como texto para no perder precisión.
  return String(valor).trim();
}

function fecha(valor, campo) {
  requerido(valor, campo);
  const fechaConvertida = valor instanceof Date ? valor : new Date(valor);
  if (Number.isNaN(fechaConvertida.getTime())) {
    throw new ValidationError(
      `El campo "${campo}" debe ser una fecha válida (formato ISO 8601)`,
    );
  }
  return fechaConvertida;
}

function idParametro(valor, campo = "id") {
  const numero = Number(valor);
  if (!Number.isInteger(numero) || numero <= 0) {
    throw new ValidationError(
      `El parámetro "${campo}" debe ser un número entero mayor que cero`,
    );
  }
  return numero;
}

module.exports = {
  ValidationError,
  esVacio,
  requerido,
  cuerpo,
  texto,
  textoOpcional,
  enteroPositivo,
  decimalPositivo,
  fecha,
  idParametro,
};
