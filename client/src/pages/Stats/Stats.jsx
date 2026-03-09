import React from 'react';

import { ChartsContainer, StatsContainer } from '@/components';
import { useLoaderData } from 'react-router-dom';

const Stats = () => {
  const { defaultStats, monthlyApplications } = useLoaderData();
  console.log('stats data', defaultStats, monthlyApplications);
  return (
    <>
      <StatsContainer defaultStats={defaultStats} />
      {monthlyApplications?.length > 0 && (
        <ChartsContainer data={monthlyApplications} />
      )}
    </>
  );
};

export default Stats;
