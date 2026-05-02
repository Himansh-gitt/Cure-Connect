import { AuthForm } from '@/components/auth/AuthForm';

export const metadata = {
  title: 'Join CureConnect as Healthcare Provider',
  description: 'Register as a healthcare provider on CureConnect to offer online consultations.',
};

export default function DoctorSignupPage() {
  return <AuthForm type="signup" userRole="doctor" />;
}
