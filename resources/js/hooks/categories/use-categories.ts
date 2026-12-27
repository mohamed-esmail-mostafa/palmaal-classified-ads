import { useQuery } from '@tanstack/react-query';
import axios from 'axios'

export default function useCategories() {
    const { data, isError, isLoading, error, refetch } = useQuery({
        queryKey: ['categories'],
        queryFn: async () => await axios.get('/api/categories').then((res) => res.data.data)
    })
    return {
        categories: data,
        categoriesLoading:isLoading,
        categoriesIsError:isError,
        categoriesError:error,
        categoriesRefetch:refetch,
    }
}
