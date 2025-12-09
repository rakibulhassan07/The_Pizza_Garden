import { useQuery } from '@tanstack/react-query';
import useAxiosPublic from './useAxiosPublic';

const useMenu = () => {
  const axiosPublic = useAxiosPublic();
  
  const { data: menu = [], isLoading: loading, refetch } = useQuery({
    queryKey: ['menu'],
    queryFn: async () => {
      const [res] = await Promise.all([
        axiosPublic.get('/menu'),
        new Promise(resolve => setTimeout(resolve, 1000)) // 1 second minimum delay
      ]);
      return res.data;
    }
  });

  return [menu, loading, refetch];
};

export default useMenu;
