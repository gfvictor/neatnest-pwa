import { useSearchParams } from 'next/navigation'

export const useQueryId = () => useSearchParams().get('id') ?? ''
