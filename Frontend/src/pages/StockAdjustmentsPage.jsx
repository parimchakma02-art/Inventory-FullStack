import { PageHeader } from '../components/PageHeader';
import { Button } from '../components/Button';
import { EmptyState } from '../components/EmptyState';

export default function StockAdjustmentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Stock Adjustments"
        description="Correct stock counts and record reasons."
        actions={[<Button key="new" variant="secondary">Add adjustment</Button>]}
      />
      <EmptyState
        title="No adjustments yet"
        description="Create an adjustment to correct stock mismatch or loss."
        action={<Button>Add adjustment</Button>}
      />
    </div>
  );
}
