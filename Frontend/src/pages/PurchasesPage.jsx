import { PageHeader } from '../components/PageHeader';
import { Button } from '../components/Button';
import { EmptyState } from '../components/EmptyState';

export default function PurchasesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Purchases"
        description="Track supplier purchases and view detailed receipts."
        actions={[<Button key="new" variant="secondary">Create purchase</Button>]}
      />
      <EmptyState
        title="No purchases yet"
        description="Create your first purchase to start tracking stock and payments."
        action={<Button>Create purchase</Button>}
      />
    </div>
  );
}
