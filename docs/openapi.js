// Documentación OpenAPI de la API.
// Se genera automáticamente en Swagger UI en http://localhost:3000/api-docs

function parametroId(descripcion, ejemplo) {
  return {
    name: "id",
    in: "path",
    required: true,
    description: descripcion,
    schema: {
      type: "integer",
      minimum: 1,
    },
    example: ejemplo,
  };
}

// Para el PUT se reutilizan las propiedades del POST, pero sin campos obligatorios.
function actualizacionDe(schemaCrear) {
  return {
    type: "object",
    description: "Envíe únicamente los campos que desea actualizar.",
    properties: schemaCrear.properties,
  };
}

// Crea las rutas GET, POST, GET/{id}, PUT/{id} y DELETE/{id} de una entidad.
function rutasCrud({
  ruta,
  entidad,
  parametroId,
  resumenListar,
  resumenCrear,
  resumenObtener,
  resumenActualizar,
  resumenEliminar,
  ejemplo,
  ejemploCrear,
  ejemploActualizar,
  mensajeEliminar,
}) {
  const refEntidad = { $ref: `#/components/schemas/${entidad}` };
  const refCrear = { $ref: `#/components/schemas/${entidad}Crear` };
  const refActualizar = { $ref: `#/components/schemas/${entidad}Actualizar` };
  const claveEliminar = entidad.toLowerCase();

  return {
    [ruta]: {
      get: {
        tags: ["GET"],
        summary: resumenListar,
        responses: {
          200: {
            description: "Lista devuelta exitosamente",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: refEntidad,
                },
                example: [ejemplo],
              },
            },
          },
        },
      },
      post: {
        tags: ["POST"],
        summary: resumenCrear,
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: refCrear,
              example: ejemploCrear,
            },
          },
        },
        responses: {
          201: {
            description: "Registro creado exitosamente",
            content: {
              "application/json": {
                schema: refEntidad,
                example: ejemplo,
              },
            },
          },
          400: { $ref: "#/components/responses/SolicitudInvalida" },
          409: { $ref: "#/components/responses/Conflicto" },
        },
      },
    },
    [`${ruta}/{id}`]: {
      get: {
        tags: ["GET"],
        summary: resumenObtener,
        parameters: [{ $ref: `#/components/parameters/${parametroId}` }],
        responses: {
          200: {
            description: "Registro encontrado",
            content: {
              "application/json": {
                schema: refEntidad,
                example: ejemplo,
              },
            },
          },
          404: { $ref: "#/components/responses/NoEncontrado" },
        },
      },
      put: {
        tags: ["PUT"],
        summary: resumenActualizar,
        parameters: [{ $ref: `#/components/parameters/${parametroId}` }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: refActualizar,
              example: ejemploActualizar,
            },
          },
        },
        responses: {
          200: {
            description: "Registro actualizado exitosamente",
            content: {
              "application/json": {
                schema: refEntidad,
                example: ejemplo,
              },
            },
          },
          400: { $ref: "#/components/responses/SolicitudInvalida" },
          404: { $ref: "#/components/responses/NoEncontrado" },
          409: { $ref: "#/components/responses/Conflicto" },
        },
      },
      delete: {
        tags: ["DELETE"],
        summary: resumenEliminar,
        parameters: [{ $ref: `#/components/parameters/${parametroId}` }],
        responses: {
          200: {
            description: "Registro eliminado exitosamente",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    mensaje: { type: "string" },
                    [claveEliminar]: refEntidad,
                  },
                },
                example: {
                  mensaje: mensajeEliminar,
                  [claveEliminar]: ejemplo,
                },
              },
            },
          },
          400: { $ref: "#/components/responses/SolicitudInvalida" },
          404: { $ref: "#/components/responses/NoEncontrado" },
        },
      },
    },
  };
}

// ------------------------- Esquemas -------------------------

