import { PageHeader } from '../components/PageHeader';
import { Button } from '../components/Button';
import { EmptyState } from '../components/EmptyState';

export default function SalesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Sales"
        description="Record sales, manage payments, and view invoices."
        actions={[<Button key="new" variant="secondary">Create sale</Button>]}
      />
      <EmptyState
        title="No sales recorded"
        description="Capture the first sale to see totals, due balances, and customer activity."
        action={<Button>Create sale</Button>}
      />
    </div>
  );
}
