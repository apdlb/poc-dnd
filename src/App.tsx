import { useState, useCallback } from 'react';
import { DndContext, DragOverlay } from '@dnd-kit/core';
import type { DragEndEvent, DragStartEvent } from '@dnd-kit/core';
import { DraggableItem } from './components/DraggableItem';
import { Basket } from './components/Basket';
import { Receipt } from './components/Receipt';
import type { DraggableItemType, DroppedItem, ProfileInfo } from './types';

// Items disponibles para arrastrar
const ITEMS: DraggableItemType[] = [
  {
    id: 'video-camera',
    name: 'Cámara',
    emoji: '🎥',
    price: '∞€',
    description: 'Producción audiovisual',
  },
  {
    id: 'plushie',
    name: 'Peluche',
    emoji: '🧸',
    price: '∞€',
    description: 'Creatividad & Diversión',
  },
  {
    id: 'photo-camera',
    name: 'Foto',
    emoji: '📷',
    price: '∞€',
    description: 'Fotografía profesional',
  },
];

// Información del perfil - ¡Personaliza con tus datos!
const PROFILE: ProfileInfo = {
  name: 'Tu Nombre',
  title: 'Desarrollador & Creativo',
  email: 'tu@email.com',
  website: 'tuportfolio.com',
  tagline: 'Transformando ideas en experiencias digitales',
};

// Genera posiciones dispersas en la cesta evitando superposición
function generateScatteredPosition(existingItems: DroppedItem[]): { x: number; y: number } {
  const minDistance = 25; // Distancia mínima entre items
  const maxAttempts = 50;
  
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    // Genera posición dentro del área circular de la cesta (con margen)
    const angle = Math.random() * Math.PI * 2;
    const radius = 15 + Math.random() * 20; // Entre 15% y 35% del centro
    
    const x = 50 + Math.cos(angle) * radius;
    const y = 50 + Math.sin(angle) * radius;
    
    // Verifica que no se superponga con items existentes
    const hasCollision = existingItems.some((item) => {
      const dx = item.position.x - x;
      const dy = item.position.y - y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      return distance < minDistance;
    });
    
    if (!hasCollision) {
      return { x, y };
    }
  }
  
  // Fallback: posición semi-aleatoria si no encuentra espacio
  return {
    x: 30 + Math.random() * 40,
    y: 30 + Math.random() * 40,
  };
}

export default function App() {
  const [droppedItems, setDroppedItems] = useState<DroppedItem[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  
  const isComplete = droppedItems.length === ITEMS.length;
  const activeItem = ITEMS.find((item) => item.id === activeId);

  const handleDragStart = useCallback((event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  }, []);

  const handleDragEnd = useCallback((event: DragEndEvent) => {
    setActiveId(null);
    
    const { active, over } = event;
    
    if (over?.id === 'basket') {
      const item = ITEMS.find((i) => i.id === active.id);
      if (item && !droppedItems.find((d) => d.id === item.id)) {
        const position = generateScatteredPosition(droppedItems);
        const rotation = -15 + Math.random() * 30; // Rotación aleatoria
        
        setDroppedItems((prev) => [
          ...prev,
          {
            ...item,
            position,
            rotation,
          },
        ]);
      }
    }
  }, [droppedItems]);

  const handleReset = useCallback(() => {
    setDroppedItems([]);
  }, []);

  return (
    <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div 
        className="relative w-full h-full min-h-screen overflow-hidden"
        style={{
          background: `
            linear-gradient(135deg, #fef3c7 0%, #fde68a 50%, #fcd34d 100%)
          `,
        }}
      >
        {/* Background pattern */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              radial-gradient(circle at 25px 25px, #92400e 2px, transparent 2px),
              radial-gradient(circle at 75px 75px, #92400e 2px, transparent 2px)
            `,
            backgroundSize: '100px 100px',
          }}
        />
        
        {/* Main content */}
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4 gap-8">
          {/* Header text */}
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-amber-900 mb-2 drop-shadow-sm">
              Bienvenido a mi Portfolio
            </h1>
            <p className="text-amber-700 text-lg">
              {isComplete 
                ? '¡Perfecto! Aquí tienes tu ticket 🎉' 
                : 'Arrastra los elementos a la cesta para descubrir más sobre mí'
              }
            </p>
          </div>
          
          {/* Main interaction area */}
          {!isComplete ? (
            <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-20">
              {/* Draggable items */}
              <div className="flex flex-wrap justify-center gap-4 md:flex-col">
                {ITEMS.map((item) => (
                  <DraggableItem
                    key={item.id}
                    item={item}
                    isDropped={droppedItems.some((d) => d.id === item.id)}
                  />
                ))}
              </div>
              
              {/* Basket */}
              <Basket droppedItems={droppedItems} isComplete={isComplete} />
            </div>
          ) : (
            <Receipt items={droppedItems} profile={PROFILE} show={isComplete} />
          )}
          
          {/* Reset button */}
          {droppedItems.length > 0 && (
            <button
              onClick={handleReset}
              className="
                px-6 py-3 rounded-full
                bg-amber-800 text-amber-50
                font-medium tracking-wide uppercase text-sm
                shadow-lg shadow-amber-900/30
                hover:bg-amber-700 hover:scale-105
                active:scale-95
                transition-all duration-200
              "
            >
              {isComplete ? '🔄 Empezar de nuevo' : '↩️ Reiniciar'}
            </button>
          )}
          
          {/* Progress indicator */}
          {!isComplete && droppedItems.length > 0 && (
            <div className="flex items-center gap-2">
              {ITEMS.map((item) => (
                <div
                  key={item.id}
                  className={`
                    w-3 h-3 rounded-full transition-all duration-300
                    ${droppedItems.find((d) => d.id === item.id) 
                      ? 'bg-emerald-500 scale-110' 
                      : 'bg-amber-300'
                    }
                  `}
                />
              ))}
              <span className="text-xs text-amber-600 ml-2">
                {droppedItems.length}/{ITEMS.length}
              </span>
            </div>
          )}
        </div>
        
        {/* Drag overlay for better visual feedback */}
        <DragOverlay>
          {activeItem && (
            <div className="
              flex flex-col items-center justify-center
              w-28 h-28 rounded-2xl
              bg-gradient-to-br from-amber-50 to-orange-100
              border-2 border-amber-300
              shadow-2xl shadow-amber-900/30
              rotate-6 scale-110
            ">
              <span className="text-5xl mb-1">{activeItem.emoji}</span>
              <span className="text-xs font-medium text-amber-900/80 tracking-wide uppercase">
                {activeItem.name}
              </span>
            </div>
          )}
        </DragOverlay>
      </div>
    </DndContext>
  );
}
