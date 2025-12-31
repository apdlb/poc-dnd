import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import type { DraggableItemType } from '../types';

interface DraggableItemProps {
  item: DraggableItemType;
  isDropped: boolean;
}

export function DraggableItem({ item, isDropped }: DraggableItemProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: item.id,
    data: item,
  });

  const style = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.8 : 1,
    cursor: isDragging ? 'grabbing' : 'grab',
  };

  if (isDropped) {
    return null;
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`
        group relative flex flex-col items-center justify-center
        w-28 h-28 rounded-2xl
        bg-gradient-to-br from-amber-50 to-orange-100
        border-2 border-amber-200
        shadow-lg shadow-amber-900/10
        transition-all duration-300 ease-out
        hover:scale-110 hover:shadow-xl hover:shadow-amber-900/20
        hover:border-amber-300
        ${isDragging ? 'scale-110 rotate-6 z-50' : ''}
        select-none touch-none
      `}
    >
      <span className="text-5xl mb-1 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
        {item.emoji}
      </span>
      <span className="text-xs font-medium text-amber-900/80 tracking-wide uppercase">
        {item.name}
      </span>
      
      {/* Decorative corner */}
      <div className="absolute -top-1 -right-1 w-4 h-4 bg-amber-400 rounded-full opacity-60" />
      
      {/* Price tag */}
      <div className="absolute -bottom-2 -right-2 px-2 py-0.5 bg-emerald-500 text-white text-[10px] font-bold rounded-full shadow-md">
        {item.price}
      </div>
    </div>
  );
}

