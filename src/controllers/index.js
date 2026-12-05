// Agrupa los controladores para importarlos desde index.js.
module.exports = {
  usuariosController: require("./usuario.controller"),
  clientesController: require("./cliente.controller"),
  habitacionesController: require("./habitacion.controller"),
  reservasController: require("./reserva.controller"),
  pagosController: require("./pago.controller"),
};
