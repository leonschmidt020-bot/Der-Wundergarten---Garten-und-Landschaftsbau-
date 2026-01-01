import React, { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

const OpeningStatus: React.FC = () => {
  const [status, setStatus] = useState<{ isOpen: boolean; text: string; color: string }>({ 
    isOpen: false, 
    text: '', 
    color: 'bg-gray-500' 
  });

  useEffect(() => {
    const checkTime = () => {
      const now = new Date();
      const day = now.getDay(); // 0 = Sun, 1 = Mon, ..., 6 = Sat
      const hour = now.getHours();
      const minute = now.getMinutes();
      const currentTime = hour + minute / 60;

      // Opening hours: Mon-Fri 08:00 - 18:00
      const openHour = 8;
      const closeHour = 18;
      
      const isWeekday = day >= 1 && day <= 5;
      const isOpenNow = isWeekday && currentTime >= openHour && currentTime < closeHour;

      if (isOpenNow) {
        const remainingHours = Math.floor(closeHour - currentTime);
        const remainingMinutes = Math.floor((closeHour - currentTime - remainingHours) * 60);
        
        let timeText = '';
        if (remainingHours > 0) {
             timeText = `noch ${remainingHours} Std. geöffnet`;
        } else {
             timeText = `noch ${remainingMinutes} Min. geöffnet`;
        }

        setStatus({
          isOpen: true,
          text: `Geöffnet • ${timeText}`,
          color: 'bg-green-500'
        });
      } else {
        // Closed
        let nextOpenText = '';
        if (day === 5 && currentTime >= closeHour) { // Friday after 18:00
             nextOpenText = 'Öffnet Montag 08:00';
        } else if (day === 6 || day === 0) { // Weekend
             nextOpenText = 'Öffnet Montag 08:00';
        } else if (currentTime < openHour) { // Weekday morning
             const hoursUntilOpen = Math.floor(openHour - currentTime);
             nextOpenText = `Öffnet in ${hoursUntilOpen} Std.`;
        } else { // Weekday evening
             nextOpenText = 'Öffnet morgen 08:00';
        }

        setStatus({
          isOpen: false,
          text: `Geschlossen • ${nextOpenText}`,
          color: 'bg-red-500' // Using red/gray for closed state, keeping it subtle
        });
      }
    };

    checkTime();
    const interval = setInterval(checkTime, 60000); // Update every minute
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 text-sm font-medium text-white shadow-lg animate-fade-in">
      <div className="relative">
        <div className={`w-2.5 h-2.5 rounded-full ${status.isOpen ? 'bg-accent' : 'bg-red-400'}`}></div>
        {status.isOpen && <div className="absolute inset-0 rounded-full bg-accent animate-ping opacity-75"></div>}
      </div>
      <span>{status.text}</span>
    </div>
  );
};

export default OpeningStatus;