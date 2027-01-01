import { Link } from '@inertiajs/react';
import { ChevronRight, Grid2X2, Home, Layers3 } from 'lucide-react';
import useTranslations from '@/hooks/use-translations';
import { cn } from '@/lib/utils';
import { home } from '@/routes';
import { getPublicCategoryTitle, type Category } from '@/types/category';
import CategoryImagePreview from './category-image-preview';

interface CategoryChildrenHeaderProps {
    category: Category;
    childrenCount: number;
}

export default function CategoryChildrenHeader({ category, childrenCount }: CategoryChildrenHeaderProps) {
    const { isArabic, tCategories } = useTranslations();
    const title = getPublicCategoryTitle(category, isArabic);

    return (
        <div className="space-y-6">
            {/* Breadcrumb */}
            <nav
                aria-label={tCategories('browse_categories_badge')}
                className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground"
            >
                <Link
                    href={home()}
                    prefetch
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-primary"
                >
                    <Home className="size-3.5" />
                    <span>{tCategories('home_breadcrumb')}</span>
                </Link>

                <ChevronRight
                    className={cn(
                        'size-4 text-muted-foreground/60',
                        isArabic && 'rotate-180',
                    )}
                />

                <span className="font-semibold text-foreground">{title}</span>
            </nav>

            {/* Category Hero */}
            <section className="relative overflow-hidden rounded-3xl border border-border/80 bg-card p-6 shadow-sm sm:p-8">
               
                <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                    <div className='flex items-center gap-3'>
                        <CategoryImagePreview
                            image={category.image}
                            title={title}
                            variant="hero"
                            className="self-start sm:self-center"
                        />

                        <div className="space-y-2">
                            <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                                {title}
                            </h1>

                            {category.description && (
                                <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                                    {category.description}
                                </p>
                            )}
                        </div>



                    </div>
                </div>
            </section>
        </div>
    );
}
