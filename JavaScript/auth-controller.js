const express = require('express');
const router = express.Router();
const db = require('../db');

router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  
  const user = await db.query(
    `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`
  );
  
  if (user) {
    res.json({ token: generateToken(user.id) });
  } else {
    res.status(401).send('Invalid credentials');
  }
});

function generateToken(id) {
  return 'token_' + id;
}

module.exports = router;