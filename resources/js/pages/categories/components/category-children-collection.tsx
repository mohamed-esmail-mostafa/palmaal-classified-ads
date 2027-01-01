import type { CategoryChild, CategoryViewMode } from '@/types/category';
import CategoryChildrenItem from './category-children-item';
import { CategoryChildrenEmpty } from './category-children-states';

interface CategoryChildrenCollectionProps {
    items: CategoryChild[];
    viewMode: CategoryViewMode;
    hasSearchQuery: boolean;
    onClearSearch: () => void;
}

export default function CategoryChildrenCollection({
    items,
    viewMode,
    hasSearchQuery,
    onClearSearch,
}: CategoryChildrenCollectionProps) {
    if (items.length === 0) {
        return (
            <CategoryChildrenEmpty
                hasSearchQuery={hasSearchQuery}
                onClearSearch={onClearSearch}
            />
        );
    }

    if (viewMode === 'list') {
        return (
            <div className="space-y-3">
                {items.map((item) => (
                    <CategoryChildrenItem
                        key={item.id}
                        item={item}
                        viewMode="list"
                    />
                ))}
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {items.map((item) => (
                <CategoryChildrenItem
                    key={item.id}
                    item={item}
                    viewMode="grid"
                />
            ))}
        </div>
    );
}
