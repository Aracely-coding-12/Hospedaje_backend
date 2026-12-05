const { Router } = require("express");
const auth = require("../middlewares/auth");
const validar = require("../middlewares/validar");
const { registroSchema, loginSchema } = require("../schemas/auth.schemas");
const authController = require("../controllers/auth.controllers");
const loginController = require("../controllers/login.controllers");

const router = Router();

router.post("/register", validar(registroSchema), authController.registrar);
router.post("/login", validar(loginSchema), loginController.login);
router.get("/perfil", auth, authController.perfil);

module.exports = router;
