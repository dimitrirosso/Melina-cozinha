import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, RESTAURANT_INFO } from '../data/restaurant';
import { buildWhatsAppUrl } from '../utils/links';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const reservationUrl = buildWhatsAppUrl('reservation');
  const solidSurface = scrolled || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solidSurface
          ? 'bg-[#F3EFE6]/95 backdrop-blur-md border-b border-[#252B2B]/12 text-[#252B2B]'
          : 'bg-transparent border-b border-[#F3EFE6]/12 text-[#F3EFE6]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-5 sm:px-8 lg:px-12 lg:h-[74px]">
        {/* Zone 1: Single-line typographic wordmark */}
        <a
          href="#inicio"
          onClick={() => setMobileOpen(false)}
          className="font-serif text-xl sm:text-[1.45rem] font-medium tracking-[0.02em] whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-80"
        >
          {RESTAURANT_INFO.name}
        </a>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-8 text-[14px] font-normal tracking-[0.01em]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:transition-transform after:duration-200 hover:after:scale-x-100 ${
                solidSurface
                  ? 'text-[#252B2B]/80 hover:text-[#252B2B] after:bg-[#176F78]'
                  : 'text-[#F3EFE6]/85 hover:text-[#F3EFE6] after:bg-[#F3EFE6]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (desktop) / menu toggle (mobile) */}
        <div className="flex items-center shrink-0">
          <a
            href={reservationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden lg:inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-medium tracking-[0.02em] whitespace-nowrap shrink-0 border transition-colors duration-200 ${
              solidSurface
                ? 'border-[#176F78] bg-[#176F78] text-[#F3EFE6] hover:bg-[#11575F] hover:border-[#11575F]'
                : 'border-[#F3EFE6]/70 bg-[#F3EFE6]/10 text-[#F3EFE6] hover:bg-[#F3EFE6] hover:text-[#252B2B]'
            }`}
          >
            Reservar uma mesa
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className={`inline-flex h-11 w-11 items-center justify-center lg:hidden transition-colors duration-200 ${
              solidSurface ? 'text-[#252B2B]' : 'text-[#F3EFE6]'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Menu móvel"
          className="lg:hidden border-t border-[#252B2B]/12 bg-[#F3EFE6] px-6 py-8 text-[#252B2B] min-h-[calc(100svh-4rem)] flex flex-col justify-between"
        >
          <ul className="divide-y divide-[#252B2B]/12">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[56px] items-center justify-between font-serif text-3xl font-normal text-[#252B2B] transition-colors hover:text-[#176F78]"
                >
                  <span>{link.label}</span>
                  <span aria-hidden="true" className="text-base text-[#A77B55]">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="pt-8 border-t border-[#252B2B]/12 space-y-5">
            <a
              href={reservationUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[48px] w-full items-center justify-center bg-[#176F78] px-6 py-3.5 text-sm font-medium tracking-[0.02em] text-[#F3EFE6] transition-colors hover:bg-[#11575F]"
            >
              Reservar uma mesa
            </a>
            <div className="text-xs leading-relaxed text-[#555D5C] space-y-1">
              <p>{RESTAURANT_INFO.streetAddress} — {RESTAURANT_INFO.neighborhood}</p>
              <p>{RESTAURANT_INFO.city} · {RESTAURANT_INFO.phoneDisplay}</p>
            </div>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
