import mysql from "mysql2/promise";

const globalForDb = globalThis as unknown as {
  mysqlPool: mysql.Pool | undefined;
};

function getDatabaseUrl(): string | null {
  if (process.env.DATABASE_URL) return process.env.DATABASE_URL;
  const host = process.env.DB_HOST;
  const user = process.env.DB_USER;
  const pass = process.env.DB_PASS;
  const name = process.env.DB_NAME;
  const port = process.env.DB_PORT ?? "3306";
  if (host && user && name) {
    return `mysql://${user}:${encodeURIComponent(pass ?? "")}@${host}:${port}/${name}`;
  }
  return null;
}

export function getPool(): mysql.Pool {
  if (globalForDb.mysqlPool) return globalForDb.mysqlPool;
  
  const url = getDatabaseUrl();
  if (!url) throw new Error("DATABASE_URL or DB_* env not configured");
  
  const ssl = process.env.DB_SSL === "1" || process.env.DB_SSL === "true";
  
  const pool = mysql.createPool({
    uri: url,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    enableKeepAlive: true,
    keepAliveInitialDelay: 10000,
    ssl: ssl ? { rejectUnauthorized: false } : undefined,
    charset: "utf8mb4",
  });

  if (process.env.NODE_ENV !== "production") {
    globalForDb.mysqlPool = pool;
  }
  
  return pool;
}

export async function query<T = unknown>(sql: string, params: unknown[] = []): Promise<T[]> {
  try {
    const pool = getPool();
    const [rows] = await pool.execute(sql, params as never[]);
    return rows as T[];
  } catch (error) {
    console.error("[DB Query Error]:", error, "SQL:", sql);
    throw error;
  }
}

export async function queryOne<T = unknown>(sql: string, params: unknown[] = []): Promise<T | null> {
  const rows = await query<T>(sql, params);
  return rows[0] ?? null;
}
