import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import Historia from "./pages/Historia";
import Lideranca from "./pages/Lideranca";
import Agenda from "./pages/Agenda";
import Eventos from "./pages/Eventos";
import AoVivo from "./pages/AoVivo";
import Contato from "./pages/Contato";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/nossa-historia" element={<Historia />} />
            <Route path="/lideranca" element={<Lideranca />} />
            <Route path="/agenda" element={<Agenda />} />
            <Route path="/eventos" element={<Eventos />} />
            <Route path="/ao-vivo" element={<AoVivo />} />
            <Route path="/contato" element={<Contato />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
