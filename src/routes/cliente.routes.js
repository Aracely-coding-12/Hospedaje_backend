const { Router } = require("express");
const controller = require("../controllers/cliente.controller");
const auth = require("../middlewares/auth");
const validar = require("../middlewares/validar");
const {
  clienteSchema,
  clienteActualizarSchema,
} = require("../schemas/cliente.schema");

const router = Router();

router.get("/", controller.listar);
router.get("/:id", controller.obtener);
router.post("/", auth, validar(clienteSchema), controller.crear);
router.put("/:id", auth, validar(clienteActualizarSchema), controller.actualizar);
router.patch("/:id", auth, validar(clienteActualizarSchema), controller.actualizar);
router.delete("/:id", auth, controller.eliminar);

module.exports = router;
