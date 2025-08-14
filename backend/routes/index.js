import express from 'express';
import { getUsers, register, login, logout } from '../controllers/UserController.js';
import { verifyToken } from '../middleware/VerifiToken.js';
import { refreshToken } from '../controllers/RefreshToken.js';

const router = express.Router()
 
router.get('/users', verifyToken , getUsers);
router.post('/users/register', register);
router.post('/users/login', login);
router.get('/token', refreshToken);
router.delete('/logout', logout);


export default router;
