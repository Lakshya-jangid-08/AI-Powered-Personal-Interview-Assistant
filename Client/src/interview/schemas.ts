import { z } from 'zod';

export const createInterviewSchema = z.object({
  title: z.string().min(3, 'Title is required'),
  role: z.string().min(2, 'Role is required'),
  interviewType: z.enum(['DSA', 'Core', 'HR', 'Aptitude', 'Mixed']),
  difficulty: z.enum(['Easy', 'Medium', 'Hard']),
  experienceLevel: z.enum(['Fresher', '0-1', '1-3', '3+']),
  totalQuestions: z.coerce.number().min(1).max(20),
  duration: z.coerce.number().min(5).max(180),
});

export type CreateInterviewFormValues = z.infer<typeof createInterviewSchema>;