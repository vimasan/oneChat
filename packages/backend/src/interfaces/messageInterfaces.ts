export interface Message {
  content: string;
  from: {
    id: string;
    alias: string;
    avatar: string;
  };
  timestamp: Date;
}