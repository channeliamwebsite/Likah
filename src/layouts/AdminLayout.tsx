import React, { useState } from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Menu, X, ShieldAlert, Lock } from 'lucide-react';
import { AdminSidebar } from '../components/AdminSidebar';
import { LikahLogo } from '../components/LikahLogo';
import { useAuth } from '../hooks/useAuth';
import { usePageSeo } from '../hooks/usePageSeo';

export const AdminLayout: React.FC = () => {
  const { user, authReady, isAdmin, adminCheckLoading, authError, signInWithGoogle, signOut } =
    useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  usePageSeo({
    title: 'Studio CMS | LIKAH Design Studio',
    description: 'Protected content management portal for LIKAH Design Studio.',
    path: '/admin',
  });

  if (!authReady || adminCheckLoading) {
    return (
      <div className="min-h-screen bg-[#F7F5F0] flex items-center justify-center p-6">
        <div className="text-center space-y-4">
          <LikahLogo height={20} className="mx-auto text-[#252522]" />
          <p className="text-xs tracking-[0.18em] uppercase text-[#A58B6B]">
            Verifying Studio Session...
          </p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#F7F5F0] flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white border border-[#E8E3DA] p-10 md:p-12 space-y-8">
          <div className="space-y-4">
            <Link to="/" className="inline-block text-[#252522]">
              <LikahLogo height={20} />
            </Link>
            <div className="flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-[#A58B6B]">
              <Lock className="w-3.5 h-3.5" />
              <span>Protected Studio CMS</span>
            </div>
            <h1 className="font-serif text-3xl font-light text-[#252522]">
              Administrator Sign In
            </h1>
            <p className="text-sm text-[#252522]/70 leading-relaxed">
              Sign in with your authorized studio Google account to manage projects,
              services, gallery imagery, journal articles, and client enquiries.
            </p>
          </div>

          {authError && (
            <div className="p-4 bg-[#FAF4F2] border border-[#D4B5AC] text-xs text-[#6E3629]">
              {authError}
            </div>
          )}

          <button
            type="button"
            onClick={() => void signInWithGoogle()}
            className="w-full py-4 px-6 bg-[#252522] text-[#F7F5F0] text-xs tracking-[0.16em] uppercase hover:bg-[#A58B6B] transition-colors cursor-pointer"
          >
            Continue with Google
          </button>

          <div className="pt-4 border-t border-[#E8E3DA] text-center">
            <Link
              to="/"
              className="text-xs tracking-[0.14em] uppercase text-[#252522]/60 hover:text-[#252522]"
            >
              Return to Public Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-[#F7F5F0] flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white border border-[#E8E3DA] p-10 space-y-6">
          <div className="flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-[#8A4A36]">
            <ShieldAlert className="w-4 h-4" />
            <span>Access Restricted</span>
          </div>
          <h1 className="font-serif text-3xl font-light text-[#252522]">
            Administrator Role Required
          </h1>
          <p className="text-sm text-[#252522]/70 leading-relaxed">
            Signed in as <span className="text-[#252522] font-medium">{user.email}</span>.
            This account does not have administrator privileges in Firestore security rules.
          </p>
          <div className="flex items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => void signOut()}
              className="px-6 py-3 bg-[#252522] text-[#F7F5F0] text-xs tracking-[0.16em] uppercase cursor-pointer"
            >
              Sign Out
            </button>
            <Link
              to="/"
              className="text-xs tracking-[0.14em] uppercase text-[#252522]/65 hover:text-[#252522]"
            >
              Public Site
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#252522] flex">
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex">
        <AdminSidebar />
      </div>

      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 flex">
            <AdminSidebar onNavigate={() => setMobileMenuOpen(false)} />
          </div>
        </div>
      )}

      {/* Main Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="lg:hidden h-16 bg-[#252522] text-[#F7F5F0] px-5 flex items-center justify-between">
          <LikahLogo height={18} />
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle CMS menu"
            className="w-10 h-10 flex items-center justify-center cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </header>

        <main className="flex-1 p-6 md:p-10 lg:p-12 max-w-[1280px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
