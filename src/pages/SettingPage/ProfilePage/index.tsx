import ProfileForm from '@/components/AccountProfile';
import type { UserProfile } from '@/interfaces/authUser';
import { updateUserProfile } from '@/services/authService';
import { useAuthSlice } from '@/stores/useAuth';
import { mapUserToUserProfile } from '@/utils/mapUserToUserProfile';

const ProfilePage = () => {
  const user = useAuthSlice((s) => s.userAuthentication?.user);
  const updateProfile = useAuthSlice((s) => s.updateProfile);
  const profileAccount = user ? mapUserToUserProfile(user) : null;
  console.log(profileAccount);
  const handleUpdateProfile = async (data: UserProfile) => {
    if (!user) return;
    await updateUserProfile(user.id, data);
    updateProfile(data);
  };

  return <ProfileForm onSubmitProfile={handleUpdateProfile} profileAccount={profileAccount} />;
};

export default ProfilePage;
