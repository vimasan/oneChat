import bcrypt from 'bcryptjs';
import { Document, model, Schema } from 'mongoose';

export interface IUser extends Document {
  avatar: string;
  alias: string;
  email: string;
  password: string;
  lastConnection: Date;
  socketId?: string
  correctPassword(potentialPassword: string, currentPassword: string): Promise<boolean>;
}

const userSchema = new Schema<IUser>({
  avatar: {
    type: String,
    default: 'uploads/avatar-default.png',
  },
  alias: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    minlength: 3,
    maxlength: 30,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    match: [/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/, 'Please fill a valid email address'],
  },
  password: {
    type: String,
    required: true,
    minlength: 6,
  },
  lastConnection: {
    type: Date,
    default: Date.now,
  },
  socketId: {
    type: String,
  }
});


userSchema.pre<IUser>('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  }
  try {
    this.password = await bcrypt.hash(this.password, 10);
    next();
  } catch (error: Error | unknown) {
    next(error as Error);
  }
});

userSchema.methods.correctPassword = async function (potentialPassword: string, userPassword: string): Promise<boolean> {
  return await bcrypt.compare(potentialPassword, userPassword);
};

export const UserModel = model<IUser>('User', userSchema);