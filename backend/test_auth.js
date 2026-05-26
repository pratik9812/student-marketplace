const mysql = require('mysql2');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

async function testAuth() {
  db.connect(async (err) => {
    if (err) {
      console.error('Database connection failed:', err);
      return;
    }

    console.log('Testing auth...');

    // Test password hashing
    const password = 'test123';
    const hashedPassword = await bcrypt.hash(password, 10);
    console.log('Hashed password:', hashedPassword);

    // Insert test user
    db.query('INSERT INTO users (name, email, phone, password) VALUES (?, ?, ?, ?)',
      ['Test User', 'test@example.com', '1234567890', hashedPassword],
      (err, result) => {
        if (err) {
          console.error('Insert error:', err);
          return;
        }
        console.log('User inserted, ID:', result.insertId);

        // Now try to login
        db.query('SELECT * FROM users WHERE email = ?', ['test@example.com'], async (err, results) => {
          if (err) {
            console.error('Select error:', err);
            return;
          }

          if (results.length === 0) {
            console.log('User not found');
            return;
          }

          const user = results[0];
          console.log('User found:', user.email);

          const isValidPassword = await bcrypt.compare(password, user.password);
          console.log('Password valid:', isValidPassword);

          if (isValidPassword) {
            console.log('Login successful');
          } else {
            console.log('Login failed');
          }

          db.end();
        });
      });
  });
}

testAuth();