import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AuthCard } from '@/auth/AuthCard';
import { registerSchema, type RegisterFormValues } from '@/auth/schemas';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';
import { getErrorMessage } from '@/utils/getErrorMessage';

export function RegisterPage() {
  const navigate = useNavigate();
  const { register: createAccount } = useAuth();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (values: RegisterFormValues) => {
    try {
      await createAccount(values);
      navigate('/dashboard');
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <AuthCard title="Create your account" description="Set up your profile and start practicing mock interviews.">
      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
        <Input label="Name" placeholder="Your name" {...register('name')} error={errors.name?.message} />
        <Input label="Email" type="email" placeholder="you@example.com" {...register('email')} error={errors.email?.message} />
        <Input label="Password" type="password" placeholder="Create a password" {...register('password')} error={errors.password?.message} />
        <Input label="Confirm Password" type="password" placeholder="Confirm password" {...register('confirmPassword')} error={errors.confirmPassword?.message} />
        <Button className="w-full" type="submit" isLoading={isSubmitting}>Register</Button>
      </form>
      <p className="text-sm text-slate-500 dark:text-slate-400">
        Already have an account? <Link to="/login" className="font-medium text-indigo-600">Login</Link>
      </p>
    </AuthCard>
  );
}