const express = require('express');
const session = require('express-session');
const bcrypt = require('bcrypt');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const port = 3000;
const db = new sqlite3.Database('./db/db.db');

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('public'));
app.use(session({ secret: 'key', resave: false, saveUninitialized: false }));

db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    login TEXT UNIQUE,
    password TEXT,
    full_name TEXT,
    phone TEXT,
    email TEXT,
    role TEXT DEFAULT 'user'
)`);

app.post('/api/register', (req, res) => {
    const { login, password, full_name, phone, email } = req.body;

    db.get('SELECT * FROM users WHERE login = ?', [login], (err, row) => {
        if (row) {
            return res.json({ success: false, error: 'Логин существует' });
        }

        const hash = bcrypt.hashSync(password, 10);

        db.run('INSERT INTO users (login, password, full_name, phone, email) VALUES (?, ?, ?, ?, ?)',
            [login, hash, full_name, phone, email],
            function (err) {
                if (err) {
                    res.json({ success: false, error: 'Ошибка' });
                } else {
                    res.json({ success: true });
                }
            });
    });
});

app.post('/api/login', (req, res) => {
    const { login, password } = req.body;

    db.get('SELECT * FROM users WHERE login = ?', [login], (err, user) => {
        if (!user || !bcrypt.compareSync(password, user.password)) {
            return res.json({ success: false, error: 'Неверный логин или пароль' });
        }

        req.session.user_id = user.id;
        req.session.user_role = user.role;
        res.json({ success: true, role: user.role });
    });
});

app.get('/api/check_auth', (req, res) => {
    res.json({ auth: !!req.session.user_id, role: req.session.user_role });
});

app.post('/api/logout', (req, res) => {
    req.session.destroy();
    res.json({ success: true });
});

app.post('/api/submit_form', (req, res) => {
    console.log(req.body);
    res.json({ success: true });
});

app.get('/', (req, res) => {
    res.redirect('/login.html');
});

app.get('/admin', (req, res) => {
    if (req.session.user_role !== 'admin') return res.redirect('/login.html');
    res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

app.get('/home', (req, res) => {
    if (!req.session.user_id) return res.redirect('/login.html');
    res.sendFile(path.join(__dirname, 'public', 'home.html'));
});

db.get('SELECT * FROM users WHERE login = ?', ['Admin'], (err, row) => {
    if (!row) {
        const hash = bcrypt.hashSync('Parol12345', 10);
        db.run('INSERT INTO users (login, password, full_name, phone, email, role) VALUES (?, ?, ?, ?, ?, ?)',
            ['Admin', hash, 'Администратор', '8(000)000-00-00', 'admin@site.ru', 'admin']);
        console.log('Админ создан');
    }
});

app.listen(port, () => console.log('http://localhost:' + port));