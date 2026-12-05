const prisma = require("../lib/prisma");
const {
  cuerpo,
  texto,
  enteroPositivo,
  decimalPositivo,
  fecha,
  idParametro,
  ValidationError,
} = require("../lib/validation");

const camposReserva = {
  idReserva: true,
  idCliente: true,
  idHabitacion: true,
  idPromocion: true,
  fechaReserva: true,
  fechaEntrada: true,
  fechaSalida: true,
  cantidadPersonas: true,
  total: true,
  estado: true,
  cliente: {
    select: {
      idCliente: true,
      nombres: true,
      apellidos: true,
      dni: true,
    },
  },
  habitacion: {
    select: {
      idHabitacion: true,
      numero: true,
      precio: true,
      estado: true,
    },
  },
  promocion: {
    select: {
      idPromocion: true,
      nombre: true,
      descuento: true,
    },
  },
};

function validarFechas(fechaEntrada, fechaSalida) {
  if (fechaSalida <= fechaEntrada) {
    throw new ValidationError(
      "La fecha de salida debe ser posterior a la fecha de entrada",
    );
  }
}

async function listar(req, res) {
  const reservas = await prisma.reserva.findMany({
    select: camposReserva,
    orderBy: { idReserva: "asc" },
  });

  res.json(reservas);
}

async function obtener(req, res) {
  const id = idParametro(req.params.id);
  const reserva = await prisma.reserva.findUnique({
    where: { idReserva: id },
    select: camposReserva,
  });

  if (!reserva) {
    return res.status(404).json({ error: "Reserva no encontrada" });
  }

  res.json(reserva);
}

async function crear(req, res) {
  const datos = cuerpo(req.body);
  const fechaEntrada = fecha(datos.fechaEntrada, "fechaEntrada");
  const fechaSalida = fecha(datos.fechaSalida, "fechaSalida");
  validarFechas(fechaEntrada, fechaSalida);

  const reserva = await prisma.reserva.create({
    data: {
      idCliente: enteroPositivo(datos.idCliente, "idCliente"),
      idHabitacion: enteroPositivo(datos.idHabitacion, "idHabitacion"),
      idPromocion:
        datos.idPromocion === undefined || datos.idPromocion === null
          ? null
          : enteroPositivo(datos.idPromocion, "idPromocion"),
      fechaEntrada,
      fechaSalida,
      cantidadPersonas: enteroPositivo(datos.cantidadPersonas, "cantidadPersonas"),
      total: decimalPositivo(datos.total, "total"),
      estado: texto(datos.estado, "estado"),
    },
    select: camposReserva,
  });

  res.status(201).json(reserva);
}

async function actualizar(req, res) {
  const id = idParametro(req.params.id);
  const datos = cuerpo(req.body);
  const cambios = {};

  if (datos.idCliente !== undefined) {
    cambios.idCliente = enteroPositivo(datos.idCliente, "idCliente");
  }
  if (datos.idHabitacion !== undefined) {
    cambios.idHabitacion = enteroPositivo(datos.idHabitacion, "idHabitacion");
  }
  if (datos.idPromocion !== undefined) {
    cambios.idPromocion =
      datos.idPromocion === null
        ? null
        : enteroPositivo(datos.idPromocion, "idPromocion");
  }
  if (datos.cantidadPersonas !== undefined) {
    cambios.cantidadPersonas = enteroPositivo(
      datos.cantidadPersonas,
      "cantidadPersonas",
    );
  }
  if (datos.total !== undefined) {
    cambios.total = decimalPositivo(datos.total, "total");
  }
  if (datos.estado !== undefined) {
    cambios.estado = texto(datos.estado, "estado");
  }

  if (datos.fechaEntrada !== undefined || datos.fechaSalida !== undefined) {
    const reservaActual = await prisma.reserva.findUnique({
      where: { idReserva: id },
      select: { fechaEntrada: true, fechaSalida: true },
    });

    if (!reservaActual) {
      return res.status(404).json({ error: "Reserva no encontrada" });
    }

    const fechaEntrada =
      datos.fechaEntrada !== undefined
        ? fecha(datos.fechaEntrada, "fechaEntrada")
        : reservaActual.fechaEntrada;
    const fechaSalida =
      datos.fechaSalida !== undefined
        ? fecha(datos.fechaSalida, "fechaSalida")
        : reservaActual.fechaSalida;

    validarFechas(fechaEntrada, fechaSalida);

    if (datos.fechaEntrada !== undefined) cambios.fechaEntrada = fechaEntrada;
    if (datos.fechaSalida !== undefined) cambios.fechaSalida = fechaSalida;
  }

  if (Object.keys(cambios).length === 0) {
    throw new ValidationError("Debe enviar al menos un campo para actualizar");
  }

  const reserva = await prisma.reserva.update({
    where: { idReserva: id },
    data: cambios,
    select: camposReserva,
  });

  res.json(reserva);
}

async function eliminar(req, res) {
  const id = idParametro(req.params.id);

  const reserva = await prisma.reserva.delete({
    where: { idReserva: id },
    select: camposReserva,
  });

  res.json({
    mensaje: "Reserva eliminada correctamente",
    reserva,
  });
}

module.exports = { listar, obtener, crear, actualizar, eliminar };
