require("dotenv/config");
const prisma = require("./src/lib/prisma");

async function main() {
    await prisma.$transaction(
        async (tx) => {
            // Limpia las tablas respetando el orden de las claves foráneas
            // para poder ejecutar el seed varias veces sin duplicar datos.
            await tx.pago.deleteMany();
            await tx.reservaServicio.deleteMany();
            await tx.reserva.deleteMany();
            await tx.notificacion.deleteMany();
            await tx.cliente.deleteMany();
            await tx.habitacion.deleteMany();
            await tx.tipoHabitacion.deleteMany();
            await tx.promocion.deleteMany();
            await tx.servicioAdicional.deleteMany();
            await tx.usuario.deleteMany();

            // Usuarios
            const admin = await tx.usuario.create({
                data: {
                    nombreUsuario: "admin",
                    correo: "admin@hotel.com",
                    contrasena: "Admin123*",
                    rol: "Administrador",
                    estado: "Activo",
                },
            });

            const recepcionista = await tx.usuario.create({
                data: {
                    nombreUsuario: "recepcion",
                    correo: "recepcion@hotel.com",
                    contrasena: "Recepcion123*",
                    rol: "Recepcionista",
                    estado: "Activo",
                },
            });

            const usuarioJuan = await tx.usuario.create({
                data: {
                    nombreUsuario: "juan.perez",
                    correo: "juan.perez@example.com",
                    contrasena: "Cliente123*",
                    rol: "Cliente",
                    estado: "Activo",
                },
            });

            const usuarioMaria = await tx.usuario.create({
                data: {
                    nombreUsuario: "maria.lopez",
                    correo: "maria.lopez@example.com",
                    contrasena: "Cliente123*",
                    rol: "Cliente",
                    estado: "Activo",
                },
            });

            const usuarioCarlos = await tx.usuario.create({
                data: {
                    nombreUsuario: "carlos.ramirez",
                    correo: "carlos.ramirez@example.com",
                    contrasena: "Cliente123*",
                    rol: "Cliente",
                    estado: "Activo",
                },
            });

            // Clientes
            const clienteJuan = await tx.cliente.create({
                data: {
                    idUsuario: usuarioJuan.idUsuario,
                    nombres: "Juan Carlos",
                    apellidos: "Pérez Gómez",
                    dni: "12345678",
                    telefono: "987654321",
                    direccion: "Av. Los Álamos 123",
                },
            });

            const clienteMaria = await tx.cliente.create({
                data: {
                    idUsuario: usuarioMaria.idUsuario,
                    nombres: "María Fernanda",
                    apellidos: "López Torres",
                    dni: "87654321",
                    telefono: "912345678",
                    direccion: "Calle Las Flores 456",
                },
            });

            await tx.cliente.create({
                data: {
                    idUsuario: usuarioCarlos.idUsuario,
                    nombres: "Carlos Alberto",
                    apellidos: "Ramírez Díaz",
                    dni: "45678912",
                    telefono: "998877665",
                    direccion: "Jr. Los Pinos 789",
                },
            });

            // Tipos de habitación
            const tipoIndividual = await tx.tipoHabitacion.create({
                data: {
                    nombreTipo: "Individual",
                    descripcion: "Habitación con cama de una plaza",
                    capacidadMaxima: 1,
                },
            });

            const tipoDoble = await tx.tipoHabitacion.create({
                data: {
                    nombreTipo: "Doble",
                    descripcion: "Habitación con dos camas de una plaza",
                    capacidadMaxima: 2,
                },
            });

            const tipoMatrimonial = await tx.tipoHabitacion.create({
                data: {
                    nombreTipo: "Matrimonial",
                    descripcion: "Habitación con cama de dos plazas",
                    capacidadMaxima: 2,
                },
            });

            const tipoSuite = await tx.tipoHabitacion.create({
                data: {
                    nombreTipo: "Suite",
                    descripcion: "Suite amplia con sala de estar",
                    capacidadMaxima: 4,
                },
            });

            const tipoFamiliar = await tx.tipoHabitacion.create({
                data: {
                    nombreTipo: "Familiar",
                    descripcion: "Habitación amplia para familias",
                    capacidadMaxima: 5,
                },
            });

            // Habitaciones
            await tx.habitacion.create({
                data: {
                    idTipo: tipoIndividual.idTipo,
                    numero: "101",
                    descripcion: "Habitación individual con vista al jardín",
                    precio: 80.0,
                    capacidad: 1,
                    imagen: "https://images.example.com/habitaciones/101.jpg",
                    estado: "Disponible",
                },
            });

            const habitacion102 = await tx.habitacion.create({
                data: {
                    idTipo: tipoDoble.idTipo,
                    numero: "102",
                    descripcion: "Habitación doble con balcón",
                    precio: 120.0,
                    capacidad: 2,
                    imagen: "https://images.example.com/habitaciones/102.jpg",
                    estado: "Disponible",
                },
            });

            const habitacion103 = await tx.habitacion.create({
                data: {
                    idTipo: tipoMatrimonial.idTipo,
                    numero: "103",
                    descripcion: "Habitación matrimonial con vista a la ciudad",
                    precio: 150.0,
                    capacidad: 2,
                    imagen: "https://images.example.com/habitaciones/103.jpg",
                    estado: "Ocupada",
                },
            });

            const habitacion104 = await tx.habitacion.create({
                data: {
                    idTipo: tipoSuite.idTipo,
                    numero: "104",
                    descripcion: "Suite con sala de estar y jacuzzi",
                    precio: 250.0,
                    capacidad: 4,
                    imagen: "https://images.example.com/habitaciones/104.jpg",
                    estado: "Disponible",
                },
            });

            await tx.habitacion.create({
                data: {
                    idTipo: tipoFamiliar.idTipo,
                    numero: "105",
                    descripcion: "Habitación familiar con dos ambientes",
                    precio: 220.0,
                    capacidad: 5,
                    imagen: "https://images.example.com/habitaciones/105.jpg",
                    estado: "Mantenimiento",
                },
            });

            // Promociones
            const promo1 = await tx.promocion.create({
                data: {
                    nombre: "Descuento de temporada",
                    descripcion: "10% de descuento en estadías de 3 noches o más",
                    descuento: 10.0,
                    fechaInicio: new Date("2026-11-01T00:00:00"),
                    fechaFin: new Date("2026-12-31T23:59:59"),
                    estado: "Activa",
                },
            });

            const promo2 = await tx.promocion.create({
                data: {
                    nombre: "Escapada de fin de semana",
                    descripcion: "15% de descuento para reservas de fin de semana",
                    descuento: 15.0,
                    fechaInicio: new Date("2026-11-15T00:00:00"),
                    fechaFin: new Date("2026-12-15T23:59:59"),
                    estado: "Activa",
                },
            });

            await tx.promocion.create({
                data: {
                    nombre: "Aniversario del hotel",
                    descripcion: "20% de descuento por el aniversario del hotel",
                    descuento: 20.0,
                    fechaInicio: new Date("2025-11-01T00:00:00"),
                    fechaFin: new Date("2025-11-30T23:59:59"),
                    estado: "Vencida",
                },
            });

            // Servicios adicionales
            const servicioDesayuno = await tx.servicioAdicional.create({
                data: {
                    nombreServicio: "Desayuno buffet",
                    categoria: "Alimentación",
                    descripcion: "Desayuno completo servido en el restaurante",
                    precio: 25.0,
                    estado: "Activo",
                },
            });

            const servicioSpa = await tx.servicioAdicional.create({
                data: {
                    nombreServicio: "Spa y masajes",
                    categoria: "Bienestar",
                    descripcion: "Sesión de masaje relajante de 60 minutos",
                    precio: 60.0,
                    estado: "Activo",
                },
            });

            const servicioTransporte = await tx.servicioAdicional.create({
                data: {
                    nombreServicio: "Transporte al aeropuerto",
                    categoria: "Transporte",
                    descripcion: "Traslado privado desde o hacia el aeropuerto",
                    precio: 45.0,
                    estado: "Activo",
                },
            });

            const servicioLavanderia = await tx.servicioAdicional.create({
                data: {
                    nombreServicio: "Servicio de lavandería",
                    categoria: "Lavandería",
                    descripcion: "Lavado y planchado de prendas",
                    precio: 30.0,
                    estado: "Activo",
                },
            });

            await tx.servicioAdicional.create({
                data: {
                    nombreServicio: "Estacionamiento privado",
                    categoria: "Estacionamiento",
                    descripcion: "Espacio de estacionamiento por noche",
                    precio: 15.0,
                    estado: "Inactivo",
                },
            });

            // Reservas
            const reserva1 = await tx.reserva.create({
                data: {
                    idCliente: clienteJuan.idCliente,
                    idHabitacion: habitacion103.idHabitacion,
                    idPromocion: promo1.idPromocion,
                    fechaReserva: new Date("2026-11-10T10:00:00"),
                    fechaEntrada: new Date("2026-11-20T15:00:00"),
                    fechaSalida: new Date("2026-11-23T12:00:00"),
                    cantidadPersonas: 2,
                    total: 515.0,
                    estado: "Confirmada",
                },
            });

            const reserva2 = await tx.reserva.create({
                data: {
                    idCliente: clienteMaria.idCliente,
                    idHabitacion: habitacion102.idHabitacion,
                    idPromocion: promo2.idPromocion,
                    fechaReserva: new Date("2026-11-15T16:30:00"),
                    fechaEntrada: new Date("2026-11-25T15:00:00"),
                    fechaSalida: new Date("2026-11-28T12:00:00"),
                    cantidadPersonas: 2,
                    total: 351.0,
                    estado: "Pendiente",
                },
            });

            const reserva3 = await tx.reserva.create({
                data: {
                    idCliente: clienteJuan.idCliente,
                    idHabitacion: habitacion104.idHabitacion,
                    idPromocion: null,
                    fechaReserva: new Date("2026-09-20T09:00:00"),
                    fechaEntrada: new Date("2026-10-01T15:00:00"),
                    fechaSalida: new Date("2026-10-03T12:00:00"),
                    cantidadPersonas: 3,
                    total: 605.0,
                    estado: "Finalizada",
                },
            });

            // Pagos
            await tx.pago.createMany({
                data: [
                    {
                        idReserva: reserva1.idReserva,
                        monto: 515.0,
                        metodoPago: "Tarjeta de crédito",
                        fechaPago: new Date("2026-11-10T10:05:00"),
                        estado: "Completado",
                        comprobante: "COMP-2026-001",
                    },
                    {
                        idReserva: reserva2.idReserva,
                        monto: 100.0,
                        metodoPago: "Transferencia bancaria",
                        fechaPago: new Date("2026-11-15T16:45:00"),
                        estado: "Pendiente",
                        comprobante: null,
                    },
                    {
                        idReserva: reserva3.idReserva,
                        monto: 605.0,
                        metodoPago: "Efectivo",
                        fechaPago: new Date("2026-10-03T12:10:00"),
                        estado: "Completado",
                        comprobante: "COMP-2026-002",
                    },
                ],
            });

            // Servicios contratados por reserva
            await tx.reservaServicio.createMany({
                data: [
                    {
                        idReserva: reserva1.idReserva,
                        idServicio: servicioDesayuno.idServicio,
                        cantidad: 2,
                        subtotal: 50.0,
                    },
                    {
                        idReserva: reserva1.idReserva,
                        idServicio: servicioSpa.idServicio,
                        cantidad: 1,
                        subtotal: 60.0,
                    },
                    {
                        idReserva: reserva2.idReserva,
                        idServicio: servicioTransporte.idServicio,
                        cantidad: 1,
                        subtotal: 45.0,
                    },
                    {
                        idReserva: reserva3.idReserva,
                        idServicio: servicioDesayuno.idServicio,
                        cantidad: 3,
                        subtotal: 75.0,
                    },
                    {
                        idReserva: reserva3.idReserva,
                        idServicio: servicioLavanderia.idServicio,
                        cantidad: 1,
                        subtotal: 30.0,
                    },
                ],
            });

            // Notificaciones
            await tx.notificacion.createMany({
                data: [
                    {
                        idUsuario: usuarioJuan.idUsuario,
                        titulo: "Reserva confirmada",
                        mensaje: "Tu reserva para la habitación 103 fue confirmada.",
                        fechaEnvio: new Date("2026-11-10T10:06:00"),
                        estado: "Leída",
                    },
                    {
                        idUsuario: usuarioJuan.idUsuario,
                        titulo: "Recordatorio de pago",
                        mensaje: "Tu reserva del 20 de noviembre está próxima a iniciar.",
                        fechaEnvio: new Date("2026-11-18T09:00:00"),
                        estado: "Enviada",
                    },
                    {
                        idUsuario: usuarioMaria.idUsuario,
                        titulo: "Reserva pendiente",
                        mensaje: "Tu reserva para la habitación 102 está pendiente de pago.",
                        fechaEnvio: new Date("2026-11-15T16:46:00"),
                        estado: "Enviada",
                    },
                    {
                        idUsuario: admin.idUsuario,
                        titulo: "Nueva reserva registrada",
                        mensaje: "María López registró una nueva reserva para la habitación 102.",
                        fechaEnvio: new Date("2026-11-15T16:40:00"),
                        estado: "Enviada",
                    },
                ],
            });

            return {
                usuarios: 5,
                clientes: 3,
                tiposHabitacion: 5,
                habitaciones: 5,
                promociones: 3,
                serviciosAdicionales: 5,
                reservas: 3,
                pagos: 3,
                reservaServicios: 5,
                notificaciones: 4,
                cuentas: {
                    admin: admin.correo,
                    recepcionista: recepcionista.correo,
                },
            };
        },
        { timeout: 60000 },
    ).then((resumen) => {
        console.log("Seed ejecutado correctamente:");
        console.log(`  Usuarios: ${resumen.usuarios}`);
        console.log(`  Clientes: ${resumen.clientes}`);
        console.log(`  Tipos de habitación: ${resumen.tiposHabitacion}`);
        console.log(`  Habitaciones: ${resumen.habitaciones}`);
        console.log(`  Promociones: ${resumen.promociones}`);
        console.log(`  Servicios adicionales: ${resumen.serviciosAdicionales}`);
        console.log(`  Reservas: ${resumen.reservas}`);
        console.log(`  Pagos: ${resumen.pagos}`);
        console.log(`  Reserva-Servicio: ${resumen.reservaServicios}`);
        console.log(`  Notificaciones: ${resumen.notificaciones}`);
        console.log(`  Admin: ${resumen.cuentas.admin}`);
        console.log(`  Recepcionista: ${resumen.cuentas.recepcionista}`);
    });
}

main()
.catch((e) => {console.error(e); process.exit(1);})
.finally(async () => {await prisma.$disconnect();});
