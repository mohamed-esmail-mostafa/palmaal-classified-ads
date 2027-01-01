import { Head } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import useCategoryChildren from '@/hooks/categories/use-children';
import useTranslations from '@/hooks/use-translations';
import PublicLayout from '@/layouts/public-layout';
import {
    getPublicCategoryTitle,
    type Category,
    type CategoryViewMode,
} from '@/types/category';
import CategoryChildrenCollection from './components/category-children-collection';
import CategoryChildrenHeader from './components/category-children-header';
import {
    CategoryChildrenError,
    CategoryChildrenSkeleton,
} from './components/category-children-states';
import CategoryChildrenToolbar from './components/category-children-toolbar';

interface Props {
    slug: string;
}

interface CategoryChildrenContentProps {
    slug: string;
    viewMode: CategoryViewMode;
    onViewModeChange: (mode: CategoryViewMode) => void;
}

function CategoryChildrenContent({
    slug,
    viewMode,
    onViewModeChange,
}: CategoryChildrenContentProps) {
    const { isArabic, tCategories } = useTranslations();
    const { category, categoryLoading, categoryisError, categoryRefetch } =
        useCategoryChildren({ slug });

    const [searchQuery, setSearchQuery] = useState('');

    const currentCategory = category as Category | undefined;
    const allChildren = useMemo(
        () => currentCategory?.children ?? [],
        [currentCategory],
    );

    const filteredChildren = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();
        if (!query) {
            return allChildren;
        }

        return allChildren.filter((item) =>
            [item.title_ar, item.title_en, item.slug, item.description].some(
                (field) => field?.toLowerCase().includes(query),
            ),
        );
    }, [allChildren, searchQuery]);

    const pageTitle = currentCategory
        ? getPublicCategoryTitle(currentCategory, isArabic)
        : tCategories('browse_categories_badge');

    return (
        <>
            <Head title={pageTitle} />

            <main
                dir={isArabic ? 'rtl' : 'ltr'}
                className="min-h-[calc(100vh-4rem)] bg-muted/30 pb-24 md:pb-12"
            >
                <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
                    {categoryLoading ? (
                        <CategoryChildrenSkeleton viewMode={viewMode} />
                    ) : categoryisError || !currentCategory ? (
                        <div className="py-12">
                            <CategoryChildrenError
                                onRetry={() => {
                                    void categoryRefetch();
                                }}
                            />
                        </div>
                    ) : (
                        <div className="space-y-8">
                            <CategoryChildrenHeader
                                category={currentCategory}
                                childrenCount={allChildren.length}
                            />

                            <section className="space-y-5">
                                <CategoryChildrenToolbar
                                    totalCount={allChildren.length}
                                    filteredCount={filteredChildren.length}
                                    searchQuery={searchQuery}
                                    onSearchChange={setSearchQuery}
                                    viewMode={viewMode}
                                    onViewModeChange={onViewModeChange}
                                />

                                <CategoryChildrenCollection
                                    items={filteredChildren}
                                    viewMode={viewMode}
                                    hasSearchQuery={searchQuery.trim() !== ''}
                                    onClearSearch={() => setSearchQuery('')}
                                />
                            </section>
                        </div>
                    )}
                </div>
            </main>
        </>
    );
}

export default function Children({ slug }: Props) {
    const [viewMode, setViewMode] = useState<CategoryViewMode>('list');

    return (
        <PublicLayout>
            <CategoryChildrenContent
                key={slug}
                slug={slug}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
            />
        </PublicLayout>
    );
}
