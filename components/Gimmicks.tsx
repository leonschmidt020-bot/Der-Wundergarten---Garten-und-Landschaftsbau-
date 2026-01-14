import React, { useEffect, useState } from 'react';

// A single lightweight flying item
const FlyingItem: React.FC<{ emoji: string, startX: number, startY: number, onDone: () => void }> = ({ emoji, startX, startY, onDone }) => {
    useEffect(() => {
        const timer = setTimeout(onDone, 1000);
        return () => clearTimeout(timer);
    }, [onDone]);

    return (
        <div
            className="fixed z-[9999] text-5xl pointer-events-none select-none will-change-transform"
            style={{
                left: startX,
                top: startY,
                animation: 'flyUpFade 0.8s ease-out forwards',
            }}
        >
            {emoji}
            <style>{`
                @keyframes flyUpFade {
                    0% { transform: translate(-50%, -50%) scale(0.5); opacity: 0; }
                    20% { transform: translate(-50%, -50%) scale(1.2); opacity: 1; }
                    100% { transform: translate(-50%, -150px) scale(1); opacity: 0; }
                }
            `}</style>
        </div>
    );
};

export const Gimmicks: React.FC = () => {
  const [activeItems, setActiveItems] = useState<{ id: number, emoji: string, x: number, y: number }[]>([]);

  useEffect(() => {
    const handleTrigger = (e: Event) => {
        const customEvent = e as CustomEvent;
        const { emoji, x, y } = customEvent.detail;
        triggerItem(emoji, x, y);
    };

    window.addEventListener('trigger-gimmick', handleTrigger);

    return () => {
        window.removeEventListener('trigger-gimmick', handleTrigger);
    };
  }, []);

  const triggerItem = (emoji: string, x: number, y: number) => {
      const id = Date.now() + Math.random();
      setActiveItems(prev => [...prev, { id, emoji, x, y }]);
  };

  const removeItem = (id: number) => {
      setActiveItems(prev => prev.filter(item => item.id !== id));
  };

  return (
    <>
        {activeItems.map(item => (
            <FlyingItem
                key={item.id}
                emoji={item.emoji}
                startX={item.x}
                startY={item.y}
                onDone={() => removeItem(item.id)}
            />
        ))}
    </>
  );
};