import { Router } from "express";
import { prisma } from "../../db.js";
import { requireAuth } from "../../authMiddleware.js";

const router = Router();
router.use(requireAuth);

// GET -> /api/tasks
router.get('/', async (req, res) => {
  const tasks = await prisma.task.findMany({where: {userId: req.userId}});
  return res.json(tasks);
});

// GET:id -> /api/tasks:id
router.get('/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  if (Number.isNaN(id)) return res.status(400).json({error: 'Invalid id'});
  try {
    const task = await prisma.task.findFirstOrThrow({where: {id, userId: req.userId}});
    return res.status(200).json(task);
  } catch(err) {
    return res.status(404).json({error: 'Task with such id don\'t exists'});
  }
})

// POST -> /api/tasks
router.post('/', async (req, res) => {
  if (!req.body) return res.status(400).json({error: 'No body provided'});
  const {title} = req.body;
  if (!title) return res.status(400).json({error: 'Title is required'});

  const newTask = await prisma.task.create({
    data: { title, userId: req.userId }
  });
  return res.status(201).json(newTask);
});

// DELETE -> /api/tasks:id
router.delete('/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  if (Number.isNaN(id)) return res.status(400).json({error: 'Invalid id'});
  
  try {
    await prisma.task.delete({where: {id, userId: req.userId}});
    return res.sendStatus(204);
  } catch (err) {
    return res.status(404).json({error: 'Task not found'});
  }
});

// PUT -> /api/tasks:id
router.put('/:id', async (req, res) => {
  if (!req.body) return res.status(400).json({error: 'No body provided'});
  const id = parseInt(req.params.id);
  if (Number.isNaN(id)) return res.status(400).json({ error: 'Invalid id' });

  const { title, status } = req.body;
  const data: { title?: string; status?: string } = {};
  if (title !== undefined) data.title = title;
  if (status !== undefined) data.status = status;

  if (Object.keys(data).length === 0) {
    return res.status(400).json({ error: 'No fields to update' });
  }

  try {
    const updatedTask = await prisma.task.update({
      where: { id, userId: req.userId },
      data,
    });
    return res.json(updatedTask);
  } catch (err) {
    return res.status(404).json({ error: 'Task not found' });
  }
});

export default router;