import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';

interface InterviewFiltersProps {
  search: string;
  status: string;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
}

export function InterviewFilters({ search, status, onSearchChange, onStatusChange }: InterviewFiltersProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Input label="Search" value={search} onChange={(event) => onSearchChange(event.target.value)} placeholder="Search by title or role" />
      <Select label="Filter by status" value={status} onChange={(event) => onStatusChange(event.target.value)}>
        <option value="all">All statuses</option>
        <option value="Pending">Pending</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
      </Select>
    </div>
  );
}