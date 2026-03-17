import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import HeaderMobile from '@/components/HeaderMobile';
import { useCustomDevice } from '@/hooks/DeviceDetect';
import Footer from '@/components/Footer';
import { footerDataMock } from '@/data/footerDataMock';
import pageUrl from '@/constants/pageUrl';
import { useEffect } from 'react';
import PAGE_TITLES from '@/constants/pageTitles';

const SiteLayout = () => {
  const { isMobile } = useCustomDevice();
  const navigate = useNavigate();
  const location = useLocation();
  const handleLoginClick = () => {
    navigate(pageUrl.LOGIN);
  };

  const handleRegisterClick = () => {
    navigate(pageUrl.REGISTER);
  };

  useEffect(() => {
    document.title = PAGE_TITLES[location.pathname] || 'Metiz Cinema';
  }, [location.pathname]);
  return (
    <div>
      <div className='md:pb-[18px] bg-blue-100'>
        {isMobile ? (
          <HeaderMobile />
        ) : (
          <Header onLogin={handleLoginClick} onRegister={handleRegisterClick} />
        )}
      </div>
      <div>
        <Outlet />
      </div>
      <div>
        <Footer
          socialLinks={footerDataMock.socialLinks}
          brand={footerDataMock.brand}
          map={footerDataMock.map}
          metiz={footerDataMock.metiz}
          navigation={footerDataMock.navigation}
          bottomInfo={footerDataMock.bottomInfo}
          companyInfo={footerDataMock.companyInfo}
          notify={footerDataMock.notify}
        />
      </div>
    </div>
  );
};

export default SiteLayout;
