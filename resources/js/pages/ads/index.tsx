import { Head, Link, router } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import {
    createAdPage,
    update,
} from '@/actions/App/Http/Controllers/web/AdController';
import PageHeader from '@/components/page-header';
import { Button } from '@/components/ui/button';
import useAds from '@/hooks/ads/use-ads';
import useTranslations from '@/hooks/use-translations';
import AdminLayout from '@/layouts/admin-layout';
import AdminAdDeleteDialog from './components/admin-ad-delete-dialog';
import AdminAdEditDialog from './components/admin-ad-edit-dialog';
import AdminAdPreviewDialog from './components/admin-ad-preview-dialog';
import type {
    AdModerationStatus,
    AdminAd,
    AdminAdStatusFilter,
    AdminAdTypeFilter,
} from './components/admin-ad-types';
import AdminAdsStats from './components/admin-ads-stats';
import AdminAdsTable from './components/admin-ads-table';
import AdminAdsToolbar from './components/admin-ads-toolbar';

export default function AdminAdsPage() {
    const { tAds } = useTranslations();

    const [searchInput, setSearchInput] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const [statusFilter, setStatusFilter] =
        useState<AdminAdStatusFilter>('all');
    const [typeFilter, setTypeFilter] = useState<AdminAdTypeFilter>('all');
    const [page, setPage] = useState(1);

    const [updatingAdId, setUpdatingAdId] = useState<number | null>(null);
    const [previewAd, setPreviewAd] = useState<AdminAd | null>(null);
    const [editingAd, setEditingAd] = useState<AdminAd | null>(null);
    const [deletingAd, setDeletingAd] = useState<AdminAd | null>(null);

    useEffect(() => {
        const timer = window.setTimeout(() => {
            setDebouncedSearch(searchInput);
            setPage(1);
        }, 300);

        return () => {
            window.clearTimeout(timer);
        };
    }, [searchInput]);

    const { ads, adsPagination, adsIsLoading, adsIsError, adsRefetch } = useAds(
        {
            page,
            search: debouncedSearch,
            status: statusFilter,
            type: typeFilter,
        },
    );

    const adList: AdminAd[] = Array.isArray(ads) ? ads : [];
    const totalCount = adsPagination?.total ?? adList.length;

    const handleStatusFilterChange = (filter: AdminAdStatusFilter) => {
        setStatusFilter(filter);
        setPage(1);
    };

    const handleTypeFilterChange = (filter: AdminAdTypeFilter) => {
        setTypeFilter(filter);
        setPage(1);
    };

    const resetFilters = () => {
        setSearchInput('');
        setDebouncedSearch('');
        setStatusFilter('all');
        setTypeFilter('all');
        setPage(1);
    };

    const hasActiveFilters =
        searchInput.trim() !== '' ||
        statusFilter !== 'all' ||
        typeFilter !== 'all';

    const updateAdInline = (
        ad: AdminAd,
        payload: Record<string, string | boolean>,
    ) => {
        setUpdatingAdId(ad.id);
        router.put(update.url(ad.id), payload, {
            preserveScroll: true,
            onSuccess: () => {
                toast.success(tAds('ad_updated'));
                void adsRefetch();
            },
            onError: () => {
                toast.error(tAds('ad_update_error'));
            },
            onFinish: () => {
                setUpdatingAdId(null);
            },
        });
    };

    const handleQuickStatus = (ad: AdminAd, status: AdModerationStatus) => {
        updateAdInline(ad, {
            status,
            published: status === 'approved',
        });
    };

    const handleToggleFlag = (
        ad: AdminAd,
        field: 'published' | 'featured',
        value: boolean,
    ) => {
        updateAdInline(ad, { [field]: value });
    };

    return (
        <AdminLayout title={tAds('admin_title')}>
            <Head title={tAds('admin_title')} />

            <div className="space-y-6">
                <PageHeader
                    title={tAds('admin_title')}
                    subtitle={tAds('admin_subtitle')}
                >
                    <Button asChild>
                        <Link href={createAdPage()}>
                            <Plus className="size-4" />
                            {tAds('add_new_ad')}
                        </Link>
                    </Button>
                </PageHeader>

                <AdminAdsStats ads={adList} totalCount={totalCount} />

                <AdminAdsToolbar
                    searchQuery={searchInput}
                    onSearchChange={setSearchInput}
                    statusFilter={statusFilter}
                    onStatusFilterChange={handleStatusFilterChange}
                    typeFilter={typeFilter}
                    onTypeFilterChange={handleTypeFilterChange}
                    totalCount={totalCount}
                />

                <AdminAdsTable
                    ads={adList}
                    pagination={adsPagination}
                    isLoading={adsIsLoading}
                    isError={adsIsError}
                    hasActiveFilters={hasActiveFilters}
                    updatingAdId={updatingAdId}
                    onRetry={() => {
                        void adsRefetch();
                    }}
                    onResetFilters={resetFilters}
                    onPageChange={setPage}
                    onPreview={setPreviewAd}
                    onEdit={setEditingAd}
                    onDelete={setDeletingAd}
                    onQuickStatus={handleQuickStatus}
                    onToggleFlag={handleToggleFlag}
                />
            </div>

            <AdminAdPreviewDialog
                ad={previewAd}
                onOpenChange={(open) => {
                    if (!open) {
                        setPreviewAd(null);
                    }
                }}
                onEdit={setEditingAd}
            />

            <AdminAdEditDialog
                ad={editingAd}
                onOpenChange={(open) => {
                    if (!open) {
                        setEditingAd(null);
                    }
                }}
                onUpdated={() => {
                    void adsRefetch();
                }}
            />

            <AdminAdDeleteDialog
                ad={deletingAd}
                onOpenChange={(open) => {
                    if (!open) {
                        setDeletingAd(null);
                    }
                }}
                onDeleted={() => {
                    void adsRefetch();
                }}
            />
        </AdminLayout>
    );
}
