import { AuthForm } from '@/components/auth/AuthForm';

export const metadata = {
  title: 'Patient Login - CureConnect',
  description: 'Sign in to your CureConnect account to access healthcare consultations.',
};

export default function PatientLoginPage() {
  return <AuthForm type="login" userRole="patient" />;
}
