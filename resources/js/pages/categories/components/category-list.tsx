import { FolderTree, Plus, SearchX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import useTranslations from '@/hooks/use-translations';
import CategoryCard from './category-card';
import type { Category } from './category-types';

interface CategoryListProps {
    categories: Category[];
    hasAnyCategories: boolean;
    expandedIds: Set<number>;
    onToggleExpand: (id: number) => void;
    onAddSubcategory: (parentCategory: Category) => void;
    onEdit: (category: Category) => void;
    onDelete: (category: Category) => void;
    onCreate: () => void;
    onResetFilters: () => void;
}

export default function CategoryList({
    categories,
    hasAnyCategories,
    expandedIds,
    onToggleExpand,
    onAddSubcategory,
    onEdit,
    onDelete,
    onCreate,
    onResetFilters,
}: CategoryListProps) {
    const { tCategories } = useTranslations();

    if (categories.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white px-6 py-14 text-center shadow-xs dark:border-gray-800 dark:bg-gray-900">
                <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                    {hasAnyCategories ? (
                        <SearchX className="size-6" />
                    ) : (
                        <FolderTree className="size-6" />
                    )}
                </div>

                <h3 className="text-base font-semibold text-foreground">
                    {hasAnyCategories
                        ? tCategories('no_results_title')
                        : tCategories('empty_title')}
                </h3>

                <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                    {hasAnyCategories
                        ? tCategories('no_results_description')
                        : tCategories('empty_description')}
                </p>

                <div className="mt-5">
                    {hasAnyCategories ? (
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onResetFilters}
                        >
                            {tCategories('clear_search')}
                        </Button>
                    ) : (
                        <Button type="button" onClick={onCreate}>
                            <Plus className="size-4" />
                            {tCategories('add_category')}
                        </Button>
                    )}
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-3">
            {categories.map((category) => (
                <CategoryCard
                    key={category.id}
                    category={category}
                    expandedIds={expandedIds}
                    onToggleExpand={onToggleExpand}
                    onAddSubcategory={onAddSubcategory}
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
}
