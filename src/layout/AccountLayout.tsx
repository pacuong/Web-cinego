import AccountSidebar from '@/components/AccountSidebar';
import { accountMenuItems } from '@/constants/settingsMenu';
import { Outlet } from 'react-router-dom';

const AccountLayout = () => {
  return (
    <div className='flex flex-col justify-center md:pb-17 lg:py-17 gap-10 lg:gap-20 lg:flex-row'>
      <AccountSidebar accountMenuItems={accountMenuItems} />
      <Outlet />
    </div>
  );
};

export default AccountLayout;
