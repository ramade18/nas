
export type Category = 'All' | 'Clothes' | 'Books' | 'Electronics' | 'Furniture' | 'Others';

export interface Item {
  id: string;
  title: string;
  category: Category;
  description: string;
  imageUrl: string;
  donorId: string;
  donorName: string;
  status: 'available' | 'claimed';
  createdAt: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  timestamp: number;
}

export interface Conversation {
  id: string;
  itemId: string;
  donorId: string;
  receiverId: string;
  messages: ChatMessage[];
}
