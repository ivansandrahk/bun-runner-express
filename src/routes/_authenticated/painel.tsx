import { queryOptions, useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import {
  Link,
  createFileRoute,
  useNavigate,
  useRouter,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Bike, Flame, LogOut, MessageCircle, Phone, Store } from "lucide-react";
import { toast } from "sonner";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import {
  ORDER_STATUS_LABELS,
  PAYMENT_SHORT_LABELS,
  buildWhatsAppUrl,
  formatBRL,
  isOpenStatus,
  nextStatus,
  type OrderStatus,
} from "@/lib/cart";
import { getPanelData, updateOrderStatus } from "@/lib/orders.functions";
import type { PanelOrder } from "@/lib/orders";
import { STORE } from "@/lib/store-config";
import { cn } from "@/lib/utils";

const TITLE = `Painel de pedidos — ${STORE.name}`;
const DESCRIPTION = `Pedidos recebidos pelo site da ${STORE.name}.`;

const panelQuery = queryOptions({
  queryKey: ["painel"],
  queryFn: () => getPanelData(),
  refetchInterval: 15_000,
});

export const Route = createFileRoute("/_authenticated/painel")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  loader: ({ context }) => {
    void context.queryClient.ensureQueryData(panelQuery);
  },
  pendingComponent: PanelSkeleton,
  component: PanelPage,
  errorComponent: PanelError,
  notFoundComponent: PanelNotFound,
});

function OrderCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-2">
          <div className="skeleton-shimmer h-8 w-36 rounded-lg" />
          <div className="skeleton-shimmer h-4 w-24 rounded-md" />
        </div>
        <div className="skeleton-shimmer h-6 w-20 rounded-full" />
      </div>
      <div className="space-y-2 pt-1">
        <div className="skeleton-shimmer h-4 w-full rounded-md" />
        <div className="skeleton-shimmer h-4 w-4/5 rounded-md" />
      </div>
      <div className="space-y-2 border-t border-border pt-3">
        <div className="skeleton-shimmer h-4 w-3/4 rounded-md" />
        <div className="skeleton-shimmer h-4 w-1/2 rounded-md" />
        <div className="skeleton-shimmer mt-2 h-6 w-28 rounded-md" />
      </div>
      <div className="flex gap-2 border-t border-border pt-4">
        <div className="skeleton-shimmer h-10 flex-1 rounded-full" />
        <div className="skeleton-shimmer h-10 w-24 rounded-full" />
      </div>
    </div>
  );
}

function PanelSkeleton() {
  return (
    <div className="min-h-screen bg-background" aria-busy="true" aria-label="Carregando pedidos">
      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-2">
            <div className="skeleton-shimmer size-9 rounded-xl" />
            <div className="skeleton-shimmer h-7 w-36 rounded-lg" />
          </div>
          <div className="skeleton-shimmer h-9 w-24 rounded-full" />
        </div>
      </header>
      <main className="mx-auto max-w-6xl space-y-6 px-4 py-10 sm:px-6">
        <div className="skeleton-shimmer h-11 w-64 rounded-xl" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <OrderCardSkeleton />
          <OrderCardSkeleton />
          <OrderCardSkeleton />
        </div>
      </main>
    </div>
  );
}

const ADVANCE_LABELS: Record<OrderStatus, string> = {
  novo: "Novo",
  em_preparo: "Começar preparo",
  saiu_para_entrega: "Saiu para entrega",
  concluido: "Concluir pedido",
  cancelado: "Cancelar",
};

const STATUS_STYLES: Record<OrderStatus, string> = {
  novo: "bg-primary text-primary-foreground",
  em_preparo: "bg-accent text-accent-foreground",
  saiu_para_entrega: "bg-accent text-accent-foreground",
  concluido: "bg-secondary text-muted-foreground",
  cancelado: "bg-destructive/15 text-destructive",
};

const timeFormat = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
});

function PanelError({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  console.error(error);
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 text-center">
      <div>
        <h1 className="text-xl font-semibold">O painel não carregou</h1>
        <p className="mt-2 text-sm text-muted-foreground">Verifique a conexão e tente de novo.</p>
        <Button
          className="mt-6"
          onClick={() => {
            void router.invalidate();
            reset();
          }}
        >
          Tentar de novo
        </Button>
      </div>
    </div>
  );
}

function PanelNotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 text-center">
      <Link to="/" className="text-primary underline-offset-4 hover:underline">
        Voltar ao site
      </Link>
    </div>
  );
}

