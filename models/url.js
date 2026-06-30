import pkg from "pg";
const { Pool } = pkg;

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "shortener",
  password: "tani@2005",
  port: 5432,
});

export default pool;

