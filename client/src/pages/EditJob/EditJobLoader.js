import customFetch from '@/utils/customFetch';
import { redirect } from 'react-router-dom';
import { toast } from 'react-toastify';

export const loader = async ({ params }) => {
  const { id } = params;
  try {
    const { data } = await customFetch.get(`/jobs/${id}`);
    return data;
  } catch (error) {
    toast.error(error?.response?.data?.msg || 'Could not fetch job');
    return redirect('/dashboard/all-jobs');
  }
};
