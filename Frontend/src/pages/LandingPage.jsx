import { ArrowRight, BarChart3, Boxes, Building2, CheckCircle2, ChevronRight, CirclePlay, ShieldCheck, Sparkles, Users, Wallet } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';

const features = [
  { title: 'Inventory Tracking', description: 'Stay ahead of stock levels with a clear, real-time view of every product.', icon: Boxes },
  { title: 'Sales Management', description: 'Create sales quickly and monitor performance without friction.', icon: BarChart3 },
  { title: 'Purchase Management', description: 'Handle suppliers and purchase orders with a streamlined workflow.', icon: Wallet },
  { title: 'Customer Management', description: 'Keep customer and supplier details organised in one place.', icon: Users },
  { title: 'Multi-Shop Support', description: 'Manage several locations from a single elegant workspace.', icon: Building2 },
  { title: 'Insights & Reports', description: 'Turn operational data into actionable reports that help your team.', icon: Sparkles },
];

const highlights = [
  { title: 'Easy to Use', description: 'Beautiful workflows designed for fast onboarding.', icon: CheckCircle2 },
  { title: 'Fast Performance', description: 'Built for modern teams that value speed and clarity.', icon: Sparkles },
  { title: 'Secure Authentication', description: 'Protected access with dependable auth for your team.', icon: ShieldCheck },
  { title: 'Responsive Design', description: 'Works seamlessly across desktop, tablet, and mobile.', icon: Boxes },
];

const testimonials = [
  { quote: 'The experience feels premium and calm. We adopted it in days.', name: 'Mina Rahman', role: 'Operations Lead @ Northstar Retail' },
  { quote: 'Our team finally has a single place for stock, purchases, and sales.', name: 'Arif Hassan', role: 'Founder @ Nova Supply' },
];

const faqs = [
  { question: 'Is the platform suitable for multi-shop businesses?', answer: 'Yes. The workspace supports multiple shops and keeps inventory organised by location.' },
  { question: 'Can I manage purchases and sales in one place?', answer: 'Absolutely. The dashboard consolidates key workflows for purchasing, sales, and payments.' },
  { question: 'Is the experience mobile-friendly?', answer: 'Yes. Every screen is designed to stay functional and polished on smaller devices.' },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <Link to="/" className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-900 text-white shadow-sm">
              <Boxes className="h-5 w-5" />
            </span>
            <span className="text-lg font-semibold tracking-tight">Inventory MS</span>
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <a href="#features" className="transition hover:text-slate-900">Features</a>
            <a href="#about" className="transition hover:text-slate-900">About</a>
            <a href="#faq" className="transition hover:text-slate-900">FAQ</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link to="/login"><Button variant="secondary">Login</Button></Link>
            <Link to="/register"><Button>Get started</Button></Link>
          </div>
        </div>
      </header>

      <main>
        <section className="px-6 py-20 lg:px-8 lg:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
                <Sparkles className="h-4 w-4" />
                Premium inventory workflows for modern teams
              </div>
              <h1 className="mt-6 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                Manage your inventory smarter, faster, and easier.
              </h1>
              <p className="mt-6 text-lg leading-8 text-slate-600">
                Bring purchases, sales, payments, and stock insights together in one calm and beautifully designed workspace.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/register"><Button className="gap-2">Get Started <ArrowRight className="h-4 w-4" /></Button></Link>
                <Link to="/login"><Button variant="secondary" className="gap-2"><CirclePlay className="h-4 w-4" />Login</Button></Link>
              </div>
              <div className="mt-8 flex flex-wrap gap-6 text-sm text-slate-500">
                <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-500" />No credit card required</span>
                <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-500" />Secure access</span>
              </div>
            </div>

            <div className="rounded-[32px] border border-slate-200 bg-white p-4 shadow-[0_30px_100px_-30px_rgba(15,23,42,0.35)] sm:p-6">
              <div className="rounded-[24px] border border-slate-200 bg-slate-950 p-5 text-white">
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/10 px-4 py-3">
                  <div>
                    <p className="text-sm text-slate-300">Overview</p>
                    <p className="text-xl font-semibold">Inventory Pulse</p>
                  </div>
                  <div className="rounded-full bg-emerald-500/20 px-3 py-1 text-sm text-emerald-300">Live</div>
                </div>
                <div className="mt-5 grid gap-4 md:grid-cols-3">
                  {['Products', 'Sales', 'Expenses'].map((label) => (
                    <div key={label} className="rounded-2xl border border-white/10 bg-white/10 p-4">
                      <p className="text-sm text-slate-300">{label}</p>
                      <p className="mt-2 text-2xl font-semibold">{label === 'Products' ? '128' : label === 'Sales' ? '482' : '58'}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 rounded-2xl border border-white/10 bg-white/10 p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-slate-300">Low stock alert</p>
                    <p className="text-sm font-medium text-amber-300">9 items</p>
                  </div>
                  <div className="mt-3 space-y-2">
                    {['Milk Powder', 'Toothpaste', 'Coffee Beans'].map((item) => (
                      <div key={item} className="flex items-center justify-between rounded-xl bg-slate-900/70 px-3 py-2 text-sm">
                        <span>{item}</span>
                        <span className="text-slate-400">Reorder</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="px-6 py-16 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">Features</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Everything you need to run inventory beautifully.</h2>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div key={feature.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-slate-900">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{feature.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="about" className="px-6 py-16 lg:px-8">
          <div className="mx-auto max-w-7xl rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">Why choose us</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Designed for calm, confident operations.</h2>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-sm">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-slate-900">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="px-6 py-16 lg:px-8">
          <div className="mx-auto max-w-7xl rounded-[32px] border border-slate-200 bg-slate-900 p-8 text-white shadow-sm sm:p-10">
            <div className="grid gap-8 md:grid-cols-3">
              {[
                { label: 'Products Managed', value: '10k+' },
                { label: 'Sales Recorded', value: '24k+' },
                { label: 'Businesses Supported', value: '320+' },
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/10 p-6 text-center">
                  <p className="text-4xl font-semibold tracking-tight">{stat.value}</p>
                  <p className="mt-2 text-sm text-slate-300">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-16 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">Testimonials</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Trusted by growing teams.</h2>
            </div>
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {testimonials.map((item) => (
                <div key={item.name} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                  <p className="text-lg leading-8 text-slate-600">“{item.quote}”</p>
                  <div className="mt-6">
                    <p className="font-semibold text-slate-900">{item.name}</p>
                    <p className="text-sm text-slate-500">{item.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="px-6 py-16 lg:px-8">
          <div className="mx-auto max-w-7xl rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">FAQ</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Common questions, answered.</h2>
            </div>
            <div className="mt-8 space-y-4">
              {faqs.map((faq) => (
                <details key={faq.question} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <summary className="flex cursor-pointer items-center justify-between gap-3 font-medium text-slate-900">
                    {faq.question}
                    <ChevronRight className="h-4 w-4" />
                  </summary>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white px-6 py-10 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-900 text-white shadow-sm">
                <Boxes className="h-5 w-5" />
              </span>
              <span className="text-lg font-semibold tracking-tight">Inventory MS</span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-7 text-slate-600">A refined platform for teams that need clarity, control, and confidence in every operation.</p>
          </div>
          <div className="flex flex-wrap gap-6 text-sm text-slate-600">
            <a href="#features" className="transition hover:text-slate-900">Features</a>
            <a href="#faq" className="transition hover:text-slate-900">FAQ</a>
            <a href="mailto:hello@inventoryms.dev" className="transition hover:text-slate-900">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
