export interface DraggableItemType {
  id: string;
  name: string;
  emoji: string;
  price: string;
  description: string;
}

export interface DroppedItem extends DraggableItemType {
  position: {
    x: number;
    y: number;
  };
  rotation: number;
}

export interface ProfileInfo {
  name: string;
  title: string;
  email: string;
  website: string;
  tagline: string;
}
