import { cn } from '@/utils/cn';

interface AvatarProps {
  name: string;
  imageUrl?: string;
  className?: string;
}

export function Avatar({ name, imageUrl, className }: AvatarProps) {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  if (imageUrl) {
    return <img src={imageUrl} alt={name} className={cn('h-12 w-12 rounded-2xl object-cover', className)} />;
  }

  return (
    <div className={cn('flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-sm font-semibold text-white', className)}>
      {initials}
    </div>
  );
}