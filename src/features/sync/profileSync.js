import { saveProfile } from '../../services/profileService';
import { setCoachStyle, setName } from '../settings/settingsSlice';
import { onAction } from './syncListeners';

function saveCurrentProfile(_action, state) {
  const userId = state.auth.user?.id;
  return userId ? saveProfile(userId, state.settings) : null;
}

onAction(setName, saveCurrentProfile);
onAction(setCoachStyle, saveCurrentProfile);