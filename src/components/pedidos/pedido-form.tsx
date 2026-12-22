"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { toast } from "sonner";
import { Send } from "lucide-react";
import { pedidosService } from "@/services/pedidos.service";
import { analytics } from "@/lib/analytics";

const CATEGORIAS = ["pedido", "agradecimento", "testemunho"] as const;

const formSchema = z.object({
  nome: z.string().min(2, { message: "Nome deve ter pelo menos 2 caracteres." }),
  email: z.string().email({ message: "E-mail inválido." }).optional().or(z.literal("")),
  telefone: z
    .string()
    .min(10, { message: "Telefone inválido ou incompleto." })
    .max(20, { message: "Telefone deve ter no máximo 20 caracteres." })
    .optional()
    .or(z.literal("")),
  categoria: z.enum(CATEGORIAS, { required_error: "Selecione uma categoria." }),
  tema: z.string({ required_error: "Selecione um tema." }).min(1, { message: "Selecione um tema." }),
  oracao: z
    .string()
    .min(10, { message: "A oração deve ter pelo menos 10 caracteres." })
    .max(500, { message: "A oração não pode exceder 500 caracteres." }),
  lgpd: z.boolean().refine((val) => val === true, {
    message: "Você deve concordar com a coleta de dados.",
  }),
});

const TEMAS = [
  "Salvação",
  "Saúde/Cura",
  "Finanças/Provisão",
  "Família/Casamento",
  "Libertação",
  "Livramento",
  "Trabalho/Estudos",
  "Direcionamento",
  "Restauração Emocional",
  "Sexualidade",
  "Crescimento Espiritual",
  "Nação",
  "Missões",
  "Igreja",
  "Meu Ministério",
  "Relacionamentos",
  "Outros",
];

function Legend({
  numero,
  children,
}: {
  numero: string;
  children: React.ReactNode;
}) {
  return (
    <legend className="flex items-center gap-3.5 text-[10px] font-medium uppercase tracking-[0.2em] text-bronze">
      <span className="font-display text-base font-normal normal-case tracking-normal text-ink">
        {numero}
      </span>
      <span className="h-px w-6 bg-bronze/65" aria-hidden="true" />
      {children}
    </legend>
  );
}

export default function PedidoForm() {
  const [isSuccess, setIsSuccess] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      nome: "",
      email: "",
      telefone: "",
      oracao: "",
      lgpd: false,
      categoria: undefined,
      tema: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      const result = await pedidosService.create({
        nome: values.nome,
        email: values.email || "",
        telefone: values.telefone || "",
        categoria: values.categoria,
        tema: values.tema,
        oracao: values.oracao,
        lgpd: values.lgpd,
      });

      if (result.sucesso) {
        setIsSuccess(true);
        toast.success("Pedido de oração enviado com sucesso! Estaremos orando por você.");
        analytics.trackPedidoOracao(values.categoria, values.tema);
        form.reset();
        setTimeout(() => setIsSuccess(false), 5000);
      } else {
        toast.error(result.erro || "Erro ao enviar o pedido. Tente novamente.");
      }
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error("Erro de conexão com o servidor.");
      }
    }
  }

  return (
    <div className="rounded-2xl border border-ink/10 bg-card p-6 md:p-10">
      <div className="mb-8 flex flex-col gap-3 border-b border-ink/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-bronze">
            Formulário
          </p>
          <h2 className="mt-2 font-display text-[clamp(2rem,3vw,2.8rem)] font-normal leading-tight tracking-[-0.03em] text-ink">
            Conte com a nossa oração.
          </h2>
        </div>
        <p className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          * Campos obrigatórios
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <fieldset className="min-w-0 border-0 p-0">
            <Legend numero="01">Seus dados</Legend>

            <div className="mt-6 space-y-5">
              <FormField
                control={form.control}
                name="nome"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nome completo *</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Digite seu nome completo"
                        autoComplete="name"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>E-mail (para receber confirmação)</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="seu@email.com"
                          autoComplete="email"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="telefone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Telefone (opcional)</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="(00) 00000-0000"
                          autoComplete="tel"
                          maxLength={20}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>
          </fieldset>

          <div className="h-px bg-ink/10" />

          <fieldset className="min-w-0 border-0 p-0">
            <Legend numero="02">Detalhes da oração</Legend>

            <div className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="categoria"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Categoria *</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Selecione o tipo" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="pedido">Pedido de Oração</SelectItem>
                          <SelectItem value="agradecimento">Agradecimento</SelectItem>
                          <SelectItem value="testemunho">Testemunho</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="tema"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tema *</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Selecione o tema" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {TEMAS.map((tema) => (
                            <SelectItem key={tema} value={tema}>
                              {tema}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="oracao"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Sua oração (máx. 500 caracteres) *</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Descreva seu pedido, agradecimento ou testemunho aqui..."
                        className="min-h-[160px] resize-none"
                        maxLength={500}
                        {...field}
                      />
                    </FormControl>
                    <div className="text-right text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                      {field.value?.length || 0}/500 caracteres
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </fieldset>

          <div className="h-px bg-ink/10" />

          <fieldset className="min-w-0 border-0 p-0">
            <Legend numero="03">Privacidade</Legend>

            <FormField
              control={form.control}
              name="lgpd"
              render={({ field }) => (
                <FormItem className="mt-5 flex flex-row items-start gap-4 space-y-0 rounded-xl border border-ink/10 bg-ivory/50 p-5">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      className="mt-0.5 h-5 w-5 rounded-md border-ink/30 data-[state=checked]:bg-ink data-[state=checked]:text-ivory"
                    />
                  </FormControl>
                  <div className="space-y-1.5 leading-none">
                    <FormLabel className="text-sm font-medium text-ink">
                      Li e concordo com a coleta de dados (LGPD). *
                    </FormLabel>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      Autorizo o uso dos meus dados para fins de contato e
                      intercessão pela equipe da igreja. Saiba mais na{" "}
                      <Link
                        href="/politica-privacidade"
                        className="text-river underline decoration-river/30 underline-offset-4 transition-colors hover:text-ink"
                      >
                        Política de Privacidade
                      </Link>
                      .
                    </p>
                    <FormMessage />
                  </div>
                </FormItem>
              )}
            />

            <Button
              type="submit"
              variant="brass"
              size="xl"
              className="mt-6 h-12 w-full text-sm font-medium normal-case tracking-normal"
              disabled={form.formState.isSubmitting}
            >
              {form.formState.isSubmitting ? (
                "Enviando..."
              ) : (
                <>
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Enviar pedido
                </>
              )}
            </Button>

            {isSuccess && (
              <div
                role="status"
                className="mt-4 rounded-xl border border-brass/40 bg-brass/10 p-4 text-center text-sm text-ink"
              >
                <p className="font-medium">Pedido de oração enviado.</p>
                <p className="mt-1 text-ink/70">Estaremos orando por você.</p>
              </div>
            )}
          </fieldset>
        </form>
      </Form>
    </div>
  );
}
