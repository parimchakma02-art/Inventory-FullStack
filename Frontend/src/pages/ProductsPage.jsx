import { PageHeader } from '../components/PageHeader';
import { Button } from '../components/Button';
import { Table } from '../components/Table';
import { useProducts } from '../hooks/useProducts';
import { EmptyState } from '../components/EmptyState';

export default function ProductsPage() {
  const { data: products = [], isLoading } = useProducts();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Products"
        description="Search, filter, and manage your inventory catalog."
        actions={[<Button key="new" variant="secondary">Add product</Button>]}
      />
      {isLoading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500 shadow-sm">Loading products…</div>
      ) : products.length > 0 ? (
        <Table headers={['Product Name', 'SKU', 'Category', 'Purchase Price', 'Selling Price', 'Stock', 'Minimum Stock', 'Status', 'Actions']} rows={products.map((product) => [product.name, product.sku || '-', product.category?.name || '-', String(product.purchasePrice ?? '-'), String(product.sellingPrice ?? '-'), String(product.stock ?? '-'), String(product.minimumStock ?? '-'), Number(product.stock) <= Number(product.minimumStock || 0) ? 'Low stock' : 'In stock', 'Edit • Delete'])} />
      ) : (
        <EmptyState title="No products found" description="Create your first product to start tracking inventory." action={<Button>Add product</Button>} />
      )}
    </div>
  );
}
