const express = require("express");
let mysql = require("mysql2");
const app = express();
const PORT = 3001;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Music Library API"); 
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'hpx128535',
    database: 'album',
    port: 3308
});

db.connect((err) => {
    if (err) {
        console.error('Error connecting to the database:' + err.stack);
        return;
    }
    console.log('Connected Sussessfully');
});

app.get('/api/users', (req, res) => { 
    db.query('SELECT * from music', (err, results) => {
        if (err) {  
            console.error('Error executing query:' + err.stack);
            res.status(500).send('Error fetching users');
            return;
        }
        res.json(results);
    });
});

app.post('/api/users', (req, res) => {
    const {id, nama_lagu, author, tahun, genre} = req.body;

    if (!id || !nama_lagu || !author || !tahun || !genre) {
        return res.status(400).json({ message : "semua harus diisi."});
    }

    db.query(
        "INSERT INTO music (id, nama_lagu, author, tahun, genre) VALUES (?, ?, ?, ?, ?)", 
        [id, nama_lagu, author, tahun, genre], 
        (err, results) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ message: "Database Error"});
            } 
            res.status(201).json({ message: "User created successfully"});
        }
    );
});

app.put('/api/users/:id', (req, res) => {
    const id = req.params.id;
    const {nama_lagu, author, tahun, genre} = req.body;
    db.query(
        "UPDATE music SET nama_lagu = ?, author = ?, tahun = ?, genre = ? WHERE id = ?",
        [nama_lagu, author, tahun, genre, id],
        (err, results) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ message: "Database Error" });
            }
            res.json({ message: "User updated successfully" });
        }
    );
});

app.delete('/api/users/:id', (req, res) => {
    const id = req.params.id;
    db.query('DELETE FROM music WHERE id = ?', [id], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ message: "Database Error" });
        } 
        res.json({ message: "User deleted successfully" });
    });
});