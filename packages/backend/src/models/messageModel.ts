import { Document, model, Schema } from 'mongoose';

export interface IMessage extends Document {
  content: string;
  from: {
    id: string;
    alias: string;
    avatar: string;
  },
  timestamp: Date;
}

const fromSchema = new Schema({
  id: {
    type: Schema.Types.ObjectId,
    ref: 'users',
    required: true,
  },
  alias: {
    type: String,
    required: true,
  },
  avatar: {
    type: String,
    required: true,
  },
}, { _id: false });

const messageSchema = new Schema<IMessage>({
  content: {
    type: String,
    required: true,
  },
  from: {
    type: fromSchema,
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  }
});

export const MessageModel = model<IMessage>('Message', messageSchema);