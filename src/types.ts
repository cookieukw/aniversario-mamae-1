export interface TimelineItem {
  id: string;
  year?: string;
  title: string;
  description: string;
}

export interface PolaroidMemory {
  id: string;
  imageUrl: string;
  caption: string;
  date: string;
  rotation: number; // degrees from -3 to +3
}

export interface SecretMessage {
  id: string;
  hint: string;
  content: string;
  x: number; // percentage from 5% to 95%
  y: number; // percentage from 10% to 90%
  size: number; // size in pixels
  rotation: number; // degrees of rotation
}

export interface GratitudeCard {
  id: string;
  title: string;
  reason: string;
}
