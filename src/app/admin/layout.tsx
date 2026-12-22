import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { lerSessao } from "@/lib/auth";
import AdminShell from "@/components/admin/AdminShell";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    default: "Painel administrativo",
    template: "%s | Painel administrativo",
  },
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const sessao = await lerSessao();

  if (!sessao) redirect("/login");

  return <AdminShell usuario={sessao.usuario}>{children}</AdminShell>;
}
