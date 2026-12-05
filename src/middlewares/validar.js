// Middleware genérico para validar el cuerpo de una petición con Zod.
// Uso: router.post("/", validar(clienteSchema), controller.crear);
module.exports = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      error: "Datos inválidos",
      detalles: result.error.issues.map((i) => ({
        campo: i.path.join("."),
        mensaje: i.message,
      })),
    });
  }

  // Reemplaza el body original por los datos ya validados y transformados
  // (por ejemplo, textos con trim o campos opcionales).
  req.body = result.data;
  next();
};
