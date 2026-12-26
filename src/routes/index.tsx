import { Link, createFileRoute } from "@tanstack/react-router";
import { Bike, Clock, Flame, ShoppingBag } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import heroVideo from "@/assets/hero-brasa.mp4.asset.json";
import heroBurger from "@/assets/hero-burger.webp";
import { useCart } from "@/components/cart-context";
import { CartSheet } from "@/components/cart-sheet";
import { MagneticButton } from "@/components/magnetic-button";
import { ProductCard } from "@/components/product-card";
import { useSlidingIndicator } from "@/components/sliding-indicator";
import { WeightedPriceSlider } from "@/components/weighted-price-slider";
import { Button } from "@/components/ui/button";
import { computeTotals, countItems, formatBRL } from "@/lib/cart";
import { CATEGORIES, MENU } from "@/lib/menu";
import { STORE } from "@/lib/store-config";
import { cn } from "@/lib/utils";

const TITLE = `${STORE.name} — Hamburgueria Delivery`;
const DESCRIPTION =
  "Smash burgers na brasa, fritas e milkshakes com entrega rápida. Monte seu pedido e envie pelo WhatsApp.";
const SITE_URL = "https://bun-runner-express.lovable.app";
const OG_IMAGE_URL = `${SITE_URL}/og-image.png`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:image", content: OG_IMAGE_URL },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: `${STORE.name} — Burger de verdade, feito na brasa` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: OG_IMAGE_URL },
    ],
  }),
  component: Index,
});

function Brand() {
  return (
    <a
      href="#topo"
      aria-label={`${STORE.name} — voltar ao topo`}
      className="flex items-center gap-2 rounded-xl focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <span className="grid size-9 place-items-center rounded-xl bg-ember text-primary-foreground">
        <Flame className="size-5" />
      </span>
      <span className="font-display text-2xl uppercase tracking-wide">{STORE.name}</span>
    </a>
  );
}

const MIN_PRICE_REAIS = 5;
const MAX_PRICE_REAIS = 60;

type SortMode = "destaques" | "valor" | "nome";

const SORT_OPTIONS: { value: SortMode; label: string }[] = [
  { value: "destaques", label: "Destaques" },
  { value: "valor", label: "Menor valor" },
  { value: "nome", label: "Nome A–Z" },
];

