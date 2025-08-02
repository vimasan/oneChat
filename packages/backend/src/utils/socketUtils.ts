import { Server, Socket } from 'socket.io';
import { UserRepository } from '../repository/userRepository';
import { MessageRepository } from '../repository/messageRepository';
import { Message } from '../interfaces/messageInterfaces';

export const configureSocket = (io: Server) => {
  io.use(async (socket: Socket & { request: any }, next) => {
    try {
      if (!socket.request.session?.user) {
        return next(new Error('Unauthorized'));
      }

      // attach user to socket
      socket.data.user = socket.request.session.user;

      next();
    } catch (error) {
      console.log('--- Error ---');
      next(error as Error);
    }
  });

  io.on('connection', async (socket: Socket) => {
    const user = socket.data.user;
    if (!user) {
      return socket.disconnect();
    }

    await UserRepository.updateLastConnection(user.id);

    const latestMessages = await MessageRepository.getAllMessages();
    io.emit('latest-messages', latestMessages);

    const updateOnlineUsers = async () => {
      const users = await UserRepository.findConnectedUsers();
      io.emit('online-users', users);
    };

    socket.on('send-message', async (msg: string) => {
      const message: Message  = {
        content: msg,
        from: {
          id: socket.data.user!.id,
          alias:socket.data.user!.alias,
          avatar: socket.data.user!.avatar
        },
        timestamp: new Date(),
      };

      await MessageRepository.create(message);

      io.emit('receive-message', message);

    });

    socket.on('disconnect', async () => {
      const userId = socket.data.user!.id;
      await UserRepository.updateDisconnectUser(userId);
      updateOnlineUsers();
    });

    await updateOnlineUsers();
  });
};
