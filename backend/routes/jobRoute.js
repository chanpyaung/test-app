// routes/userRoutes.js
const express = require('express');
const prisma = require('../prismaClient');
const bcrypt = require('bcrypt');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const jobs = await prisma.job.findMany();
    res.status(200).json(jobs);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Could not fetch jobs.' });
  }
});

router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const job = await prisma.job.findUnique({
      where: { id: parseInt(id) },
    });

    if (!job) {
      return res.status(404).json({ error: 'Job not found.' });
    }

    res.status(200).json(job);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Could not fetch job.' });
  }
});

router.post('/', async (req, res) => {
  const { company, position, link, notes, authorId } = req.body;

  if (!company || !position || !authorId) {
    return res.status(400).json({ error: 'Company, position, and authorId are required.' });
  }

  try {
    const newJob = await prisma.job.create({
      data: {
        company,
        position,
        link,
        notes,
        authorId: parseInt(authorId),
      },
    });
    res.status(201).json(newJob);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Could not create job.' });
  }
});

router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { company, position, link, notes, status, authorId } = req.body;
  const dataToUpdate = {};

  if (company) dataToUpdate.company = company;
  if (position) dataToUpdate.position = position;
  if (link) dataToUpdate.link = link;
  if (notes) dataToUpdate.notes = notes;
  if (status) dataToUpdate.status = status;

  try {
    const job = await prisma.job.findUnique({
      where: { id: parseInt(id) },
    });

    if (!job) {
      return res.status(404).json({ error: 'Job not found.' });
    }

    if (job.authorId !== parseInt(authorId)) {
      return res.status(403).json({ error: 'Unauthorized to update this job.' });
    }

    const updatedJob = await prisma.job.update({
      where: { id: parseInt(id) },
      data: dataToUpdate,
    });
    res.status(200).json(updatedJob);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Could not update job.' });
  }
});

router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  const { authorId } = req.body;

  try {
    const job = await prisma.job.findUnique({
      where: { id: parseInt(id) },
    });

    if (!job) {
      return res.status(404).json({ error: 'Job not found.' });
    }

    if (job.authorId !== parseInt(authorId)) {
      return res.status(403).json({ error: 'Unauthorized to delete this job.' });
    }

    await prisma.job.delete({
      where: { id: parseInt(id) },
    });
    res.status(204).send();
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Could not delete job.' });
  }
});

module.exports = { jobRouter: router };
