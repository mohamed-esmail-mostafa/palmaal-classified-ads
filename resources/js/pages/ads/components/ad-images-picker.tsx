import { ImagePlus, Images, Trash2, Upload, X } from 'lucide-react';
import { type ChangeEvent, type DragEvent, useRef, useState } from 'react';
import { toast } from 'sonner';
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
import useTranslations from '@/hooks/use-translations';
import { cn } from '@/lib/utils';
import {
    formatFileSize,
    MAX_AD_IMAGE_BYTES,
    MAX_AD_IMAGES,
    type AdImageItem,
} from './ad-types';

interface AdImagesPickerProps {
    images: AdImageItem[];
    onChange: (images: AdImageItem[]) => void;
    error?: string;
}

export default function AdImagesPicker({
    images,
    onChange,
    error,
}: AdImagesPickerProps) {
    const { tAds } = useTranslations();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isDragging, setIsDragging] = useState(false);

    const addFiles = (fileList: FileList | null) => {
        if (!fileList || fileList.length === 0) {
            return;
        }

        const remainingSlots = MAX_AD_IMAGES - images.length;
        if (remainingSlots <= 0) {
            toast.error(tAds('max_images_reached', { max: MAX_AD_IMAGES }));
            return;
        }

        const incoming = Array.from(fileList);
        const accepted: AdImageItem[] = [];

        for (const file of incoming) {
            if (!file.type.startsWith('image/')) {
                toast.error(tAds('invalid_image_type', { name: file.name }));
                continue;
            }

            if (file.size > MAX_AD_IMAGE_BYTES) {
                toast.error(tAds('image_too_large', { name: file.name }));
                continue;
            }

            if (accepted.length >= remainingSlots) {
                toast.error(tAds('max_images_reached', { max: MAX_AD_IMAGES }));
                break;
            }

            accepted.push({
                id: `${file.name}-${file.size}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
                file,
                previewUrl: URL.createObjectURL(file),
            });
        }

        if (accepted.length > 0) {
            onChange([...images, ...accepted]);
        }

        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
        addFiles(event.target.files);
    };

    const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        event.stopPropagation();
        setIsDragging(true);
    };

    const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        event.stopPropagation();
        setIsDragging(false);
    };

    const handleDrop = (event: DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        event.stopPropagation();
        setIsDragging(false);
        addFiles(event.dataTransfer.files);
    };

    const removeImage = (id: string) => {
        const target = images.find((item) => item.id === id);
        if (target) {
            URL.revokeObjectURL(target.previewUrl);
        }

        onChange(images.filter((item) => item.id !== id));
    };

    const clearAllImages = () => {
        for (const item of images) {
            URL.revokeObjectURL(item.previewUrl);
        }

        onChange([]);
    };

    return (
        <Card className="border-gray-200/80 shadow-xs dark:border-gray-800">
            <CardHeader className="border-b border-gray-100 pb-4 dark:border-gray-800">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                        <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <Images className="size-4" />
                        </div>
                        <div>
                            <CardTitle className="text-base">
                                {tAds('section_images')}
                            </CardTitle>
                            <CardDescription>
                                {tAds('section_images_hint', {
                                    max: MAX_AD_IMAGES,
                                })}
                            </CardDescription>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <Badge variant="secondary" className="text-xs">
                            {tAds('selected_images_count', {
                                count: images.length,
                                max: MAX_AD_IMAGES,
                            })}
                        </Badge>

                        {images.length > 0 && (
                            <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={clearAllImages}
                                className="h-7 gap-1 px-2 text-xs text-destructive hover:bg-destructive/10 hover:text-destructive"
                            >
                                <Trash2 className="size-3.5" />
                                {tAds('clear_all_images')}
                            </Button>
                        )}
                    </div>
                </div>
            </CardHeader>

            <CardContent className="space-y-4 pt-5">
                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleInputChange}
                    className="hidden"
                />

                <div
                    role="button"
                    tabIndex={0}
                    onClick={() => fileInputRef.current?.click()}
                    onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                            event.preventDefault();
                            fileInputRef.current?.click();
                        }
                    }}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={cn(
                        'flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-8 text-center transition-all',
                        isDragging
                            ? 'border-primary bg-primary/5'
                            : 'border-gray-300 hover:border-primary/60 hover:bg-muted/30 dark:border-gray-700',
                        error && 'border-destructive',
                    )}
                >
                    <div className="mb-3 flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Upload className="size-5" />
                    </div>

                    <p className="text-sm font-medium text-foreground">
                        {tAds('drop_images_title')}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                        {tAds('drop_images_subtitle', { max: MAX_AD_IMAGES })}
                    </p>

                    <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        className="mt-4 gap-1.5"
                        onClick={(event) => {
                            event.stopPropagation();
                            fileInputRef.current?.click();
                        }}
                    >
                        <ImagePlus className="size-4" />
                        {images.length > 0
                            ? tAds('add_more_images')
                            : tAds('choose_images')}
                    </Button>
                </div>

                {images.length > 0 && (
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                        {images.map((item, index) => (
                            <div
                                key={item.id}
                                className="group relative overflow-hidden rounded-xl border border-gray-200/80 bg-muted/20 shadow-xs dark:border-gray-800"
                            >
                                <div className="aspect-square overflow-hidden bg-muted">
                                    <img
                                        src={item.previewUrl}
                                        alt={item.file.name}
                                        className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                                    />
                                </div>

                                {index === 0 && (
                                    <Badge className="absolute start-2 top-2 bg-primary/90 text-[10px] shadow-xs">
                                        {tAds('cover_badge')}
                                    </Badge>
                                )}

                                <button
                                    type="button"
                                    onClick={() => removeImage(item.id)}
                                    aria-label={tAds('remove_image')}
                                    title={tAds('remove_image')}
                                    className="absolute end-2 top-2 flex size-7 items-center justify-center rounded-full bg-black/70 text-white shadow-xs transition-colors hover:bg-destructive"
                                >
                                    <X className="size-3.5" />
                                </button>

                                <div className="flex items-center justify-between gap-2 border-t border-gray-100 bg-white px-2.5 py-1.5 text-[11px] dark:border-gray-800 dark:bg-gray-900">
                                    <span className="truncate font-medium text-foreground">
                                        {item.file.name}
                                    </span>
                                    <span className="shrink-0 text-muted-foreground tabular-nums">
                                        {formatFileSize(item.file.size)}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                <InputError message={error} />
            </CardContent>
        </Card>
    );
}
