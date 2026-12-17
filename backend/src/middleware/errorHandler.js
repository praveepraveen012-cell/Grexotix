const { ZodError } = require('zod');
const { AppError, sendError } = require('../utils/errors');

function notFoundHandler(_req, res) {
  return sendError(res, 404, 'ROUTE_NOT_FOUND', 'The requested API endpoint does not exist.');
}

// eslint-disable-next-line no-unused-vars
function errorHandler(err, _req, res, _next) {
  if (err instanceof AppError) {
    return sendError(res, err.statusCode, err.code, err.message, err.details);
  }

  if (err instanceof ZodError) {
    return sendError(
      res,
      422,
      'VALIDATION_ERROR',
      'Please review the highlighted fields and try again.',
      err.flatten().fieldErrors,
    );
  }

  if (err.type === 'entity.parse.failed') {
    return sendError(res, 400, 'INVALID_JSON', 'Request body must be valid JSON.');
  }

  if (err.type === 'entity.too.large') {
    return sendError(res, 413, 'PAYLOAD_TOO_LARGE', 'Submitted request payload is too large.');
  }

  if (err.message === 'CORS_ORIGIN_DENIED') {
    return sendError(res, 403, 'CORS_DENIED', 'Origin is not permitted.');
  }

  const dbUnavailableCodes = new Set([
    'ECONNREFUSED',
    'ER_ACCESS_DENIED_ERROR',
    'ER_BAD_DB_ERROR',
    'PROTOCOL_CONNECTION_LOST',
    'ETIMEDOUT',
    'ENOTFOUND',
    'EHOSTUNREACH',
  ]);

  if (dbUnavailableCodes.has(err.code)) {
    console.error('[api] Database connection error:', err.code);
    return sendError(res, 503, 'SERVICE_UNAVAILABLE', 'Database service is temporarily unavailable. Please try again shortly.');
  }

  if (err.code === 'ER_NO_SUCH_TABLE') {
    console.error('[api] Database table missing — import database/schema.sql or run npm run db:init.');
    return sendError(res, 503, 'SERVICE_UNAVAILABLE', 'Database service is temporarily unavailable. Please try again shortly.');
  }

  console.error('[api] Unexpected error:', err.code || err.name, err.message);
  return sendError(res, 500, 'INTERNAL_ERROR', 'Something went wrong while processing your request.');
}

module.exports = { notFoundHandler, errorHandler };
