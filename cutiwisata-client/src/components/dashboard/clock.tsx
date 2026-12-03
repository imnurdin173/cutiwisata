"use client"
import { useEffect, useState } from "react";

function formatNow(date: Date): string {
    const day = date.toLocaleDateString("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "short",
        year: "numeric"
    });
    const time = date.toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
    });

    return `${day} ${time.replaceAll(".",":")} WIB`;
}

export default function Clock() {
    const [now, setNow] = useState<Date | null>(null);

    useEffect(() => {
        setNow(new Date());
        const timer = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <time className="hidden text-sm font-medium md:block">
            {now ? formatNow(now) : "\u00A0"}
        </time>
    );
}