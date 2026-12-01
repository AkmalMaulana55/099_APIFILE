const db = require('../models');
const bycrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const penulis = db.Penulis;

async function register(req, res) {
    try {
        const { nama, email, password } = req.body;
        if (!nama || !email || !password) {
            return res.status(400).json({ 
                message: 'Nama, email, dan password wajib diisi.' 
            });
        }

        const existingPenulis = await penulis.findOne({ 
            where: { email } 
        });

        if (existingPenulis) {
            return res.status(400).json({ 
                message: 'Email sudah terdaftar.' 
            });
        }

        const hashedPassword = await bycrypt.hash(password, 10);
        const penulis = await penulis.create({
            nama,
            email,
            password: hashedPassword
        });

        return res.status(201).json({
            message: 'Registrasi berhasil.',
            data: {
                id: penulis.id,
                nama: penulis.nama,
                email: penulis.email
            }
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

async function login(req, res) {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ 
                message: 'Email dan password wajib diisi.' 
            });
        }

        const penulis = await penulis.findOne({
            where: { email }
        });

        if (!penulis) {
            return res.status(401).json({ 
                message: 'Email atau passsword salah.' 
            });
        }

        const validPassword = await bycrypt.compare(password, penulis.password);
        if (!validPassword) {
            return res.status(401).json({ 
                message: 'Email atau password salah.' 
            });
        }

        const token = jwt.sign(
            {
                id: penulis.id,
                nama: penulis.nama,
                email: penulis.email
            },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
        );
        return res.status(200).json({
            message: 'Login berhasil.',
            token
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}
module.exports = { register, login };