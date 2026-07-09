import { Boxes, Package, ShieldCheck, Sparkles } from 'lucide-react';
import { Link, Outlet, useLocation } from 'react-router-dom';

export default function AuthLayout() {
  const location = useLocation();
  const isRegister = location.pathname.includes('register');

  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,_#f8fafc_0%,_#eef2ff_100%)] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col">
        <Link to="/" className="mb-6 inline-flex items-center gap-3 self-start rounded-full border border-slate-200 bg-white/80 px-4 py-2 shadow-sm backdrop-blur">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-900 text-white">
            <Package size={20} />
          </span>
          <span className="text-lg font-semibold tracking-tight text-slate-900">Inventory MS</span>
        </Link>

        <div className="grid overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-[0_30px_100px_-30px_rgba(15,23,42,0.35)] lg:grid-cols-[0.95fr_1.05fr]">
          <div className="hidden bg-slate-950 p-8 text-white lg:flex lg:flex-col lg:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-sm text-slate-200">
                <Sparkles className="h-4 w-4" />
                {isRegister ? 'Create your workspace' : 'Welcome back'}
              </div>
              <h2 className="mt-6 text-3xl font-semibold tracking-tight">Run inventory with clarity and confidence.</h2>
              <p className="mt-4 max-w-md text-sm leading-7 text-slate-300">
                Bring purchases, sales, stock insights, and team access into one polished, premium experience.
              </p>
            </div>

            <div className="rounded-[24px] border border-white/10 bg-white/10 p-5">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold">Secure by design</p>
                  <p className="text-sm text-slate-300">Protected auth and dependable workflows.</p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/70 p-3 text-sm text-slate-300">
                <Boxes className="h-4 w-4 text-blue-400" />
                Monitor stock, purchases, and sales from one calm dashboard.
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8 lg:p-10">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}
