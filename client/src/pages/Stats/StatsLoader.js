import customFetch from '@/utils/customFetch';
import { toast } from 'react-toastify';

export const loader = async () => {
  try {
    const response = await customFetch('/jobs/stats');
    return response.data;
  } catch (err) {
    toast.error(error?.response?.data?.msg || 'Could not fetch Stats');
    return redirect('/dashboard');
  }
};
