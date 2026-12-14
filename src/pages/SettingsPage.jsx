import PageHeader from '../components/PageHeader';
import CoachStyleSection from '../features/settings/CoachStyleSection';
import DataSection from '../features/settings/DataSection';
import ProfileSection from '../features/settings/ProfileSection';

function SettingsPage() {
  return (
    <>
      <PageHeader
        title="Settings"
        subtitle="Your profile, your coach's style, and your data."
      />
      <div className="flex flex-col gap-4">
        <ProfileSection />
        <CoachStyleSection />
        <DataSection />
      </div>
    </>
  );
}

export default SettingsPage;