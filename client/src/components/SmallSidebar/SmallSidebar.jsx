import React from 'react';
import Wrapper from './SmallSidebarStyles';
import { useDashboardContext } from '@/pages/DashboardLayout/DashboardContext';
import { FaTimes } from 'react-icons/fa';
import Logo from '../Logo';
import NavLinks from '../NavLinks';

const SmallSidebar = () => {
  const { showSidebar, toggleSideBar } = useDashboardContext();

  return (
    <Wrapper>
      <div
        className={
          showSidebar ? 'sidebar-container show-sidebar' : 'sidebar-container'
        }
      >
        <div className="content">
          <button type="button" className="close-btn" onClick={toggleSideBar}>
            <FaTimes />
          </button>
          <header>
            <Logo />
          </header>
          <NavLinks />
        </div>
      </div>
    </Wrapper>
  );
};
export default SmallSidebar;
