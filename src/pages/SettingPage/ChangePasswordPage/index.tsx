import { useAuthSlice } from '@/stores/useAuth';
import { changeUserPassword } from '@/services/authService';
import type { UserChangePassword } from '@/interfaces/authUser';
import ChangePassword from '@/components/ChangePassword';

const ChangePasswordPage = () => {
  const user = useAuthSlice((s) => s.userAuthentication?.user);

  const handleChangePassword = async (data: UserChangePassword) => {
    if (!user) return;

    await changeUserPassword(user.id, data.newPassword);

    alert('Đổi mật khẩu thành công');
  };

  return <ChangePassword onSubmitChangePasswor={handleChangePassword} />;
};

export default ChangePasswordPage;
