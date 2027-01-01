import { Link } from '@inertiajs/react';
import {
    Bookmark,
    ChevronRight,
    Compass,
    Home,
    Plus,
    RefreshCw,
} from 'lucide-react';
import { createAdPage } from '@/actions/App/Http/Controllers/web/AdController';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import useTranslations from '@/hooks/use-translations';
import { cn } from '@/lib/utils';
import { home } from '@/routes';

interface FavoriteHeaderProps {
    totalCount: number;
    isFetching: boolean;
    onRefresh: () => void;
}

export default function FavoriteHeader({
    totalCount,
    isFetching,
    onRefresh,
}: FavoriteHeaderProps) {
    const { isArabic, tFavorites } = useTranslations();

    return (
        <div className="space-y-6">
            {/* Breadcrumb */}
            <nav
                aria-label={tFavorites('page_title')}
                className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground"
            >
                <Link
                    href={home()}
                    prefetch
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-primary"
                >
                    <Home className="size-3.5" />
                    <span>{tFavorites('home_breadcrumb')}</span>
                </Link>

                <ChevronRight
                    className={cn(
                        'size-4 text-muted-foreground/60',
                        isArabic && 'rotate-180',
                    )}
                />

                <span className="font-semibold text-foreground">
                    {tFavorites('page_title')}
                </span>
            </nav>

            {/* Hero Card */}
            <section className="relative overflow-hidden rounded-3xl border border-border/80 bg-card p-6 shadow-sm sm:p-8">
                <div className="pointer-events-none absolute -end-16 -top-20 size-56 rounded-full bg-primary/10 blur-3xl" />
                <div className="pointer-events-none absolute -start-16 -bottom-20 size-48 rounded-full bg-secondary/10 blur-3xl" />

                <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                    <div className="min-w-0 flex-1 space-y-3.5">
                        <div className="flex flex-wrap items-center gap-2.5">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                                <Bookmark className="size-3.5 fill-primary/20" />
                                <span>{tFavorites('badge')}</span>
                            </span>

                            <Badge
                                variant="secondary"
                                className="bg-muted px-3 py-1 text-xs font-semibold text-foreground tabular-nums"
                            >
                                {tFavorites('saved_count', {
                                    count: totalCount,
                                })}
                            </Badge>
                        </div>

                        <div className="space-y-1.5">
                            <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                                {tFavorites('title')}
                            </h1>
                            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                                {tFavorites('subtitle')}
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={onRefresh}
                            disabled={isFetching}
                            className="gap-1.5 rounded-xl"
                        >
                            <RefreshCw
                                className={cn(
                                    'size-4',
                                    isFetching && 'animate-spin',
                                )}
                            />
                            <span>{tFavorites('refresh')}</span>
                        </Button>

                        <Button
                            asChild
                            variant="outline"
                            size="sm"
                            className="gap-1.5 rounded-xl"
                        >
                            <Link href={home()} prefetch>
                                <Compass className="size-4" />
                                <span>{tFavorites('browse_marketplace')}</span>
                            </Link>
                        </Button>

                        <Button
                            asChild
                            size="sm"
                            className="gap-1.5 rounded-xl"
                        >
                            <Link href={createAdPage()} prefetch>
                                <Plus className="size-4" />
                                <span>{tFavorites('post_ad')}</span>
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    );
}
