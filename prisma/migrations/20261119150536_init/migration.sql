-- CreateTable
CREATE TABLE "Usuario" (
    "idUsuario" SERIAL NOT NULL,
    "nombreUsuario" TEXT NOT NULL,
    "correo" TEXT NOT NULL,
    "contrasena" TEXT NOT NULL,
    "rol" TEXT NOT NULL,
    "estado" TEXT NOT NULL,
    "fechaRegistro" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Usuario_pkey" PRIMARY KEY ("idUsuario")
);

-- CreateTable
CREATE TABLE "Cliente" (
    "idCliente" SERIAL NOT NULL,
    "idUsuario" INTEGER NOT NULL,
    "nombres" TEXT NOT NULL,
    "apellidos" TEXT NOT NULL,
    "dni" TEXT NOT NULL,
    "telefono" TEXT NOT NULL,
    "direccion" TEXT,

    CONSTRAINT "Cliente_pkey" PRIMARY KEY ("idCliente")
);

-- CreateTable
CREATE TABLE "TipoHabitacion" (
    "idTipo" SERIAL NOT NULL,
    "nombreTipo" TEXT NOT NULL,
    "descripcion" TEXT,
    "capacidadMaxima" INTEGER NOT NULL,

    CONSTRAINT "TipoHabitacion_pkey" PRIMARY KEY ("idTipo")
);

-- CreateTable
CREATE TABLE "Habitacion" (
    "idHabitacion" SERIAL NOT NULL,
    "idTipo" INTEGER NOT NULL,
    "numero" TEXT NOT NULL,
    "descripcion" TEXT,
    "precio" DECIMAL(10,2) NOT NULL,
    "capacidad" INTEGER NOT NULL,
    "imagen" TEXT,
    "estado" TEXT NOT NULL,

    CONSTRAINT "Habitacion_pkey" PRIMARY KEY ("idHabitacion")
);

-- CreateTable
CREATE TABLE "Reserva" (
    "idReserva" SERIAL NOT NULL,
    "idCliente" INTEGER NOT NULL,
    "idHabitacion" INTEGER NOT NULL,
    "idPromocion" INTEGER,
    "fechaReserva" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "fechaEntrada" TIMESTAMP(3) NOT NULL,
    "fechaSalida" TIMESTAMP(3) NOT NULL,
    "cantidadPersonas" INTEGER NOT NULL,
    "total" DECIMAL(10,2) NOT NULL,
    "estado" TEXT NOT NULL,

    CONSTRAINT "Reserva_pkey" PRIMARY KEY ("idReserva")
);

-- CreateTable
CREATE TABLE "Pago" (
    "idPago" SERIAL NOT NULL,
    "idReserva" INTEGER NOT NULL,
    "monto" DECIMAL(10,2) NOT NULL,
    "metodoPago" TEXT NOT NULL,
    "fechaPago" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "estado" TEXT NOT NULL,
    "comprobante" TEXT,

    CONSTRAINT "Pago_pkey" PRIMARY KEY ("idPago")
);

-- CreateTable
CREATE TABLE "ServicioAdicional" (
    "idServicio" SERIAL NOT NULL,
    "nombreServicio" TEXT NOT NULL,
    "categoria" TEXT NOT NULL,
    "descripcion" TEXT,
    "precio" DECIMAL(10,2) NOT NULL,
    "estado" TEXT NOT NULL,

    CONSTRAINT "ServicioAdicional_pkey" PRIMARY KEY ("idServicio")
);

-- CreateTable
CREATE TABLE "ReservaServicio" (
    "idReservaServicio" SERIAL NOT NULL,
    "idReserva" INTEGER NOT NULL,
    "idServicio" INTEGER NOT NULL,
    "cantidad" INTEGER NOT NULL,
    "subtotal" DECIMAL(10,2) NOT NULL,

    CONSTRAINT "ReservaServicio_pkey" PRIMARY KEY ("idReservaServicio")
);

-- CreateTable
CREATE TABLE "Promocion" (
    "idPromocion" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "descripcion" TEXT,
    "descuento" DECIMAL(5,2) NOT NULL,
    "fechaInicio" TIMESTAMP(3) NOT NULL,
    "fechaFin" TIMESTAMP(3) NOT NULL,
    "estado" TEXT NOT NULL,

    CONSTRAINT "Promocion_pkey" PRIMARY KEY ("idPromocion")
);

