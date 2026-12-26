import { Link, createFileRoute } from "@tanstack/react-router";
import { Bike, Clock, Flame, ShoppingBag } from "lucide-react";

import heroVideo from "@/assets/hero-brasa.mp4.asset.json";
import heroBurger from "@/assets/hero-burger.webp";
import { useCart } from "@/components/cart-context";
import { CartSheet } from "@/components/cart-sheet";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { computeTotals, countItems, formatBRL } from "@/lib/cart";
import { CATEGORIES, MENU } from "@/lib/menu";
import { STORE } from "@/lib/store-config";

const TITLE = `${STORE.name} — Hamburgueria Delivery`;
const DESCRIPTION =
  "Smash burgers na brasa, fritas e milkshakes com entrega rápida. Monte seu pedido e envie pelo WhatsApp.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Brand() {
  return (
    <a href="#topo" className="flex items-center gap-2">
      <span className="grid size-9 place-items-center rounded-xl bg-ember text-primary-foreground">
        <Flame className="size-5" />
      </span>
      <span className="font-display text-2xl uppercase tracking-wide">{STORE.name}</span>
    </a>
  );
}

function Index() {
  const { lines, setOpen } = useCart();
  const itemCount = countItems(lines);
  const subtotal = computeTotals(lines, "retirada", 0).subtotalCents;

  return (
    <div id="topo" className="min-h-screen bg-background pb-24 md:pb-0">
      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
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
            <Button asChild variant="ember" size="xl">
              <a href="#burgers">Pedir agora</a>
            </Button>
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

      <nav
        aria-label="Categorias do cardápio"
        className="sticky top-16 z-30 border-b border-border bg-background/90 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 py-3 sm:px-6">
          {CATEGORIES.map((category) => (
            <a
              key={category.id}
              href={`#${category.id}`}
              className="shrink-0 rounded-full border border-border px-4 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              {category.label}
            </a>
          ))}
        </div>
      </nav>

      <main className="mx-auto max-w-6xl space-y-16 px-4 py-14 sm:px-6">
        {CATEGORIES.map((category) => (
          <section key={category.id} id={category.id} aria-labelledby={`titulo-${category.id}`}>
            <h2
              id={`titulo-${category.id}`}
              className="mb-6 font-display text-4xl uppercase tracking-wide sm:text-5xl"
            >
              {category.label}
            </h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {MENU.filter((item) => item.category === category.id).map((item) => (
                <ProductCard key={item.id} item={item} />
              ))}
            </div>
          </section>
        ))}
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <Brand />
          <p>
            {STORE.hours} · Entrega {formatBRL(STORE.deliveryFeeCents)} ·{" "}
            <Link to="/painel" className="underline-offset-4 hover:text-foreground hover:underline">
              Painel da loja
            </Link>
          </p>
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
