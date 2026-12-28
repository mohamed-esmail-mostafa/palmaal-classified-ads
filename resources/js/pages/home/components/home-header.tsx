import { Link } from '@inertiajs/react';
import { Globe, Moon, Plus, Search, Sparkles, Sun, X } from 'lucide-react';
import AuthMenu from '@/components/auth-menu';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import useImports from '@/hooks/use-imports';
import useTranslations from '@/hooks/use-translations';
import { createAdPage } from '@/actions/App/Http/Controllers/web/AdController';
import { home } from '@/routes';
import AppLogo from '@/components/app-logo';

interface HomeHeaderProps {
    searchQuery: string;
    onSearchChange: (value: string) => void;
}

export default function HomeHeader({
    searchQuery,
    onSearchChange,
}: HomeHeaderProps) {
    const { toggleLanguage, toggleTheme, appearance } = useImports();
    const { isArabic, tHome } = useTranslations();

    return (
        <header className="sticky top-0 z-40 border-b border-gray-200/80 bg-white/95 backdrop-blur-md dark:border-gray-800 dark:bg-gray-900/95">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
                {/* Brand */}
                {/* <Link
                    href={home()}
                    className="flex shrink-0 items-center gap-2.5"
                >
                    <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-xs">
                        <Sparkles className="size-4" />
                    </div>
                    <span className="text-lg font-bold tracking-tight text-foreground">
                        {tHome('brand_name')}
                    </span>
                </Link> */}
                <AppLogo />

                {/* Search Bar */}
                <div className="order-3 w-full md:order-2 md:max-w-md md:flex-1 lg:max-w-xl">
                    <div className="relative">
                        <Search className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            type="search"
                            value={searchQuery}
                            onChange={(event) =>
                                onSearchChange(event.target.value)
                            }
                            placeholder={tHome('search_placeholder')}
                            aria-label={tHome('search_placeholder')}
                            className="h-10 rounded-full bg-muted/40 ps-10 pe-10 focus:bg-background"
                        />
                        {searchQuery && (
                            <button
                                type="button"
                                onClick={() => onSearchChange('')}
                                aria-label={tHome('clear_search')}
                                className="absolute end-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                            >
                                <X className="size-3.5" />
                            </button>
                        )}
                    </div>
                </div>

                {/* Actions */}
                <div className="order-2 flex items-center gap-2 md:order-3">
                    <Button
                        asChild
                        size="sm"
                        className="hidden gap-1.5 rounded-full px-4 sm:inline-flex"
                    >
                        <Link href={createAdPage()}>
                            <Plus className="size-4" />
                            <span>{tHome('post_ad')}</span>
                        </Link>
                    </Button>

                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={toggleLanguage}
                        className="gap-1.5 rounded-full"
                    >
                        <Globe className="size-4" />
                        <span className="hidden sm:inline">
                            {isArabic ? 'English' : 'عربي'}
                        </span>
                    </Button>

                    <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={toggleTheme}
                        aria-label="Toggle theme"
                        className="rounded-full"
                    >
                        {appearance === 'dark' ? (
                            <Sun className="size-4" />
                        ) : (
                            <Moon className="size-4" />
                        )}
                    </Button>

                    <div className="hidden md:block">
                        <AuthMenu />
                    </div>
                </div>
            </div>
        </header>
    );
}
