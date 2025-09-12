'use client';

import React, { useEffect, useState } from 'react';
import { Card } from './ui/card';
import { Label } from './ui/label';

const DateTimeClock: React.FC = () => {
  const [dateTime, setDateTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setDateTime(new Date());
    }, 60000); // Update every minute
    return () => clearInterval(timer);
  }, []);

  const formattedDate = dateTime.toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
  const formattedTime = dateTime.toLocaleTimeString('id-ID', {
    hour: 'numeric',
    minute: 'numeric',

  });

  return (
    <div className="p-4 rounded-xl outline outline-1 outline-muted hover:bg-muted/50 transition-colors">
      <div style={{ fontFamily: 'monospace', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem' }}>
        <Label suppressHydrationWarning style={{ fontWeight: 'bold' }}>{formattedDate}</Label>
        <Label suppressHydrationWarning>{formattedTime}</Label>
      </div>
    </div>
  );
};

export default DateTimeClock;