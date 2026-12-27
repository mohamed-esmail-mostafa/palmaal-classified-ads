import { Head } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import PageHeader from '@/components/page-header';
import { Button } from '@/components/ui/button';
import useTranslations from '@/hooks/use-translations';
import AdminLayout from '@/layouts/admin-layout';
import BannerFormDialog from './components/banner-form-dialog';
import BannerGrid from './components/banner-grid';
import BannerStats from './components/banner-stats';
import BannerToolbar from './components/banner-toolbar';
import type { Banner, BannerStatusFilter } from './components/banner-types';
import DeleteBannerDialog from './components/delete-banner-dialog';

interface BannersPageProps {
    banners: Banner[];
}

export default function BannersPage({ banners }: BannersPageProps) {
    const { tBanners } = useTranslations();

    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState<BannerStatusFilter>('all');
    const [formOpen, setFormOpen] = useState(false);
    const [editingBanner, setEditingBanner] = useState<Banner | null>(null);
    const [deletingBanner, setDeletingBanner] = useState<Banner | null>(null);

    const filteredBanners = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();

        return banners.filter((banner) => {
            if (statusFilter === 'active' && !banner.is_active) {
                return false;
            }

            if (statusFilter === 'inactive' && banner.is_active) {
                return false;
            }

            if (!query) {
                return true;
            }

            return [
                banner.title,
                banner.description,
                banner.button_text,
                banner.button_url,
            ].some((value) => value?.toLowerCase().includes(query));
        });
    }, [banners, searchQuery, statusFilter]);

    const openCreateDialog = () => {
        setEditingBanner(null);
        setFormOpen(true);
    };

    const openEditDialog = (banner: Banner) => {
        setEditingBanner(banner);
        setFormOpen(true);
    };

    const handleFormOpenChange = (open: boolean) => {
        setFormOpen(open);
        if (!open) {
            setEditingBanner(null);
        }
    };

    const handleDeleteOpenChange = (open: boolean) => {
        if (!open) {
            setDeletingBanner(null);
        }
    };

    const resetFilters = () => {
        setSearchQuery('');
        setStatusFilter('all');
    };

    return (
        <AdminLayout title={tBanners('title')}>
            <Head title={tBanners('title')} />

            <div className="space-y-6">
                <PageHeader
                    title={tBanners('title')}
                    subtitle={tBanners('subtitle')}
                >
                    <Button type="button" onClick={openCreateDialog}>
                        <Plus className="size-4" />
                        {tBanners('add_banner')}
                    </Button>
                </PageHeader>

                <BannerStats banners={banners} />

                <BannerToolbar
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    statusFilter={statusFilter}
                    onStatusFilterChange={setStatusFilter}
                    filteredCount={filteredBanners.length}
                />

                <BannerGrid
                    banners={filteredBanners}
                    hasAnyBanners={banners.length > 0}
                    onEdit={openEditDialog}
                    onDelete={setDeletingBanner}
                    onCreate={openCreateDialog}
                    onResetFilters={resetFilters}
                />
            </div>

            <BannerFormDialog
                open={formOpen}
                onOpenChange={handleFormOpenChange}
                editingBanner={editingBanner}
            />

            <DeleteBannerDialog
                banner={deletingBanner}
                onOpenChange={handleDeleteOpenChange}
            />
        </AdminLayout>
    );
}


