import { Route, Routes } from 'react-router-dom';
import SiteLayout from './siteLayouts';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DetailPage from './pages/DetailPage';
import PAGEURL from './constants/pageUrl';
import NowShowingPage from './pages/NowShowingPage';
import UpcomingMoviesPage from './pages/UpcomingMoviesPage';
import ShowtimesPage from '@/pages/ShowtimesPage';
import BookingPage from './pages/BookingPage';
import AccountLayout from '@/layout/AccountLayout';
import ProfilePage from '@/pages/SettingPage/ProfilePage';
import ChangePasswordPage from '@/pages/SettingPage/ChangePasswordPage';
const App = () => {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path={PAGEURL.LOGIN} element={<LoginPage />} />
        <Route path={PAGEURL.REGISTER} element={<RegisterPage />} />
        <Route path={`${PAGEURL.DETAIL_PAGE}/:id`} element={<DetailPage />} />
        <Route path={PAGEURL.NOW_SHOWING_PAGE} element={<NowShowingPage />} />
        <Route path={PAGEURL.UP_COMING_PAGE} element={<UpcomingMoviesPage />} />
        <Route path={PAGEURL.MOVIE_SHOWTIME_PAGE} index element={<ShowtimesPage />} />
        <Route path={PAGEURL.BOOKING_PAGE} element={<BookingPage />} />
        <Route element={<AccountLayout />}>
          <Route path={PAGEURL.ACCOUNT_INFORMATION_PAGE} element={<ProfilePage />} />
          <Route path={PAGEURL.CHANGE_PASSWORD_PAGE} element={<ChangePasswordPage />} />
        </Route>
      </Route>
    </Routes>
  );
};

export default App;
