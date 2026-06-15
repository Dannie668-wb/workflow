import { useQuery } from '@tanstack/react-query'; export default {}; export const use = () => useQuery({ queryKey: ['log'], queryFn: () => null })
