const { Router } = require("express");
const controller = require("../controllers/cliente.controller");
const validar = require("../middlewares/validar");
const {
  clienteSchema,
  clienteActualizarSchema,
} = require("../schemas/cliente.schema");

const router = Router();

router.post("/", auth, validar(clienteSchema), controller.crear);   // protegido
router.put("/:id", auth, validar(clienteActualizarSchema), controller.actualizar);
router.patch("/:id", auth, validar(clienteActualizarSchema), controller.actualizarParcial);
router.delete("/:id", auth, controller.eliminar);

module.exports = router;
