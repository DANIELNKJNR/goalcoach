import { useState } from 'react';
import { useSelector } from 'react-redux';
import { LogOut } from 'lucide-react';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { signOut } from '../../services/authService';
import { selectUser } from '../auth/authSlice';

function AccountSection() {
  const user = useSelector(selectUser);
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    setLoading(true);
    await signOut();
    setLoading(false);
  }

  return (
    <Card>
      <h3 className="text-lg font-semibold">Account</h3>
      <p className="mt-1 mb-4 text-sm text-ink-muted">
        Signed in as <span className="font-semibold text-ink">{user?.email}</span>
      </p>
      <Button
        variant="secondary"
        icon={LogOut}
        loading={loading}
        onClick={handleLogout}
      >
        Log out
      </Button>
    </Card>
  );
}

export default AccountSection;