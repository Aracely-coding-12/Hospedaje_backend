const { Router } = require("express");

const router = Router();

router.use("/auth", require("./auth.routes"));
router.use("/usuarios", require("./usuario.routes"));
router.use("/clientes", require("./cliente.routes"));
router.use("/habitaciones", require("./habitacion.routes"));
router.use("/reservas", require("./reserva.routes"));
router.use("/pagos", require("./pago.routes"));

module.exports = router;