function OrderCard({ order }: { order: PanelOrder }) {
  const queryClient = useQueryClient();
  const update = useServerFn(updateOrderStatus);
  const mutation = useMutation({
    mutationFn: (status: OrderStatus) => update({ data: { id: order.id, status } }),
    onSuccess: (result) => {
      if (!result.ok) toast.error("Não foi possível atualizar o pedido.");
      void queryClient.invalidateQueries({ queryKey: ["painel"] });
    },
    onError: () => toast.error("Não foi possível atualizar o pedido."),
  });
  const next = nextStatus(order.status, order.mode);
  const open = isOpenStatus(order.status);

  return (
    <article
      data-testid={`pedido-${order.orderNumber}`}
      className={cn(
        "reveal-content flex flex-col gap-4 rounded-2xl border bg-card p-5",
        order.status === "novo" ? "border-primary" : "border-border",
        open ? "" : "opacity-70",
      )}
    >
      <header className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
        <div className="min-w-0">
          <h3 className="font-display text-3xl uppercase tracking-wide">
            Pedido #{order.orderNumber}
          </h3>
          <p className="text-sm text-muted-foreground">
            {timeFormat.format(new Date(order.createdAt))}
          </p>
        </div>
        <span
          className={cn(
            "shrink-0 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide",
            STATUS_STYLES[order.status],
          )}
        >
          {ORDER_STATUS_LABELS[order.status]}
        </span>
      </header>

      <ul className="space-y-1 text-sm">
        {order.items.map((item) => (
          <li key={item.id} className="grid grid-cols-[minmax(0,1fr)_auto] gap-3">
            <span className="min-w-0">
              <strong>{item.quantity}x</strong> {item.name}
            </span>
            <span className="text-muted-foreground">
              {formatBRL(item.priceCents * item.quantity)}
            </span>
          </li>
        ))}
      </ul>

      <dl className="space-y-1 border-t border-border pt-3 text-sm">
        <div className="flex items-start gap-2">
          {order.mode === "entrega" ? (
            <Bike className="mt-0.5 size-4 shrink-0 text-primary" />
          ) : (
            <Store className="mt-0.5 size-4 shrink-0 text-primary" />
          )}
          <span className="min-w-0 break-words">
            {order.mode === "entrega" ? order.address : "Retirada no balcão"}
          </span>
        </div>
        <p>
          <span className="text-muted-foreground">Cliente:</span> {order.customerName}
        </p>
        <p>
          <span className="text-muted-foreground">Pagamento:</span>{" "}
          {PAYMENT_SHORT_LABELS[order.payment]}
          {order.changeFor ? ` · troco para ${order.changeFor}` : ""}
        </p>
        {order.notes ? (
          <p className="break-words">
            <span className="text-muted-foreground">Obs.:</span> {order.notes}
          </p>
        ) : null}
        <p className="pt-1 text-lg font-bold">Total {formatBRL(order.totalCents)}</p>
      </dl>

      <div className="flex flex-wrap gap-2">
        <Button asChild variant="secondary" size="sm" className="rounded-full">
          <a href={`tel:${order.phone.replace(/[^\d+]/g, "")}`}>
            <Phone /> {order.phone}
          </a>
        </Button>
        <Button asChild variant="secondary" size="sm" className="rounded-full">
          <a
            href={buildWhatsAppUrl(
              order.phone.replace(/\D/g, "").length <= 11 ? `55${order.phone}` : order.phone,
              `Olá, ${order.customerName}! Aqui é da ${STORE.name}, sobre o pedido #${order.orderNumber}.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle /> WhatsApp
          </a>
        </Button>
      </div>

      {open ? (
        <div className="flex flex-wrap gap-2 border-t border-border pt-4">
          {next ? (
            <Button
              variant="ember"
              className="grow rounded-full"
              disabled={mutation.isPending}
              onClick={() => mutation.mutate(next)}
            >
              {ADVANCE_LABELS[next]}
            </Button>
          ) : null}
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="ghost" className="rounded-full" disabled={mutation.isPending}>
                Cancelar
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Cancelar o pedido #{order.orderNumber}?</AlertDialogTitle>
                <AlertDialogDescription>
                  O pedido sai da lista de andamento. Avise o cliente pelo telefone ou WhatsApp.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Voltar</AlertDialogCancel>
                <AlertDialogAction onClick={() => mutation.mutate("cancelado")}>
                  Cancelar pedido
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      ) : null}
    </article>
  );
}

function PanelPage() {
  const { data } = useSuspenseQuery(panelQuery);
  const { userEmail } = Route.useRouteContext();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    void navigate({ to: "/auth", replace: true });
  };

  const openOrders = data.orders.filter((order) => isOpenStatus(order.status));
  const closedOrders = data.orders.filter((order) => !isOpenStatus(order.status)).slice(0, 30);

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto grid h-16 max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 sm:px-6">
          <Link to="/" className="flex min-w-0 items-center gap-2">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-ember text-primary-foreground">
              <Flame className="size-5" />
            </span>
            <span className="truncate font-display text-2xl uppercase tracking-wide">
              {STORE.name}
            </span>
          </Link>
          <div className="flex shrink-0 items-center gap-3">
            <span className="hidden max-w-56 truncate text-sm text-muted-foreground sm:inline">
              {userEmail}
            </span>
            <Button variant="secondary" className="rounded-full" onClick={() => void handleSignOut()}>
              <LogOut /> Sair
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6">
        {data.allowed ? (
          <>
            <section aria-labelledby="titulo-andamento">
              <h1
                id="titulo-andamento"
                className="mb-6 font-display text-4xl uppercase tracking-wide sm:text-5xl"
              >
                Em andamento ({openOrders.length})
              </h1>
              {openOrders.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-border p-10 text-center text-muted-foreground">
                  Nenhum pedido em andamento. Os novos aparecem aqui sozinhos.
                </p>
              ) : (
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {openOrders.map((order) => (
                    <OrderCard key={order.id} order={order} />
                  ))}
                </div>
              )}
            </section>
            {closedOrders.length > 0 ? (
              <section aria-labelledby="titulo-finalizados">
                <h2
                  id="titulo-finalizados"
                  className="mb-6 font-display text-3xl uppercase tracking-wide text-muted-foreground"
                >
                  Finalizados
                </h2>
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {closedOrders.map((order) => (
                    <OrderCard key={order.id} order={order} />
                  ))}
                </div>
              </section>
            ) : null}
          </>
        ) : (
          <section className="mx-auto max-w-md rounded-2xl border border-border bg-card p-8 text-center">
            <h1 className="font-display text-3xl uppercase tracking-wide">Sem acesso</h1>
            <p className="mt-3 text-sm text-muted-foreground">
              Esta conta não é a do dono da loja. Saia e entre com a conta correta.
            </p>
          </section>
        )}
      </main>
    </div>
  );
}
