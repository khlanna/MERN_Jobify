import customFetch from '@/utils/customFetch';
import { toast } from 'react-toastify';

export const loader = async ({ request }) => {
  const params = Object.fromEntries([
    ...new URL(request.url).searchParams.entries(),
  ]);

  try {
    const { data } = await customFetch.get('/jobs', { params });
    return { data, searchValues: { ...params } };
  } catch (error) {
    toast.error(error?.response?.data?.msg || 'Could not fetch jobs');
    return { data: null };
  }
};
