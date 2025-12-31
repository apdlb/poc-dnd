import { useDroppable } from '@dnd-kit/core';
import type { DroppedItem } from '../types';

interface BasketProps {
  droppedItems: DroppedItem[];
  isComplete: boolean;
}

export function Basket({ droppedItems, isComplete }: BasketProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: 'basket',
  });

  return (
    <div
      ref={setNodeRef}
      className={`
        relative w-72 h-72 rounded-full
        transition-all duration-500 ease-out
        ${isOver ? 'scale-105' : ''}
        ${isComplete ? 'scale-95 opacity-80' : ''}
      `}
    >
      {/* Basket shadow */}
      <div className="absolute inset-0 rounded-full bg-amber-950/20 blur-xl translate-y-4" />
      
      {/* Basket outer rim */}
      <div 
        className={`
          absolute inset-0 rounded-full
          bg-gradient-to-br from-amber-600 via-amber-700 to-amber-800
          shadow-2xl
          transition-all duration-300
          ${isOver ? 'ring-4 ring-emerald-400 ring-offset-4 ring-offset-amber-50' : ''}
        `}
      >
        {/* Wicker pattern overlay */}
        <div 
          className="absolute inset-2 rounded-full opacity-30"
          style={{
            backgroundImage: `
              repeating-linear-gradient(
                0deg,
                transparent,
                transparent 8px,
                rgba(139, 69, 19, 0.5) 8px,
                rgba(139, 69, 19, 0.5) 10px
              ),
              repeating-linear-gradient(
                90deg,
                transparent,
                transparent 8px,
                rgba(139, 69, 19, 0.5) 8px,
                rgba(139, 69, 19, 0.5) 10px
              )
            `,
          }}
        />
      </div>
      
      {/* Basket inner area */}
      <div 
        className={`
          absolute inset-6 rounded-full
          bg-gradient-to-br from-amber-100 via-amber-200 to-amber-300
          shadow-inner
          transition-all duration-300
          ${isOver ? 'from-emerald-50 via-emerald-100 to-emerald-200' : ''}
        `}
      >
        {/* Inner wicker texture */}
        <div 
          className="absolute inset-0 rounded-full opacity-20"
          style={{
            backgroundImage: `
              radial-gradient(circle at 30% 30%, rgba(139, 69, 19, 0.3) 2px, transparent 2px),
              radial-gradient(circle at 70% 70%, rgba(139, 69, 19, 0.3) 2px, transparent 2px)
            `,
            backgroundSize: '20px 20px',
          }}
        />
        
        {/* Dropped items */}
        {droppedItems.map((item) => (
          <div
            key={item.id}
            className="absolute transition-all duration-500 ease-out"
            style={{
              left: `${item.position.x}%`,
              top: `${item.position.y}%`,
              transform: `translate(-50%, -50%) rotate(${item.rotation}deg)`,
            }}
          >
            <div className="relative">
              <span 
                className="text-4xl drop-shadow-lg animate-bounce"
                style={{ animationDuration: '2s', animationDelay: `${Math.random() * 0.5}s` }}
              >
                {item.emoji}
              </span>
              {/* Small shadow under item */}
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-6 h-2 bg-amber-900/20 rounded-full blur-sm" />
            </div>
          </div>
        ))}
        
        {/* Empty state hint */}
        {droppedItems.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className={`
              text-center transition-all duration-300
              ${isOver ? 'scale-110 opacity-100' : 'opacity-50'}
            `}>
              <div className="text-3xl mb-2">🛒</div>
              <span className="text-xs text-amber-700 font-medium tracking-wider uppercase">
                {isOver ? '¡Suelta aquí!' : 'Arrastra aquí'}
              </span>
            </div>
          </div>
        )}
      </div>
      
      {/* Basket handle (decorative) */}
      <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-32 h-16">
        <div className="absolute inset-0 border-4 border-amber-700 rounded-t-full border-b-0 opacity-80" />
        <div className="absolute inset-1 border-4 border-amber-600 rounded-t-full border-b-0 opacity-60" />
      </div>
    </div>
  );
}

