import ProductCustomizer from "./components/ProductCustomizer";

const categories = [
  {
    title: "Tech Accessories",
    description: "Custom mobile covers, AirPods cases, laptop sleeves, and desk-ready giftables.",
    accent: "from-coral/20 via-white to-white",
  },
  {
    title: "Home Decor",
    description: "Photo mugs, memory tiles, and cozy decor pieces designed for gifting moments.",
    accent: "from-teal/20 via-white to-white",
  },
  {
    title: "Apparel",
    description: "Oversized tees, classic fits, and event merch built for quick personalization.",
    accent: "from-amber-200 via-white to-white",
  },
];

const featuredProducts = [
  {
    name: "Snap Case",
    price: "₹499",
    tag: "Best seller",
    description: "Slim protective mobile cover with edge-to-edge print support.",
  },
  {
    name: "Studio Tee",
    price: "₹799",
    tag: "New drop",
    description: "Soft cotton t-shirt with centered print area for text and artwork.",
  },
  {
    name: "Morning Mug",
    price: "₹349",
    tag: "Gift ready",
    description: "Ceramic mug with vibrant wraparound print for photos or quotes.",
  },
];

const workflow = [
  "Pick a product and start from a clean mockup.",
  "Upload an image or type a message in your favorite font.",
  "Drag, rotate, and scale elements until the layout feels right.",
  "Save the design and push it into the printing ERP workflow.",
];

const orderStatuses = ["Pending", "Printing", "Shipped", "Delivered"];

