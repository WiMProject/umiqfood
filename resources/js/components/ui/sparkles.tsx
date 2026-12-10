import { useEffect, useRef } from 'react';

import { cn } from '@/lib/utils';

type SparklesProps = {
    className?: string;
    particleDensity?: number;
    particleColor?: string;
    speed?: number;
    minSize?: number;
    maxSize?: number;
};

type Particle = {
    x: number;
    y: number;
    radius: number;
    vx: number;
    vy: number;
    alpha: number;
    phase: number;
    pulseSpeed: number;
    wanderPhase: number;
    wanderSpeed: number;
    wanderAmp: number;
};

const DARK_COLOR = '#6ee7b7';
const LIGHT_COLOR = '#059669';

function hexToRgb(hex: string): { r: number; g: number; b: number } {
    const value = hex.replace('#', '');
    const full =
        value.length === 3
            ? value
                  .split('')
                  .map((char) => char + char)
                  .join('')
            : value;

    const int = Number.parseInt(full, 16);

    if (Number.isNaN(int)) {
        return { r: 16, g: 185, b: 129 };
    }

    return {
        r: (int >> 16) & 255,
        g: (int >> 8) & 255,
        b: int & 255,
    };
}

function createGlowSprite(color: string): HTMLCanvasElement {
    const size = 64;
    const sprite = document.createElement('canvas');
    sprite.width = size;
    sprite.height = size;

    const context = sprite.getContext('2d');

    if (!context) {
        return sprite;
    }

    const { r, g, b } = hexToRgb(color);
    const center = size / 2;
    const gradient = context.createRadialGradient(
        center,
        center,
        0,
        center,
        center,
        center,
    );

    gradient.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
    gradient.addColorStop(0.16, `rgba(${r}, ${g}, ${b}, 0.9)`);
    gradient.addColorStop(0.42, `rgba(${r}, ${g}, ${b}, 0.35)`);
    gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

    context.fillStyle = gradient;
    context.fillRect(0, 0, size, size);

    return sprite;
}

/**
 * Kunang-kunang halus bergaya Aceternity Sparkles, digambar langsung di canvas.
 * Warna menyesuaikan tema terang/gelap, tiap partikel punya denyut dan gerak melayang.
 */
export function Sparkles({
    className,
    particleDensity = 90,
    particleColor,
    speed = 0.4,
    minSize = 1,
    maxSize = 2.4,
}: SparklesProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;

        if (!canvas) {
            return;
        }

        const context = canvas.getContext('2d');

        if (!context) {
            return;
        }

        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
        ).matches;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        let width = 0;
        let height = 0;
        let particles: Particle[] = [];
        let frame = 0;
        let color = particleColor ?? DARK_COLOR;
        let sprite = createGlowSprite(color);
        let rgb = hexToRgb(color);

        const applyColor = (next: string) => {
            color = next;
            rgb = hexToRgb(color);
            sprite = createGlowSprite(color);
        };

        const resolveColor = () =>
            particleColor ??
            (document.documentElement.classList.contains('dark')
                ? DARK_COLOR
                : LIGHT_COLOR);

        applyColor(resolveColor());

        const themeObserver = new MutationObserver(() => {
            if (particleColor) {
                return;
            }

            const next = resolveColor();

            if (next !== color) {
                applyColor(next);
                draw(performance.now());
            }
        });

        themeObserver.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['class'],
        });

        const buildParticles = () => {
            const count = Math.round(
                (particleDensity * (width * height)) / (1280 * 720),
            );

            particles = Array.from(
                { length: Math.min(Math.max(count, 14), 240) },
                () => ({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    radius:
                        minSize +
                        Math.random() * Math.max(maxSize - minSize, 0.4),
                    vx: (Math.random() - 0.5) * speed * 0.5,
                    vy:
                        (Math.random() - 0.5) * speed * 0.5 -
                        speed * 0.08,
                    alpha: 0.4 + Math.random() * 0.5,
                    phase: Math.random() * Math.PI * 2,
                    pulseSpeed: 0.7 + Math.random() * 1.4,
                    wanderPhase: Math.random() * Math.PI * 2,
                    wanderSpeed: 0.4 + Math.random() * 0.9,
                    wanderAmp: 6 + Math.random() * 12,
                }),
            );
        };

        const draw = (time: number) => {
            context.clearRect(0, 0, width, height);

            for (const particle of particles) {
                const wobbleX =
                    Math.sin(
                        time * 0.001 * particle.wanderSpeed +
                            particle.wanderPhase,
                    ) * particle.wanderAmp;
                const wobbleY =
                    Math.cos(
                        time * 0.0008 * particle.wanderSpeed +
                            particle.wanderPhase,
                    ) *
                    particle.wanderAmp *
                    0.7;

                const x = particle.x + wobbleX;
                const y = particle.y + wobbleY;
                const twinkle =
                    0.55 +
                    Math.sin(time * 0.001 * particle.pulseSpeed + particle.phase) *
                        0.45;
                const alpha = particle.alpha * twinkle;
                const glowSize = particle.radius * 7;

                context.globalAlpha = Math.min(alpha, 1);
                context.drawImage(
                    sprite,
                    x - glowSize / 2,
                    y - glowSize / 2,
                    glowSize,
                    glowSize,
                );

                context.globalAlpha = Math.min(alpha + 0.15, 1);
                context.beginPath();
                context.arc(
                    x,
                    y,
                    Math.max(particle.radius * 0.45, 0.5),
                    0,
                    Math.PI * 2,
                );
                context.fillStyle = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
                context.fill();
            }

            context.globalAlpha = 1;
        };

        const step = (time: number) => {
            for (const particle of particles) {
                particle.x += particle.vx;
                particle.y += particle.vy;

                if (particle.x < -20) particle.x = width + 20;
                if (particle.x > width + 20) particle.x = -20;
                if (particle.y < -20) particle.y = height + 20;
                if (particle.y > height + 20) particle.y = -20;
            }

            draw(time);
            frame = window.requestAnimationFrame(step);
        };

        const resize = () => {
            const rect = canvas.getBoundingClientRect();

            width = rect.width;
            height = rect.height;
            canvas.width = Math.max(Math.round(width * dpr), 1);
            canvas.height = Math.max(Math.round(height * dpr), 1);
            context.setTransform(dpr, 0, 0, dpr, 0, 0);
            buildParticles();
            draw(performance.now());
        };

        const resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(canvas);
        resize();

        if (!reducedMotion) {
            frame = window.requestAnimationFrame(step);
        }

        return () => {
            themeObserver.disconnect();
            resizeObserver.disconnect();
            window.cancelAnimationFrame(frame);
        };
    }, [maxSize, minSize, particleColor, particleDensity, speed]);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className={cn(
                'pointer-events-none absolute inset-0 size-full',
                className,
            )}
        />
    );
}

export default Sparkles;
