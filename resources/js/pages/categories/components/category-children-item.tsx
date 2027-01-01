
import {
    type CategoryChild,
    type CategoryViewMode,
} from '@/types/category';
import CategoryChildrenCard from './category-children-card';
import CategoryChildrenList from './category-children-list';

interface CategoryChildrenItemProps {
    item: CategoryChild;
    viewMode: CategoryViewMode;
}

export default function CategoryChildrenItem({
    item,
    viewMode,
}: CategoryChildrenItemProps) {
    if (viewMode === 'list') {
        return (
           <CategoryChildrenList item={item} />
        );
    }

    return (
       <CategoryChildrenCard item={item} />
    );
}
