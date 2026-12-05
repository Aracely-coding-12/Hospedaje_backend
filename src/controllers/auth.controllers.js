const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const prisma = require("../lib/prisma");
 
exports.registrar = async (req, res, next) => {
  try {
    const hash = await bcrypt.hash(req.body.password, 10);
    const usuario = await prisma.usuario.create({
      data: { ...req.body, password: hash },
    });
    const { password, ...datos } = usuario;
    res.status(201).json(datos);
  } catch (err) {
    if (err.code === "P2002") {
      return res.status(409).json({ error: "El email ya está registrado" });
    }
    next(err);
  }
};
