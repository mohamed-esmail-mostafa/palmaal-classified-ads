import { Link } from '@inertiajs/react';
import { Sparkles } from 'lucide-react';
import { createAdPage } from '@/actions/App/Http/Controllers/web/AdController';
import useAuth from '@/hooks/use-auth';
import useTranslations from '@/hooks/use-translations';
import { dashboard, home, login, register } from '@/routes';
import { getHomeCategoryLabel, type HomeCategory } from './home-types';

interface HomeFooterProps {
    categories: HomeCategory[];
    onSelectCategory: (categoryId: number) => void;
}

export default function HomeFooter({
    categories,
    onSelectCategory,
}: HomeFooterProps) {
    const { auth } = useAuth();
    const { isArabic, tHome } = useTranslations();

    const year = new Date().getFullYear();

    return (
        <footer className="border-t border-gray-200/80 bg-white pb-24 md:pb-8 dark:border-gray-800 dark:bg-gray-900">
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
                <div className="space-y-3">
                    <Link href={home()} className="flex items-center gap-2.5">
                        <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                            <Sparkles className="size-4" />
                        </div>
                        <span className="text-base font-bold text-foreground">
                            {tHome('brand_name')}
                        </span>
                    </Link>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                        {tHome('brand_tagline')}
                    </p>
                </div>

                <div className="space-y-3">
                    <h3 className="text-sm font-semibold text-foreground">
                        {tHome('footer_quick_links')}
                    </h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                        <li>
                            <Link
                                href={home()}
                                className="transition-colors hover:text-foreground"
                            >
                                {tHome('footer_home')}
                            </Link>
                        </li>
                        <li>
                            <Link
                                href={createAdPage()}
                                className="transition-colors hover:text-foreground"
                            >
                                {tHome('footer_create_ad')}
                            </Link>
                        </li>
                    </ul>
                </div>

                <div className="space-y-3">
                    <h3 className="text-sm font-semibold text-foreground">
                        {tHome('footer_categories')}
                    </h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                        {categories.slice(0, 5).map((category) => (
                            <li key={category.id}>
                                <button
                                    type="button"
                                    onClick={() => {
                                        onSelectCategory(category.id);
                                        document
                                            .getElementById('ads-section')
                                            ?.scrollIntoView({
                                                behavior: 'smooth',
                                            });
                                    }}
                                    className="transition-colors hover:text-foreground"
                                >
                                    {getHomeCategoryLabel(category, isArabic)}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="space-y-3">
                    <h3 className="text-sm font-semibold text-foreground">
                        {tHome('footer_account')}
                    </h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                        {auth?.user ? (
                            <li>
                                <Link
                                    href={dashboard()}
                                    className="transition-colors hover:text-foreground"
                                >
                                    {tHome('footer_dashboard')}
                                </Link>
                            </li>
                        ) : (
                            <>
                                <li>
                                    <Link
                                        href={login()}
                                        className="transition-colors hover:text-foreground"
                                    >
                                        {tHome('footer_login')}
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href={register()}
                                        className="transition-colors hover:text-foreground"
                                    >
                                        {tHome('footer_register')}
                                    </Link>
                                </li>
                            </>
                        )}
                    </ul>
                </div>
            </div>

            <div className="border-t border-gray-100 px-4 py-4 text-center text-xs text-muted-foreground dark:border-gray-800">
                {tHome('footer_rights', { year })}
            </div>
        </footer>
    );
}
