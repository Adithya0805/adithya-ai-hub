import { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { CookieBanner } from "./CookieBanner";
import { ScrollProgressBar } from "./ScrollProgressBar";
import { StudioModalProvider } from "./StudioModalContext";

export const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <StudioModalProvider>
      <div className="flex min-h-screen flex-col bg-[#050608] text-[#F4F6FA]">
        <ScrollProgressBar />
        <Navbar />
        <main className="flex-1 pt-16" style={{ overflowX: "clip" }}>
          {children}
        </main>
        <Footer />
        <CookieBanner />
      </div>
    </StudioModalProvider>
  );
};

export default Layout;
