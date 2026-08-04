import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Menu,
  X,
  Search,
  ChevronLeft,
  ChevronRight,
  Star,
  ShieldCheck,
  Truck,
  Sparkles,
  MessageCircle,
  Headphones,
  Instagram,
  Facebook,
  MapPin,
  Clock,
  Mail,
  ArrowRight,
} from "lucide-react";

import { useReveal } from "@/hooks/use-reveal";
import { waLink, waProduct, WHATSAPP_NUMBER } from "@/lib/whatsapp";

import hero from "@/assets/hero.jpg";
import catSneakers from "@/assets/cat-sneakers.jpg";
import catTshirts from "@/assets/cat-tshirts.jpg";
import catHoodies from "@/assets/cat-hoodies.jpg";
import catPants from "@/assets/cat-pants.jpg";
import catCaps from "@/assets/cat-caps.jpg";
import catFrag from "@/assets/cat-fragrances.jpg";
import catAcc from "@/assets/cat-accessories.jpg";
import p1 from "@/assets/p1.jpg";
import p2 from "@/assets/p2.jpg";
import p3 from "@/assets/p3.jpg";
import p4 from "@/assets/p4.jpg";
import p5 from "@/assets/p5.jpg";
import p6 from "@/assets/p6.jpg";
import p7 from "@/assets/p7.jpg";
import p8 from "@/assets/p8.jpg";
import ig1 from "@/assets/ig1.jpg";
import ig2 from "@/assets/ig2.jpg";
import ig3 from "@/assets/ig3.jpg";
import ig4 from "@/assets/ig4.jpg";
import ig5 from "@/assets/ig5.jpg";
import ig6 from "@/assets/ig6.jpg";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { property: "og:image", content: hero },
      { name: "twitter:image", content: hero },
    ],
  }),
});

/* ---------- Data ---------- */

const NAV = [
  { label: "Inicio", href: "#inicio" },
  { label: "Categorías", href: "#categorias" },
  { label: "Catálogo", href: "#catalogo" },
  { label: "Destacados", href: "#destacados" },
  { label: "Contacto", href: "#contacto" },
];

const CATEGORIES = [
  { name: "Sneakers", img: catSneakers },
  { name: "Camisetas", img: catTshirts },
  { name: "Sudaderas", img: catHoodies },
  { name: "Pantalones", img: catPants },
  { name: "Gorras", img: catCaps },
  { name: "Lociones", img: catFrag },
  { name: "Accesorios", img: catAcc },
];

type Product = {
  id: number;
  name: string;
  brand: string;
  category: string;
  price: number;
  img: string;
  tag?: "Nuevo" | "Destacado" | "Oferta";
  createdAt: number;
  popularity: number;
};

const PRODUCTS: Product[] = [
  { id: 1, name: "Air Force Court", brand: "Nike", category: "Sneakers", price: 620000, img: p1, tag: "Destacado", createdAt: 12, popularity: 92 },
  { id: 2, name: "Air Flight Mid", brand: "Jordan", category: "Sneakers", price: 890000, img: p2, tag: "Nuevo", createdAt: 20, popularity: 98 },
  { id: 3, name: "Retro Chicago 1", brand: "Jordan", category: "Sneakers", price: 1250000, img: p3, tag: "Destacado", createdAt: 8, popularity: 96 },
  { id: 4, name: "550 Runner Grey", brand: "New Balance", category: "Sneakers", price: 720000, img: p4, tag: "Nuevo", createdAt: 19, popularity: 85 },
  { id: 5, name: "Oversized Basic Tee", brand: "Urban", category: "Camisetas", price: 129000, img: p5, tag: "Oferta", createdAt: 11, popularity: 74 },
  { id: 6, name: "Trefoil Hoodie", brand: "Adidas", category: "Sudaderas", price: 289000, img: p6, tag: "Destacado", createdAt: 15, popularity: 88 },
  { id: 7, name: "Cargo Tactical Pant", brand: "Urban", category: "Pantalones", price: 249000, img: p7, createdAt: 6, popularity: 66 },
  { id: 8, name: "Snapback Classic", brand: "Puma", category: "Gorras", price: 149000, img: p8, tag: "Nuevo", createdAt: 18, popularity: 71 },
];

const BRANDS = ["Todas", "Nike", "Jordan", "Adidas", "New Balance", "Puma", "Urban"];
const CATS = ["Todas", ...CATEGORIES.map((c) => c.name)];
const SORTS = [
  { id: "recent", label: "Más recientes" },
  { id: "asc", label: "Precio menor" },
  { id: "desc", label: "Precio mayor" },
  { id: "pop", label: "Más populares" },
];

