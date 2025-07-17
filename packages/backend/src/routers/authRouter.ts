import express from 'express';
import { getCurrentUser, login, logout, register } from '../controllers/authController';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/logout', logout);
router.get('/current-user', getCurrentUser);

export default router;

