import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';

function NotFoundPage() {
  return (
    <>
      <PageHeader title="Page not found" />
      <p className="text-ink-muted">
        That page doesn't exist.{' '}
        <Link to="/" className="font-semibold text-ink underline">
          Back to Dashboard
        </Link>
      </p>
    </>
  );
}

export default NotFoundPage;