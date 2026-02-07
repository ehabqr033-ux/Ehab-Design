export interface Project {
  id: number;
  title: string;
  category: string;
  imageUrl: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  isTyping?: boolean;
}

export interface QuickQuestion {
  question: string;
  answer: string;
}