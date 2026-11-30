import express from 'express';
import cors from 'cors';
import tasksRouter from './api/routes/tasks.js';
import authRouter from './api/routes/auth.js';

export const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/tasks', tasksRouter);
app.use('/api/auth', authRouter);

app.get('/api/health', (req, res) => {
    res.json({status: 'ok', timestamp: new Date().toISOString()})
    console.log(req);
})

if (process.env.NODE_ENV !== 'test') {
    app.listen(process.env.SERVER_PORT, () => console.log('Server running on port 3001'));
}