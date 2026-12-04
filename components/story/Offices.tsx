'use client';

import { useEffect, useState } from 'react';

/** ApexOne's office network, shared by About and Contact. */
export const LOCATIONS = [
    { id: 'blr', city: 'Bangalore', coord: '12.79° N, 77.46° E', role: 'Headquarters · Engineering', lat: 12.7944, lon: 77.4611, tz: 'Asia/Kolkata' },
    { id: 'auh', city: 'Abu Dhabi', coord: '24.45° N, 54.38° E', role: 'Sales · Finance', lat: 24.4539, lon: 54.3773, tz: 'Asia/Dubai' },
    { id: 'bkk', city: 'Bangkok', coord: '13.76° N, 100.50° E', role: 'Strategy · APAC', lat: 13.7563, lon: 100.5018, tz: 'Asia/Bangkok' },
    { id: 'tyo', city: 'Tokyo', coord: '35.68° N, 139.65° E', role: 'Japan', lat: 35.6762, lon: 139.6503, tz: 'Asia/Tokyo' },
    { id: 'lon', city: 'London', coord: '51.51° N, 0.13° W', role: 'Europe', lat: 51.5072, lon: -0.1276, tz: 'Europe/London' },
    { id: 'nyc', city: 'New York', coord: '40.71° N, 74.01° W', role: 'Americas · East', lat: 40.7128, lon: -74.006, tz: 'America/New_York' },
    { id: 'sfo', city: 'San Francisco', coord: '37.77° N, 122.42° W', role: 'Americas · West', lat: 37.7749, lon: -122.4194, tz: 'America/Los_Angeles' }
];

/** Live local time for an office, refreshed every 30s. */
export function LocalTime({ tz }: { tz: string }) {
    const [now, setNow] = useState<Date | null>(null);
    useEffect(() => {
        const tick = () => setNow(new Date());
        const first = setTimeout(tick, 0);
        const id = setInterval(tick, 30_000);
        return () => {
            clearTimeout(first);
            clearInterval(id);
        };
    }, []);
    if (!now) return <span className="tabular-nums">--:--</span>;
    return <span className="tabular-nums">{now.toLocaleTimeString('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit' })}</span>;
}

