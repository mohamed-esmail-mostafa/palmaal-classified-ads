import { ChevronRight, FolderTree, MapPin, RefreshCw } from 'lucide-react';
import { Fragment } from 'react';
import InputError from '@/components/input-error';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import useTranslations from '@/hooks/use-translations';
import { cn } from '@/lib/utils';
import {
    findCategoryPath,
    getCategoryLabel,
    getPlaceLabel,
    type AdCategory,
    type AdPlace,
} from './ad-types';

interface AdCategorySelectorProps {
    categories: AdCategory[];
    categoriesLoading: boolean;
    categoriesIsError: boolean;
    onRetryCategories: () => void;
    places: AdPlace[];
    placesLoading: boolean;
    placesIsError: boolean;
    onRetryPlaces: () => void;
    selectedCategoryId: string;
    onSelectCategoryId: (categoryId: string) => void;
    selectedPlaceId: string;
    onSelectPlaceId: (placeId: string) => void;
    categoryError?: string;
    placeError?: string;
}

const NO_PLACE_VALUE = '__none__';

export default function AdCategorySelector({
    categories,
    categoriesLoading,
    categoriesIsError,
    onRetryCategories,
    places,
    placesLoading,
    placesIsError,
    onRetryPlaces,
    selectedCategoryId,
    onSelectCategoryId,
    selectedPlaceId,
    onSelectPlaceId,
    categoryError,
    placeError,
}: AdCategorySelectorProps) {
    const { tAds, isArabic } = useTranslations();

    const activeCategories = categories.filter(
        (item) => item.is_active !== false,
    );

    const parsedCategoryId = selectedCategoryId
        ? Number(selectedCategoryId)
        : null;
    const selectedPath =
        parsedCategoryId !== null && !Number.isNaN(parsedCategoryId)
            ? findCategoryPath(activeCategories, parsedCategoryId)
            : [];

    // Build cascading select levels: level 0 is root categories, and each
    // selected category with children appends a subsequent menu level.
    const levels: {
        levelIndex: number;
        options: AdCategory[];
        selectedId: string;
    }[] = [
        {
            levelIndex: 0,
            options: activeCategories,
            selectedId: selectedPath[0] ? String(selectedPath[0].id) : '',
        },
    ];

    for (let index = 0; index < selectedPath.length; index++) {
        const currentCategory = selectedPath[index];
        const children = (currentCategory.children ?? []).filter(
            (item) => item.is_active !== false,
        );

        if (children.length === 0) {
            break;
        }

        const nextSelected = selectedPath[index + 1];
        levels.push({
            levelIndex: index + 1,
            options: children,
            selectedId: nextSelected ? String(nextSelected.id) : '',
        });
    }

    return (
        <Card className="border-gray-200/80 shadow-xs dark:border-gray-800">
            <CardHeader className="border-b border-gray-100 pb-4 dark:border-gray-800">
                <div className="flex items-center gap-2.5">
                    <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <FolderTree className="size-4" />
                    </div>
                    <div>
                        <CardTitle className="text-base">
                            {tAds('section_category_location')}
                        </CardTitle>
                        <CardDescription>
                            {tAds('section_category_location_hint')}
                        </CardDescription>
                    </div>
                </div>
            </CardHeader>

            <CardContent className="space-y-5 pt-5">
                {/* Cascading Category Selectors */}
                <div className="space-y-4">
                    {categoriesLoading ? (
                        <div className="space-y-2">
                            <Skeleton className="h-4 w-32" />
                            <Skeleton className="h-9 w-full" />
                        </div>
                    ) : categoriesIsError ? (
                        <div className="flex items-center justify-between rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
                            <span>{tAds('categories_load_error')}</span>
                            <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                onClick={onRetryCategories}
                                className="gap-1.5"
                            >
                                <RefreshCw className="size-3.5" />
                                {tAds('retry')}
                            </Button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            {levels.map((level) => {
                                const isRoot = level.levelIndex === 0;
                                const label = isRoot
                                    ? tAds('main_category')
                                    : tAds('subcategory_level', {
                                          level: level.levelIndex,
                                      });

                                return (
                                    <div
                                        key={`category-level-${level.levelIndex}`}
                                        className="space-y-2"
                                    >
                                        <Label>
                                            {label}
                                            {isRoot && (
                                                <span className="ms-1 text-destructive">
                                                    *
                                                </span>
                                            )}
                                        </Label>

                                        <Select
                                            value={level.selectedId}
                                            onValueChange={(value) => {
                                                onSelectCategoryId(value);
                                            }}
                                        >
                                            <SelectTrigger className='w-full'
                                                aria-invalid={Boolean(
                                                    isRoot && categoryError,
                                                )}
                                            >
                                                <SelectValue
                                                    placeholder={
                                                        isRoot
                                                            ? tAds(
                                                                  'select_category',
                                                              )
                                                            : tAds(
                                                                  'select_subcategory',
                                                              )
                                                    }
                                                />
                                            </SelectTrigger>

                                            <SelectContent>
                                                {level.options.map((item) => (
                                                    <SelectItem
                                                        key={item.id}
                                                        value={String(item.id)}
                                                    >
                                                        {getCategoryLabel(
                                                            item,
                                                            isArabic,
                                                        )}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                );
                            })}
                        </div>
                    )}

                    {selectedPath.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-gray-200/80 bg-muted/30 px-3 py-2 text-xs dark:border-gray-800">
                            <span className="font-medium text-muted-foreground">
                                {tAds('selected_category_path')}:
                            </span>

                            {selectedPath.map((node, index) => (
                                <Fragment key={node.id}>
                                    {index > 0 && (
                                        <ChevronRight
                                            className={cn(
                                                'size-3.5 text-muted-foreground',
                                                isArabic && 'rotate-180',
                                            )}
                                        />
                                    )}
                                    <Badge
                                        variant={
                                            index === selectedPath.length - 1
                                                ? 'default'
                                                : 'secondary'
                                        }
                                        className="text-[11px]"
                                    >
                                        {getCategoryLabel(node, isArabic)}
                                    </Badge>
                                </Fragment>
                            ))}
                        </div>
                    )}

                    <InputError message={categoryError} />
                </div>

                {/* Place / Location Selector */}
                <div className="space-y-2 border-t border-gray-100 pt-4 dark:border-gray-800">
                    <Label className="flex items-center gap-1.5">
                        <MapPin className="size-3.5 text-primary" />
                        <span>{tAds('place')}</span>
                    </Label>

                    {placesLoading ? (
                        <Skeleton className="h-9 w-full" />
                    ) : placesIsError ? (
                        <div className="flex items-center justify-between rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
                            <span>{tAds('places_load_error')}</span>
                            <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                onClick={onRetryPlaces}
                                className="gap-1.5"
                            >
                                <RefreshCw className="size-3.5" />
                                {tAds('retry')}
                            </Button>
                        </div>
                    ) : (
                        <Select
                            value={selectedPlaceId || NO_PLACE_VALUE}
                            onValueChange={(value) => {
                                onSelectPlaceId(
                                    value === NO_PLACE_VALUE ? '' : value,
                                );
                            }}
                        >
                            <SelectTrigger className='w-full'>
                                <SelectValue
                                    placeholder={tAds('select_place')}
                                />
                            </SelectTrigger>

                            <SelectContent>
                                <SelectItem value={NO_PLACE_VALUE}>
                                    {tAds('no_place')}
                                </SelectItem>

                                {places.map((place) => (
                                    <SelectItem
                                        key={place.id}
                                        value={String(place.id)}
                                    >
                                        {getPlaceLabel(place, isArabic)}
                                        {place.address
                                            ? ` — ${place.address}`
                                            : ''}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    )}

                    <InputError message={placeError} />
                </div>
            </CardContent>
        </Card>
    );
}