const usuarioCrear = {
  type: "object",
  required: ["nombreUsuario", "correo", "contrasena", "rol", "estado"],
  properties: {
    nombreUsuario: { type: "string", example: "susan" },
    correo: {
      type: "string",
      format: "email",
      example: "susan@hotel.com",
    },
    contrasena: {
      type: "string",
      format: "password",
      example: "Cliente123*",
    },
    rol: {
      type: "string",
      description: "Ejemplos: Administrador, Recepcionista, Cliente",
      example: "Cliente",
    },
    estado: {
      type: "string",
      description: "Ejemplos: Activo, Inactivo",
      example: "Activo",
    },
  },
};

const usuarioActualizar = actualizacionDe(usuarioCrear);

const clienteCrear = {
  type: "object",
  required: ["idUsuario", "nombres", "apellidos", "dni", "telefono"],
  properties: {
    idUsuario: {
      type: "integer",
      description: "ID de un usuario existente",
      example: 6,
    },
    nombres: { type: "string", example: "Susan" },
    apellidos: { type: "string", example: "Ñauinripa" },
    dni: {
      type: "string",
      description: "Documento único del cliente",
      example: "70001122",
    },
    telefono: { type: "string", example: "987111222" },
    direccion: {
      type: "string",
      nullable: true,
      example: "Av. Los Álamos 123",
    },
  },
};

const clienteActualizar = actualizacionDe(clienteCrear);

const habitacionCrear = {
  type: "object",
  required: ["idTipo", "numero", "precio", "capacidad", "estado"],
  properties: {
    idTipo: {
      type: "integer",
      description: "ID de un tipo de habitación existente",
      example: 7,
    },
    numero: {
      type: "string",
      description: "Número único de la habitación",
      example: "106",
    },
    descripcion: {
      type: "string",
      nullable: true,
      example: "Habitación doble con balcón",
    },
    precio: {
      type: "string",
      description: "Precio por noche. Los Decimal se envían como texto.",
      example: "95.00",
    },
    capacidad: { type: "integer", minimum: 1, example: 2 },
    imagen: {
      type: "string",
      nullable: true,
      example: "https://images.example.com/habitaciones/106.jpg",
    },
    estado: {
      type: "string",
      description: "Ejemplos: Disponible, Ocupada, Mantenimiento",
      example: "Disponible",
    },
  },
};

const habitacionActualizar = actualizacionDe(habitacionCrear);

const reservaCrear = {
  type: "object",
  required: [
    "idCliente",
    "idHabitacion",
    "fechaEntrada",
    "fechaSalida",
    "cantidadPersonas",
    "total",
    "estado",
  ],
  properties: {
    idCliente: {
      type: "integer",
      description: "ID de un cliente existente",
      example: 4,
    },
    idHabitacion: {
      type: "integer",
      description: "ID de una habitación existente",
      example: 6,
    },
    idPromocion: {
      type: "integer",
      nullable: true,
      description: "ID de una promoción existente (opcional)",
      example: null,
    },
    fechaEntrada: {
      type: "string",
      format: "date-time",
      example: "2026-12-10T15:00:00.000Z",
    },
    fechaSalida: {
      type: "string",
      format: "date-time",
      example: "2026-12-12T12:00:00.000Z",
    },
    cantidadPersonas: { type: "integer", minimum: 1, example: 2 },
    total: {
      type: "string",
      description: "Monto total de la reserva. Los Decimal se envían como texto.",
      example: "160.00",
    },
    estado: {
      type: "string",
      description: "Ejemplos: Pendiente, Confirmada, Finalizada, Cancelada",
      example: "Pendiente",
    },
  },
};

const reservaActualizar = actualizacionDe(reservaCrear);

const pagoCrear = {
  type: "object",
  required: ["idReserva", "monto", "metodoPago", "estado"],
  properties: {
    idReserva: {
      type: "integer",
      description: "ID de una reserva existente",
      example: 4,
    },
    monto: {
      type: "string",
      description: "Monto del pago. Los Decimal se envían como texto.",
      example: "100.00",
    },
    metodoPago: {
      type: "string",
      description: "Ejemplos: Efectivo, Tarjeta de crédito, Transferencia bancaria",
      example: "Tarjeta de crédito",
    },
    estado: {
      type: "string",
      description: "Ejemplos: Pendiente, Completado, Rechazado",
      example: "Completado",
    },
    comprobante: {
      type: "string",
      nullable: true,
      example: "COMP-2026-010",
    },
  },
};

