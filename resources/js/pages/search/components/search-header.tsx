import { Link, router } from '@inertiajs/react';
import { ChevronRight, Home, Search, Sparkles, X } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { SearchPage } from '@/actions/App/Http/Controllers/web/PublicController';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import useTranslations from '@/hooks/use-translations';
import { cn } from '@/lib/utils';
import { home } from '@/routes';

interface SearchHeaderProps {
    search: string;
    totalCount?: number;
}

export default function SearchHeader({
    search,
    totalCount,
}: SearchHeaderProps) {
    const { isArabic, tSearch } = useTranslations();
    const [query, setQuery] = useState(search);

    const trimmedSearch = search.trim();

    const submitSearch = (nextQuery: string) => {
        const cleaned = nextQuery.trim();
        router.get(
            SearchPage.url(cleaned ? { query: { q: cleaned } } : undefined),
            {},
            {
                preserveState: false,
                preserveScroll: false,
            },
        );
    };

    const handleSubmit = (event: FormEvent) => {
        event.preventDefault();
        submitSearch(query);
    };

    return (
        <div className="space-y-6">
            {/* Breadcrumb */}
            <nav
                aria-label={tSearch('search_breadcrumb')}
                className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground"
            >
                <Link
                    href={home()}
                    prefetch
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-primary"
                >
                    <Home className="size-3.5" />
                    <span>{tSearch('home_breadcrumb')}</span>
                </Link>

                <ChevronRight
                    className={cn(
                        'size-4 text-muted-foreground/60',
                        isArabic && 'rotate-180',
                    )}
                />

                <span className="font-semibold text-foreground">
                    {tSearch('search_breadcrumb')}
                </span>
            </nav>

            {/* Hero Card */}
            <section className="relative overflow-hidden rounded-3xl border border-border/80 bg-card p-6 shadow-sm sm:p-8">
                <div className="pointer-events-none absolute -end-16 -top-20 size-56 rounded-full bg-primary/10 blur-3xl" />
                <div className="pointer-events-none absolute -start-16 -bottom-20 size-48 rounded-full bg-secondary/10 blur-3xl" />

                <div className="relative z-10 space-y-5">
                    <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                            <Sparkles className="size-3.5" />
                            <span>{tSearch('badge')}</span>
                        </span>

                        {typeof totalCount === 'number' && (
                            <Badge
                                variant="secondary"
                                className="bg-muted px-3 py-1 text-xs font-semibold text-foreground tabular-nums"
                            >
                                {tSearch('results_count', {
                                    count: totalCount,
                                })}
                            </Badge>
                        )}
                    </div>

                    <div className="space-y-1.5">
                        <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                            {trimmedSearch
                                ? tSearch('results_for', {
                                      query: trimmedSearch,
                                  })
                                : tSearch('title')}
                        </h1>
                        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                            {tSearch('subtitle')}
                        </p>
                    </div>

                    {/* Inline Search Form */}
                    <form
                        onSubmit={handleSubmit}
                        className="flex flex-col gap-2.5 sm:flex-row sm:items-center"
                    >
                        <div className="relative flex-1">
                            <Search className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                type="search"
                                value={query}
                                onChange={(event) =>
                                    setQuery(event.target.value)
                                }
                                placeholder={tSearch('search_placeholder')}
                                aria-label={tSearch('search_placeholder')}
                                className="h-11 rounded-xl bg-background ps-10 pe-10"
                            />
                            {query && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setQuery('');
                                        if (trimmedSearch) {
                                            submitSearch('');
                                        }
                                    }}
                                    aria-label={tSearch('clear_search')}
                                    title={tSearch('clear_search')}
                                    className="absolute end-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                                >
                                    <X className="size-3.5" />
                                </button>
                            )}
                        </div>

                        <Button
                            type="submit"
                            size="lg"
                            className="h-11 gap-2 rounded-xl px-6"
                        >
                            <Search className="size-4" />
                            <span>{tSearch('search_button')}</span>
                        </Button>
                    </form>
                </div>
            </section>
        </div>
    );
}
