// routes/userRoutes.js
const express = require('express');
const prisma = require('../prismaClient');
const bcrypt = require('bcrypt');

const router = express.Router();

// GET all users; in real world, we might not want to expose this endpoint
router.get('/', async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      // Include the related jobs for each user
      include: { jobs: true },
    });
    res.status(200).json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Could not fetch users.' });
  }
});

// GET a single user by ID
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const user = await prisma.user.findUnique({
      where: { id: parseInt(id) },
      include: { jobs: true },
    });

    if (!user) {
      return res.status(404).json({ error: 'User not found.' });
    }

    res.status(200).json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Could not fetch user.' });
  }
});

// POST to create a new user or register
router.post('/register', async (req, res) => {
  const { email, name, password } = req.body;

  // Basic validation to ensure required fields are present
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
      },
    });
    // Return 201 status for successful creation
    res.status(201).json(newUser);
  } catch (error) {
    console.error(error);
    // Check for unique constraint error (e.g., email already exists)
    if (error.code === 'P2002') {
      res.status(409).json({ error: 'A user with this email already exists.' });
    } else {
      res.status(500).json({ error: 'Could not create user.' });
    }
  }
});

// PUT to update a user
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { email, name, password } = req.body;
  const dataToUpdate = {};

  if (email) dataToUpdate.email = email;
  if (name) dataToUpdate.name = name;
  if (password) dataToUpdate.password = await bcrypt.hash(password, 10);

  try {
    const updatedUser = await prisma.user.update({
      where: { id: parseInt(id) },
      data: dataToUpdate,
    });
    res.status(200).json(updatedUser);
  } catch (error) {
    console.error(error);
    if (error.code === 'P2025') {
      res.status(404).json({ error: 'User not found.' });
    } else if (error.code === 'P2002') {
      res.status(409).json({ error: 'Email already in use.' });
    } else {
      res.status(500).json({ error: 'Could not update user.' });
    }
  }
});

// DELETE a user
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.user.delete({
      where: { id: parseInt(id) },
    });
    // Return 204 for successful deletion with no content
    res.status(204).send();
  } catch (error) {
    console.error(error);
    if (error.code === 'P2025') {
      res.status(404).json({ error: 'User not found.' });
    } else {
      res.status(500).json({ error: 'Could not delete user.' });
    }
  }
});


module.exports = { userRouter: router };