const TESTIMONIALS = [
  { name: "Andrés Ríos", rating: 5, text: "Los sneakers llegaron impecables y la atención por WhatsApp fue rapidísima. 100% recomendados.", avatar: ig4 },
  { name: "Camila Ortega", rating: 5, text: "Compré una sudadera y quedé enamorada de la calidad. Se siente premium desde el empaque.", avatar: ig6 },
  { name: "Julián Peña", rating: 5, text: "Sin duda mi tienda favorita para streetwear. Siempre tienen los últimos lanzamientos.", avatar: ig1 },
];

const BENEFITS = [
  { icon: Sparkles, title: "Calidad Premium", desc: "Solo productos originales y curados." },
  { icon: Headphones, title: "Atención personalizada", desc: "Asesoría real por WhatsApp." },
  { icon: Truck, title: "Envíos nacionales", desc: "Llegamos a toda Colombia." },
  { icon: ShieldCheck, title: "Compra segura", desc: "Pagos y garantía respaldada." },
  { icon: MessageCircle, title: "Respuesta rápida", desc: "Contacto directo en minutos." },
];

const INSTA = [ig1, ig2, ig3, ig4, ig5, ig6];

const fmt = (n: number) => new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(n);

/* ---------- Page ---------- */

function Index() {
  useReveal();
  return (
    <div id="inicio" className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <BrandMarquee />
      <Categories />
      <SearchCatalog />
      <Featured />
      <NewArrivals />
      <PromoBanner />
      <Testimonials />
      <Benefits />
      <InstagramGallery />
      <Footer />
      <WhatsappFab />
    </div>
  );
}

/* ---------- Navbar ---------- */

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-nav" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#inicio" className="flex items-center gap-2">
          <span className="text-lg font-black tracking-tight">URBAN</span>
          <span className="text-lg font-light tracking-[0.35em] text-ink">STORE</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm font-medium text-ink transition-colors hover:text-black"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href={waLink("Hola Urban Store, quiero más información.")}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-hover"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
        </div>

        <button
          aria-label="Abrir menú"
          onClick={() => setOpen((s) => !s)}
          className="grid h-10 w-10 place-items-center rounded-full border border-line md:hidden"
        >
          <span className="relative block h-4 w-5">
            <span
              className={`absolute left-0 top-0 block h-0.5 w-5 bg-black transition-transform duration-300 ${
                open ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[7px] block h-0.5 w-5 bg-black transition-opacity duration-200 ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 top-[14px] block h-0.5 w-5 bg-black transition-transform duration-300 ${
                open ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden bg-white/95 backdrop-blur-xl transition-[max-height] duration-500 ease-out ${
          open ? "max-h-96 border-b border-line" : "max-h-0"
        }`}
      >
        <div className="flex flex-col px-6 py-4">
          {NAV.map((n, i) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="border-b border-line/60 py-3 text-base font-medium last:border-none"
              style={{ animation: open ? `fade-up 0.4s ${i * 60}ms both` : undefined }}
            >
              {n.label}
            </a>
          ))}
          <a
            href={waLink("Hola Urban Store, quiero más información.")}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp px-4 py-3 text-sm font-semibold text-white"
          >
            <MessageCircle className="h-4 w-4" /> Escribir por WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}

/* ---------- Hero ---------- */

function Hero() {
  return (
    <section className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
      <img
        src={hero}
        alt="Urban Store — sneakers y streetwear premium"
        width={1920}
        height={1200}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(0,0,0,0.6),transparent_60%)]" />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-24 pt-32 sm:px-6 lg:px-8">
        <span className="animate-fade-in-slow inline-flex w-max items-center gap-2 rounded-full border border-white/25 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-[0.25em] text-white/80 backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-white" /> Nueva colección disponible
        </span>
        <h1 className="animate-fade-up mt-6 max-w-4xl text-4xl font-black leading-[0.95] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl">
          La mejor moda urbana
          <br />
          <span className="text-line">en un solo lugar.</span>
        </h1>
        <p
          className="animate-fade-up mt-6 max-w-xl text-base text-white/80 sm:text-lg"
          style={{ animationDelay: "120ms" }}
        >
          Descubre sneakers, ropa y accesorios premium con la mejor calidad y estilo.
        </p>
        <div
          className="animate-fade-up mt-10 flex flex-wrap items-center gap-3"
          style={{ animationDelay: "240ms" }}
        >
          <a
            href="#catalogo"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-black transition-all hover:bg-line"
          >
            Ver catálogo
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href={waLink("Hola Urban Store, quiero asesoría con un producto.")}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-hover"
          >
            <MessageCircle className="h-4 w-4" /> Escribir por WhatsApp
          </a>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-6 z-10 flex justify-center">
        <div className="h-10 w-[1px] animate-pulse bg-white/50" />
      </div>
    </section>
  );
}

