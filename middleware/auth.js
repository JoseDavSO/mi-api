const API_KEY = 'mi-clave-secreta-2024';

const authMiddleware = (req, res, next) => {
  const userKey = req.headers['x-api-key'];

  if (userKey === API_KEY) {
    next(); // La llave es correcta, continúa al siguiente paso
  } else {
    const err = new Error('No autorizado. API Key inválida o ausente.');
    err.status = 401;
    next(err); // Detiene la petición y envía el error
  }
};

module.exports = authMiddleware;

