import { PageHeader } from '../components/PageHeader';
import { Button } from '../components/Button';
import { EmptyState } from '../components/EmptyState';

export default function PaymentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Payments"
        description="Track incoming and outgoing payments efficiently."
        actions={[<Button key="new" variant="secondary">Record payment</Button>]}
      />
      <EmptyState
        title="No payments yet"
        description="Record the first payment to keep balances up to date."
        action={<Button>Record payment</Button>}
      />
    </div>
  );
}
