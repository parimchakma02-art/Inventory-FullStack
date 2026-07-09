import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Menu, Package, LogOut, LayoutGrid, Store, Boxes, Users, ReceiptText, ShoppingCart, Wallet, BadgeDollarSign, PackagePlus, FileBarChart, ChevronLeft, ChevronRight, Bell } from 'lucide-react';
import { Button } from '../components/Button';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutGrid },
  { to: '/shops', label: 'Shops', icon: Store },
  { to: '/categories', label: 'Categories', icon: Boxes },
  { to: '/products', label: 'Products', icon: Package },
  { to: '/parties', label: 'Parties', icon: Users },
  { to: '/purchases', label: 'Purchases', icon: ShoppingCart },
  { to: '/sales', label: 'Sales', icon: ReceiptText },
  { to: '/payments', label: 'Payments', icon: Wallet },
  { to: '/expenses', label: 'Expenses', icon: BadgeDollarSign },
  { to: '/stock-adjustments', label: 'Stock Adjustments', icon: PackagePlus },
  { to: '/reports', label: 'Reports', icon: FileBarChart },
];

export default function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/', { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="flex min-h-screen">
        <aside className={`hidden border-r border-slate-200 bg-white/90 px-4 py-5 backdrop-blur lg:flex lg:flex-col ${collapsed ? 'w-24' : 'w-72'}`}>
          <div className="flex items-center justify-between">
            <Link to="/dashboard" className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-900 text-white shadow-sm">
                <Package className="h-5 w-5" />
              </div>
              {!collapsed ? <span className="text-lg font-semibold tracking-tight">Inventory MS</span> : null}
            </Link>
            <button onClick={() => setCollapsed((value) => !value)} className="rounded-full p-2 text-slate-500 hover:bg-slate-100">
              {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            </button>
          </div>

          <nav className="mt-8 flex-1 space-y-1">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) => `flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition ${isActive ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}
              >
                <Icon className="h-4 w-4" />
                {!collapsed ? <span>{label}</span> : null}
              </NavLink>
            ))}
          </nav>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Workspace</p>
            <p className="mt-2 text-sm font-semibold text-slate-900">Main Store</p>
            <p className="text-sm text-slate-500">Active shop</p>
          </div>
        </aside>

        <div className="flex min-h-screen flex-1 flex-col">
          <header className="border-b border-slate-200 bg-white/90 px-4 py-4 backdrop-blur sm:px-6">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button onClick={() => setMobileOpen(true)} className="rounded-2xl border border-slate-200 p-2 text-slate-600 lg:hidden">
                  <Menu className="h-5 w-5" />
                </button>
                <div>
                  <p className="text-sm text-slate-500">Good morning</p>
                  <p className="text-lg font-semibold tracking-tight text-slate-900">Inventory overview</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button className="rounded-2xl border border-slate-200 p-2.5 text-slate-600 hover:bg-slate-100">
                  <Bell className="h-5 w-5" />
                </button>
                <div className="hidden items-center gap-3 rounded-2xl border border-slate-200 px-3 py-2 sm:flex">
                  <div className="grid h-9 w-9 place-items-center rounded-full bg-slate-900 text-sm font-semibold text-white">AD</div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{user?.name || 'Account holder'}</p>
                    <p className="text-xs text-slate-500">{user?.email || 'Signed in'}</p>
                  </div>
                </div>
                <Button variant="secondary" onClick={handleLogout} className="gap-2">
                  <LogOut className="h-4 w-4" />
                  Logout
                </Button>
              </div>
            </div>
          </header>

          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            <Outlet />
          </main>
        </div>
      </div>

      {mobileOpen ? (
        <div className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden" onClick={() => setMobileOpen(false)}>
          <div className="h-full w-72 bg-white p-4" onClick={(event) => event.stopPropagation()}>
            <div className="flex items-center justify-between">
              <Link to="/dashboard" className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-900 text-white">
                  <Package className="h-5 w-5" />
                </div>
                <span className="text-lg font-semibold tracking-tight">Inventory MS</span>
              </Link>
              <button onClick={() => setMobileOpen(false)} className="rounded-full p-2 text-slate-500 hover:bg-slate-100">✕</button>
            </div>
            <nav className="mt-8 space-y-1">
              {navItems.map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) => `flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition ${isActive ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{label}</span>
                </NavLink>
              ))}
            </nav>
          </div>
        </div>
      ) : null}
    </div>
  );
}
