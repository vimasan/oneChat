import { Message } from '../interfaces/messageInterfaces';
import { MessageModel } from '../models/messageModel';

export class MessageRepository {
  static async create(message: Message) {
    const newMessage = await MessageModel.create(message);
    return newMessage;
  }

  static async getAllMessages() {
    return await MessageModel.find();
  }
}
