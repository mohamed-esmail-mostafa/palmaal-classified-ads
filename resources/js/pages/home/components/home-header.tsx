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
import HomeSearchBar from './home-search-bar';

interface HomeHeaderProps {
    searchQuery: string;
    onSearchChange: (value: string) => void;
}

export default function HomeHeader() {
    const { toggleLanguage, toggleTheme, appearance } = useImports();
    const { isArabic, tHome } = useTranslations();

    return (
        <header className="sticky top-0 z-40 border-b border-gray-200/80 bg-white/95 backdrop-blur-md dark:border-gray-800 dark:bg-gray-900/95">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
               
             
                <AppLogo />

                {/* Search Bar */}
                
                <HomeSearchBar />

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
