import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { UserRepository } from '../repository/userRepository';
import { SessionWithUser } from '../interfaces/sessionInterface';
import { SESSION_SECRET } from '../config/config';
import { RegisterUser } from '../interfaces/userInterfaces';

export const register = async (req: Request, res: Response) => {
  try {
    const { email, password, alias }: RegisterUser = req.body;

    if (!email || !password || !alias) {
      return res.status(400).json({ message: 'Email, password and alias are required' });
    }

    const avatarPath = req.file ? `uploads/${req.file.filename}` : 'uploads/avatar-default.png';
    const userId = await UserRepository.create({ email, password, alias, avatar: avatarPath });

    if (!userId) {
      res.status(400).json({ success: false, message: 'User already exists' });
      return;
    }

    res.status(201).json({ success: true, message: 'User registered successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Error creating user' });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await UserRepository.login(email, password);

    const jwtSecretKey = SESSION_SECRET || 'default_secret_key';
    const token = jwt.sign(user.toJSON(), jwtSecretKey, { expiresIn: '7d' });

    if (!token) {
      return res.status(500).json({ message: 'Error creating token' });
    }

    (req.session as SessionWithUser).user = {
      id: user.id.toString(),
      alias: user.alias,
      avatar: user.avatar,
      lastConnection: user.lastConnection,
    };

    return res.status(200).json({ success: true, message: 'User logged in successfully', token, user: (req.session as SessionWithUser).user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Error logging in user' });
  }
};

export const getCurrentUser = async (req: Request, res: Response) => {
  return res.status(200).json({ success: true, user: (req.session as SessionWithUser).user || null });
};

export const logout = (req: Request, res: Response) => {
  try {
    req.session.destroy((err: Error) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ success: false, message: 'Error logging out user' });
      }
    });

    res.clearCookie('connect.sid');
    return res.status(200).json({ success: true, message: 'User logged out successfully' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: 'Error logging out user' });
  }
};
