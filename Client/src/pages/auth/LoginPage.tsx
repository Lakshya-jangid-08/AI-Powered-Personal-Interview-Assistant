import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AuthCard } from '@/auth/AuthCard';
import { loginSchema, type LoginFormValues } from '@/auth/schemas';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/context/AuthContext';
import { Card } from '@/components/ui/Card';
import toast from 'react-hot-toast';
import { getErrorMessage } from '@/utils/getErrorMessage';

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (values: LoginFormValues) => {
    try {
      await login(values);
      navigate('/dashboard');
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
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
    </AuthCard>
  );
}