-- CreateTable
CREATE TABLE "Opinion" (
    "idOpinion" SERIAL NOT NULL,
    "idCliente" INTEGER NOT NULL,
    "idReserva" INTEGER NOT NULL,
    "calificacion" INTEGER NOT NULL,
    "comentario" TEXT,
    "fechaOpinion" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Opinion_pkey" PRIMARY KEY ("idOpinion")
);

-- CreateTable
CREATE TABLE "Reclamo" (
    "idReclamo" SERIAL NOT NULL,
    "idCliente" INTEGER NOT NULL,
    "asunto" TEXT NOT NULL,
    "descripcion" TEXT NOT NULL,
    "fechaReclamo" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "estado" TEXT NOT NULL,

    CONSTRAINT "Reclamo_pkey" PRIMARY KEY ("idReclamo")
);

-- CreateTable
CREATE TABLE "ObjetoPerdido" (
    "idObjeto" SERIAL NOT NULL,
    "idCliente" INTEGER,
    "descripcion" TEXT NOT NULL,
    "fechaReporte" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lugarEncontrado" TEXT NOT NULL,
    "estado" TEXT NOT NULL,

    CONSTRAINT "ObjetoPerdido_pkey" PRIMARY KEY ("idObjeto")
);

-- CreateTable
CREATE TABLE "Notificacion" (
    "idNotificacion" SERIAL NOT NULL,
    "idUsuario" INTEGER NOT NULL,
    "titulo" TEXT NOT NULL,
    "mensaje" TEXT NOT NULL,
    "fechaEnvio" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "estado" TEXT NOT NULL,

    CONSTRAINT "Notificacion_pkey" PRIMARY KEY ("idNotificacion")
);

-- CreateIndex
CREATE UNIQUE INDEX "Usuario_correo_key" ON "Usuario"("correo");

-- CreateIndex
CREATE UNIQUE INDEX "Cliente_idUsuario_key" ON "Cliente"("idUsuario");

-- CreateIndex
CREATE UNIQUE INDEX "Cliente_dni_key" ON "Cliente"("dni");

-- CreateIndex
CREATE UNIQUE INDEX "Habitacion_numero_key" ON "Habitacion"("numero");

-- CreateIndex
CREATE UNIQUE INDEX "ReservaServicio_idReserva_idServicio_key" ON "ReservaServicio"("idReserva", "idServicio");

-- AddForeignKey
ALTER TABLE "Cliente" ADD CONSTRAINT "Cliente_idUsuario_fkey" FOREIGN KEY ("idUsuario") REFERENCES "Usuario"("idUsuario") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Habitacion" ADD CONSTRAINT "Habitacion_idTipo_fkey" FOREIGN KEY ("idTipo") REFERENCES "TipoHabitacion"("idTipo") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Reserva" ADD CONSTRAINT "Reserva_idCliente_fkey" FOREIGN KEY ("idCliente") REFERENCES "Cliente"("idCliente") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Reserva" ADD CONSTRAINT "Reserva_idHabitacion_fkey" FOREIGN KEY ("idHabitacion") REFERENCES "Habitacion"("idHabitacion") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Reserva" ADD CONSTRAINT "Reserva_idPromocion_fkey" FOREIGN KEY ("idPromocion") REFERENCES "Promocion"("idPromocion") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Pago" ADD CONSTRAINT "Pago_idReserva_fkey" FOREIGN KEY ("idReserva") REFERENCES "Reserva"("idReserva") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ReservaServicio" ADD CONSTRAINT "ReservaServicio_idReserva_fkey" FOREIGN KEY ("idReserva") REFERENCES "Reserva"("idReserva") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ReservaServicio" ADD CONSTRAINT "ReservaServicio_idServicio_fkey" FOREIGN KEY ("idServicio") REFERENCES "ServicioAdicional"("idServicio") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Opinion" ADD CONSTRAINT "Opinion_idCliente_fkey" FOREIGN KEY ("idCliente") REFERENCES "Cliente"("idCliente") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Opinion" ADD CONSTRAINT "Opinion_idReserva_fkey" FOREIGN KEY ("idReserva") REFERENCES "Reserva"("idReserva") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Reclamo" ADD CONSTRAINT "Reclamo_idCliente_fkey" FOREIGN KEY ("idCliente") REFERENCES "Cliente"("idCliente") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ObjetoPerdido" ADD CONSTRAINT "ObjetoPerdido_idCliente_fkey" FOREIGN KEY ("idCliente") REFERENCES "Cliente"("idCliente") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Notificacion" ADD CONSTRAINT "Notificacion_idUsuario_fkey" FOREIGN KEY ("idUsuario") REFERENCES "Usuario"("idUsuario") ON DELETE RESTRICT ON UPDATE CASCADE;
