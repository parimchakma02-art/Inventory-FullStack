import { PageHeader } from '../components/PageHeader';
import { Button } from '../components/Button';
import { EmptyState } from '../components/EmptyState';

export default function ExpensesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Expenses"
        description="Track operating expenses and vendor bills."
        actions={[<Button key="new" variant="secondary">Add expense</Button>]}
      />
      <EmptyState
        title="No expenses yet"
        description="Add the first expense to keep your reports accurate."
        action={<Button>Add expense</Button>}
      />
    </div>
  );
}
