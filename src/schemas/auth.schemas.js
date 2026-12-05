const { z } = require("zod");

const registroSchema = z.object({
  nombreUsuario: z.string().trim().min(3, "Mínimo 3 caracteres"),
  correo: z.string().trim().toLowerCase().email("Correo inválido"),
  contrasena: z.string().min(8, "Mínimo 8 caracteres"),
});

const loginSchema = z.object({
  correo: z.string().trim().toLowerCase().email("Correo inválido"),
  contrasena: z.string().min(1, "Ingresa tu contraseña"),
});

module.exports = { registroSchema, loginSchema };
