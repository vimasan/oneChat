import { User } from '../interfaces/userInterfaces';
import { UserModel } from '../models/userModel';
import { Validator } from './validator';

export class UserRepository {
  static async create(user: User) {
    Validator.alias(user.alias);
    Validator.email(user.email);
    Validator.password(user.password);

    const userExist = await UserModel.findOne({ email: user.email });
    if (userExist) throw new Error('User already exists');

    const newUser = await UserModel.create(user);

    return newUser.id;
  }

  static async login(email: string, password: string) {
    Validator.email(email);
    Validator.password(password);

    const user = await UserModel.findOne({ email });
    if (!user) throw new Error('User not found');

    const isPasswordValid = await user.correctPassword(password, user.password);
    if (!isPasswordValid) throw new Error('Invalid password');

    return user;
  }

  static async findByEmail(email: string) {
    Validator.email(email);
    const user = await UserModel.findOne({ email });
    if (!user) throw new Error('User not found');
    return user;
  }

  static async updateLastConnection(userId: string) {
    await UserModel.findByIdAndUpdate(userId, {
      socketId: userId,
      lastConnection: new Date()
    });
  }

  static async findConnectedUsers() {
    const users = await UserModel.find({ socketId: { $exists: true } }).select(
      'alias avatar socketId lastConnection'
    );

    return users;
  }

  static async updateDisconnectUser(userId: string) {
    await UserModel.findByIdAndUpdate(userId, { $unset: { socketId: 1 } });
  }
}
