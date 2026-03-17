import type { AuthResponse } from '@/interfaces/authUser';
import type { Profile } from '@/components/ConfirmProfile';
import { mapUserToProfile } from '@/utils/userMapper.ts';

export const selectProfile = (auth: AuthResponse | null): Profile | null => {
  if (!auth?.user) return null;
  return mapUserToProfile(auth.user);
};
