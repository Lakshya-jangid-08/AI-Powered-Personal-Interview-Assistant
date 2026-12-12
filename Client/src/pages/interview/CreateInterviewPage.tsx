import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import toast from 'react-hot-toast';
import { useMutation } from '@tanstack/react-query';
import { PageHeader } from '@/components/common/PageHeader';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { interviewApi } from '@/api/interview.api';
import { createInterviewSchema, type CreateInterviewFormValues } from '@/interview/schemas';
import { AnimatedPlaceholderInput } from '@/components/ui/AnimatedPlaceholderInput';
import { interviewPlaceholders } from '@/constants/interviewPlaceholder';
import { getErrorMessage } from '@/utils/getErrorMessage';

export function CreateInterviewPage() {
  const navigate = useNavigate();
  const createInterviewMutation = useMutation({
    mutationFn: interviewApi.create,
    onSuccess: (interview) => {
      toast.success('Interview created successfully');
      navigate(`/interviews/${interview._id}`);
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const { register, handleSubmit, reset, formState: { errors } } = useForm<CreateInterviewFormValues>({
    resolver: zodResolver(createInterviewSchema),
    defaultValues: {
      interviewType: 'Mixed',
      difficulty: 'Medium',
      experienceLevel: 'Fresher',
      totalQuestions: 8,
      duration: 30,
    },
  });

  const onSubmit = (values: CreateInterviewFormValues) => {
    createInterviewMutation.mutate(values);
  };

  return (
    <div className="space-y-8">
      <PageHeader title="Create Interview" description="Set up a tailored mock interview session with a clean production form." />
      <Card className="mx-auto max-w-4xl">
        <form className="grid gap-5 md:grid-cols-2" onSubmit={handleSubmit(onSubmit)}>
          <AnimatedPlaceholderInput
            label="Interview Title"
            name="title"
            suggestions={interviewPlaceholders.titles}
            register={register}
            error={errors.title}
          />
          <AnimatedPlaceholderInput
            label='Role'
            name='role'
            suggestions={interviewPlaceholders.roles}
            register={register}
            error={errors.role}
          />
          <Select label="Interview Type" {...register('interviewType')} error={errors.interviewType?.message}>
            <option value="DSA">DSA</option>
            <option value="Core">Core</option>
            <option value="HR">HR</option>
            <option value="Aptitude">Aptitude</option>
            <option value="Mixed">Mixed</option>
          </Select>
          <Select label="Difficulty" {...register('difficulty')} error={errors.difficulty?.message}>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </Select>
          <Select label="Experience Level" {...register('experienceLevel')} error={errors.experienceLevel?.message}>
            <option value="Fresher">Fresher</option>
            <option value="0-1">0-1</option>
            <option value="1-3">1-3</option>
            <option value="3+">3+</option>
          </Select>
          <Input label="Number of Questions" type="number" min="1" max="20" {...register('totalQuestions', { valueAsNumber: true })} error={errors.totalQuestions?.message} />
          <Input label="Duration (minutes)" type="number" min="5" max="180" {...register('duration', { valueAsNumber: true })} error={errors.duration?.message} />
          <div className="flex flex-wrap gap-3 md:col-span-2">
            <Button type="submit" isLoading={createInterviewMutation.isPending}>Create Interview</Button>
            <Button type="button" variant="outline" onClick={() => reset()}>Reset</Button>
          </div>
        </form>
      </Card>
    </div>
  );
}