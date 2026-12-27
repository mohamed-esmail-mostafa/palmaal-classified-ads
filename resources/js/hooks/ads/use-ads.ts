import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React from 'react'

export default function useAds() {
    const { data, isLoading, isError, error, refetch } = useQuery({
        queryKey: ['ads'],
        queryFn: async () => await axios.get('/api/get/ads').then((res) => res.data.data)
    })
    return {
        ads: data,
        adsIsLoading: isLoading,
        adsIsError: isError,
        adsError: error,
        adsRefetch: refetch
    }
}
