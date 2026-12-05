const bcrypt = require("bcryptjs");
const prisma = require("../lib/prisma");

const camposPublicos = {
  idUsuario: true,
  nombreUsuario: true,
  correo: true,
  rol: true,
  estado: true,
  fechaRegistro: true,
};

exports.registrar = async (req, res, next) => {
  try {
    const { nombreUsuario, correo, contrasena } = req.body;
    const hash = await bcrypt.hash(contrasena, 10);

    const usuario = await prisma.usuario.create({
      data: {
        nombreUsuario,
        correo,
        contrasena: hash,
        rol: "Cliente",
        estado: "Activo",
      },
      select: camposPublicos,
    });

    res.status(201).json(usuario);
  } catch (err) {
    if (err.code === "P2002") {
      return res.status(409).json({ error: "El correo ya está registrado" });
    }
    next(err);
  }
};

exports.perfil = async (req, res, next) => {
  try {
    const usuario = await prisma.usuario.findUnique({
      where: { idUsuario: req.usuario.idUsuario },
      select: camposPublicos,
    });

    if (!usuario) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    res.json(usuario);
  } catch (err) {
    next(err);
  }
};
