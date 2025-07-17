import express, { RequestHandler } from 'express';
import multer from 'multer';
import path from 'path';
import { getCurrentUser, login, logout, register } from '../controllers/authController';

const router = express.Router();

const storeImageAvatar = (): RequestHandler => {
  const storage = multer.diskStorage({
    destination: (_req, _file, cb) => {
      cb(null, 'uploads');
    },
    filename: (_req, file, cb) => {
      const uniqueSuffix = `${Date.now()} - ${Math.round(Math.random() * 1E9)}`;
      cb(null, `avatar-${uniqueSuffix}${path.extname(file.originalname)}`);
    },
  });

  const upload = multer({ storage });

  return upload.single('avatar');
};

router.post('/register', storeImageAvatar(), register);
router.post('/login', login);
router.post('/logout', logout);
router.get('/current-user', getCurrentUser);

export default router;

