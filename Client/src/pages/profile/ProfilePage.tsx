import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { PageHeader } from '@/components/common/PageHeader';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/context/AuthContext';
import type { ProfileUpdatePayload } from '@/types';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { getErrorMessage } from '@/utils/getErrorMessage';
import { useEffect } from 'react';

const profileSchema = z.object({
  name: z.string().min(2),
  email: z.string().email().optional().or(z.literal('')),
  password: z.string().optional(),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const { register, handleSubmit, formState: { isSubmitting } } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    values: {
      name: user?.name ?? '',
      email: user?.email ?? '',
      password: '',
    },
  });
  useEffect(()=>{
    console.log("profile Page", user);
  }, [user]);
  

  const onSubmit = async (values: ProfileUpdatePayload) => {
    try {
      await updateProfile(values);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <div className="space-y-8">
      <PageHeader title="Profile" description="Manage your professional identity and interview preferences." />
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <Card className="space-y-4">
          <div className="h-28 w-28 rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-600" />
          <div>
            <h3 className="text-2xl font-semibold text-slate-950 dark:text-white">{user?.name}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">{user?.email}</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-900">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Rating</p>
              <p className="mt-1 text-2xl font-semibold text-slate-950 dark:text-white">{user?.rating ?? 0}</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-900">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Streak</p>
              <p className="mt-1 text-2xl font-semibold text-slate-950 dark:text-white">{user?.streak ?? 0}</p>
            </div>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300">Maintain a clean professional profile for tailored interview sessions and progress tracking.</p>
        </Card>
        <Card>
          <form className="grid gap-5 md:grid-cols-2" onSubmit={handleSubmit(onSubmit)}>
            <Input label="Name" {...register('name')} />
            <Input label="Email" type="email" {...register('email')} />
            <Input className="md:col-span-2" label="Password" type="password" {...register('password')} />
            <Button className="md:col-span-2" type="submit" isLoading={isSubmitting}>Edit Profile</Button>
          </form>
        </Card>
      </div>
    </div>
  );
}