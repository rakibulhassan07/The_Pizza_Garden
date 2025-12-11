import { useQuery } from '@tanstack/react-query';
import { useContext } from 'react';
import { AuthContext } from '../provider/AuthProvider';
import useAxiosPublic from './useAxiosPublic';

const useUsers = () => {
  const axiosPublic = useAxiosPublic();
  const { user } = useContext(AuthContext);
  
  const { data: users = [], isLoading: loading, refetch } = useQuery({
    queryKey: ['users', user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axiosPublic.get('/users', {
        params: { email: user?.email }
      });
      return res.data;
    }
  });

  return [users, loading, refetch];
};

export default useUsers;
