export type ShopStatus = {
  isOpen: boolean;
  message: string;
  details: string;
  color: 'green' | 'red';
};

interface ExceptionDay {
  date: string; // Format YYYY-MM-DD
  reason: string;
}

// --- KONFIGURATION ---

// 1. Ausnahmen (Feiertage, Betriebsurlaub)
const EXCEPTIONS: ExceptionDay[] = [
  { date: '2025-12-25', reason: 'Weihnachten' },
  // Weitere Ausnahmen hier hinzufügen, z.B.:
  // { date: '2025-01-01', reason: 'Neujahr' },
];

// 2. Standard-Öffnungszeiten
const OPEN_HOUR = 10;
const OPEN_MINUTE = 30;
const CLOSE_HOUR = 21;
const CLOSE_MINUTE = 0;

// Hilfsfunktion: Ist heute ein Montag?
const isMonday = (date: Date) => date.getDay() === 1;

// Hilfsfunktion: Datum formatieren (z.B. "Dienstag, 12.05.")
const formatDate = (date: Date): string => {
  return date.toLocaleDateString('de-DE', { weekday: 'long', day: '2-digit', month: '2-digit' });
};

// Hilfsfunktion: Zeit formatieren (z.B. "10:30")
const formatTime = (hour: number, minute: number): string => {
  const m = minute.toString().padStart(2, '0');
  return `${hour}:${m}`;
};

// Hilfsfunktion: Ist ein Datum in der Ausnahmeliste?
const getException = (date: Date): string | null => {
  const dateString = date.toISOString().split('T')[0];
  const found = EXCEPTIONS.find(e => e.date === dateString);
  return found ? found.reason : null;
};

// Hauptfunktion zur Berechnung des nächsten Öffnungstermins
const getNextOpenDate = (startDate: Date): string => {
  let nextDate = new Date(startDate);
  // Wir schauen max 14 Tage in die Zukunft, um Endlosschleifen zu vermeiden
  for (let i = 0; i < 14; i++) {
    // Falls wir im ersten Durchlauf sind, prüfen wir, ob wir HEUTE noch öffnen (vor 10:30)
    if (i === 0) {
      const startMinutes = startDate.getHours() * 60 + startDate.getMinutes();
      const openMinutes = OPEN_HOUR * 60 + OPEN_MINUTE;

      // Wenn heute nicht Montag ist UND keine Ausnahme ist UND wir vor 10:30 sind
      if (!isMonday(nextDate) && !getException(nextDate) && startMinutes < openMinutes) {
        return `heute um ${formatTime(OPEN_HOUR, OPEN_MINUTE)} Uhr`;
      }

      // Ansonsten zum nächsten Tag springen
      nextDate.setDate(nextDate.getDate() + 1);
      nextDate.setHours(OPEN_HOUR, OPEN_MINUTE, 0, 0);
    } else {
      // Prüfen ob dieser Tag offen ist
      if (!isMonday(nextDate) && !getException(nextDate)) {
        // Wenn es morgen ist
        const tomorrow = new Date(startDate);
        tomorrow.setDate(tomorrow.getDate() + 1);
        if (nextDate.getDate() === tomorrow.getDate()) {
            return `morgen um ${formatTime(OPEN_HOUR, OPEN_MINUTE)} Uhr`;
        }
        // Ansonsten Datum ausgeben
        return `am ${formatDate(nextDate)} um ${formatTime(OPEN_HOUR, OPEN_MINUTE)} Uhr`;
      }
      nextDate.setDate(nextDate.getDate() + 1);
    }
  }
  return "demnächst";
};

export const getShopStatus = (): ShopStatus => {
  const now = new Date();
  const day = now.getDay(); // 0 = So, 1 = Mo, ...
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  const openMinutes = OPEN_HOUR * 60 + OPEN_MINUTE;
  const closeMinutes = CLOSE_HOUR * 60 + CLOSE_MINUTE;

  const exceptionReason = getException(now);

  // FALL 1: Ausnahme (Feiertag etc.)
  if (exceptionReason) {
    return {
      isOpen: false,
      color: 'red',
      message: 'Geschlossen',
      details: `Grund: ${exceptionReason} – Wir öffnen wieder ${getNextOpenDate(now)}`
    };
  }

  // FALL 2: Montag (Ruhetag)
  if (day === 1) {
    return {
      isOpen: false,
      color: 'red',
      message: 'Geschlossen',
      details: `Heute ist Ruhetag – Wir öffnen wieder ${getNextOpenDate(now)}`
    };
  }

  // FALL 3: Außerhalb der Zeiten (Dienstag - Sonntag)
  if (currentMinutes < openMinutes || currentMinutes >= closeMinutes) {
    return {
      isOpen: false,
      color: 'red',
      message: 'Geschlossen',
      details: `Wir öffnen wieder ${getNextOpenDate(now)}`
    };
  }

  // FALL 4: Geöffnet
  return {
    isOpen: true,
    color: 'green',
    message: 'Geöffnet',
    details: `Heute von ${formatTime(OPEN_HOUR, OPEN_MINUTE)} – ${formatTime(CLOSE_HOUR, CLOSE_MINUTE)} Uhr`
  };
};