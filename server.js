
const express = require('express');
const session = require('express-session');
const path = require('path');
const connectDB = require('./db');

const app = express();
const PORT = 3000;


connectDB();


app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use(session({
  secret: 'medicare-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 3600000 } 
}));


app.use(express.static(path.join(__dirname, 'public')));


app.use('/api/auth', require('./routes/auth'));
app.use('/api/patients', require('./routes/patients'));


app.get('/', (req, res) => {
  if (req.session.user) {
    res.redirect('/pages/home.html');
  } else {
    res.redirect('/pages/login.html');
  }
});


app.listen(PORT, () => {
  console.log(`MediCare server running at http://localhost:${PORT}`);
  console.log(`Open your browser and go to http://localhost:${PORT}`);
});