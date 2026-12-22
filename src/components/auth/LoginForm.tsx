"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { authService } from "@/services/auth.service";

export default function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [erro, setErro] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErro(null);
    setIsSubmitting(true);

    try {
      const result = await authService.login({
        usuario: username.trim(),
        senha: password,
      });

      if (result.sucesso) {
        toast.success("Login realizado com sucesso!");
        setTimeout(() => {
          router.push("/admin/pedidos");
          router.refresh();
        }, 100);
      } else {
        const mensagem = result.erro || "Usuário ou senha incorretos.";
        setErro(mensagem);
        toast.error(mensagem);
        setPassword("");
      }
    } catch (error) {
      const mensagem = "Erro ao conectar com o servidor.";
      setErro(mensagem);
      toast.error(mensagem);
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleLogin} className="space-y-5">
      <div className="space-y-2">
        <label
          htmlFor="username"
          className="text-[10px] font-medium uppercase tracking-[0.16em] text-bronze"
        >
          Usuário
        </label>
        <Input
          id="username"
          type="text"
          placeholder="Digite seu usuário"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          autoComplete="username"
          required
          disabled={isSubmitting}
          className="h-11 bg-card"
        />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="password"
          className="text-[10px] font-medium uppercase tracking-[0.16em] text-bronze"
        >
          Senha
        </label>
        <Input
          id="password"
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          required
          disabled={isSubmitting}
          className="h-11 bg-card"
        />
      </div>

      {erro && (
        <p
          role="alert"
          className="rounded-xl border border-destructive/25 bg-destructive/5 px-4 py-3 text-sm text-destructive"
        >
          {erro}
        </p>
      )}

      <Button
        type="submit"
        variant="brass"
        size="xl"
        disabled={isSubmitting}
        className="h-12 w-full text-sm font-medium normal-case tracking-normal"
      >
        {isSubmitting ? "Entrando..." : "Entrar no painel"}
      </Button>
    </form>
  );
}
