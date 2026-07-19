import { useState } from 'react';
import toast from 'react-hot-toast';
import { PageHeader } from '@/components/common/PageHeader';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useTheme } from '@/context/ThemeContext';
import { Modal } from '@/components/ui/Modal';

export function SettingsPage() {
  const { isDarkMode, toggleTheme } = useTheme();
  const [deleteAccountOpen, setDeleteAccountOpen] = useState(false);

  return (
    <div className="space-y-8">
      <PageHeader title="Settings" description="Control the app experience, security preferences, and account actions." />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="space-y-4">
          <h3 className="text-lg font-semibold text-slate-950 dark:text-white">Appearance</h3>
          <div className="flex items-center justify-between gap-4 rounded-2xl bg-slate-50 p-4 dark:bg-slate-900">
            <div>
              <p className="font-medium text-slate-950 dark:text-white">Dark mode</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">Toggle between light and dark UI themes.</p>
            </div>
            <Button variant="outline" onClick={toggleTheme}>{isDarkMode ? 'Disable' : 'Enable'}</Button>
          </div>
        </Card>
        <Card className="space-y-4">
          <h3 className="text-lg font-semibold text-slate-950 dark:text-white">Notifications</h3>
          <Button variant="outline" onClick={() => toast.success('Notification preferences saved')}>Save notification settings</Button>
        </Card>
        <Card className="space-y-4">
          <h3 className="text-lg font-semibold text-slate-950 dark:text-white">Security</h3>
          <Button variant="outline" onClick={() => toast('Password change flow should be connected to backend endpoint.')}>Change password</Button>
        </Card>
        <Card className="space-y-4 border-rose-200 dark:border-rose-900/40">
          <h3 className="text-lg font-semibold text-slate-950 dark:text-white">Danger zone</h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">Deleting your account will remove your interview history and analytics.</p>
          <Button variant="danger" onClick={() => setDeleteAccountOpen(true)}>Delete account</Button>
        </Card>
      </div>
      <Modal open={deleteAccountOpen} title="Delete account" description="This action is permanent and cannot be undone." onClose={() => setDeleteAccountOpen(false)}>
        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={() => setDeleteAccountOpen(false)}>Cancel</Button>
          <Button variant="danger" onClick={() => { toast.success('Delete request ready to connect to backend.'); setDeleteAccountOpen(false); }}>Confirm delete</Button>
        </div>
      </Modal>
    </div>
  );
}