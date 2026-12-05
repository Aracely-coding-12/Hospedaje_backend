const { z } = require("zod");
 
const registroSchema = z.object({
  nombre: z.string().trim().min(3, "Mínimo 3 caracteres"),
  email: z.string().trim().toLowerCase().email("Email inválido"),
  password: z.string().min(8, "Mínimo 8 caracteres"),
});
 
const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email("Email inválido"),
  password: z.string().min(1, "Ingresa tu contraseña"),
});
 
module.exports = { registroSchema, loginSchema };
