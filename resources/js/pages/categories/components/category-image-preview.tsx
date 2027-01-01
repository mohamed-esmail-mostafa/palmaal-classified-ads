import { cn } from '@/lib/utils';

type PreviewVariant = 'hero' | 'list' | 'grid';

interface CategoryImagePreviewProps {
    image: string | null;
    title: string;
    variant?: PreviewVariant;
    className?: string;
}

const variantContainerClasses: Record<PreviewVariant, string> = {
    hero: 'h-28 w-28 rounded-2xl sm:h-36 sm:w-36',
    list: 'h-20 w-24 shrink-0 rounded-xl sm:h-24 sm:w-32',
    grid: 'aspect-[4/3] w-full rounded-xl',
};

const variantTextClasses: Record<PreviewVariant, string> = {
    hero: 'px-3 text-sm font-bold leading-snug sm:text-base',
    list: 'px-2 text-xs font-bold leading-snug sm:text-sm',
    grid: 'px-4 text-base font-bold leading-relaxed sm:text-lg',
};

export default function CategoryImagePreview({
    image,
    title,
    variant = 'list',
    className,
}: CategoryImagePreviewProps) {
    if (image) {
        return (
            <div
                className={cn(
                    'relative overflow-hidden border border-border/60 bg-muted',
                    variantContainerClasses[variant],
                    className,
                )}
            >
                <img
                    src={image}
                    alt={title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
            </div>
        );
    }

    return (
        <div
            className={cn(
                'relative flex items-center justify-center overflow-hidden border border-primary/15 bg-gradient-to-br from-primary/10 via-background to-secondary/15 text-center select-none dark:border-primary/25 dark:from-primary/20 dark:via-card dark:to-secondary/15',
                variantContainerClasses[variant],
                className,
            )}
        >
            <div className="pointer-events-none absolute -end-6 -top-6 size-16 rounded-full bg-primary/15 blur-xl" />
            <div className="pointer-events-none absolute -start-6 -bottom-6 size-16 rounded-full bg-secondary/20 blur-xl" />

            <span
                className={cn(
                    'relative z-10 line-clamp-3 break-words text-foreground/90 transition-transform duration-300 group-hover:scale-[1.03]',
                    variantTextClasses[variant],
                )}
            >
                {title}
            </span>
        </div>
    );
}
