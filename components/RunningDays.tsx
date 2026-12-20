'use client';

import { useEffect, useState } from 'react';
import { getRunningDays } from '@/lib/site';

export default function RunningDays() {
  const [days, setDays] = useState<number | null>(null);

  useEffect(() => {
    setDays(getRunningDays());
  }, []);

  return <>{days ?? '—'}</>;
}
