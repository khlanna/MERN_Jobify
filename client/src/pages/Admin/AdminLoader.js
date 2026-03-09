import customFetch from '@/utils/customFetch';
import { redirect } from 'react-router-dom';
import { toast } from 'react-toastify';

export const loader = async () => {
  try {
    const { data } = await customFetch.get('/users/admin/app-stats');
    return data;
  } catch (error) {
    console.log(error);
    toast.error('You are not authorized to view this page');
    return redirect('/dashboard');
  }
};
