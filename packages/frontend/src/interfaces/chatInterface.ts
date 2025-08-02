export interface contentMessage {
  content: string;
  to?: number;
}

interface userMessage {
  id: number;
  alias: string;
  avatar: string;
}

export interface Message {
  content: string;
  from: userMessage;
  timestamp: Date;
}