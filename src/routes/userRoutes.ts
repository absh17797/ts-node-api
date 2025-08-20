import { Router } from 'express';
import * as userController from '../controllers/userController';

export const userRoutes = Router();

userRoutes.post('/', userController.createUser);
userRoutes.get('/', userController.getUsers);
userRoutes.get('/:id', userController.getUserById);
userRoutes.put('/:id', userController.updateUser);
userRoutes.delete('/:id', userController.deleteUser);
