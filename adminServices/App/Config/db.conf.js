const fs = require('fs')

module.exports = {
  mysql: {
    host: process.env.MYSQL_HOST || "localhost",
    user: process.env.MYSQL_USER || "root",
    password: process.env.MYSQL_PASSWORD || "",
    database: process.env.MYSQL_DATABASE || "shopkart",
    port: process.env.MYSQL_PORT || 3306,
    ssl: process.env.MYSQL_SSL_CA ? {
      ca: fs.readFileSync(process.env.MYSQL_SSL_CA),
      rejectUnauthorized: true,
    } : undefined,
    connectionLimit: 50,
    waitForConnections: true,
    queueLimit: 0,
    debug: false,
  },
};
