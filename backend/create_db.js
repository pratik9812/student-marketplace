const mysql = require('mysql2');
require('dotenv').config();

const { DB_HOST, DB_USER, DB_PASSWORD, DB_NAME } = process.env;

if (!DB_HOST || !DB_USER) {
  console.error('Missing DB_HOST or DB_USER in .env');
  process.exit(1);
}

const connection = mysql.createConnection({
  host: DB_HOST,
  user: DB_USER,
  password: DB_PASSWORD
});

connection.connect((err) => {
  if (err) {
    console.error('Unable to connect to MySQL server:', err.message);
    process.exit(1);
  }

  connection.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\`;`, (err) => {
    if (err) {
      console.error('Error creating database:', err.message);
      connection.end();
      process.exit(1);
    }
    console.log(`Database '${DB_NAME}' ensured.`);
    connection.end();
  });
});
