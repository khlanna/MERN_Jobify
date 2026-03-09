import React from 'react';
import { useRouteError } from 'react-router-dom';
import Wrapper from './ErrorStyles';
import img from '../../assets/images/not-found.svg';
import { Link } from 'react-router-dom';

const Error = () => {
  const error = useRouteError();

  if (error.status === 404) {
    return (
      <Wrapper>
        <div>
          <img src={img} alt="not found" />
          <h3>Ohh! Page Not Found</h3>
          <p>We can't seem to find the page you're looking for.</p>
          <Link to="/dashboard">back home</Link>
        </div>
      </Wrapper>
    );
  }

  return (
    <div>
      <h3>Something went wrong...</h3>
    </div>
  );
};

export default Error;
