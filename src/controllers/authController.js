const prisma = require('../utils/prisma');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// 1. Register User
exports.register = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // Password hashing
        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await prisma.user.create({
            data: { email, password: hashedPassword }
        });

        res.status(201).json({ message: "User created", userId: user.id });
    } catch (error) {
        next(error); // Error middleware ko bhej dena
    }
};

// 2. Login User (Cookies & Sessions logic)
exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const user = await prisma.user.findUnique({ where: { email } });
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        // Token creation
        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });

        // Setting Cookie (Week 9 requirement)
        res.cookie('token', token, {
            httpOnly: true, // Security: browser JS access nahi kar sakta
            secure: process.env.NODE_ENV === 'production',
            maxAge: 3600000 // 1 hour
        });

        res.json({ message: "Login successful", token });
    } catch (error) {
        next(error);
    }
};