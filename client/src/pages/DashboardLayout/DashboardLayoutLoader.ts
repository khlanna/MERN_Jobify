import customFetch from '@/utils/customFetch';
import { redirect } from 'react-router-dom';

export const loader = async () => {
  try {
    const response = await customFetch.get('/users/current-user');
    return response.data;
  } catch (error) {
    return redirect('/');
  }
};
