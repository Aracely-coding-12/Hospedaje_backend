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

const camposPago = {
  idPago: true,
  idReserva: true,
  monto: true,
  metodoPago: true,
  fechaPago: true,
  estado: true,
  comprobante: true,
  reserva: {
    select: {
      idReserva: true,
      idCliente: true,
      idHabitacion: true,
      total: true,
      estado: true,
    },
  },
};

async function listar(req, res) {
  const pagos = await prisma.pago.findMany({
    select: camposPago,
    orderBy: { idPago: "asc" },
  });

  res.json(pagos);
}

async function obtener(req, res) {
  const id = idParametro(req.params.id);
  const pago = await prisma.pago.findUnique({
    where: { idPago: id },
    select: camposPago,
  });

  if (!pago) {
    return res.status(404).json({ error: "Pago no encontrado" });
  }

  res.json(pago);
}

async function crear(req, res) {
  const datos = cuerpo(req.body);

  const pago = await prisma.pago.create({
    data: {
      idReserva: enteroPositivo(datos.idReserva, "idReserva"),
      monto: decimalPositivo(datos.monto, "monto"),
      metodoPago: texto(datos.metodoPago, "metodoPago"),
      estado: texto(datos.estado, "estado"),
      comprobante: textoOpcional(datos.comprobante, "comprobante"),
    },
    select: camposPago,
  });

  res.status(201).json(pago);
}

async function actualizar(req, res) {
  const id = idParametro(req.params.id);
  const datos = cuerpo(req.body);
  const cambios = {};

  if (datos.idReserva !== undefined) {
    cambios.idReserva = enteroPositivo(datos.idReserva, "idReserva");
  }
  if (datos.monto !== undefined) {
    cambios.monto = decimalPositivo(datos.monto, "monto");
  }
  if (datos.metodoPago !== undefined) {
    cambios.metodoPago = texto(datos.metodoPago, "metodoPago");
  }
  if (datos.estado !== undefined) {
    cambios.estado = texto(datos.estado, "estado");
  }
  if (datos.comprobante !== undefined) {
    cambios.comprobante = textoOpcional(datos.comprobante, "comprobante");
  }

  if (Object.keys(cambios).length === 0) {
    throw new ValidationError("Debe enviar al menos un campo para actualizar");
  }

  const pago = await prisma.pago.update({
    where: { idPago: id },
    data: cambios,
    select: camposPago,
  });

  res.json(pago);
}

async function eliminar(req, res) {
  const id = idParametro(req.params.id);

  const pago = await prisma.pago.delete({
    where: { idPago: id },
    select: camposPago,
  });

  res.json({
    mensaje: "Pago eliminado correctamente",
    pago,
  });
}

module.exports = { listar, obtener, crear, actualizar, eliminar };
