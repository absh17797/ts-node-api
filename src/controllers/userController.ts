import { Request, Response } from 'express';
import * as userService from '../services/userService';
import { User } from '../models/userModel';
import logger from '../utils/logger';

export const createUser = async (req: Request, res: Response) => {
  const { name, email, password }: User = req.body;
  try {
    const newUser = await userService.createUser({ name, email, password });
    res.status(201).json(newUser);
  } catch (error: any) {
    logger.error('Caught an error:', error.message);
    res.status(500).json({ message: error.message });
  }
};

export const getUsers = async (req: Request, res: Response) => {
  try {
    const users = await userService.getUsers();
    res.status(200).json(users);
  } catch (error: any) {
    logger.error('Caught an error:', error.message);
    res.status(500).json({ message: error.message });
  }
};

export const getUserById = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const user = await userService.getUserById(Number(id));
    if (!user) {
      logger.error(`User not found for ID: ${id}`);
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json(user);
  } catch (error: any) {
    logger.error('Caught an error:', error.message);
    res.status(500).json({ message: error.message });
  }
};

export const updateUser = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, email, password }: User = req.body;

  try {
    const updatedUser = await userService.updateUser(Number(id), { name, email, password });
    if (!updatedUser) {
      logger.error(`User not found for ID: ${id}`);
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json(updatedUser);
  } catch (error: any) {
    logger.error('Caught an error:', error.message);
    res.status(500).json({ message: error.message });
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const deletedUser = await userService.deleteUser(Number(id));
    if (!deletedUser) {
      logger.error(`User not found for ID: ${id}`);
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json({ message: 'User deleted' });
  } catch (error: any) {
    logger.error('Caught an error:', error.message);
    res.status(500).json({ message: error.message });
  }
};
