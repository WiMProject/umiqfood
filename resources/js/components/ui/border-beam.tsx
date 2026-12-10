import { cn } from '@/lib/utils';

type BorderBeamProps = {
    className?: string;
    duration?: number;
    anchor?: number;
    borderWidth?: number;
    colorFrom?: string;
    colorTo?: string;
    delay?: number;
};

/**
 * Sinar yang berjalan sepanjang tepi elemen, diadaptasi dari Aceternity Border Beam.
 * Dipasang sebagai lapisan absolut di dalam elemen berposisi relatif.
 * `delay` menggeser fase animasi, jadi beberapa kartu tidak bergerak serempak.
 */
export function BorderBeam({
    className,
    duration = 12,
    anchor = 90,
    borderWidth = 1.5,
    colorFrom = '#34d399',
    colorTo = '#0d9488',
    delay = 0,
}: BorderBeamProps) {
    return (
        <div
            aria-hidden="true"
            className={cn(
                'pointer-events-none absolute inset-0 rounded-[inherit]',
                className,
            )}
            style={{
                padding: borderWidth,
                background: `conic-gradient(from calc(var(--beam-angle, 0deg) + ${anchor}deg), transparent 0%, ${colorTo} 9.5%, ${colorFrom} 12.5%, transparent 16%, transparent 50%, color-mix(in srgb, ${colorTo} 35%, transparent) 53%, transparent 57%) border-box`,
                filter: 'drop-shadow(0 0 5px rgba(52, 211, 153, 0.5))',
                WebkitMask:
                    'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
                WebkitMaskComposite: 'xor',
                mask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
                maskComposite: 'exclude',
                animation: `border-beam-spin ${duration}s linear infinite`,
                animationDelay: delay > 0 ? `-${delay}s` : '0s',
            }}
        />
    );
}

export default BorderBeam;
