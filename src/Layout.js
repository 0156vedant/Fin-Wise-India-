import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Home, PlusCircle, Users } from "lucide-react";
import FinWiseLogo from "./components/common/FinWiseLogo";

export default function Layout({ children, currentPageName }) {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link to={createPageUrl("Home")} className="hover:opacity-80 transition-opacity">
              <FinWiseLogo size="medium" showText={true} showSlogan={false} />
            </Link>

            <div className="flex items-center gap-4">
              <Link 
                to={createPageUrl("Home")}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                  location.pathname === createPageUrl("Home")
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Home className="w-4 h-4" />
                <span className="hidden sm:inline">Home</span>
              </Link>
              <Link 
                to={createPageUrl("CreateProfile")}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                  location.pathname === createPageUrl("CreateProfile")
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <PlusCircle className="w-4 h-4" />
                <span className="hidden sm:inline">New Plan</span>
              </Link>
              <Link 
                to={createPageUrl("Team")}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                  location.pathname === createPageUrl("Team")
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Users className="w-4 h-4" />
                <span className="hidden sm:inline">Team</span>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-200 py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Logo and Slogan */}
            <div className="flex flex-col items-center mb-4">
              <FinWiseLogo size="medium" showText={true} showSlogan={false} />
              <div className="mt-3 text-center">
                <p className="text-sm font-bold">
                  <span className="text-blue-700">Total Visibility.</span>
                  <span className="text-green-700"> Total Momentum.</span>
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Your Personal Financial Advisor for 2025
                </p>
              </div>
            </div>

            {/* Tagline */}
            <div className="text-center mb-4">
              <p className="text-xs text-gray-600 leading-relaxed max-w-2xl mx-auto">
                FIN-WISE India provides complete transparency into your financial health and creates actionable momentum 
                towards your goals. See everything clearly. Move forward confidently.
              </p>
            </div>

            {/* Disclaimer */}
            <div className="text-center pt-4 border-t border-gray-200">
              <p className="text-xs text-gray-500">
                ⚠️ For educational purposes. Not SEBI registered advice. Consult qualified advisors for personalized guidance.
              </p>
              <p className="text-xs text-gray-400 mt-2">
                © 2025 FIN-WISE India. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}