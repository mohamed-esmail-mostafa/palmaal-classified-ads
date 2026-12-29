import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React from 'react'

export default function useAdPurpose() {
     const {data,isError,isLoading,refetch}=useQuery({
        queryKey:["banners"],
        queryFn:()=>axios.get("/api/get/ads/purpose").then((res)=> res.data.data)
    })
  return {
    adsPurpose:data,
    adsPurposeIsError:isError,
    adsPurposeIsLoading:isLoading,
    adsPurposeRefetch:refetch,
  }
}
