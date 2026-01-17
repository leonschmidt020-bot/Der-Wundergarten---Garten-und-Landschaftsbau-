import React, { useState, useEffect } from 'react';
import { openingHoursConfig } from '../data/openingHours';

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

      const { open: openHour, close: closeHour } = openingHoursConfig.hours;
      
      const isWeekday = day >= 1 && day <= 5;
      const isOpenNow = isWeekday && currentTime >= openHour && currentTime < closeHour;

      if (isOpenNow) {
        const remainingHours = Math.floor(closeHour - currentTime);
        const remainingMinutes = Math.floor((closeHour - currentTime - remainingHours) * 60);
        
        let timeText = '';
        if (remainingHours > 0) {
             timeText = openingHoursConfig.text.remainingHours.replace('{hours}', remainingHours.toString());
        } else {
             timeText = openingHoursConfig.text.remainingMinutes.replace('{minutes}', remainingMinutes.toString());
        }

        setStatus({
          isOpen: true,
          text: `${openingHoursConfig.text.open} • ${timeText}`,
          color: 'bg-green-500'
        });
      } else {
        // Closed
        let nextOpenText = '';
        if (day === 5 && currentTime >= closeHour) { // Friday after 18:00
             nextOpenText = openingHoursConfig.text.opensMonday;
        } else if (day === 6 || day === 0) { // Weekend
             nextOpenText = openingHoursConfig.text.opensMonday;
        } else if (currentTime < openHour) { // Weekday morning
             const hoursUntilOpen = Math.floor(openHour - currentTime);
             nextOpenText = openingHoursConfig.text.opensIn.replace('{hours}', hoursUntilOpen.toString());
        } else { // Weekday evening
             nextOpenText = openingHoursConfig.text.opensTomorrow;
        }

        setStatus({
          isOpen: false,
          text: `${openingHoursConfig.text.closed} • ${nextOpenText}`,
          color: 'bg-red-500'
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