const pagoActualizar = actualizacionDe(pagoCrear);

const ejemploUsuario = {
  idUsuario: 11,
  nombreUsuario: "susan",
  correo: "susan@hotel.com",
  rol: "Cliente",
  estado: "Activo",
  fechaRegistro: "2026-12-03T12:00:00.000Z",
};

const ejemploCliente = {
  idCliente: 7,
  idUsuario: 11,
  nombres: "Susan",
  apellidos: "Ñauinripa",
  dni: "70001122",
  telefono: "987111222",
  direccion: "Av. Los Álamos 123",
  usuario: {
    idUsuario: 11,
    nombreUsuario: "susan",
    correo: "susan@hotel.com",
    estado: "Activo",
  },
};

const ejemploHabitacion = {
  idHabitacion: 11,
  idTipo: 7,
  numero: "106",
  descripcion: "Habitación doble con balcón",
  precio: "95",
  capacidad: 2,
  imagen: "https://images.example.com/habitaciones/106.jpg",
  estado: "Disponible",
  tipo: {
    idTipo: 7,
    nombreTipo: "Doble",
    capacidadMaxima: 2,
  },
};

const ejemploReserva = {
  idReserva: 7,
  idCliente: 7,
  idHabitacion: 11,
  idPromocion: null,
  fechaReserva: "2026-12-03T12:00:00.000Z",
  fechaEntrada: "2026-12-10T15:00:00.000Z",
  fechaSalida: "2026-12-12T12:00:00.000Z",
  cantidadPersonas: 2,
  total: "190",
  estado: "Pendiente",
  cliente: {
    idCliente: 7,
    nombres: "Susan",
    apellidos: "Ñauinripa",
    dni: "70001122",
  },
  habitacion: {
    idHabitacion: 11,
    numero: "106",
    precio: "95",
    estado: "Disponible",
  },
  promocion: null,
};

const ejemploPago = {
  idPago: 7,
  idReserva: 7,
  monto: "190",
  metodoPago: "Tarjeta de crédito",
  fechaPago: "2026-12-03T12:05:00.000Z",
  estado: "Completado",
  comprobante: "COMP-2026-010",
  reserva: {
    idReserva: 7,
    idCliente: 7,
    idHabitacion: 11,
    total: "190",
    estado: "Pendiente",
  },
};

