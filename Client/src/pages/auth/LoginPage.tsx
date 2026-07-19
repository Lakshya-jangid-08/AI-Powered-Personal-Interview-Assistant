import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AuthCard } from '@/auth/AuthCard';
import { loginSchema, type LoginFormValues } from '@/auth/schemas';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/context/AuthContext';
import { Card } from '@/components/ui/Card';

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (values: LoginFormValues) => {
    await login(values);
    navigate('/dashboard');
  };

  return (
    <AuthCard title="Welcome back" description="Log in to continue your interview practice and review your progress.">
      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
        <Input label="Email" type="email" placeholder="you@example.com" {...register('email')} error={errors.email?.message} />
        <Input label="Password" type="password" placeholder="Enter your password" {...register('password')} error={errors.password?.message} />
        <Button className="w-full" type="submit" isLoading={isSubmitting}>Login</Button>
      </form>
      <div className="flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
        <Link to="/forgot-password" className="hover:text-indigo-600">Forgot password?</Link>
        <Link to="/register" className="hover:text-indigo-600">Create account</Link>
      </div>
      <Card className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600 dark:bg-slate-900 dark:text-slate-300">
        Demo ready: wire this to your backend JWT login endpoint.
      </Card>
    </AuthCard>
  );
}