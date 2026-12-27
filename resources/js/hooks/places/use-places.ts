import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React from 'react'

export default function usePlaces() {
     const { data, isError, isLoading, error, refetch } = useQuery({
        queryKey: ['places'],
        queryFn: async () => await axios.get('/api/places').then((res) => res.data.data)
    })
  return {
        places: data,
        placesLoading:isLoading,
        placesIsError:isError,
        placesError:error,
        placesRefetch:refetch,
  }
}
