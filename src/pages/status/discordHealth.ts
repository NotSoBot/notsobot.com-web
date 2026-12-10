import { useEffect, useMemo, useState } from 'react';

import type { InfoDiscord, InfoDiscordCluster } from '@/lib/api';


const CLUSTER_DEAD_AFTER = 45 * 1000;

export function isClusterDead(cluster: InfoDiscordCluster, now: number): boolean {
  return CLUSTER_DEAD_AFTER <= now - Date.parse(cluster.last_refresh);
}

// Older API versions have no timestamp. Use the newest report in that case so a visitor's
// clock being off doesn't make healthy clusters look dead.
function responseTime(data: InfoDiscord): number | null {
  const time = Date.parse(data.timestamp ?? '');
  if (Number.isFinite(time)) return time;
  let newest: number | null = null;
  for (const cluster of data.clusters) {
    const reported = Date.parse(cluster.last_refresh);
    if (Number.isFinite(reported) && (newest === null || newest < reported)) newest = reported;
  }
  return newest;
}

export function useReportClock(data: InfoDiscord | undefined): number {
  // Keep aging an unchanged response even when polling fails or every cluster stops reporting.
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 5000);
    return () => window.clearInterval(timer);
  }, []);
  const time = useMemo(() => data ? responseTime(data) : null, [data]);
  const [seen, setSeen] = useState<{time: number, at: number} | null>(null);
  useEffect(() => {
    if (time !== null) setSeen({time, at: Date.now()});
  }, [time]);
  if (time === null) return now;
  return time + (seen?.time === time ? Math.max(0, now - seen.at) : 0);
}
