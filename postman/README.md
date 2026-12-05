# Pruebas en Postman · Backend Proyecto (Hotel API)

Colección lista para importar en Postman y probar los endpoints de **tu** proyecto:

- Usuarios
- Clientes
- Habitaciones
- Reservas
- Pagos
- Endpoints generales (`/api/saludo`, `/api/yo`, `/api/edad/:anio`)
- Casos de error (400, 404 y 409)

## Archivo

```
postman/Backend-Proyecto.postman_collection.json
```

## Antes de probar

1. Instala las dependencias (solo la primera vez):

   ```bash
   npm install
   ```

   `npm install` también genera el cliente de Prisma en `generated/prisma`.

2. Verifica que `.env` tenga configurada `DATABASE_URL`. Si falta, copia `.env.example` a `.env` y completa la cadena de conexión.

3. Carga los datos de ejemplo (si aún no lo hiciste):

   ```bash
   npm run seed
   ```

4. Inicia el servidor y **deja esa terminal abierta**:

   ```bash
   npm start
   ```

5. Comprueba que responde:

   ```
   http://localhost:3000/api/health
   ```

   Debe devolver:

   ```json
   { "estado": "ok", "baseDeDatos": "conectada" }
   ```

6. Abre la documentación en `http://localhost:3000/api-docs`.

## Importar en Postman

1. Abre Postman.
2. Pulsa **Import**.
3. Selecciona **Files** y elige `Backend-Proyecto.postman_collection.json`.
4. Revisa la variable `baseUrl` de la colección. Por defecto es:

   ```
   http://localhost:3000
   ```

5. Ejecuta la colección completa con **Run collection**, o ejecuta las carpetas en este orden:

   ```
   00 · Generales
   01 · Usuarios
   02 · Clientes
   03 · Habitaciones
   04 · Reservas
   05 · Pagos
   06 · Casos de error
   07 · Limpieza
   ```

## Cómo funciona el encadenamiento

Las peticiones `POST` guardan automáticamente los IDs en variables de la colección:

| Petición | Variables que guarda |
|---|---|
| Crear usuario | `idUsuario`, `correoUsuario` |
| Crear cliente | `idCliente`, `dniCliente` |
| Crear habitación | `idHabitacion` |
| Crear reserva | `idReserva` |
| Crear pago | `idPago` |

Las peticiones `GET /:id`, `PUT /:id` y `DELETE /:id` reutilizan esas variables. Por eso conviene ejecutar las carpetas en orden.

La carpeta **07 · Limpieza** elimina primero el pago, luego la reserva, el cliente, la habitación y finalmente el usuario, respetando las claves foráneas.

## Campos únicos

Para que puedas ejecutar la colección varias veces sin errores `409`, los datos únicos usan la variable dinámica `{{$timestamp}}` de Postman:

- `correo`: `postman{{$timestamp}}@hotel.com`
- `dni`: `7{{$timestamp}}`
- `numero` de habitación: `P{{$timestamp}}`
- `comprobante` de pago: `COMP-{{$timestamp}}`

## Variable `idTipo`

Para crear una habitación se necesita un `TipoHabitacion` existente. La petición **Listar habitaciones** toma automáticamente el `idTipo` de la primera habitación que devuelve la API y lo guarda en la variable `idTipo`.

Si la lista está vacía, se usa el valor de respaldo `7`. También puedes cambiarlo manualmente en las variables de la colección o consultar los IDs con:

```bash
npx prisma studio
```

## Casos de error incluidos

| Caso | Resultado esperado |
|---|---|
| Usuario sin `nombreUsuario` | 400 |
| Cliente sin `nombres` (validación Zod) | 400 |
| Correo duplicado | 409 |
| DNI duplicado | 409 |
| ID no numérico (`/api/usuarios/abc`) | 400 |
| Usuario inexistente | 404 |
| Reserva con fecha de salida anterior a la entrada | 400 |
| Habitación con precio `0` | 400 |
| JSON inválido | 400 |

La carpeta **06 · Casos de error** usa el correo y el DNI de los registros creados en las carpetas anteriores. Ejecútala después de las creaciones y antes de la limpieza.

## Validación con Zod (clientes)

Siguiendo el ejemplo de las imágenes, se agregó:

- `src/middlewares/validar.js`: middleware genérico que usa `schema.safeParse`.
- `src/schemas/cliente.schema.js`: esquemas `clienteSchema` (crear) y `clienteActualizarSchema` (actualizar).

Las rutas `POST /api/clientes` y `PUT /api/clientes/:id` usan el middleware. Si los datos no son válidos, la respuesta tiene este formato:

```json
{
  "error": "Datos inválidos",
  "detalles": [
    {
      "campo": "nombres",
      "mensaje": "Mínimo 3 caracteres"
    }
  ]
}
```

El resto de entidades sigue usando la validación manual de `src/lib/validation.js`.

## Si algo falla

- **`Could not send request`, `ECONNREFUSED` o no sale ninguna respuesta**: el servidor no está encendido o cerraste su terminal. Ejecuta `npm start` y déjala abierta. Comprueba primero `http://localhost:3000/api/health` en el navegador.
- **Estás usando Postman Web**: Postman Web no puede acceder a `localhost` sin el **Postman Desktop Agent**. Usa la aplicación de escritorio o instala el agente.
- **404 en todas las rutas**: revisa que la variable `baseUrl` sea exactamente `http://localhost:3000` (con `http`, no `https`, y sin `/` al final). También confirma que no haya otro programa usando el puerto 3000.
- **Las carpetas 02, 04, 05 o 06 fallan con 400 y `El cuerpo de la solicitud no es un JSON válido`**: las variables `idUsuario`, `idCliente`, `idHabitacion`, `idReserva` o `idPago` están vacías porque ejecutaste una petición suelta. Ejecuta la colección completa desde **00 · Generales** hasta **07 · Limpieza**, en ese orden; las peticiones POST van guardando los IDs.
- **Error 500 / `Error interno del servidor`**: mira la terminal donde corre `npm start`. Si dice que no conecta a la base de datos, revisa `DATABASE_URL`, tu conexión a internet y ejecuta `npm run seed`. Prueba `http://localhost:3000/api/health`.
- **`Cannot find module '../../generated/prisma'`**: falta el cliente de Prisma. Ejecuta `npx prisma generate` o vuelve a ejecutar `npm install`.
- **Error de clave foránea al crear una habitación**: el `idTipo` no existe. Ejecuta primero **Listar habitaciones** (actualiza la variable automáticamente) o cambia `idTipo` por un ID válido de `TipoHabitacion`.
- **409 al crear un cliente o usuario**: ya existe ese dato único. La colección usa `{{$timestamp}}`, pero si editaste el cuerpo manualmente, cambia el valor.
- **Los casos de error no dan 409**: ejecuta primero las carpetas 01 y 02, o ejecuta la colección completa.
- **No ves la pestaña de pruebas**: en Postman, después de enviar una petición, abre la pestaña **Test Results** (o **Tests**). También puedes ejecutar todas las validaciones desde la terminal con:

  ```bash
  npm run test:postman
  ```

  Ese comando usa Newman (el motor de Postman) y debe terminar con `0 failed`.

## Documentación de la API

Con el servidor iniciado:

```
http://localhost:3000/api-docs
```
