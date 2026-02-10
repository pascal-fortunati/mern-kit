import { query } from '../config/db.js';
import bcrypt from 'bcrypt';

// Modèle utilisateur
const User = {
    async findByEmail(email) {
        const sql = 'SELECT * FROM users WHERE email = ?';
        const results = await query(sql, [email.toLowerCase()]);
        return results[0] || null;
    },

    async findById(id) {
        const sql = `
            SELECT id, email, firstname, lastname, created_at
            FROM users
            WHERE id = ?
        `;
        const results = await query(sql, [id]);
        return results[0] || null;
    },

    async create({ email, password, firstname, lastname }) {
        const hashedPassword = await bcrypt.hash(password, 10);

        const sql = `
            INSERT INTO users (email, password, firstname, lastname)
            VALUES (?, ?, ?, ?)
        `;

        try {
            const result = await query(sql, [
                email.toLowerCase(),
                hashedPassword,
                firstname,
                lastname
            ]);

            return { id: result.insertId, email, firstname, lastname };

        } catch (err) {
            if (err.code === 'ER_DUP_ENTRY') {
                throw new Error('Email déjà utilisé');
            }
            throw err;
        }
    },

    async verifyPassword(plainPassword, hashedPassword) {
        return bcrypt.compare(plainPassword, hashedPassword);
    }
};

export default User;