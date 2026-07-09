import { BadgeDollarSign, Boxes, Package, ReceiptText, ShoppingCart, Users, AlertTriangle } from 'lucide-react';
import { StatCard } from '../components/StatCard';
import { PageHeader } from '../components/PageHeader';
import { Button } from '../components/Button';
import { Table } from '../components/Table';
import { Link } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';



const recentActivity = [
  ['New sale created', '2 min ago', 'Completed'],
  ['Purchase approved', '18 min ago', 'Approved'],
  ['Category updated', '1 hr ago', 'Updated'],
];

const lowStockRows = [
  ['Milk Powder', 'SKU-101', '5'],
  ['Toothpaste', 'SKU-205', '2'],
];

export default function DashboardPage() {
  const { data: products = [], isLoading } = useProducts();
  const lowStockCount = Array.isArray(products) ? products.filter((product) => Number(product.stock) <= Number(product.minimumStock || 0)).length : 0;


  const summaryCards = [
  { title: 'Total Products', value: '128', icon: Package, tone: 'sky' },
  { title: 'Total Categories', value: '24', icon: Boxes, tone: 'slate' },
  { title: 'Customers', value: '86', icon: Users, tone: 'emerald' },
  { title: 'Suppliers', value: '31', icon: ShoppingCart, tone: 'amber' },
  { title: 'Purchases', value: '312', icon: ShoppingCart, tone: 'slate' },
  { title: 'Sales', value: '481', icon: ReceiptText, tone: 'emerald' },
  { title: 'Expenses', value: '58', icon: BadgeDollarSign, tone: 'rose' },
{ title: 'Low stock', value: isLoading ? '—' : String(lowStockCount), icon: AlertTriangle, tone: 'amber' },
];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="A concise overview of your inventory operations."
        actions={[
          <Link key="products" to="/products"><Button variant="secondary">Manage products</Button></Link>,
          <Link key="sales" to="/sales"><Button>Record sale</Button></Link>,
        ]}
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => (
          <StatCard key={card.title} {...card} />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Recent activity</h2>
              <p className="text-sm text-slate-500">Latest changes across the inventory workflow.</p>
            </div>
            <Button variant="ghost">View all</Button>
          </div>
          <div className="mt-4 space-y-3">
            {recentActivity.map(([title, time, status]) => (
              <div key={title} className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                <div>
                  <p className="font-medium text-slate-800">{title}</p>
                  <p className="text-sm text-slate-500">{time}</p>
                </div>
                <span className="rounded-full bg-white px-3 py-1 text-sm font-medium text-slate-600 shadow-sm">{status}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Quick actions</h2>
          <div className="mt-4 grid gap-3">
            <Link to="/products"><Button className="w-full justify-start">Add product</Button></Link>
            <Link to="/categories"><Button variant="secondary" className="w-full justify-start">Add category</Button></Link>
            <Link to="/parties"><Button variant="secondary" className="w-full justify-start">Add party</Button></Link>
            <Link to="/purchases"><Button variant="secondary" className="w-full justify-start">Create purchase</Button></Link>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Low stock products</h2>
            <p className="text-sm text-slate-500">Items that need replenishment soon.</p>
          </div>
          <Button variant="ghost">View report</Button>
        </div>
        <div className="mt-4">
          {isLoading ? (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-500">Loading stock data…</div>
          ) : lowStockCount > 0 ? (
            <Table headers={['Product', 'SKU', 'Stock']} rows={products.filter((product) => Number(product.stock) <= Number(product.minimumStock || 0)).slice(0, 5).map((product) => [product.name, product.sku || '-', String(product.stock)])} />
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-500">No low stock items right now.</div>
          )}
        </div>
      </div>
    </div>
  );
}
