import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import {
  HomeLayout,
  Landing,
  Register,
  Login,
  DashboardLayout,
  Error,
  Stats,
  AllJobs,
  AddJob,
  EditJob,
  Profile,
  Admin,
  DeleteJob,
} from './pages';
import { action as registerAction } from './pages/Register/RegisterActions';
import { action as loginAction } from './pages/Login/LoginActions';
import { action as addJobAction } from './pages/AddJob/AddJobAction';
import { action as editJobAction } from './pages/EditJob/EditJobAction';
import { action as deleteJobAction } from './pages/DeleteJob/DeleteJobAction';
import { action as profileAction } from './pages/Profile/ProfileAction';

import { loader as dashboardLoader } from './pages/DashboardLayout/DashboardLayoutLoader';
import { loader as allJobsLoader } from './pages/AllJobs/AllJobsLoader';
import { loader as editJobLoader } from './pages/EditJob/EditJobLoader';
import { loader as adminLoader } from './pages/Admin/AdminLoader';
import { loader as statsLoader } from './pages/Stats/StatsLoader';

import { checkDefaultTheme } from './utils/checkDefaultTheme';
checkDefaultTheme();

const router = createBrowserRouter([
  {
    path: '/',
    element: <HomeLayout />,
    errorElement: <Error />,
    children: [
      {
        index: true,
        element: <Landing />,
      },
      {
        path: 'register',
        element: <Register />,
        action: registerAction,
      },
      {
        path: 'login',
        element: <Login />,
        action: loginAction,
      },
      {
        path: 'dashboard',
        element: <DashboardLayout />,
        loader: dashboardLoader,
        children: [
          {
            index: true,
            element: <AddJob />,
            action: addJobAction,
          },
          {
            path: 'stats',
            element: <Stats />,
            loader: statsLoader,
          },
          {
            path: 'all-jobs',
            element: <AllJobs />,
            loader: allJobsLoader,
          },
          {
            path: 'profile',
            element: <Profile />,
            action: profileAction,
          },
          {
            path: 'admin',
            element: <Admin />,
            loader: adminLoader,
          },
          {
            path: 'edit-job/:id',
            element: <EditJob />,
            action: editJobAction,
            loader: editJobLoader,
          },
          {
            path: 'delete-job/:id',
            element: <DeleteJob />,
            action: deleteJobAction,
          },
        ],
      },
    ],
  },
]);

const App = () => {
  return (
    <>
      <RouterProvider router={router} />
      <ToastContainer position="top-center" />
    </>
  );
};

export default App;
