const errorHandler = (err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || 'Error interno del servidor';

  console.error(`[Error] ${status}: ${message}`);

  res.status(status).json({
    error: {
      codigo: status,
      mensaje: message
    }
  });
};

module.exports = errorHandler;