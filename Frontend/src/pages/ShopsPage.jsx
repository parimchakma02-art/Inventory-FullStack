import { PageHeader } from '../components/PageHeader';
import { Button } from '../components/Button';
import { EmptyState } from '../components/EmptyState';

export default function ShopsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Shops"
        description="Manage your branches and switch the active workspace."
        actions={[<Button key="new" variant="secondary">Create shop</Button>]}
      />
      <EmptyState
        title="No shops yet"
        description="Create your first shop to begin organizing inventory by location."
        action={<Button>Create shop</Button>}
      />
    </div>
  );
}
