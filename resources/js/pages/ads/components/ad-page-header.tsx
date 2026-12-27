import { Link } from '@inertiajs/react';
import {
    ArrowLeft,
    ArrowRight,
    Globe,
    Moon,
    ShieldCheck,
    Sun,
    UserCheck,
} from 'lucide-react';
import AuthMenu from '@/components/auth-menu';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import useAuth from '@/hooks/use-auth';
import useImports from '@/hooks/use-imports';
import useTranslations from '@/hooks/use-translations';
import { home } from '@/routes';

interface AdPageHeaderProps {
    browserId: string;
}

export default function AdPageHeader({ browserId }: AdPageHeaderProps) {
    const { auth } = useAuth();
    const { toggleLanguage, toggleTheme, appearance } = useImports();
    const { isArabic, tAds } = useTranslations();

    const isAuthenticated = Boolean(auth?.user);

    return (
        <header className="sticky top-0 z-30 border-b border-gray-200/80 bg-white/90 backdrop-blur-md dark:border-gray-800 dark:bg-gray-900/90">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
                <div className="flex min-w-0 items-center gap-3">
                    <Button
                        asChild
                        variant="ghost"
                        size="sm"
                        className="gap-1.5 px-2.5"
                    >
                        <Link href={home()}>
                            {isArabic ? (
                                <ArrowRight className="size-4" />
                            ) : (
                                <ArrowLeft className="size-4" />
                            )}
                            <span className="hidden sm:inline">
                                {tAds('back_home')}
                            </span>
                        </Link>
                    </Button>

                    <div className="h-5 w-px bg-border" />

                    <div className="min-w-0">
                        <h1 className="truncate text-sm font-bold text-foreground sm:text-base">
                            {tAds('page_title')}
                        </h1>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    {isAuthenticated ? (
                        <Badge
                            variant="secondary"
                            className="hidden gap-1.5 md:inline-flex"
                        >
                            <UserCheck className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                            <span>
                                {tAds('authenticated_as', {
                                    name: auth.user.name,
                                })}
                            </span>
                        </Badge>
                    ) : (
                        browserId && (
                            <Badge
                                variant="outline"
                                className="hidden gap-1.5 font-mono text-xs md:inline-flex"
                                dir="ltr"
                            >
                                <ShieldCheck className="size-3.5 text-primary" />
                                <span>{browserId}</span>
                            </Badge>
                        )
                    )}

                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={toggleLanguage}
                        className="gap-1.5"
                    >
                        <Globe className="size-4" />
                        <span>{isArabic ? 'English' : 'عربي'}</span>
                    </Button>

                    <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={toggleTheme}
                        aria-label="Toggle theme"
                    >
                        {appearance === 'dark' ? (
                            <Sun className="size-4" />
                        ) : (
                            <Moon className="size-4" />
                        )}
                    </Button>

                    <AuthMenu />
                </div>
            </div>
        </header>
    );
}
