const express = require('express');
const cors = require('cors');

const app = express();
const port = 3000;

// Menambahkan data in-memory untuk film
let movies = [
  { id: 1, title: 'Parasite', director: 'Bong Joon-ho', year: 2019 },
  { id: 2, title: 'The Dark Knight', director: 'Nolan', year: 2008 }
];

// Menambahkan data in-memory untuk sutradara
let directors = [
  { id: 1, name: 'Bong Joon-ho', nationality: 'South Korean' },
  { id: 2, name: 'Christopher Nolan', nationality: 'British-American' }
];

// Menambahkan middleware CORS dan JSON
app.use(cors());
app.use(express.json());

// Variabel untuk ID film dan sutradara baru
let movieIdSeq = 3;
let directorIdSeq = 3;

// --- API UNTUK FILM ---
// Endpoint READ (GET)
app.get('/movies', (req, res) => {
  res.json(movies);
});

app.get('/movies/:id', (req, res) => {
  const id = Number(req.params.id);
  const movie = movies.find(m => m.id === id);

  if (!movie) {
    return res.status(404).json({ error: 'Movie tidak ditemukan' });
  }

  res.json(movie);
});

// Endpoint CREATE (POST)
app.post('/movies', (req, res) => {
  const { title, director, year } = req.body;
  if (!title || !director || !year) {
    return res.status(400).json({ error: 'title, director, year wajib diisi' });
  }

  const newMovie = { id: movieIdSeq++, title, director, year };
  movies.push(newMovie);
  res.status(201).json(newMovie);
});

// Endpoint UPDATE (PUT)
app.put('/movies/:id', (req, res) => {
  const id = Number(req.params.id);
  const { title, director, year } = req.body;
  const movieIndex = movies.findIndex(m => m.id === id);

  if (movieIndex === -1) {
    return res.status(404).json({ error: 'Movie tidak ditemukan' });
  }

  const updatedMovie = { id, title, director, year };
  movies[movieIndex] = updatedMovie;
  res.json(updatedMovie);
});

// Endpoint DELETE
app.delete('/movies/:id', (req, res) => {
  const id = Number(req.params.id);
  const movieIndex = movies.findIndex(m => m.id === id);

  if (movieIndex === -1) {
    return res.status(404).json({ error: 'Movie tidak ditemukan' });
  }

  movies.splice(movieIndex, 1);
  res.status(204).send();
});

// --- API UNTUK SUTRADARA ---
// Endpoint READ (GET)
app.get('/directors', (req, res) => {
  res.json(directors);
});

app.get('/directors/:id', (req, res) => {
  const id = Number(req.params.id);
  const director = directors.find(d => d.id === id);

  if (!director) {
    return res.status(404).json({ error: 'Sutradara tidak ditemukan' });
  }

  res.json(director);
});

// Endpoint CREATE (POST)
app.post('/directors', (req, res) => {
  const { name, nationality } = req.body;
  if (!name || !nationality) {
    return res.status(400).json({ error: 'name dan nationality wajib diisi' });
  }

  const newDirector = { id: directorIdSeq++, name, nationality };
  directors.push(newDirector);
  res.status(201).json(newDirector);
});

// Endpoint UPDATE (PUT)
app.put('/directors/:id', (req, res) => {
  const id = Number(req.params.id);
  const { name, nationality } = req.body;
  const directorIndex = directors.findIndex(d => d.id === id);

  if (directorIndex === -1) {
    return res.status(404).json({ error: 'Sutradara tidak ditemukan' });
  }

  const updatedDirector = { id, name, nationality };
  directors[directorIndex] = updatedDirector;
  res.json(updatedDirector);
});

// Endpoint DELETE
app.delete('/directors/:id', (req, res) => {
  const id = Number(req.params.id);
  const directorIndex = directors.findIndex(d => d.id === id);

  if (directorIndex === -1) {
    return res.status(404).json({ error: 'Sutradara tidak ditemukan' });
  }

  directors.splice(directorIndex, 1);
  res.status(204).send();
});

// Jalankan server
app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});