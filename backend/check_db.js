const mysql = require('mysql2');
require('dotenv').config();

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

db.connect((err) => {
  if (err) {
    console.error('Database connection failed:', err);
    return;
  }
  console.log('Connected to MySQL database');

  // Check tables
  db.query('SHOW TABLES', (err, results) => {
    if (err) {
      console.error('Error showing tables:', err);
      return;
    }
    console.log('Tables:', results);

    // Check users table
    db.query('SELECT COUNT(*) as count FROM users', (err, results) => {
      if (err) {
        console.error('Error querying users:', err);
      } else {
        console.log('Users count:', results[0].count);
      }
      db.end();
    });
  });
});