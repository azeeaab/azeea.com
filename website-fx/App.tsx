import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Genie from "./pages/Genie";
import Discovery from "./pages/Discovery";
import Atta from "./pages/Atta";
import ForPlaces from "./pages/ForPlaces";
import Investors from "./pages/Investors";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import GenieSparkles from "@/components/ui/genie-sparkles";

const queryClient = new QueryClient();

/** Scrolls to the linked section, or to the top when a new page opens. */
function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash, key]);
  return null;
}

/** Re-mounts on each page so the page fades in with a light shimmer. */
function PageFx({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  return <div key={pathname} className="genie-page-enter">{children}</div>;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollManager />
        <GenieSparkles />
        <PageFx>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/genie" element={<Genie />} />
          <Route path="/discovery" element={<Discovery />} />
          <Route path="/atta" element={<Atta />} />
          <Route path="/for-places" element={<ForPlaces />} />
          <Route path="/investors" element={<Investors />} />
          <Route path="/contact" element={<Contact />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        </PageFx>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
