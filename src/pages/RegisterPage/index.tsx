import TabsComponent from '@/components/common/Tabs';
import FormRegister from '@/components/FormRegister';
import { authuTabs } from '@/constants/authTab';
import { AUTH_TAB_KEYS } from '@/constants/authTabKey';
import Layout from '@/layout';
import { useLocation, useNavigate } from 'react-router-dom';
import { useCustomDevice } from '@/hooks/DeviceDetect';
import pageUrl from '@/constants/pageUrl';
import type { UserRegister } from '@/interfaces/authUser';
import { useAuthMessageStore } from '@/stores/useAuthMessageStore';
import { useAuthSlice } from '@/stores/useAuth';
import { getApiErrorMessage } from '@/utils/getApiErrorMessage';

const RegisterPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isDesktop } = useCustomDevice();

  const activeTabKey = location.pathname.includes(AUTH_TAB_KEYS.LOGIN)
    ? AUTH_TAB_KEYS.LOGIN
    : AUTH_TAB_KEYS.REGISTER;

  const handleAuthTabChange = (key: string) => {
    if (key === AUTH_TAB_KEYS.LOGIN) {
      navigate(pageUrl.LOGIN);
    }
  };
  const { setSuccess, setError } = useAuthMessageStore();
  const register = useAuthSlice((state) => state.register);
  const handleOnRegister = async (data: UserRegister) => {
    try {
      const { ...payload } = data;
      await register(payload);
      setSuccess('Đăng ký thành công');
      navigate('/');
    } catch (error: unknown) {
      setError(getApiErrorMessage(error, 'Đăng ký thất bại'));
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
        <FormRegister onUserName={handleOnRegister} />
      </div>
    </Layout>
  );
};

export default RegisterPage;
