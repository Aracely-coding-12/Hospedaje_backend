const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const prisma = require("../lib/prisma");

exports.login = async (req, res, next) => {
  try {
    if (!process.env.JWT_SECRET) {
      return res.status(500).json({ error: "Falta configurar JWT_SECRET" });
    }

    const { correo, contrasena } = req.body;
    const usuario = await prisma.usuario.findUnique({ where: { correo } });

    if (!usuario) {
      return res.status(401).json({ error: "Credenciales inválidas" });
    }

    // Las contraseñas nuevas se guardan con bcrypt; las antiguas del seed
    // están en texto plano y se migran al primer inicio de sesión.
    const guardada = usuario.contrasena || "";
    const esHash = guardada.startsWith("$2");
    const coincide = esHash
      ? await bcrypt.compare(contrasena, guardada)
      : guardada === contrasena;

    if (!coincide) {
      return res.status(401).json({ error: "Credenciales inválidas" });
    }

    if (!esHash) {
      await prisma.usuario.update({
        where: { idUsuario: usuario.idUsuario },
        data: { contrasena: await bcrypt.hash(contrasena, 10) },
      });
    }

    const token = jwt.sign(
      { idUsuario: usuario.idUsuario, rol: usuario.rol },
      process.env.JWT_SECRET,
      { expiresIn: "2h" },
    );

    res.json({
      token,
      usuario: {
        idUsuario: usuario.idUsuario,
        nombreUsuario: usuario.nombreUsuario,
        correo: usuario.correo,
        rol: usuario.rol,
        estado: usuario.estado,
      },
    });
  } catch (err) {
    next(err);
  }
};
