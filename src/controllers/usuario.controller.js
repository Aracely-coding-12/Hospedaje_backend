const prisma = require("../lib/prisma");
const {
  cuerpo,
  texto,
  idParametro,
  ValidationError,
} = require("../lib/validation");

const camposPublicos = {
  idUsuario: true,
  nombreUsuario: true,
  correo: true,
  rol: true,
  estado: true,
  fechaRegistro: true,
};

async function listar(req, res) {
  const usuarios = await prisma.usuario.findMany({
    select: camposPublicos,
    orderBy: { idUsuario: "asc" },
  });

  res.json(usuarios);
}

async function obtener(req, res) {
  const id = idParametro(req.params.id);
  const usuario = await prisma.usuario.findUnique({
    where: { idUsuario: id },
    select: camposPublicos,
  });

  if (!usuario) {
    return res.status(404).json({ error: "Usuario no encontrado" });
  }

  res.json(usuario);
}

async function crear(req, res) {
  const datos = cuerpo(req.body);

  const usuario = await prisma.usuario.create({
    data: {
      nombreUsuario: texto(datos.nombreUsuario, "nombreUsuario"),
      correo: texto(datos.correo, "correo").toLowerCase(),
      contrasena: texto(datos.contrasena, "contrasena"),
      rol: texto(datos.rol, "rol"),
      estado: texto(datos.estado, "estado"),
    },
    select: camposPublicos,
  });

  res.status(201).json(usuario);
}

async function actualizar(req, res) {
  const id = idParametro(req.params.id);
  const datos = cuerpo(req.body);
  const cambios = {};

  if (datos.nombreUsuario !== undefined) {
    cambios.nombreUsuario = texto(datos.nombreUsuario, "nombreUsuario");
  }
  if (datos.correo !== undefined) {
    cambios.correo = texto(datos.correo, "correo").toLowerCase();
  }
  if (datos.contrasena !== undefined) {
    cambios.contrasena = texto(datos.contrasena, "contrasena");
  }
  if (datos.rol !== undefined) {
    cambios.rol = texto(datos.rol, "rol");
  }
  if (datos.estado !== undefined) {
    cambios.estado = texto(datos.estado, "estado");
  }

  if (Object.keys(cambios).length === 0) {
    throw new ValidationError("Debe enviar al menos un campo para actualizar");
  }

  const usuario = await prisma.usuario.update({
    where: { idUsuario: id },
    data: cambios,
    select: camposPublicos,
  });

  res.json(usuario);
}

async function eliminar(req, res) {
  const id = idParametro(req.params.id);

  const usuario = await prisma.usuario.delete({
    where: { idUsuario: id },
    select: camposPublicos,
  });

  res.json({
    mensaje: "Usuario eliminado correctamente",
    usuario,
  });
}

module.exports = { listar, obtener, crear, actualizar, eliminar };
