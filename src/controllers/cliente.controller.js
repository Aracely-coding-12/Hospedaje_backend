const prisma = require("../lib/prisma");
const {
  cuerpo,
  texto,
  textoOpcional,
  enteroPositivo,
  idParametro,
  ValidationError,
} = require("../lib/validation");

const camposCliente = {
  idCliente: true,
  idUsuario: true,
  nombres: true,
  apellidos: true,
  dni: true,
  telefono: true,
  direccion: true,
  usuario: {
    select: {
      idUsuario: true,
      nombreUsuario: true,
      correo: true,
      estado: true,
    },
  },
};

async function listar(req, res) {
  const clientes = await prisma.cliente.findMany({
    select: camposCliente,
    orderBy: { idCliente: "asc" },
  });

  res.json(clientes);
}

async function obtener(req, res) {
  const id = idParametro(req.params.id);
  const cliente = await prisma.cliente.findUnique({
    where: { idCliente: id },
    select: camposCliente,
  });

  if (!cliente) {
    return res.status(404).json({ error: "Cliente no encontrado" });
  }

  res.json(cliente);
}

async function crear(req, res) {
  const datos = cuerpo(req.body);

  const cliente = await prisma.cliente.create({
    data: {
      idUsuario: enteroPositivo(datos.idUsuario, "idUsuario"),
      nombres: texto(datos.nombres, "nombres"),
      apellidos: texto(datos.apellidos, "apellidos"),
      dni: texto(datos.dni, "dni"),
      telefono: texto(datos.telefono, "telefono"),
      direccion: textoOpcional(datos.direccion, "direccion"),
    },
    select: camposCliente,
  });

  res.status(201).json(cliente);
}

async function actualizar(req, res) {
  const id = idParametro(req.params.id);
  const datos = cuerpo(req.body);
  const cambios = {};

  if (datos.idUsuario !== undefined) {
    cambios.idUsuario = enteroPositivo(datos.idUsuario, "idUsuario");
  }
  if (datos.nombres !== undefined) {
    cambios.nombres = texto(datos.nombres, "nombres");
  }
  if (datos.apellidos !== undefined) {
    cambios.apellidos = texto(datos.apellidos, "apellidos");
  }
  if (datos.dni !== undefined) {
    cambios.dni = texto(datos.dni, "dni");
  }
  if (datos.telefono !== undefined) {
    cambios.telefono = texto(datos.telefono, "telefono");
  }
  if (datos.direccion !== undefined) {
    cambios.direccion = textoOpcional(datos.direccion, "direccion");
  }

  if (Object.keys(cambios).length === 0) {
    throw new ValidationError("Debe enviar al menos un campo para actualizar");
  }

  const cliente = await prisma.cliente.update({
    where: { idCliente: id },
    data: cambios,
    select: camposCliente,
  });

  res.json(cliente);
}

async function eliminar(req, res) {
  const id = idParametro(req.params.id);

  const cliente = await prisma.cliente.delete({
    where: { idCliente: id },
    select: camposCliente,
  });

  res.json({
    mensaje: "Cliente eliminado correctamente",
    cliente,
  });
}

module.exports = { listar, obtener, crear, actualizar, eliminar };
