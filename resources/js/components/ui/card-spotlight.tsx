import { useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { motion } from 'motion/react';

import { cn } from '@/lib/utils';

type CardSpotlightProps = {
    children: ReactNode;
    className?: string;
    radius?: number;
    color?: string;
};

/**
 * Kartu dengan sorotan radial yang mengikuti kursor,
 * diadaptasi dari Aceternity Card Spotlight.
 */
export function CardSpotlight({
    children,
    className,
    radius = 320,
    color = 'rgba(16, 185, 129, 0.14)',
}: CardSpotlightProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [hovered, setHovered] = useState(false);

    const onMouseMove = (event: MouseEvent<HTMLDivElement>) => {
        const bounds = ref.current?.getBoundingClientRect();

        if (!bounds) {
            return;
        }

        setPosition({
            x: event.clientX - bounds.left,
            y: event.clientY - bounds.top,
        });
    };

    return (
        <div
            ref={ref}
            onMouseMove={onMouseMove}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className={cn(
                'group/spotlight relative overflow-hidden rounded-2xl border border-border/70 bg-card transition-colors duration-300',
                className,
            )}
        >
            <motion.div
                aria-hidden="true"
                animate={{
                    opacity: hovered ? 1 : 0,
                }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="pointer-events-none absolute inset-0 z-0"
                style={{
                    background: `radial-gradient(${radius}px circle at ${position.x}px ${position.y}px, ${color}, transparent 65%)`,
                }}
            />
            <div className="relative z-10">{children}</div>
        </div>
    );
}

export default CardSpotlight;
