import { PageHeader } from '../components/PageHeader';
import { Button } from '../components/Button';
import { Table } from '../components/Table';
import { useParties } from '../hooks/useParties';
import { EmptyState } from '../components/EmptyState';

export default function PartiesPage() {
  const { data: parties = [], isLoading } = useParties();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Parties"
        description="Manage customers and suppliers in one place."
        actions={[<Button key="new" variant="secondary">Add party</Button>]}
      />
      {isLoading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500 shadow-sm">Loading parties…</div>
      ) : parties.length > 0 ? (
        <Table headers={['Name', 'Phone', 'Address', 'Actions']} rows={parties.map((party) => [party.name, party.phone || '-', party.address || '-', 'Edit • Delete'])} />
      ) : (
        <EmptyState title="No parties found" description="Create your first customer or supplier record." action={<Button>Add party</Button>} />
      )}
    </div>
  );
}
