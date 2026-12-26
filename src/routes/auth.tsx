import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";
import { Flame } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { lovable } from "@/integrations/lovable/index";
import { supabase } from "@/integrations/supabase/client";
import { STORE } from "@/lib/store-config";

const TITLE = `Entrar no painel — ${STORE.name}`;
const DESCRIPTION = `Acesso do dono ao painel de pedidos da ${STORE.name}.`;

export const Route = createFileRoute("/auth")({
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
  component: AuthPage,
});

function GoogleLogo() {
  return (
    <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="size-[18px]">
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
      <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
    </svg>
  );
}

function AuthPage() {
  const navigate = useNavigate();
  const [pending, setPending] = useState<"google" | "lovable" | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Quem já entrou (ou acabou de voltar do login) segue direto para o painel.
  useEffect(() => {
    let active = true;
    void supabase.auth.getSession().then(({ data }) => {
      if (active && data.session) void navigate({ to: "/painel", replace: true });
    });
    return () => {
      active = false;
    };
  }, [navigate]);

  const signIn = async (provider: "google" | "lovable") => {
    setError(null);
    setPending(provider);
    const result = await lovable.auth.signInWithOAuth(provider, {
      redirect_uri: `${window.location.origin}/auth`,
    });
    if (result.redirected) return;
    setPending(null);
    if (result.error) {
      setError("Não foi possível entrar. Tente de novo.");
      return;
    }
    void navigate({ to: "/painel", replace: true });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-10">
      <main className="w-full max-w-sm rounded-2xl border border-border bg-card p-8">
        <Link to="/" className="flex items-center gap-2">
          <span className="grid size-9 place-items-center rounded-xl bg-ember text-primary-foreground">
            <Flame className="size-5" />
          </span>
          <span className="font-display text-2xl uppercase tracking-wide">{STORE.name}</span>
        </Link>
        <h1 className="mt-8 font-display text-4xl uppercase tracking-wide">Painel de pedidos</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Área só do dono da loja. Entre para ver e acompanhar os pedidos.
        </p>
        <div className="mt-8 space-y-3">
          <Button
            type="button"
            variant="outline"
            disabled={pending !== null}
            onClick={() => void signIn("google")}
            className="h-11 w-full gap-2.5 rounded-full border-[#8E918F] bg-[#131314] px-3 text-sm font-medium text-[#E3E3E3] hover:bg-[#1f1f20] hover:text-[#E3E3E3]"
          >
            <GoogleLogo />
            Continuar com Google
          </Button>
          <Button
            type="button"
            variant="outline"
            disabled={pending !== null}
            onClick={() => void signIn("lovable")}
            className="h-11 w-full gap-2.5 rounded-full px-3 text-sm font-medium"
          >
            <LovableMark className="size-[18px]" />
            Continuar com Lovable
          </Button>
        </div>
        {error ? (
          <p role="alert" className="mt-4 text-sm font-medium text-destructive">
            {error}
          </p>
        ) : null}
      </main>
    </div>
  );
}
