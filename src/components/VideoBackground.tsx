'use client';

import { useRef, useEffect } from 'react';

interface VideoBackgroundProps {
    src: string;
    poster?: string;
    desktopOnly?: boolean;
    className?: string;
}

export default function VideoBackground({ src, poster, desktopOnly = false, className = '' }: VideoBackgroundProps) {
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;
        if (!desktopOnly) {
            video.play().catch(() => {});
            return;
        }

        // Do not expose a source to the preload scanner on small screens.
        const media = window.matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)');
        const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
        const sync = () => {
            if (media.matches && !connection?.saveData) {
                video.src = src;
                video.play().catch(() => {});
            } else if (video.hasAttribute('src')) {
                video.pause();
                video.removeAttribute('src');
                video.load();
            }
        };
        sync();
        media.addEventListener('change', sync);
        return () => media.removeEventListener('change', sync);
    }, [desktopOnly, src]);

    return (
        <video
            ref={videoRef}
            autoPlay={!desktopOnly}
            preload={desktopOnly ? 'none' : undefined}
            muted
            loop
            playsInline
            className={`absolute inset-0 w-full h-full object-cover ${className}`}
            style={{ filter: 'contrast(1.1) brightness(0.85)' }}
            poster={poster}
        >
            {!desktopOnly && <source src={src} type="video/mp4" />}
        </video>
    );
}
