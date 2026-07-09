import { PageHeader } from '../components/PageHeader';
import { Button } from '../components/Button';
import { EmptyState } from '../components/EmptyState';

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports"
        description="Review sales, purchases, expenses, and stock insights."
        actions={[<Button key="export" variant="secondary">Export report</Button>]}
      />
      <EmptyState
        title="Reports ready to build"
        description="Use your inventory data to generate detailed business reports."
        action={<Button>Generate report</Button>}
      />
    </div>
  );
}
