import TabsComponent from '@/components/common/Tabs';
import LoginForm from '@/components/FormLogin';
import { authuTabs } from '@/constants/authTab';
import { AUTH_TAB_KEYS } from '@/constants/authTabKey';
import PAGEURL from '@/constants/pageUrl';
import { useCustomDevice } from '@/hooks/DeviceDetect';
import type { LoginUser } from '@/interfaces/authUser';
import Layout from '@/layout';
import { useAuthSlice } from '@/stores/useAuth';
import { useAuthMessageStore } from '@/stores/useAuthMessageStore';
import { getApiErrorMessage } from '@/utils/getApiErrorMessage';
import { useLocation, useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isDesktop } = useCustomDevice();

  const activeTabKey = location.pathname.includes(AUTH_TAB_KEYS.REGISTER)
    ? AUTH_TAB_KEYS.REGISTER
    : AUTH_TAB_KEYS.LOGIN;

  const handleAuthTabChange = (key: string) => {
    if (key === activeTabKey) return;
    navigate(PAGEURL.REGISTER);
  };
  const { setSuccess, setError } = useAuthMessageStore();
  const login = useAuthSlice((state) => state.login);
  const handleLogin = async (data: LoginUser) => {
    try {
      await login(data);
      setSuccess('Đăng nhập thành công');
      // add loading indicator
      navigate('/');
    } catch (error: unknown) {
      setError(getApiErrorMessage(error, 'Đăng nhập thất bại'));
    }
  };

  return (
    <Layout>
      <div className='auth-tabs-wrapper pt-18 pb-14'>
        {isDesktop && (
          <TabsComponent
            activeKey={activeTabKey}
            onTabClick={handleAuthTabChange}
            className='background-btn'
            items={authuTabs}
          />
        )}

        <LoginForm onLogin={handleLogin} />
      </div>
    </Layout>
  );
};

export default LoginPage;
