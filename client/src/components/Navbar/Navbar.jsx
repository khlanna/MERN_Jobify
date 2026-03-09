import React from 'react';
import Wrapper from './NavbarStyle';
import { FaAlignLeft } from 'react-icons/fa';
import Logo from '../Logo';
import { useDashboardContext } from '@/pages/DashboardLayout/DashboardContext';
import LogoutContainer from '../LogoutContainer/LogoutContainer';
import ThemeToggle from '../ThemeToggle/ThemeToggle';

const Navbar = () => {
  const { toggleSideBar } = useDashboardContext();

  return (
    <Wrapper>
      <div className="nav-center">
        <button type="button" className="toggle-btn" onClick={toggleSideBar}>
          <FaAlignLeft />
        </button>
        <div>
          <Logo />
          <h4 className="logo-text">dashboard</h4>
        </div>
        <div className="btn-container">
          <ThemeToggle />
          <LogoutContainer />
        </div>
      </div>
    </Wrapper>
  );
};

export default Navbar;
