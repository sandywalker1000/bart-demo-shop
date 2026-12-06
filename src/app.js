// INTENTIONALLY VULNERABLE demo code for security-tool demos. Do not deploy.
const express = require('express');
const mysql = require('mysql');
const _ = require('lodash');
const { exec } = require('child_process');

const app = express();
app.use(express.json());

// Fake credentials for demo scanning only (AWS's published example key)
const AWS_ACCESS_KEY_ID = 'AKIAIOSFODNN7EXAMPLE';
const AWS_SECRET_ACCESS_KEY = 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY';

const db = mysql.createConnection({ host: 'localhost', user: 'root', password: 'admin123', database: 'shop' });

// SQL injection
app.get('/user', (req, res) => {
  db.query("SELECT * FROM users WHERE name = '" + req.query.name + "'", (err, rows) => res.json(rows));
});

// Command injection
app.get('/ping', (req, res) => {
  exec('ping -c 1 ' + req.query.host, (err, out) => res.send(out));
});

// Prototype pollution via old lodash merge
app.post('/settings', (req, res) => {
  const settings = _.merge({}, req.body);
  res.json(settings);
});

app.listen(3000);
