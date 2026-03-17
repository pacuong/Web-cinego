import type { Profile } from '@/components/ConfirmProfile';
import type { User } from '@/interfaces/authUser';

export const mapUserToProfile = (user: User): Profile => ({
  fullName: user.fullName,
  phone: user.phone,
  email: user.email,
});
