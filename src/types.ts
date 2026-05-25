export interface MemoryPhoto {
  id: string;
  url: string;
  caption: string;
  date?: string;
}

export interface WishMessage {
  id: string;
  sender: string;
  text: string;
  timestamp: string;
}
