const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const prisma = require('./prismaClient');

// api routes
const { userRouter } = require('./routes/userRoute');
app.use('/api/users', userRouter);

const { jobRouter } = require('./routes/jobRoute');
app.use('/api/jobs', jobRouter);

app.listen(3000, () => {
    console.log('Backend running on http://localhost port 3000');
});