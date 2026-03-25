import express from 'express';

import tasksRouter from './routes/tasks.ts';

import path from 'path';
import { fileURLToPath } from "url";

import { connectToDatabase } from './db/database.service.ts';

export const client = await connectToDatabase();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

app.use('/tasks', tasksRouter);

app.use('/', express.static(path.join(__dirname, 'view')));
app.use((req, res) => {
    res.status(404).json({error: 'Nothing found'})
})

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})

