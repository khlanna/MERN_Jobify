import React from 'react';
import Wrapper from './BigSidebarStyles';
import { useDashboardContext } from '@/pages/DashboardLayout/DashboardContext';
import Logo from '../Logo';
import NavLinks from '../NavLinks';

const BigSidebar = () => {
  const { showSidebar } = useDashboardContext();

  return (
    <Wrapper>
      <div
        className={
          showSidebar ? 'sidebar-container ' : 'sidebar-container show-sidebar'
        }
      >
        <div className="content">
          <header>
            <Logo />
          </header>
          <NavLinks isBigSideBar />
        </div>
      </div>
    </Wrapper>
  );
};

export default BigSidebar;
