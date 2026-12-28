import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

export interface UseAdsParams {
    page?: number;
    search?: string;
    status?: string;
    type?: string;
    perPage?: number;
}

export interface AdsPaginationMeta {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number | null;
    to: number | null;
}

export default function useAds(params: UseAdsParams = {}) {
    const queryParams = {
        ...(params.page ? { page: params.page } : {}),
        ...(params.search?.trim() ? { search: params.search.trim() } : {}),
        ...(params.status && params.status !== 'all'
            ? { status: params.status }
            : {}),
        ...(params.type && params.type !== 'all' ? { type: params.type } : {}),
        ...(params.perPage ? { per_page: params.perPage } : {}),
    };

    const { data, isLoading, isError, error, refetch, isFetching } = useQuery({
        queryKey: ['ads', queryParams],
        queryFn: async () => {
            const response = await axios.get('/api/get/ads', {
                params: queryParams,
            });
            return response.data;
        },
    });

    const pagination: AdsPaginationMeta | null = data
        ? {
              current_page: data.current_page ?? 1,
              last_page: data.last_page ?? 1,
              per_page: data.per_page ?? 10,
              total: data.total ?? 0,
              from: data.from ?? null,
              to: data.to ?? null,
          }
        : null;

    return {
        ads: data?.data,
        adsPagination: pagination,
        adsIsLoading: isLoading,
        adsIsFetching: isFetching,
        adsIsError: isError,
        adsError: error,
        adsRefetch: refetch,
    };
}
