import type { Route } from './+types/super-admin-signup';
import { SuperAdminRegistrationForm } from '../blocks/super-admin-signup/super-admin-registration-form';
import styles from './super-admin-signup.module.css';

export async function loader(): Promise<{ supabaseUrl: string; supabaseAnonKey: string }> {
  return {
    supabaseUrl: process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '',
    supabaseAnonKey: process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY || '',
  };
}

export default function SuperAdminSignup({ loaderData }: Route.ComponentProps) {
  return (
    <div className={styles.root}>
      <SuperAdminRegistrationForm
        supabaseUrl={loaderData.supabaseUrl}
        supabaseAnonKey={loaderData.supabaseAnonKey}
      />
    </div>
  );
}
