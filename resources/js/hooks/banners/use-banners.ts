import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React from 'react'

export default function useBanners() {
    const {data,isError,isLoading,refetch}=useQuery({
        queryKey:["banners"],
        queryFn:()=>axios.get("/api/banners").then((res)=> res.data.data)
    })
  return {
    banners:data,
    bannersIsError:isError,
    bannersIsLoading:isLoading,
    bannersRefetch:refetch,
  }
}
