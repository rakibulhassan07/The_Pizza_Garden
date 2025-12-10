import { useQuery } from '@tanstack/react-query';
import useAxiosPublic from './useAxiosPublic';

const useHotDeals = () => {
  const axiosPublic = useAxiosPublic();
  
  const { data: hotDeals = [], isLoading: loading, refetch } = useQuery({
    queryKey: ['hotDeals'],
    queryFn: async () => {
      const [res] = await Promise.all([
        axiosPublic.get('/hot-deals'),
        new Promise(resolve => setTimeout(resolve, 1000)) // 1 second minimum delay
      ]);
      return res.data;
    }
  });

  return [hotDeals, loading, refetch];
};

export default useHotDeals;