export default function App() {
  return (
    <div className="min-h-screen bg-sand text-ink">
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(235,106,74,0.18),_transparent_38%),radial-gradient(circle_at_top_right,_rgba(15,118,110,0.16),_transparent_34%)]" />
        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-between rounded-full border border-white/60 bg-white/70 px-4 py-3 shadow-card backdrop-blur md:px-6">
            <div>
              <p className="font-display text-lg font-bold tracking-tight">Rathod Prints</p>
              <p className="text-xs text-slate-500">Made for mobile-first customization</p>
            </div>
            <a
              href="#designer"
              className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Start Designing
            </a>
          </nav>

          <div className="grid gap-8 pt-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div className="space-y-6">
              <span className="inline-flex rounded-full border border-coral/20 bg-white px-4 py-2 text-sm font-semibold text-coral shadow-sm">
                Print-on-demand storefront inspired by YourPrint.in
              </span>
              <div className="space-y-4">
                <h1 className="max-w-3xl font-display text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
                  Design gifts, merch, and accessories in minutes.
                </h1>
                <p className="max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                  A fast, clean e-commerce experience where customers can personalize mobile covers,
                  t-shirts, and mugs directly from their phones before orders flow into ERP-ready
                  production stages.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href="#categories"
                  className="rounded-full bg-coral px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-orange-500"
                >
                  Explore Categories
                </a>
                <a
                  href="#erp"
                  className="rounded-full border border-slate-300 bg-white px-6 py-3 text-center text-sm font-semibold text-slate-700 transition hover:border-slate-400"
                >
                  View ERP Flow
                </a>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/70 bg-white/80 p-5 shadow-card backdrop-blur">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-gradient-to-br from-coral to-orange-400 p-5 text-white">
                  <p className="text-sm font-semibold uppercase tracking-[0.25em]">Fast checkout</p>
                  <p className="mt-6 font-display text-3xl font-bold">24h</p>
                  <p className="mt-2 text-sm text-white/85">Average proof turnaround for simple print jobs.</p>
                </div>
                <div className="rounded-3xl bg-gradient-to-br from-ink to-slate-700 p-5 text-white">
                  <p className="text-sm font-semibold uppercase tracking-[0.25em]">Designer tools</p>
                  <p className="mt-6 font-display text-3xl font-bold">Canvas</p>
                  <p className="mt-2 text-sm text-white/85">Upload, move, rotate, and scale every layer.</p>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-mist p-5 sm:col-span-2">
                  <p className="text-sm font-semibold text-teal">Why this build works</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    React keeps browsing and design interactions fluid, Fabric.js powers the live
                    mockup editor, and FastAPI with PostgreSQL supports lightweight ERP workflows.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-20 px-4 py-6 sm:px-6 lg:px-8">
        <section id="categories" className="space-y-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-500">Categories</p>
              <h2 className="font-display text-3xl font-bold sm:text-4xl">Build around the products people customize most</h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-slate-600">
              The storefront stays lightweight and visual, with a clean grid that works especially well on small screens.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {categories.map((category) => (
              <article
                key={category.title}
                className={`rounded-4xl border border-white/70 bg-gradient-to-br ${category.accent} p-6 shadow-card`}
              >
                <div className="mb-10 h-16 w-16 rounded-3xl bg-white/80 shadow-sm" />
                <h3 className="font-display text-2xl font-bold">{category.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{category.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-500">Featured</p>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">Core catalog for launch</h2>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <article key={product.name} className="rounded-4xl border border-slate-200 bg-white p-6 shadow-card">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">{product.tag}</p>
                    <h3 className="mt-2 font-display text-2xl font-bold">{product.name}</h3>
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700">
                    {product.price}
                  </span>
                </div>
                <div className="mt-8 rounded-3xl bg-gradient-to-br from-slate-100 via-white to-slate-50 p-5">
                  <div className="mx-auto aspect-[4/5] max-w-[180px] rounded-[2.25rem] border border-slate-200 bg-white shadow-inner" />
                </div>
                <p className="mt-5 text-sm leading-6 text-slate-600">{product.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="designer"
          className="rounded-[2.5rem] border border-white/70 bg-white/90 p-5 shadow-card backdrop-blur sm:p-8"
        >
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-500">Designer</p>
              <h2 className="font-display text-3xl font-bold sm:text-4xl">Interactive Product Customizer</h2>
            </div>
            <p className="max-w-2xl text-sm leading-6 text-slate-600">
              Customers can upload PNG or JPG files, add custom text, switch fonts, and fine-tune every element directly on a live 2D mockup.
            </p>
          </div>

          <ProductCustomizer />
        </section>

        <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <article className="rounded-4xl bg-ink p-8 text-white shadow-card">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-white/60">How it works</p>
            <h2 className="mt-3 font-display text-3xl font-bold">From design studio to production queue</h2>
            <div className="mt-8 space-y-4">
              {workflow.map((step, index) => (
                <div key={step} className="flex gap-4 rounded-3xl border border-white/10 bg-white/5 p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 font-semibold">
                    {index + 1}
                  </span>
                  <p className="text-sm leading-6 text-white/80">{step}</p>
                </div>
              ))}
            </div>
          </article>

          <article id="erp" className="rounded-4xl border border-slate-200 bg-white p-8 shadow-card">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-500">ERP status logic</p>
            <h2 className="mt-3 font-display text-3xl font-bold">Simple order progression for operations teams</h2>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-600">
              FastAPI manages each order through the full printing lifecycle, while PostgreSQL stores customer details, design metadata, and fulfillment status for the back office.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {orderStatuses.map((status, index) => (
                <div key={status} className="rounded-3xl bg-mist p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
                    Stage {index + 1}
                  </p>
                  <p className="mt-4 font-display text-2xl font-bold text-teal">{status}</p>
                </div>
              ))}
            </div>
          </article>
        </section>
      </main>

      <footer className="mt-16 border-t border-white/60 bg-white/80">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_0.7fr] lg:px-8">
          <div>
            <h3 className="font-display text-2xl font-bold">Rathod Prints</h3>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600">
              Personalized gifting and print-on-demand storefront for mobile covers, t-shirts, mugs, and launch-ready merchandise.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Contact</p>
              <p className="mt-3 text-sm text-slate-700">Rathod Prints</p>
              <p className="text-sm text-slate-700">Mumbai, Maharashtra</p>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Promise</p>
              <p className="mt-3 text-sm leading-6 text-slate-700">
                Mobile-first customization, clean design previews, and ERP-friendly order tracking.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
