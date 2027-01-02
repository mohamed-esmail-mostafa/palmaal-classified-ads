import { Link } from '@inertiajs/react';
import { AnnoyedIcon, Bookmark, Home, Megaphone, Plus, User } from 'lucide-react';
import { createAdPage } from '@/actions/App/Http/Controllers/web/AdController';
import useAuth from '@/hooks/use-auth';
import useTranslations from '@/hooks/use-translations';
import { dashboard, home, login } from '@/routes';

export default function HomeBottomNav() {
    const { auth } = useAuth();
    const { tHome } = useTranslations();

    const accountHref = auth?.user ? dashboard() : login();

    return (
        <nav
            aria-label="Mobile navigation"
            className="fixed inset-x-0 bottom-0 z-50 md:hidden"
        >
            <div className="relative h-20">
                {/* Bar */}
                <div className="absolute inset-x-0 bottom-0 h-16 border-t border-gray-200/80 bg-white/95 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] backdrop-blur-md dark:border-gray-800 dark:bg-gray-900/95">
                    <div className="flex h-full items-center justify-around px-٢">
                        {/* Home */}
                        <Link
                            href={home()}
                            className="flex min-w-16 flex-col items-center justify-center gap-0.5 text-primary"
                        >
                            <Home className="size-5" />
                            <span className="text-[11px] font-semibold">
                                {tHome('nav_home')}
                            </span>
                        </Link>

                        {/* Center Spacer */}
                        {/* <div className="w-20" /> */}



                        <Link
                            href={'/favorites/page'}
                            className="flex min-w-16 flex-col items-center justify-center gap-0.5 text-muted-foreground transition-colors hover:text-foreground"
                        >
                            <Bookmark className="size-5" />
                            <span className="text-[11px] font-medium">
                                {tHome('nav_favorites')}
                            </span>
                        </Link>



                        <Link
                            href={createAdPage()}
                            aria-label={tHome('nav_add_ad')}
                            className='mb-5'
                        >
                            <span className="flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg ring-4 ring-background transition-transform active:scale-95">
                                <Plus className="size-6" />
                            </span>
                            <span className="mt-0.5 text-[10px] font-semibold text-foreground">
                                {tHome('nav_add_ad')}
                            </span>
                        </Link>


                        <Link
                            href={'/show/ads'}
                            className="flex min-w-16 flex-col items-center justify-center gap-0.5 text-muted-foreground transition-colors hover:text-foreground"
                        >
                            
                            <Megaphone className="size-5" />
                            <span className="text-[11px] font-medium">
                                {tHome('nav_all_ads')}
                            </span>
                        </Link>

                        {/* Account */}
                        <Link
                            href={'/profile'}
                            className="flex min-w-16 flex-col items-center justify-center gap-0.5 text-muted-foreground transition-colors hover:text-foreground"
                        >
                            <User className="size-5" />
                            <span className="text-[11px] font-medium">
                                {tHome('nav_account')}
                            </span>
                        </Link>


                    </div>
                </div>

                {/* Center Add Ad Button */}

            </div>
        </nav>
    );
}
