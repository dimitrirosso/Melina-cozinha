import { ArrowUpRight, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurant';
import {
  buildGoogleMapsDirectionsUrl,
  buildGoogleMapsEmbedUrl,
  buildWhatsAppUrl,
} from '../utils/links';
import { Reveal } from './Reveal';

export function ContactSection() {
  const whatsappUrl = buildWhatsAppUrl('contact');
  const directionsUrl = buildGoogleMapsDirectionsUrl();
  const embedUrl = buildGoogleMapsEmbedUrl();

  return (
    <section
      id="contato"
      aria-labelledby="contact-heading"
      className="bg-[#ECE6DA] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal className="pb-12 border-b border-[#252B2B]/12 max-w-2xl">
          <p className="text-xs tracking-[0.08em] text-[#A77B55] font-medium mb-4">
            Localização e contato
          </p>
          <h2
            id="contact-heading"
            className="font-serif text-[clamp(2rem,3.6vw,3.15rem)] font-normal leading-[1.12] text-[#252B2B]"
          >
            Esperamos você no centro de Santa Cruz do Sul.
          </h2>
        </Reveal>

        <div className="mt-12 lg:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Contact Details & Hours */}
          <Reveal className="lg:col-span-5 flex flex-col justify-between space-y-10">
            <dl className="divide-y divide-[#252B2B]/12 border-b border-[#252B2B]/12">
              <div className="pb-6">
                <dt className="text-xs text-[#555D5C] mb-2">Endereço</dt>
                <dd className="font-serif text-xl sm:text-[1.35rem] leading-snug text-[#252B2B]">
                  {RESTAURANT_INFO.streetAddress} — {RESTAURANT_INFO.neighborhood}{' '}
                  <br />
                  {RESTAURANT_INFO.city}, CEP {RESTAURANT_INFO.postalCode}
                </dd>
              </div>

              <div className="py-6">
                <dt className="text-xs text-[#555D5C] mb-2">Telefone / WhatsApp</dt>
                <dd>
                  <a
                    href={`tel:+${RESTAURANT_INFO.whatsappNumber}`}
                    className="inline-flex items-center gap-2 font-serif text-xl sm:text-[1.35rem] text-[#252B2B] tabular-nums transition-colors hover:text-[#176F78]"
                  >
                    <Phone className="h-4 w-4 text-[#A77B55]" strokeWidth={1.5} aria-hidden="true" />
                    <span>{RESTAURANT_INFO.phoneDisplay}</span>
                  </a>
                </dd>
              </div>

              <div className="py-6">
                <dt className="text-xs text-[#555D5C] mb-2">Instagram</dt>
                <dd>
                  <a
                    href={RESTAURANT_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-serif text-xl sm:text-[1.35rem] text-[#252B2B] transition-colors hover:text-[#176F78]"
                  >
                    <Instagram className="h-4 w-4 text-[#A77B55]" strokeWidth={1.5} aria-hidden="true" />
                    <span>{RESTAURANT_INFO.instagramHandle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#555D5C]" strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </dd>
              </div>

              <div className="py-6">
                <dt className="text-xs text-[#555D5C] mb-3">Horários de funcionamento</dt>
                <dd className="space-y-2">
                  {RESTAURANT_INFO.openingHours.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-baseline justify-between gap-4 text-sm"
                    >
                      <span className="text-[#252B2B]">{row.label}</span>
                      <span className="font-serif italic text-[#767E7C]">{row.value}</span>
                    </div>
                  ))}
                  <p className="pt-2 text-xs leading-relaxed text-[#555D5C]">
                    {RESTAURANT_INFO.hoursStatus}
                  </p>
                </dd>
              </div>
            </dl>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 bg-[#176F78] px-4 py-3 text-[13.5px] font-medium tracking-[0.01em] text-[#F3EFE6] whitespace-nowrap transition-colors duration-200 hover:bg-[#11575F]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                <span>Conversar pelo WhatsApp</span>
              </a>

              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 border border-[#252B2B]/30 px-4 py-3 text-[13.5px] font-medium text-[#252B2B] whitespace-nowrap transition-colors duration-200 hover:border-[#176F78] hover:text-[#176F78]"
              >
                <MapPin className="h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                <span>Abrir rota no Google Maps</span>
              </a>
            </div>
          </Reveal>

          {/* Integrated Google Map */}
          <Reveal delay={0.08} className="lg:col-span-7 flex flex-col">
            <div className="relative h-[380px] sm:h-[460px] lg:h-full lg:min-h-[500px] w-full overflow-hidden border border-[#252B2B]/15 bg-[#E2DBCD]">
              <iframe
                title={`Mapa de localização — ${RESTAURANT_INFO.name}`}
                src={embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0 grayscale-[28%] contrast-[0.96] sepia-[10%]"
                allowFullScreen
              />
            </div>
            <p className="mt-2.5 text-xs italic font-serif text-[#555D5C]">
              {RESTAURANT_INFO.fullAddress}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
