const { z } = require("zod");

// Esquema para crear un cliente (POST /api/clientes).
// Los campos coinciden con el modelo Cliente de Prisma.
const clienteSchema = z.object({
  idUsuario: z.number().int().positive("Debe ser mayor a 0"),
  nombres: z.string().trim().min(3, "Mínimo 3 caracteres"),
  apellidos: z.string().trim().min(3, "Mínimo 3 caracteres"),
  dni: z.string().trim().min(8, "Mínimo 8 caracteres"),
  telefono: z.string().trim().min(6, "Mínimo 6 caracteres"),
  direccion: z.string().trim().nullable().optional(),
});

// Esquema para actualizar un cliente (PUT /api/clientes/:id).
// Todos los campos pasan a ser opcionales, igual que en el controlador.
const clienteActualizarSchema = clienteSchema.partial();

module.exports = { clienteSchema, clienteActualizarSchema };
