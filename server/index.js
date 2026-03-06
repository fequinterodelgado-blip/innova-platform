import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { Pool } from 'pg';
import bcryptjs from 'bcryptjs';
import jwt from 'jsonwebtoken';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/innova',
});

// Verificar conexión a la base de datos
pool.on('error', (err) => {
  console.error('Error en pool de base de datos:', err);
});

// Middleware de autenticación
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Token no proporcionado' });
  }

  jwt.verify(token, process.env.JWT_SECRET || 'secret', (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Token inválido' });
    }
    req.user = user;
    next();
  });
};

// RUTAS DE AUTENTICACIÓN

// Registro
app.post('/api/auth/register', async (req, res) => {
  try {
    const { email, password, name, userType } = req.body;

    // Validar entrada
    if (!email || !password || !name || !userType) {
      return res.status(400).json({ error: 'Todos los campos son requeridos' });
    }

    // Verificar si el usuario ya existe
    const userExists = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    if (userExists.rows.length > 0) {
      return res.status(400).json({ error: 'El usuario ya existe' });
    }

    // Hashear contraseña
    const hashedPassword = await bcryptjs.hash(password, 10);

    // Crear usuario
    const result = await pool.query(
      'INSERT INTO users (email, password, name, user_type) VALUES ($1, $2, $3, $4) RETURNING id, email, name, user_type',
      [email, hashedPassword, name, userType]
    );

    const user = result.rows[0];
    const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET || 'secret');

    res.status(201).json({ user, token });
  } catch (error) {
    console.error('Error en registro:', error);
    res.status(500).json({ error: 'Error en el servidor' });
  }
});

// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email y contraseña requeridos' });
    }

    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    const user = result.rows[0];
    const validPassword = await bcryptjs.compare(password, user.password);

    if (!validPassword) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET || 'secret');

    res.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        userType: user.user_type,
      },
      token,
    });
  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({ error: 'Error en el servidor' });
  }
});

// RUTAS DE PROPIEDADES

// Obtener todas las propiedades
app.get('/api/properties', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT p.*, u.name as owner_name FROM properties p JOIN users u ON p.owner_id = u.id ORDER BY p.created_at DESC'
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error al obtener propiedades:', error);
    res.status(500).json({ error: 'Error en el servidor' });
  }
});

// Obtener propiedades del propietario
app.get('/api/properties/owner/:ownerId', authenticateToken, async (req, res) => {
  try {
    const { ownerId } = req.params;

    if (req.user.id !== parseInt(ownerId)) {
      return res.status(403).json({ error: 'No autorizado' });
    }

    const result = await pool.query('SELECT * FROM properties WHERE owner_id = $1 ORDER BY created_at DESC', [
      ownerId,
    ]);
    res.json(result.rows);
  } catch (error) {
    console.error('Error al obtener propiedades del propietario:', error);
    res.status(500).json({ error: 'Error en el servidor' });
  }
});

// Crear propiedad
app.post('/api/properties', authenticateToken, async (req, res) => {
  try {
    const { name, description, location, price, bedrooms, bathrooms, maxGuests, amenities, images } = req.body;

    if (!name || !description || !location || !price) {
      return res.status(400).json({ error: 'Campos requeridos faltantes' });
    }

    const result = await pool.query(
      'INSERT INTO properties (owner_id, name, description, location, price, bedrooms, bathrooms, max_guests, amenities, images) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING *',
      [
        req.user.id,
        name,
        description,
        location,
        price,
        bedrooms || 1,
        bathrooms || 1,
        maxGuests || 2,
        JSON.stringify(amenities || []),
        JSON.stringify(images || []),
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error al crear propiedad:', error);
    res.status(500).json({ error: 'Error en el servidor' });
  }
});

// Actualizar propiedad
app.put('/api/properties/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, location, price, bedrooms, bathrooms, maxGuests, amenities } = req.body;

    // Verificar que el usuario es el propietario
    const propertyResult = await pool.query('SELECT owner_id FROM properties WHERE id = $1', [id]);
    if (propertyResult.rows.length === 0) {
      return res.status(404).json({ error: 'Propiedad no encontrada' });
    }

    if (propertyResult.rows[0].owner_id !== req.user.id) {
      return res.status(403).json({ error: 'No autorizado' });
    }

    const result = await pool.query(
      'UPDATE properties SET name = $1, description = $2, location = $3, price = $4, bedrooms = $5, bathrooms = $6, max_guests = $7, amenities = $8, updated_at = NOW() WHERE id = $9 RETURNING *',
      [name, description, location, price, bedrooms, bathrooms, maxGuests, JSON.stringify(amenities), id]
    );

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error al actualizar propiedad:', error);
    res.status(500).json({ error: 'Error en el servidor' });
  }
});

// Eliminar propiedad
app.delete('/api/properties/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    // Verificar que el usuario es el propietario
    const propertyResult = await pool.query('SELECT owner_id FROM properties WHERE id = $1', [id]);
    if (propertyResult.rows.length === 0) {
      return res.status(404).json({ error: 'Propiedad no encontrada' });
    }

    if (propertyResult.rows[0].owner_id !== req.user.id) {
      return res.status(403).json({ error: 'No autorizado' });
    }

    await pool.query('DELETE FROM properties WHERE id = $1', [id]);
    res.json({ message: 'Propiedad eliminada' });
  } catch (error) {
    console.error('Error al eliminar propiedad:', error);
    res.status(500).json({ error: 'Error en el servidor' });
  }
});

// Servir archivos estáticos del frontend
app.use(express.static(path.join(__dirname, '../dist')));

// SPA fallback
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../dist/index.html'));
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor INNOVA ejecutándose en puerto ${PORT}`);
});
