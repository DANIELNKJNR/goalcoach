import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import TextField from '../../components/ui/TextField';
import { selectSettings, setName } from './settingsSlice';

function ProfileSection() {
  const dispatch = useDispatch();
  const { name } = useSelector(selectSettings);
  const [value, setValue] = useState(name);
  const [saved, setSaved] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    dispatch(setName(value));
    setSaved(true);
  }

  return (
    <Card>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <h3 className="text-lg font-semibold">Profile</h3>

        <TextField
          label="Your name"
          placeholder="What should your coach call you?"
          value={value}
          maxLength={40}
          onChange={(event) => {
            setValue(event.target.value);
            setSaved(false);
          }}
        />

        <p className="text-sm text-ink-muted">
          Your dashboard and coach greet you by this name. It's saved to your
          account, so it follows you across devices.
        </p>

        <div className="flex items-center gap-3">
          <Button type="submit">Save name</Button>
          {saved && (
            <span role="status" className="text-sm font-medium">
              Saved
            </span>
          )}
        </div>
      </form>
    </Card>
  );
}

export default ProfileSection;