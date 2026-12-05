const prisma = require("../lib/prisma");
const {
  cuerpo,
  texto,
  textoOpcional,
  enteroPositivo,
  decimalPositivo,
  idParametro,
  ValidationError,
} = require("../lib/validation");

const camposHabitacion = {
  idHabitacion: true,
  idTipo: true,
  numero: true,
  descripcion: true,
  precio: true,
  capacidad: true,
  imagen: true,
  estado: true,
  tipo: {
    select: {
      idTipo: true,
      nombreTipo: true,
      capacidadMaxima: true,
    },
  },
};

async function listar(req, res) {
  const habitaciones = await prisma.habitacion.findMany({
    select: camposHabitacion,
    orderBy: { idHabitacion: "asc" },
  });

  res.json(habitaciones);
}

async function obtener(req, res) {
  const id = idParametro(req.params.id);
  const habitacion = await prisma.habitacion.findUnique({
    where: { idHabitacion: id },
    select: camposHabitacion,
  });

  if (!habitacion) {
    return res.status(404).json({ error: "Habitación no encontrada" });
  }

  res.json(habitacion);
}

async function crear(req, res) {
  const datos = cuerpo(req.body);

  const habitacion = await prisma.habitacion.create({
    data: {
      idTipo: enteroPositivo(datos.idTipo, "idTipo"),
      numero: texto(datos.numero, "numero"),
      descripcion: textoOpcional(datos.descripcion, "descripcion"),
      precio: decimalPositivo(datos.precio, "precio"),
      capacidad: enteroPositivo(datos.capacidad, "capacidad"),
      imagen: textoOpcional(datos.imagen, "imagen"),
      estado: texto(datos.estado, "estado"),
    },
    select: camposHabitacion,
  });

  res.status(201).json(habitacion);
}

async function actualizar(req, res) {
  const id = idParametro(req.params.id);
  const datos = cuerpo(req.body);
  const cambios = {};

  if (datos.idTipo !== undefined) {
    cambios.idTipo = enteroPositivo(datos.idTipo, "idTipo");
  }
  if (datos.numero !== undefined) {
    cambios.numero = texto(datos.numero, "numero");
  }
  if (datos.descripcion !== undefined) {
    cambios.descripcion = textoOpcional(datos.descripcion, "descripcion");
  }
  if (datos.precio !== undefined) {
    cambios.precio = decimalPositivo(datos.precio, "precio");
  }
  if (datos.capacidad !== undefined) {
    cambios.capacidad = enteroPositivo(datos.capacidad, "capacidad");
  }
  if (datos.imagen !== undefined) {
    cambios.imagen = textoOpcional(datos.imagen, "imagen");
  }
  if (datos.estado !== undefined) {
    cambios.estado = texto(datos.estado, "estado");
  }

  if (Object.keys(cambios).length === 0) {
    throw new ValidationError("Debe enviar al menos un campo para actualizar");
  }

  const habitacion = await prisma.habitacion.update({
    where: { idHabitacion: id },
    data: cambios,
    select: camposHabitacion,
  });

  res.json(habitacion);
}

async function eliminar(req, res) {
  const id = idParametro(req.params.id);

  const habitacion = await prisma.habitacion.delete({
    where: { idHabitacion: id },
    select: camposHabitacion,
  });

  res.json({
    mensaje: "Habitación eliminada correctamente",
    habitacion,
  });
}

module.exports = { listar, obtener, crear, actualizar, eliminar };
