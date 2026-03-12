import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import logoItm from "../assets/logoitm.png";

export default function AuthLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-8">
            <img src={logoItm} alt="Logo ITM" className="h-20 w-auto" />
            <div>
              <Outlet />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
