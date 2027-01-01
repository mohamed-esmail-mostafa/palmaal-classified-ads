import { ChevronRight, FolderTree, Layers, RefreshCw } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import useTranslations from '@/hooks/use-translations';
import { cn } from '@/lib/utils';
import { getHomeCategoryLabel, type HomeCategory } from './home-types';
import useCategories from '@/hooks/categories/use-categories';
import { Link } from '@inertiajs/react';
import HomeCategoryItem from './home-category-item';

interface HomeCategoriesSectionProps {
    categories: HomeCategory[];
    isLoading: boolean;
    isError: boolean;
    onRetry: () => void;
    selectedCategoryId: number | null;
    onSelectCategory: (categoryId: number | null) => void;
}

export default function HomeCategoriesSection() {
    const { isArabic, tHome } = useTranslations();
    const {
        categories,
        categoriesLoading,
        categoriesIsError,
        categoriesRefetch,
    } = useCategories();

   

    return (
        <section className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                    <h2 className="text-xl font-bold tracking-tight text-foreground">
                        {tHome('categories_title')}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                        {tHome('categories_subtitle')}
                    </p>
                </div>
            </div>

            {categoriesLoading ? (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                    {Array.from({ length: 6 }).map((_, index) => (
                        <Skeleton key={index} className="h-24 rounded-xl" />
                    ))}
                </div>
            ) : categoriesIsError ? (
                <div className="flex items-center justify-between rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
                    <span>{tHome('categories_error')}</span>
                    <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => categoriesRefetch()}
                        className="gap-1.5"
                    >
                        <RefreshCw className="size-3.5" />
                        {tHome('retry')}
                    </Button>
                </div>
            ) : (
                <div className="space-y-3">
                    <div className="grid grid-cols-3 gap-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                        {categories && categories.length > 0 && categories.map((category: any) => (
                           <HomeCategoryItem key={category.id} category={category} />
                        ))}
                    </div>
                </div>
            )}
        </section>
    );
}
