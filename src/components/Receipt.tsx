import type { DroppedItem, ProfileInfo } from '../types';

interface ReceiptProps {
  items: DroppedItem[];
  profile: ProfileInfo;
  show: boolean;
}

export function Receipt({ items, profile, show }: ReceiptProps) {
  if (!show) return null;

  return (
    <div 
      className={`
        relative max-w-sm mx-auto
        transform transition-all duration-700 ease-out
        ${show ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}
      `}
    >
      {/* Receipt paper */}
      <div className="relative bg-amber-50 shadow-2xl">
        {/* Top torn edge */}
        <div 
          className="absolute -top-3 left-0 right-0 h-3 bg-amber-50"
          style={{
            clipPath: 'polygon(0% 100%, 4% 60%, 8% 100%, 12% 60%, 16% 100%, 20% 60%, 24% 100%, 28% 60%, 32% 100%, 36% 60%, 40% 100%, 44% 60%, 48% 100%, 52% 60%, 56% 100%, 60% 60%, 64% 100%, 68% 60%, 72% 100%, 76% 60%, 80% 100%, 84% 60%, 88% 100%, 92% 60%, 96% 100%, 100% 60%, 100% 100%)',
          }}
        />
        
        {/* Receipt content */}
        <div className="px-6 py-8 font-mono text-sm">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="text-2xl mb-2">🛍️</div>
            <h2 className="text-lg font-bold text-amber-900 tracking-wider uppercase">
              Portfolio Receipt
            </h2>
            <p className="text-xs text-amber-600 mt-1">
              {new Date().toLocaleDateString('es-ES', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>
          
          {/* Divider */}
          <div className="border-t-2 border-dashed border-amber-300 my-4" />
          
          {/* Items list */}
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-xs text-amber-500 uppercase tracking-wider">
              <span>Artículo</span>
              <span>Precio</span>
            </div>
            {items.map((item) => (
              <div key={item.id} className="flex justify-between items-center">
                <span className="flex items-center gap-2">
                  <span>{item.emoji}</span>
                  <span className="text-amber-800">{item.description}</span>
                </span>
                <span className="text-amber-900 font-bold">{item.price}</span>
              </div>
            ))}
          </div>
          
          {/* Divider */}
          <div className="border-t-2 border-dashed border-amber-300 my-4" />
          
          {/* Total */}
          <div className="flex justify-between items-center text-lg font-bold mb-6">
            <span className="text-amber-700">TOTAL CREATIVIDAD</span>
            <span className="text-emerald-600">∞</span>
          </div>
          
          {/* Profile section */}
          <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-lg p-4 -mx-2">
            <div className="text-center">
              <div className="text-3xl mb-2">👨‍💻</div>
              <h3 className="text-xl font-bold text-amber-900">{profile.name}</h3>
              <p className="text-amber-700 font-medium">{profile.title}</p>
              <p className="text-xs text-amber-600 mt-2 italic">"{profile.tagline}"</p>
              
              <div className="mt-4 space-y-1 text-xs">
                <p className="text-amber-700">
                  <span className="opacity-60">✉️</span> {profile.email}
                </p>
                <p className="text-amber-700">
                  <span className="opacity-60">🌐</span> {profile.website}
                </p>
              </div>
            </div>
          </div>
          
          {/* Footer message */}
          <div className="text-center mt-6 text-xs text-amber-500">
            <p>¡Gracias por visitar mi portfolio!</p>
            <p className="mt-1 text-amber-400">* * * * * * * * * * *</p>
          </div>
          
          {/* Barcode decoration */}
          <div className="flex justify-center gap-0.5 mt-4">
            {Array.from({ length: 30 }).map((_, i) => (
              <div 
                key={i}
                className="bg-amber-800"
                style={{
                  width: Math.random() > 0.5 ? '2px' : '1px',
                  height: '24px',
                  opacity: 0.7 + Math.random() * 0.3,
                }}
              />
            ))}
          </div>
        </div>
        
        {/* Bottom torn edge */}
        <div 
          className="absolute -bottom-3 left-0 right-0 h-3 bg-amber-50"
          style={{
            clipPath: 'polygon(0% 0%, 4% 40%, 8% 0%, 12% 40%, 16% 0%, 20% 40%, 24% 0%, 28% 40%, 32% 0%, 36% 40%, 40% 0%, 44% 40%, 48% 0%, 52% 40%, 56% 0%, 60% 40%, 64% 0%, 68% 40%, 72% 0%, 76% 40%, 80% 0%, 84% 40%, 88% 0%, 92% 40%, 96% 0%, 100% 40%, 100% 0%)',
          }}
        />
      </div>
    </div>
  );
}

