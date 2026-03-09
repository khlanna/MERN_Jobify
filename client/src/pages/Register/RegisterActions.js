import { redirect } from 'react-router-dom';
import axios from '../../utils/customFetch';
import { toast } from 'react-toastify';

export const action = async ({ request }) => {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);

  try {
    await axios.post('/auth/register', data);
        toast.success('Registration successful');
    return redirect('/login');
  } catch (error) {
    const message = error?.response?.data?.msg || 'Registration failed';
    toast.error(message);
    return error;
  }
};
