require('./config');
const { Pool } = require('pg');

// SSL opcional para una base remota (DB_SSL=true). Por defecto está apagado
// (base local o red privada). DB_SSL_REJECT_UNAUTHORIZED=false solo se usa si el
// servidor presenta un certificado autofirmado.
const useSsl = process.env.DB_SSL === 'true';

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  ssl: useSsl
    ? { rejectUnauthorized: process.env.DB_SSL_REJECT_UNAUTHORIZED !== 'false' }
    : false,
  // Con una base remota, una red caída debe fallar rápido y no quedarse colgada.
  connectionTimeoutMillis: Number(process.env.DB_CONNECT_TIMEOUT_MS) || 5000
});

// Un error en una conexión inactiva (por ejemplo, se cae la red) no debe tumbar el servidor.
pool.on('error', (err) => {
  console.error('[pg pool]', err.message);
});

module.exports = pool;