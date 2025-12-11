import { useQuery } from '@tanstack/react-query';
import { useContext } from 'react';
import { AuthContext } from '../provider/AuthProvider';
import useAxiosPublic from './useAxiosPublic';

const useOrders = () => {
  const axiosPublic = useAxiosPublic();
  const { user } = useContext(AuthContext);
  
  const { data: orders = [], isLoading: loading, refetch } = useQuery({
    queryKey: ['orders', user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axiosPublic.get('/orders', {
        params: { email: user?.email }
      });
      return res.data;
    }
  });

  return [orders, loading, refetch];
};

export default useOrders;
