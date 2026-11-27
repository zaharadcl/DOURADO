import { useState } from "react";
import {
  BarChart3,
  CalendarDays,
  DoorOpen,
  ExternalLink,
  LayoutDashboard,
} from "lucide-react";
import { Agenda } from "@/pages/Agenda";
import { Dashboard } from "@/pages/Dashboard";
import { Relatorios } from "@/pages/Relatorios";
import { Salas } from "@/pages/Salas";

type Pagina = "dashboard" | "agenda" | "salas" | "relatorios";

const ITENS_MENU: {
  id: Pagina;
  label: string;
  icone: typeof LayoutDashboard;
}[] = [
  { id: "dashboard", label: "Dashboard", icone: LayoutDashboard },
  { id: "agenda", label: "Agenda", icone: CalendarDays },
  { id: "salas", label: "Salas", icone: DoorOpen },
  { id: "relatorios", label: "Relatórios", icone: BarChart3 },
];

export default function App() {
  const [pagina, setPagina] = useState<Pagina>("dashboard");

  return (
    <div className="flex min-h-screen bg-neutral-50 text-neutral-900">
      {/* Sidebar fixa à esquerda */}
      <aside className="flex w-60 shrink-0 flex-col border-r border-neutral-200 bg-white">
        <div className="flex items-center gap-3 border-b border-neutral-200 px-5 py-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-900 text-white">
            <DoorOpen className="h-4 w-4" />
          </div>
          <div>
            <p className="text-sm font-semibold leading-none">
              Salas de Estudo
            </p>
            <p className="mt-1 text-xs text-neutral-500">
              Controle de reservas
            </p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {ITENS_MENU.map((item) => {
            const Icone = item.icone;
            const ativo = pagina === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setPagina(item.id)}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  ativo
                    ? "bg-neutral-900 text-white"
                    : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
                }`}
              >
                <Icone className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-neutral-200 p-3">
          <a
            href="/docs"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
          >
            <span>Documentação API</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </aside>

      {/* Conteúdo principal */}
      <main className="flex-1 overflow-y-auto p-6 md:p-10">
        <div className="mx-auto max-w-5xl">
          {pagina === "dashboard" && <Dashboard />}
          {pagina === "agenda" && <Agenda />}
          {pagina === "salas" && <Salas />}
          {pagina === "relatorios" && <Relatorios />}
        </div>
      </main>
    </div>
  );
}