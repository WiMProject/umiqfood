import type { ReactNode } from 'react';

import { BorderBeam } from '@/components/ui/border-beam';
import { cn } from '@/lib/utils';

type BentoGridProps = {
    children: ReactNode;
    className?: string;
};

/**
 * Grid asimetris untuk menampilkan sekumpulan kartu fitur,
 * diadaptasi dari Aceternity Bento Grid.
 */
export function BentoGrid({ children, className }: BentoGridProps) {
    return (
        <div
            className={cn(
                'mx-auto grid max-w-7xl grid-cols-1 gap-4 md:grid-cols-2',
                className,
            )}
        >
            {children}
        </div>
    );
}

type BentoCardProps = {
    children?: ReactNode;
    className?: string;
    header?: ReactNode;
    icon?: ReactNode;
    title?: string;
    description?: string;
    beam?: boolean;
    beamDelay?: number;
};

/**
 * Item Bento. `className` mengatur rentang kolom/baris, misalnya md:col-span-2.
 * `beam` menambahkan sinar berjalan tepat di tepi kartu, `beamDelay` menggeser fasenya.
 */
export function BentoCard({
    children,
    className,
    header,
    icon,
    title,
    description,
    beam = true,
    beamDelay = 0,
}: BentoCardProps) {
    return (
        <div
            className={cn(
                'group/bento relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border/70 bg-card p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg hover:shadow-emerald-950/5',
                className,
            )}
        >
            {beam && (
                <BorderBeam
                    duration={12}
                    delay={beamDelay}
                    borderWidth={1.5}
                    colorFrom="#34d399"
                    colorTo="#0d9488"
                />
            )}
            {header}
            <div className="relative z-10">
                {icon && (
                    <div className="mb-3 flex size-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                        {icon}
                    </div>
                )}
                {title && (
                    <h3 className="text-base font-semibold tracking-tight">
                        {title}
                    </h3>
                )}
                {description && (
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {description}
                    </p>
                )}
                {children}
            </div>
        </div>
    );
}

export default BentoGrid;
