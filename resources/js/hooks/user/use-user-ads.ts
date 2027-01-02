import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React from 'react'

export default function useUserAds() {

    const { data, isError, isLoading, refetch } = useQuery({
        queryKey: ['user-ads'],
        queryFn: async () => await axios.get("").then((res) => res.data)
    })

    return {
        userAds: data,
        userAdsIsError: isError,
        userAdsIsLoading: isLoading,
        userAdsRefetch: refetch
    }
}