/* ---------- Brand marquee ---------- */

function BrandMarquee() {
  const brands = ["NIKE", "JORDAN", "ADIDAS", "NEW BALANCE", "PUMA", "STOCKX", "SNKRS"];
  return (
    <div className="border-y border-line bg-white py-6">
      <div className="no-scrollbar relative overflow-hidden">
        <div className="animate-marquee flex w-max gap-16 whitespace-nowrap px-8">
          {[...brands, ...brands, ...brands].map((b, i) => (
            <span key={i} className="text-2xl font-black tracking-widest text-ink/80">
              {b}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- Categories ---------- */

function Categories() {
  return (
    <section id="categorias" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="reveal mb-12 flex items-end justify-between gap-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
            Colecciones
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">
            Compra por categoría
          </h2>
        </div>
        <a href="#catalogo" className="hidden text-sm font-semibold underline-offset-4 hover:underline md:inline-flex">
          Ver todo →
        </a>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {CATEGORIES.map((c, i) => (
          <a
            key={c.name}
            href="#catalogo"
            className={`reveal group relative block overflow-hidden rounded-2xl bg-secondary soft-shadow ${
              i === 0 ? "lg:col-span-2 lg:row-span-2" : ""
            }`}
            style={{ transitionDelay: `${i * 40}ms` }}
          >
            <div className={`relative ${i === 0 ? "aspect-square lg:aspect-auto lg:h-full" : "aspect-[4/5]"}`}>
              <img
                src={c.img}
                alt={c.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent transition-opacity group-hover:from-black/85" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                <h3 className={`font-black text-white ${i === 0 ? "text-3xl sm:text-4xl" : "text-lg sm:text-xl"}`}>
                  {c.name}
                </h3>
                <span className="translate-y-2 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-black opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  Ver productos
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

/* ---------- Search + Catalog ---------- */

function SearchCatalog() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("Todas");
  const [brand, setBrand] = useState("Todas");
  const [sort, setSort] = useState("recent");

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      const matchQ = q.trim() === "" || `${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(q.toLowerCase());
      const matchC = cat === "Todas" || p.category === cat;
      const matchB = brand === "Todas" || p.brand === brand;
      return matchQ && matchC && matchB;
    });
    switch (sort) {
      case "asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "pop":
        list = [...list].sort((a, b) => b.popularity - a.popularity);
        break;
      default:
        list = [...list].sort((a, b) => b.createdAt - a.createdAt);
    }
    return list;
  }, [q, cat, brand, sort]);

  return (
    <section id="catalogo" className="bg-secondary/60 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">Catálogo</p>
          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">Explora la tienda</h2>
        </div>

        <div className="reveal mb-10 grid grid-cols-1 gap-3 rounded-2xl border border-line bg-white p-4 soft-shadow md:grid-cols-[1fr_auto_auto_auto]">
          <label className="relative flex items-center">
            <Search className="pointer-events-none absolute left-4 h-4 w-4 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar sneakers, marcas, colecciones…"
              className="h-12 w-full rounded-xl bg-secondary pl-11 pr-4 text-sm outline-none ring-0 placeholder:text-muted-foreground focus:bg-white focus:ring-2 focus:ring-black"
              aria-label="Buscar productos"
            />
          </label>
          <SelectPill label="Categoría" value={cat} onChange={setCat} options={CATS} />
          <SelectPill label="Marca" value={brand} onChange={setBrand} options={BRANDS} />
          <SelectPill
            label="Ordenar"
            value={sort}
            onChange={setSort}
            options={SORTS.map((s) => s.id)}
            renderOption={(id) => SORTS.find((s) => s.id === id)?.label ?? id}
          />
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-line bg-white p-16 text-center">
            <p className="text-sm text-muted-foreground">No encontramos productos con esos filtros.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {filtered.map((p, i) => (
              <ProductCard key={p.id} p={p} delay={i * 40} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function SelectPill<T extends string>({
  label,
  value,
  onChange,
  options,
  renderOption,
}: {
  label: string;
  value: T;
  onChange: (v: T) => void;
  options: T[];
  renderOption?: (v: T) => string;
}) {
  return (
    <label className="relative">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        className="h-12 w-full appearance-none rounded-xl border border-line bg-white px-4 pr-9 text-sm font-medium outline-none focus:ring-2 focus:ring-black"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {label}: {renderOption ? renderOption(o) : o}
          </option>
        ))}
      </select>
      <ChevronRight className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 rotate-90 text-muted-foreground" />
    </label>
  );
}

function ProductCard({ p, delay = 0 }: { p: Product; delay?: number }) {
  const tagColor: Record<string, string> = {
    Nuevo: "bg-black text-white",
    Destacado: "bg-white text-black border border-line",
    Oferta: "bg-ink text-white",
  };
  return (
    <article
      className="reveal group flex flex-col overflow-hidden rounded-2xl border border-line bg-white hover-lift"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="relative aspect-square overflow-hidden bg-secondary">
        <img
          src={p.img}
          alt={p.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {p.tag && (
          <span
            className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest ${tagColor[p.tag]}`}
          >
            {p.tag}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
            {p.brand} · {p.category}
          </p>
          <h3 className="mt-1 truncate text-sm font-bold sm:text-base">{p.name}</h3>
        </div>
        <div className="mt-auto flex items-center justify-between gap-2">
          <span className="text-base font-black sm:text-lg">{fmt(p.price)}</span>
          <a
            href={waProduct(p.name)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-whatsapp px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-whatsapp-hover"
            aria-label={`Consultar ${p.name} por WhatsApp`}
          >
            <MessageCircle className="h-3.5 w-3.5" /> Consultar
          </a>
        </div>
      </div>
    </article>
  );
}

/* ---------- Featured carousel ---------- */

function Featured() {
  const featured = PRODUCTS.filter((p) => p.tag === "Destacado" || p.popularity > 85);
  const ref = useRef<HTMLDivElement>(null);
  const scrollBy = (dir: number) => {
    ref.current?.scrollBy({ left: dir * 340, behavior: "smooth" });
  };
  return (
    <section id="destacados" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="reveal mb-8 flex items-end justify-between gap-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
            Productos destacados
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">Selección premium</h2>
        </div>
        <div className="hidden gap-2 md:flex">
          <button
            aria-label="Anterior"
            onClick={() => scrollBy(-1)}
            className="grid h-11 w-11 place-items-center rounded-full border border-line transition-colors hover:bg-black hover:text-white"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            aria-label="Siguiente"
            onClick={() => scrollBy(1)}
            className="grid h-11 w-11 place-items-center rounded-full border border-line transition-colors hover:bg-black hover:text-white"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div ref={ref} className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2">
        {featured.map((p, i) => (
          <div key={p.id} className="w-[80%] shrink-0 snap-start sm:w-[46%] lg:w-[30%]">
            <ProductCard p={p} delay={i * 60} />
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- New Arrivals ---------- */

function NewArrivals() {
  const list = [...PRODUCTS].sort((a, b) => b.createdAt - a.createdAt).slice(0, 4);
  return (
    <section className="bg-secondary/60 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
            Nuevos ingresos
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">Recién llegado</h2>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {list.map((p, i) => (
            <ProductCard key={p.id} p={p} delay={i * 40} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Promo banner ---------- */

function PromoBanner() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="reveal relative overflow-hidden rounded-3xl bg-black px-8 py-20 text-center sm:px-16 sm:py-28">
        <div className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:24px_24px]" />
        <p className="relative text-xs font-semibold uppercase tracking-[0.4em] text-white/60">
          Drop semanal
        </p>
        <h2 className="relative mx-auto mt-4 max-w-3xl text-4xl font-black leading-tight text-white sm:text-6xl">
          Siempre llegan nuevos lanzamientos.
        </h2>
        <p className="relative mx-auto mt-4 max-w-xl text-sm text-white/70 sm:text-base">
          Sneakers exclusivos, prendas de edición limitada y accesorios premium cada semana.
        </p>
        <a
          href="#catalogo"
          className="relative mt-10 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-line"
        >
          Ver novedades <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}

/* ---------- Testimonials ---------- */

function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="reveal mb-12">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
          Clientes
        </p>
        <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">Confían en nosotros</h2>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <figure
            key={t.name}
            className="reveal flex flex-col gap-4 rounded-2xl border border-line bg-white p-6 soft-shadow"
            style={{ transitionDelay: `${i * 80}ms` }}
          >
            <div className="flex gap-0.5">
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-black text-black" />
              ))}
            </div>
            <blockquote className="text-sm leading-relaxed text-ink">"{t.text}"</blockquote>
            <figcaption className="mt-auto flex items-center gap-3 border-t border-line/70 pt-4">
              <img src={t.avatar} alt="" loading="lazy" className="h-11 w-11 rounded-full object-cover" />
              <div className="text-sm font-semibold">{t.name}</div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ---------- Benefits ---------- */

function Benefits() {
  return (
    <section className="bg-black py-24 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mb-14 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
            Por qué Urban Store
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">Una experiencia premium</h2>
        </div>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10 md:grid-cols-5">
          {BENEFITS.map((b, i) => (
            <div
              key={b.title}
              className="reveal flex flex-col items-start gap-4 bg-black p-6 transition-colors hover:bg-ink"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="grid h-12 w-12 place-items-center rounded-xl border border-white/20">
                <b.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold">{b.title}</h3>
                <p className="mt-1 text-xs text-white/60">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Instagram ---------- */

function InstagramGallery() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="reveal mb-10 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
            @urban.store
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">Síguenos en Instagram</h2>
        </div>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noreferrer"
          className="hidden items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold transition-colors hover:bg-black hover:text-white md:inline-flex"
        >
          <Instagram className="h-4 w-4" /> Ver perfil
        </a>
      </div>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-6">
        {INSTA.map((src, i) => (
          <a
            key={i}
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="reveal group relative block aspect-square overflow-hidden rounded-xl bg-secondary"
            style={{ transitionDelay: `${i * 40}ms` }}
          >
            <img
              src={src}
              alt="Instagram Urban Store"
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 grid place-items-center bg-black/0 transition-colors group-hover:bg-black/40">
              <Instagram className="h-6 w-6 text-white opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */

function Footer() {
  return (
    <footer id="contacto" className="bg-black text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="text-xl font-black tracking-tight">URBAN</span>
            <span className="text-xl font-light tracking-[0.35em] text-white/70">STORE</span>
          </div>
          <p className="mt-4 max-w-sm text-sm text-white/60">
            Moda urbana premium — sneakers, ropa y accesorios curados con la mejor calidad.
          </p>
          <a
            href={waLink("Hola Urban Store, quiero más información.")}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-whatsapp px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-hover"
          >
            <MessageCircle className="h-4 w-4" /> Escríbenos por WhatsApp
          </a>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.3em] text-white/50">Contacto</h4>
          <ul className="mt-5 space-y-3 text-sm text-white/80">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white/60" />
              <span>Cra. 10 #20-30, Bogotá, Colombia</span>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-white/60" />
              <span>Lun – Sáb · 10:00 a 20:00</span>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-white/60" />
              <a href="mailto:hola@urbanstore.co" className="hover:text-white">hola@urbanstore.co</a>
            </li>
            <li className="flex items-start gap-3">
              <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-whatsapp" />
              <a href={waLink("Hola")} target="_blank" rel="noreferrer" className="hover:text-white">
                +57 300 000 0000
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.3em] text-white/50">Redes</h4>
          <ul className="mt-5 space-y-3 text-sm text-white/80">
            <li>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white">
                <Instagram className="h-4 w-4" /> Instagram
              </a>
            </li>
            <li>
              <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white">
                <TikTokIcon /> TikTok
              </a>
            </li>
            <li>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white">
                <Facebook className="h-4 w-4" /> Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-4 py-6 text-xs text-white/50 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Urban Store. Todos los derechos reservados.</p>
          <p>Diseñado con exclusividad para amantes del streetwear.</p>
        </div>
      </div>
    </footer>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M19.6 6.9a5.4 5.4 0 0 1-3.3-1.1 5.4 5.4 0 0 1-2.1-3.3H10v12.1a2.7 2.7 0 1 1-2.7-2.7c.2 0 .4 0 .6.1V8.3a6 6 0 1 0 6.4 6V9.6a8.5 8.5 0 0 0 5.3 1.8v-4a5.7 5.7 0 0 1 0-.5z" />
    </svg>
  );
}

/* ---------- Floating WhatsApp ---------- */

function WhatsappFab() {
  return (
    <a
      href={waLink("Hola Urban Store, me gustaría más información.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Contactar por WhatsApp"
      className="whatsapp-pulse fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-white shadow-lg transition-transform hover:scale-105 hover:bg-whatsapp-hover sm:bottom-8 sm:right-8 sm:h-16 sm:w-16"
    >
      <MessageCircle className="h-6 w-6 sm:h-7 sm:w-7" />
      <span className="sr-only">WhatsApp {WHATSAPP_NUMBER}</span>
    </a>
  );
}
