import { Router } from "express";
import { prisma } from "../../db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const router = Router();
const JWT = process.env.JWT;

// POST -> /api/auth/register
router.post('/register', async (req, res) => {
    if (!req.body) return res.status(400).json({error: 'No body provided'});
    const {email, password} = req.body;

    if (!email || !password) {
        return res.status(400).json({error: 'Email and password are required'});
    }

    const hashed = await bcrypt.hash(password, 10);

    try {
        const user = await prisma.user.create({
            data: {email, password: hashed},
            select: {id: true, email: true}
        });
        return res.status(201).json({user});
    } catch (err: any) {
        if (err?.code === "P2002") return res.status(409).json({error: "Email already used"});
        throw err;
    }
});

// POST -> /api/auth/login
router.post('/login', async (req, res) => {
    if (!req.body) return res.status(400).json({error: 'No body provided'});
    const {email, password} = req.body;

    if (!email || !password) {
        return res.status(400).json({error: 'Email and password are required'});
    }

    const user = await prisma.user.findUnique({where: {email}});

    if (!user) {
        return res.status(401).json({error: "Invalid credentials"});
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
        return res.status(401).json({error: "Invalid credentials"});
    }

    const token = jwt.sign(
        { userId: user.id, email: user.email },
        JWT as string,
        { expiresIn: "1h" }
    );

    return res.json({token, user: {id: user.id, email: user.email}});
});

export default router;