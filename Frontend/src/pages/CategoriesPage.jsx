import { PageHeader } from '../components/PageHeader';
import { Button } from '../components/Button';
import { Table } from '../components/Table';
import { useCategories } from '../hooks/useCategories';
import { EmptyState } from '../components/EmptyState';

export default function CategoriesPage() {
  const { data: categories = [], isLoading } = useCategories();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Categories"
        description="Organize products by category with search and quick actions."
        actions={[<Button key="new" variant="secondary">Add category</Button>]}
      />
      {isLoading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500 shadow-sm">Loading categories…</div>
      ) : categories.length > 0 ? (
        <Table headers={['Name', 'Description', 'Actions']} rows={categories.map((category) => [category.name, category.description || '—', 'Edit • Delete'])} />
      ) : (
        <EmptyState title="No categories found" description="Create your first category to organise products." action={<Button>Add category</Button>} />
      )}
    </div>
  );
}
