import { Outlet } from 'react-router-dom';
import LocalDataImport from '../../features/sync/LocalDataImport';
import SyncBanner from '../../features/sync/SyncBanner';
import Sidebar from './Sidebar';

function AppLayout() {
  return (
    <div className="min-h-screen md:flex">
      <Sidebar />
      <main className="min-w-0 flex-1 px-5 pb-28 pt-8 md:px-10 md:pb-12 md:pt-12">
        <div className="mx-auto max-w-5xl">
          <SyncBanner />
          <LocalDataImport />
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default AppLayout;