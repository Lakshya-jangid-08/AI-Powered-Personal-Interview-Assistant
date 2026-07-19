import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import toast from 'react-hot-toast';
import { AuthCard } from '@/auth/AuthCard';
import { forgotPasswordSchema, type ForgotPasswordFormValues } from '@/auth/schemas';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export function ForgotPasswordPage() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (values: ForgotPasswordFormValues) => {
    toast.error(`Password reset is not available in the current backend for ${values.email}.`);
  };

  return (
    <AuthCard title="Forgot password" description="Request a reset link for your account.">
      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
        <Input label="Email" type="email" placeholder="you@example.com" {...register('email')} error={errors.email?.message} />
        <Button className="w-full" type="submit" isLoading={isSubmitting}>Send reset link</Button>
      </form>
      <p className="text-sm text-slate-500 dark:text-slate-400">
        Back to <Link to="/login" className="font-medium text-indigo-600">Login</Link>
      </p>
    </AuthCard>
  );
}