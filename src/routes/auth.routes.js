router.post("/register", validar(registroSchema), ctrl.registrar);
router.post("/login", validar(loginSchema), ctrl.login);
router.get("/perfil", auth, ctrl.perfil);
