const { Router } = require("express");
const controller = require("../controllers/cliente.controller");
const validar = require("../middlewares/validar");
const {
  clienteSchema,
  clienteActualizarSchema,
} = require("../schemas/cliente.schema");

const router = Router();

router.get("/", controller.listar);
router.get("/:id", controller.obtener);
router.post("/", validar(clienteSchema), controller.crear);
router.put("/:id", validar(clienteActualizarSchema), controller.actualizar);
router.delete("/:id", controller.eliminar);

module.exports = router;
