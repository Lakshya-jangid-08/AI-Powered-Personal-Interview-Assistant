import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import toast from 'react-hot-toast';
import { AuthCard } from '@/auth/AuthCard';
import { resetPasswordSchema, type ResetPasswordFormValues } from '@/auth/schemas';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export function ResetPasswordPage() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const onSubmit = async () => {
    toast.error('Password reset is not implemented by this backend yet.');
  };

  return (
    <AuthCard title="Reset password" description="Use your reset token to create a new password.">
      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
        <Input label="Reset Token" placeholder="Paste token from email" {...register('token')} error={errors.token?.message} />
        <Input label="New Password" type="password" placeholder="Create a new password" {...register('password')} error={errors.password?.message} />
        <Input label="Confirm Password" type="password" placeholder="Confirm password" {...register('confirmPassword')} error={errors.confirmPassword?.message} />
        <Button className="w-full" type="submit" isLoading={isSubmitting}>Reset password</Button>
      </form>
      <p className="text-sm text-slate-500 dark:text-slate-400">
        Back to <Link to="/login" className="font-medium text-indigo-600">Login</Link>
      </p>
    </AuthCard>
  );
}