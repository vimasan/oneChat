import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';

type RegisterBody = {
  email: string;
  password: string;
  alias: string;
}

export const register = async (req: Request, res: Response) => {
  try {
    const { email, password, alias }: RegisterBody = req.body;

    if (!email || !password || !alias) {
      return res.status(400).json({ message: 'Email, password and alias are required' });
    }

    //TODO: Create user and add image avatar
    const userId = '123';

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

    const user = { id: '123', email, password, alias: 'User' };

    const jwtSecretKey = process.env.SESSION_SECRET || 'default_secret_key';
    const token = jwt.sign(user, jwtSecretKey, { expiresIn: '7d' });

    if (!token) {
      return res.status(500).json({ message: 'Error creating token' });
    }

    //TODO: Add user to session

    return res.status(200).json({ success: true, message: 'User logged in successfully', token });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Error logging in user' });
  }
};

export const getCurrentUser = async (req: Request, res: Response) => {
  //TODO: Get user from session
  try {
    res.status(200).json({ success: true, message: 'User retrieved successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Error retrieving user' });
  }
};

export const logout = async (req: Request, res: Response) => {
  //TODO: Remove user from session
  try {
    res.status(200).json({ success: true, message: 'User logged out successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Error logging out user' });
  }
};