function SortTabs({
  value,
  onChange,
}: {
  value: SortMode;
  onChange: (value: SortMode) => void;
}) {
  const activeIndex = Math.max(
    0,
    SORT_OPTIONS.findIndex((option) => option.value === value),
  );
  const { containerRef, setItemRef, indicatorStyle, ready } = useSlidingIndicator(activeIndex);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        Ordenar cardápio
      </span>
      <div
        ref={containerRef}
        role="radiogroup"
        aria-label="Ordenar produtos do cardápio"
        className="relative inline-flex gap-1 rounded-full border border-border bg-secondary/70 p-1"
      >
        {ready ? (
          <span
            aria-hidden="true"
            style={indicatorStyle}
            className="pointer-events-none absolute top-1 bottom-1 rounded-full bg-primary motion-reduce:transition-none"
          />
        ) : null}
        {SORT_OPTIONS.map((option, index) => {
          const active = option.value === value;
          return (
            <button
              key={option.value}
              ref={setItemRef(index)}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(option.value)}
              className={cn(
                "relative z-10 shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200 sm:text-sm",
                active
                  ? cn("text-primary-foreground", !ready && "bg-primary")
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function CategoryNav({
  maxPrice,
  onMaxPriceChange,
  headerHidden,
}: {
  maxPrice: number;
  onMaxPriceChange: (value: number) => void;
  headerHidden: boolean;
}) {
  const [activeId, setActiveId] = useState<string>(CATEGORIES[0].id);
  const lockUntilRef = useRef(0);
  const activeIndex = Math.max(
    0,
    CATEGORIES.findIndex((category) => category.id === activeId),
  );
  const { containerRef, setItemRef, indicatorStyle, ready } = useSlidingIndicator(activeIndex);

  useEffect(() => {
    const handleScroll = () => {
      if (Date.now() < lockUntilRef.current) return;
      const offset = 180;
      let current: string = CATEGORIES[0].id;
      for (const category of CATEGORIES) {
        const el = document.getElementById(category.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= offset) {
          current = category.id;
        }
      }
      setActiveId(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      aria-label="Categorias do cardápio"
      className={cn(
        "sticky z-40 border-b border-border bg-background/90 backdrop-blur-md transition-[top] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
        headerHidden ? "top-0" : "top-16",
      )}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-2.5 px-4 py-2.5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:py-3">
        <div className="no-scrollbar -mx-4 overflow-x-auto px-4 lg:mx-0 lg:min-w-0 lg:flex-1 lg:px-0">
          <div
            ref={containerRef}
            className="relative inline-flex w-max items-center gap-1 rounded-full border border-border bg-secondary/70 p-1"
          >
            {ready ? (
              <span
                aria-hidden="true"
                style={indicatorStyle}
                className="pointer-events-none absolute top-1 bottom-1 rounded-full bg-primary motion-reduce:transition-none"
              />
            ) : null}
            {CATEGORIES.map((category, index) => {
              const active = category.id === activeId;
              return (
                <a
                  key={category.id}
                  ref={setItemRef(index)}
                  href={`#${category.id}`}
                  aria-current={active ? "true" : undefined}
                  onClick={(e) => {
                    lockUntilRef.current = Date.now() + 700;
                    setActiveId(category.id);
                    e.currentTarget.scrollIntoView({
                      behavior: "smooth",
                      inline: "center",
                      block: "nearest",
                    });
                  }}
                  className={cn(
                    "relative z-10 shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200 sm:px-4 sm:text-sm",
                    active
                      ? cn("text-primary-foreground", !ready && "bg-primary")
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {category.label}
                </a>
              );
            })}
          </div>
        </div>

        <div className="flex shrink-0 items-center justify-end">
          <WeightedPriceSlider
            min={MIN_PRICE_REAIS}
            max={MAX_PRICE_REAIS}
            value={maxPrice}
            onChange={onMaxPriceChange}
          />
        </div>
      </div>
    </nav>
  );
}

function Index() {
  const { lines, setOpen } = useCart();
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE_REAIS);
  const [sortMode, setSortMode] = useState<SortMode>("destaques");
  const [headerHidden, setHeaderHidden] = useState(false);
  const lastScrollYRef = useRef(0);
  const itemCount = countItems(lines);
  const subtotal = computeTotals(lines, "retirada", 0).subtotalCents;

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastScrollYRef.current;
      if (y <= 48) {
        setHeaderHidden(false);
      } else if (delta > 6 && y > 72) {
        setHeaderHidden(true);
      } else if (delta < -6) {
        setHeaderHidden(false);
      }
      lastScrollYRef.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div id="topo" className="min-h-screen bg-background pb-24 md:pb-0">
      <header
        className={cn(
          "sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-md transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          headerHidden ? "-translate-y-full" : "translate-y-0",
        )}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Brand />
          <Button
            variant="secondary"
            className="h-10 rounded-full px-4"
            onClick={() => setOpen(true)}
            aria-label={`Abrir sacola, ${itemCount} ${itemCount === 1 ? "item" : "itens"}`}
          >
            <ShoppingBag />
            <span className="hidden sm:inline">Sacola</span>
            <span className="grid min-w-6 place-items-center rounded-full bg-primary px-1.5 text-xs font-bold text-primary-foreground">
              {itemCount}
            </span>
          </Button>
        </div>
      </header>

      <section className="relative isolate overflow-hidden">
        <img
          src={heroBurger}
          alt="Hambúrguer duplo com cheddar derretido e bacon sobre tábua, com brasas ao fundo"
          fetchPriority="high"
          width={1600}
          height={900}
          className="absolute inset-0 -z-10 size-full object-cover object-[78%_center]"
        />
        {/* Fumaça e brasas em repetição; quem prefere menos movimento vê só a foto. */}
        <video
          src={heroVideo.url}
          poster={heroBurger}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          tabIndex={-1}
          className="absolute inset-0 -z-10 size-full object-cover object-[78%_center] motion-reduce:hidden"
        />
        <div className="absolute inset-0 -z-10 bg-background/45 md:hidden" />
        <div className="absolute inset-0 -z-10 bg-hero-fade" />
        <div className="mx-auto flex min-h-[min(78vh,42rem)] max-w-6xl flex-col justify-end px-4 pb-14 pt-24 sm:px-6 md:justify-center md:pb-24">
          <p className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-primary/40 bg-background/60 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-primary backdrop-blur-sm">
            <Flame className="size-3.5" /> Delivery &amp; retirada
          </p>
          <h1 className="max-w-2xl font-display text-6xl uppercase leading-[0.95] tracking-wide sm:text-7xl lg:text-8xl">
            Burger de verdade,{" "}
            <span className="bg-ember bg-clip-text text-transparent">feito na brasa</span>
          </h1>
          <p className="mt-5 max-w-md text-lg text-muted-foreground">{STORE.tagline}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <MagneticButton>
              <Button asChild variant="ember" size="xl">
                <a href="#burgers">Pedir agora</a>
              </Button>
            </MagneticButton>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-foreground/90">
              <li className="flex items-center gap-2">
                <Bike className="size-4 text-primary" /> {STORE.deliveryTime}
              </li>
              <li className="flex items-center gap-2">
                <Clock className="size-4 text-primary" /> {STORE.hours}
              </li>
            </ul>
          </div>
        </div>
      </section>

      <CategoryNav
        maxPrice={maxPrice}
        onMaxPriceChange={setMaxPrice}
        headerHidden={headerHidden}
      />

      <main className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6 sm:py-14">
        <SortTabs value={sortMode} onChange={setSortMode} />
        {CATEGORIES.map((category) => {
          const filtered = MENU.filter(
            (item) => item.category === category.id && item.priceCents <= maxPrice * 100,
          );
          const items =
            sortMode === "valor"
              ? [...filtered].sort((a, b) => a.priceCents - b.priceCents)
              : sortMode === "nome"
                ? [...filtered].sort((a, b) => a.name.localeCompare(b.name, "pt-BR"))
                : filtered;
          return (
            <section key={category.id} id={category.id} aria-labelledby={`titulo-${category.id}`}>
              <h2
                id={`titulo-${category.id}`}
                className="mb-6 font-display text-4xl uppercase tracking-wide sm:text-5xl"
              >
                {category.label}
              </h2>
              {items.length > 0 ? (
                <div className="grid grid-cols-3 gap-2 sm:gap-4 lg:gap-5">
                  {items.map((item) => (
                    <ProductCard key={item.id} item={item} />
                  ))}
                </div>
              ) : (
                <p className="rounded-2xl border border-dashed border-border px-5 py-6 text-sm text-muted-foreground">
                  Nenhum item até R$ {maxPrice} nesta categoria.{" "}
                  <button
                    type="button"
                    onClick={() => setMaxPrice(MAX_PRICE_REAIS)}
                    className="cursor-pointer font-semibold text-primary underline-offset-4 hover:underline"
                  >
                    Ver todos
                  </button>
                </p>
              )}
            </section>
          );
        })}
      </main>

      <footer className="relative overflow-hidden border-t border-primary/25 bg-[oklch(0.12_0.015_45)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-[radial-gradient(ellipse_at_top,oklch(0.7_0.19_45/16%),transparent_70%)]"
        />
        <div className="relative mx-auto max-w-6xl px-4 pt-14 pb-8 sm:px-6 sm:pt-18">
          <div className="flex flex-col justify-between gap-8 border-b border-border pb-10 md:flex-row md:items-end">
            <div className="space-y-3">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">
                <Flame className="size-3.5" /> Brasa acesa todo dia
              </p>
              <h2 className="font-display text-4xl uppercase tracking-wide sm:text-5xl">
                Bateu a fome?
              </h2>
              <p className="max-w-md text-sm text-muted-foreground sm:text-base">
                {STORE.hours} · Entrega {formatBRL(STORE.deliveryFeeCents)} · Retirada grátis no
                balcão.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button asChild variant="ember" size="xl">
                <a href="#burgers">Fazer pedido agora</a>
              </Button>
              <Button
                variant="secondary"
                size="xl"
                onClick={() => setOpen(true)}
                className="rounded-full"
              >
                <ShoppingBag /> Ver sacola
              </Button>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="select-none pt-8 text-center font-display text-[clamp(3.2rem,14.5vw,10.5rem)] uppercase leading-[0.86] tracking-wide bg-gradient-to-b from-foreground/22 via-primary/22 to-transparent bg-clip-text text-transparent"
          >
            {STORE.name}
          </div>

          <div className="mt-6 flex flex-col gap-3 border-t border-border/70 pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <Brand />
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>{STORE.hours}</span>
              <span aria-hidden="true">·</span>
              <Link
                to="/painel"
                className="rounded underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
              >
                Painel da loja
              </Link>
            </p>
          </div>
        </div>
      </footer>

      {itemCount > 0 ? (
        <div className="fixed inset-x-0 bottom-0 z-40 p-4 md:hidden">
          <Button
            variant="ember"
            size="xl"
            className="w-full justify-between"
            onClick={() => setOpen(true)}
          >
            <span className="flex items-center gap-2">
              <ShoppingBag /> Ver sacola ({itemCount})
            </span>
            <span>{formatBRL(subtotal)}</span>
          </Button>
        </div>
      ) : null}

      <CartSheet />
    </div>
  );
}
