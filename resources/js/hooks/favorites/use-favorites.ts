import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { getFavorites } from '@/actions/App/Http/Controllers/api/FavoriteController';
import { getDeviceId } from '@/lib/device-id';

export default function useFavorites(page = 1) {
    const { data, isError, isLoading, isFetching, refetch } = useQuery({
        queryKey: ['favorites', page],
        queryFn: async () =>
            await axios
                .get(getFavorites.url(), {
                    params: { page },
                    headers: {
                        'X-Device-Id': getDeviceId(),
                    },
                })
                .then((res) => res.data),
    });

    return {
        favorites: data,
        favoritesIsError: isError,
        favoritesIsLoading: isLoading,
        favoritesIsFetching: isFetching,
        favoritesRefetch: refetch,
    };
}
