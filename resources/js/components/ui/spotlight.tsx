import { motion } from 'motion/react';

import { cn } from '@/lib/utils';

type SpotlightProps = {
    className?: string;
    fill?: string;
};

/**
 * Sorotan lampu panggung di belakang konten hero.
 * Berasal dari Aceternity Spotlight, digambar dengan SVG + blur.
 */
export function Spotlight({ className, fill = 'white' }: SpotlightProps) {
    return (
        <motion.svg
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            viewBox="0 0 3787 2842"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={cn(
                'pointer-events-none absolute z-0 h-[169%] w-[138%] lg:w-[84%]',
                className,
            )}
        >
            <g filter="url(#spotlight-filter)">
                <ellipse
                    cx="1924.71"
                    cy="273.501"
                    rx="1924.71"
                    ry="273.501"
                    transform="matrix(-0.822377 -0.568943 -0.568943 0.822377 3631.88 2291.09)"
                    fill={fill}
                    fillOpacity="0.12"
                />
            </g>
            <defs>
                <filter
                    id="spotlight-filter"
                    x="0.860352"
                    y="0.838989"
                    width="3785.16"
                    height="2840.26"
                    filterUnits="userSpaceOnUse"
                    colorInterpolationFilters="sRGB"
                >
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feBlend
                        mode="normal"
                        in="SourceGraphic"
                        in2="BackgroundImageFix"
                        result="shape"
                    />
                    <feGaussianBlur
                        stdDeviation="151"
                        result="effect1_foregroundBlur"
                    />
                </filter>
            </defs>
        </motion.svg>
    );
}

export default Spotlight;
