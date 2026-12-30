import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React from 'react'

export default function useCategoryChildren({ slug }: { slug: string }) {
  const { data, isError, isLoading, refetch } = useQuery({
    queryKey: ["category-children", slug],
    queryFn: () => axios.get(`/api/get/category/${slug}/children`).then((res) => res.data.data)
  })
  return {
    category: data,
    categoryLoading: isLoading,
    categoryisError: isError,
    categoryRefetch: refetch
  }
}
