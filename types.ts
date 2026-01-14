export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  price: string;
  category: string;
  image: string; // Made mandatory for the new design
  popular?: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  image?: string;
  timestamp: number;
}

export type AspectRatio = '1:1' | '3:4' | '4:3' | '9:16' | '16:9';
export type ImageSize = '1K' | '2K' | '4K';

declare global {
  interface Window {
    aistudio?: {
      hasSelectedApiKey?: () => Promise<boolean>;
      openSelectKey?: () => Promise<void>;
      googleMaps?: any; // Add other properties if known, otherwise 'any' is safe for unknown injections
    };
  }
}
