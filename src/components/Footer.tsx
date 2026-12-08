import { NAV_LINKS, RESTAURANT_INFO } from '../data/restaurant';
import { buildGoogleMapsDirectionsUrl, buildWhatsAppUrl } from '../utils/links';

export function Footer() {
  const year = new Date().getFullYear();
  const reservationUrl = buildWhatsAppUrl('reservation');
  const mapsUrl = buildGoogleMapsDirectionsUrl();

  return (
    <footer className="bg-[#252B2B] text-[#F3EFE6]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#F3EFE6]/14">
          {/* Identity */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#inicio"
              className="inline-block font-serif text-3xl font-normal tracking-[0.02em] text-[#F3EFE6]"
            >
              {RESTAURANT_INFO.name}
            </a>
            <p className="max-w-sm text-sm leading-relaxed text-[#F3EFE6]/72 tracking-[0.01em]">
              Gastronomia italiana e francesa, seleção de vinhos e a arte de receber em
              Santa Cruz do Sul.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h2 className="font-sans text-xs font-medium tracking-[0.06em] text-[#A77B55] mb-4">
              Navegação
            </h2>
            <ul className="space-y-2.5 text-sm text-[#F3EFE6]/78">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors duration-200 hover:text-[#F3EFE6]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Address & Direct Contact */}
          <div className="md:col-span-4 space-y-3 text-sm text-[#F3EFE6]/78">
            <h2 className="font-sans text-xs font-medium tracking-[0.06em] text-[#A77B55] mb-4">
              Visite-nos
            </h2>
            <p className="leading-relaxed">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#F3EFE6]"
              >
                {RESTAURANT_INFO.streetAddress} — {RESTAURANT_INFO.neighborhood}{' '}
                <br />
                {RESTAURANT_INFO.city}, CEP {RESTAURANT_INFO.postalCode}
              </a>
            </p>
            <p className="pt-1">
              <a
                href={reservationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tabular-nums transition-colors hover:text-[#F3EFE6]"
              >
                WhatsApp: {RESTAURANT_INFO.phoneDisplay}
              </a>
            </p>
            <p>
              <a
                href={RESTAURANT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#F3EFE6]"
              >
                Instagram: {RESTAURANT_INFO.instagramHandle}
              </a>
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-[#F3EFE6]/55">
          <p>
            © {year} {RESTAURANT_INFO.name}. Todos os direitos reservados.
          </p>
          <p>{RESTAURANT_INFO.city}</p>
        </div>
      </div>
    </footer>
  );
}