module.exports = {
  openapi: "3.0.0",
  info: {
    title: "Mi primera API",
    version: "1.0.0",
    description:
      "Backend Developer Web - SENATI Pucallpa\n\nAPI de gestión hotelera construida con Express, Prisma y Swagger.",
  },
  tags: [
    {
      name: "GET",
      description: "Endpoints para consultar información (listados y búsquedas)",
    },
    {
      name: "POST",
      description: "Endpoints para crear registros",
    },
    {
      name: "PUT",
      description: "Endpoints para actualizar registros existentes",
    },
    {
      name: "DELETE",
      description: "Endpoints para eliminar registros",
    },
  ],
  paths: {
    // ------------------------- Endpoints generales (GET) -------------------------
    "/api/health": {
      get: {
        tags: ["GET"],
        summary: "Comprueba el estado de la API y la base de datos",
        responses: {
          200: {
            description: "API y base de datos disponibles",
            content: {
              "application/json": {
                example: {
                  estado: "ok",
                  baseDeDatos: "conectada",
                },
              },
            },
          },
          503: {
            description: "La base de datos no responde",
            content: {
              "application/json": {
                example: {
                  estado: "error",
                  baseDeDatos: "no conectada",
                },
              },
            },
          },
        },
      },
    },
    "/api/saludo": {
      get: {
        tags: ["GET"],
        summary: "Devuelve un saludo",
        responses: {
          200: {
            description: "Saludo devuelto exitosamente",
            content: {
              "application/json": {
                example: {
                  mensaje: "Hola desde mi API",
                },
              },
            },
          },
        },
      },
    },
    "/api/yo": {
      get: {
        tags: ["GET"],
        summary: "Devuelve tu nombre y carrera",
        responses: {
          200: {
            description: "Información devuelta exitosamente",
            content: {
              "application/json": {
                example: {
                  Nombre: "Susan Ñauinripa",
                  Carrera: "Ingeniería en software",
                },
              },
            },
          },
        },
      },
    },
    "/api/edad/{anio}": {
      get: {
        tags: ["GET"],
        summary: "Calcula tu edad",
        parameters: [
          {
            name: "anio",
            in: "path",
            required: true,
            description: "Año de nacimiento",
            schema: {
              type: "integer",
              minimum: 1900,
            },
            example: 2003,
          },
        ],
        responses: {
          200: {
            description: "Edad calculada exitosamente",
            content: {
              "application/json": {
                example: {
                  edad: 23,
                  año: 2003,
                },
              },
            },
          },
          400: {
            description: "Año inválido",
            content: {
              "application/json": {
                example: {
                  error: "Año inválido",
                },
              },
            },
          },
        },
      },
    },

    // ------------------------- CRUD (agrupado por método HTTP) -------------------------
    ...rutasCrud({
      ruta: "/api/usuarios",
      entidad: "Usuario",
      parametroId: "idUsuario",
      resumenListar: "Lista todos los usuarios",
      resumenCrear: "Crea un nuevo usuario",
      resumenObtener: "Obtiene un usuario por su ID",
      resumenActualizar: "Actualiza un usuario existente",
      resumenEliminar: "Elimina un usuario existente",
      ejemplo: ejemploUsuario,
      ejemploCrear: {
        nombreUsuario: "susan",
        correo: "susan@hotel.com",
        contrasena: "Cliente123*",
        rol: "Cliente",
        estado: "Activo",
      },
      ejemploActualizar: {
        rol: "Administrador",
        estado: "Activo",
      },
      mensajeEliminar: "Usuario eliminado correctamente",
    }),
    ...rutasCrud({
      ruta: "/api/clientes",
      entidad: "Cliente",
      parametroId: "idCliente",
      resumenListar: "Lista todos los clientes",
      resumenCrear: "Crea un nuevo cliente",
      resumenObtener: "Obtiene un cliente por su ID",
      resumenActualizar: "Actualiza un cliente existente",
      resumenEliminar: "Elimina un cliente existente",
      ejemplo: ejemploCliente,
      ejemploCrear: {
        idUsuario: 6,
        nombres: "Susan",
        apellidos: "Ñauinripa",
        dni: "70001122",
        telefono: "987111222",
        direccion: "Av. Los Álamos 123",
      },
      ejemploActualizar: {
        telefono: "999111222",
        direccion: "Av. Nueva 456",
      },
      mensajeEliminar: "Cliente eliminado correctamente",
    }),
    ...rutasCrud({
      ruta: "/api/habitaciones",
      entidad: "Habitacion",
      parametroId: "idHabitacion",
      resumenListar: "Lista todas las habitaciones",
      resumenCrear: "Crea una nueva habitación",
      resumenObtener: "Obtiene una habitación por su ID",
      resumenActualizar: "Actualiza una habitación existente",
      resumenEliminar: "Elimina una habitación existente",
      ejemplo: ejemploHabitacion,
      ejemploCrear: {
        idTipo: 7,
        numero: "106",
        descripcion: "Habitación doble con balcón",
        precio: "95.00",
        capacidad: 2,
        imagen: "https://images.example.com/habitaciones/106.jpg",
        estado: "Disponible",
      },
      ejemploActualizar: {
        precio: "100.00",
        estado: "Mantenimiento",
      },
      mensajeEliminar: "Habitación eliminada correctamente",
    }),
    ...rutasCrud({
      ruta: "/api/reservas",
      entidad: "Reserva",
      parametroId: "idReserva",
      resumenListar: "Lista todas las reservas",
      resumenCrear: "Crea una nueva reserva",
      resumenObtener: "Obtiene una reserva por su ID",
      resumenActualizar: "Actualiza una reserva existente",
      resumenEliminar: "Elimina una reserva existente",
      ejemplo: ejemploReserva,
      ejemploCrear: {
        idCliente: 4,
        idHabitacion: 6,
        idPromocion: null,
        fechaEntrada: "2026-12-10T15:00:00.000Z",
        fechaSalida: "2026-12-12T12:00:00.000Z",
        cantidadPersonas: 2,
        total: "160.00",
        estado: "Pendiente",
      },
      ejemploActualizar: {
        estado: "Confirmada",
        total: "160.00",
      },
      mensajeEliminar: "Reserva eliminada correctamente",
    }),
    ...rutasCrud({
      ruta: "/api/pagos",
      entidad: "Pago",
      parametroId: "idPago",
      resumenListar: "Lista todos los pagos",
      resumenCrear: "Crea un nuevo pago",
      resumenObtener: "Obtiene un pago por su ID",
      resumenActualizar: "Actualiza un pago existente",
      resumenEliminar: "Elimina un pago existente",
      ejemplo: ejemploPago,
      ejemploCrear: {
        idReserva: 4,
        monto: "100.00",
        metodoPago: "Tarjeta de crédito",
        estado: "Completado",
        comprobante: "COMP-2026-010",
      },
      ejemploActualizar: {
        estado: "Completado",
        comprobante: "COMP-2026-011",
      },
      mensajeEliminar: "Pago eliminado correctamente",
    }),
  },
  components: {
    parameters: {
      idUsuario: parametroId("ID del usuario", 6),
      idCliente: parametroId("ID del cliente", 4),
      idHabitacion: parametroId("ID de la habitación", 6),
      idReserva: parametroId("ID de la reserva", 4),
      idPago: parametroId("ID del pago", 4),
    },
    responses: {
      SolicitudInvalida: {
        description:
          "Datos inválidos, campos obligatorios faltantes o referencias inexistentes",
        content: {
          "application/json": {
            schema: { $ref: "#/components/schemas/Error" },
            example: {
              error: 'El campo "nombreUsuario" es obligatorio',
            },
          },
        },
      },
      NoEncontrado: {
        description: "El registro solicitado no existe",
        content: {
          "application/json": {
            schema: { $ref: "#/components/schemas/Error" },
            example: {
              error: "Registro no encontrado",
            },
          },
        },
      },
      Conflicto: {
        description: "Ya existe un registro con un valor único repetido",
        content: {
          "application/json": {
            schema: { $ref: "#/components/schemas/Error" },
            example: {
              error: "Ya existe un registro con el mismo valor en: correo",
            },
          },
        },
      },
    },
    schemas: {
      Error: {
        type: "object",
        properties: {
          error: {
            type: "string",
            example: "Error interno del servidor",
          },
        },
      },
      Usuario: {
        type: "object",
        properties: {
          idUsuario: { type: "integer", example: 11 },
          nombreUsuario: { type: "string", example: "susan" },
          correo: {
            type: "string",
            format: "email",
            example: "susan@hotel.com",
          },
          rol: { type: "string", example: "Cliente" },
          estado: { type: "string", example: "Activo" },
          fechaRegistro: {
            type: "string",
            format: "date-time",
            example: "2026-12-03T12:00:00.000Z",
          },
        },
      },
      UsuarioCrear: usuarioCrear,
      UsuarioActualizar: usuarioActualizar,
      Cliente: {
        type: "object",
        properties: {
          idCliente: { type: "integer", example: 7 },
          idUsuario: { type: "integer", example: 11 },
          nombres: { type: "string", example: "Susan" },
          apellidos: { type: "string", example: "Ñauinripa" },
          dni: { type: "string", example: "70001122" },
          telefono: { type: "string", example: "987111222" },
          direccion: {
            type: "string",
            nullable: true,
            example: "Av. Los Álamos 123",
          },
          usuario: {
            type: "object",
            properties: {
              idUsuario: { type: "integer", example: 11 },
              nombreUsuario: { type: "string", example: "susan" },
              correo: {
                type: "string",
                format: "email",
                example: "susan@hotel.com",
              },
              estado: { type: "string", example: "Activo" },
            },
          },
        },
      },
      ClienteCrear: clienteCrear,
      ClienteActualizar: clienteActualizar,
      Habitacion: {
        type: "object",
        properties: {
          idHabitacion: { type: "integer", example: 11 },
          idTipo: { type: "integer", example: 7 },
          numero: { type: "string", example: "106" },
          descripcion: {
            type: "string",
            nullable: true,
            example: "Habitación doble con balcón",
          },
          precio: {
            type: "string",
            description: "Decimal serializado como texto",
            example: "95",
          },
          capacidad: { type: "integer", example: 2 },
          imagen: {
            type: "string",
            nullable: true,
            example: "https://images.example.com/habitaciones/106.jpg",
          },
          estado: { type: "string", example: "Disponible" },
          tipo: {
            type: "object",
            properties: {
              idTipo: { type: "integer", example: 7 },
              nombreTipo: { type: "string", example: "Doble" },
              capacidadMaxima: { type: "integer", example: 2 },
            },
          },
        },
      },
      HabitacionCrear: habitacionCrear,
      HabitacionActualizar: habitacionActualizar,
      Reserva: {
        type: "object",
        properties: {
          idReserva: { type: "integer", example: 7 },
          idCliente: { type: "integer", example: 7 },
          idHabitacion: { type: "integer", example: 11 },
          idPromocion: {
            type: "integer",
            nullable: true,
            example: null,
          },
          fechaReserva: {
            type: "string",
            format: "date-time",
            example: "2026-12-03T12:00:00.000Z",
          },
          fechaEntrada: {
            type: "string",
            format: "date-time",
            example: "2026-12-10T15:00:00.000Z",
          },
          fechaSalida: {
            type: "string",
            format: "date-time",
            example: "2026-12-12T12:00:00.000Z",
          },
          cantidadPersonas: { type: "integer", example: 2 },
          total: {
            type: "string",
            description: "Decimal serializado como texto",
            example: "190",
          },
          estado: { type: "string", example: "Pendiente" },
          cliente: {
            type: "object",
            properties: {
              idCliente: { type: "integer", example: 7 },
              nombres: { type: "string", example: "Susan" },
              apellidos: { type: "string", example: "Ñauinripa" },
              dni: { type: "string", example: "70001122" },
            },
          },
          habitacion: {
            type: "object",
            properties: {
              idHabitacion: { type: "integer", example: 11 },
              numero: { type: "string", example: "106" },
              precio: {
                type: "string",
                description: "Decimal serializado como texto",
                example: "95",
              },
              estado: { type: "string", example: "Disponible" },
            },
          },
          promocion: {
            type: "object",
            nullable: true,
            properties: {
              idPromocion: { type: "integer", example: 1 },
              nombre: { type: "string", example: "Descuento de temporada" },
              descuento: {
                type: "string",
                description: "Decimal serializado como texto",
                example: "10",
              },
            },
          },
        },
      },
      ReservaCrear: reservaCrear,
      ReservaActualizar: reservaActualizar,
      Pago: {
        type: "object",
        properties: {
          idPago: { type: "integer", example: 7 },
          idReserva: { type: "integer", example: 7 },
          monto: {
            type: "string",
            description: "Decimal serializado como texto",
            example: "190",
          },
          metodoPago: { type: "string", example: "Tarjeta de crédito" },
          fechaPago: {
            type: "string",
            format: "date-time",
            example: "2026-12-03T12:05:00.000Z",
          },
          estado: { type: "string", example: "Completado" },
          comprobante: {
            type: "string",
            nullable: true,
            example: "COMP-2026-010",
          },
          reserva: {
            type: "object",
            properties: {
              idReserva: { type: "integer", example: 7 },
              idCliente: { type: "integer", example: 7 },
              idHabitacion: { type: "integer", example: 11 },
              total: {
                type: "string",
                description: "Decimal serializado como texto",
                example: "190",
              },
              estado: { type: "string", example: "Pendiente" },
            },
          },
        },
      },
      PagoCrear: pagoCrear,
      PagoActualizar: pagoActualizar,
    },
  },
};
