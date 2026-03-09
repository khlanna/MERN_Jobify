import React from 'react';
import { useLoaderData } from 'react-router-dom';
import { SearchContainer, JobsContainer } from '@/components';
import { AllJobsContext } from './AllJobsContext';

const AllJobs = () => {
  const { data, searchValues } = useLoaderData();
  return (
    <AllJobsContext.Provider value={{ data, searchValues }}>
      <SearchContainer />
      <JobsContainer />
    </AllJobsContext.Provider>
  );
};

export default AllJobs;
