import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import heroImage from "../assets/hero-boutique.jpg";
import aboutImage from "../assets/about-clothes.jpg";
import findImage from "../assets/find-piece.jpg";
import gallery1 from "../assets/images/achado_vestido_azul_1787097125554.jpg";
import gallery2 from "../assets/images/achado_vestido_preto_1787097143569.jpg";
import gallery3 from "../assets/images/achado_abajur_duplo_1787097158737.jpg";
import gallery4 from "../assets/images/achado_vestido_trico_1787097174211.jpg";
import gallery5 from "../assets/images/achado_loucas_vintage_1787097188348.jpg";
import gallery6 from "../assets/images/achado_decor_dourado_1787097201627.jpg";
import gallery7 from "../assets/images/achado_bolsa_dourada_1787097216777.jpg";
import gallery8 from "../assets/images/achado_vestido_marrom_1787097229183.jpg";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Sisi Brechó — Moda que ganha novas histórias" },
      {
        name: "description",
        content:
          "Sisi Brechó: peças selecionadas com história, estilo e cuidado. Visite nossa loja em Campo Largo - PR ou fale conosco pelo WhatsApp.",
      },
      { property: "og:title", content: "Sisi Brechó — Moda que ganha novas histórias" },
      {
        property: "og:description",
        content:
          "Sisi Brechó: peças selecionadas com história, estilo e cuidado. Visite nossa loja em Campo Largo - PR ou fale conosco pelo WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

const WHATSAPP_NUMBER = "5541992317289";
const WHATSAPP_DISPLAY = "(41) 99231-7289";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;
const INSTAGRAM_LINK = "https://instagram.com/sisi_brecho_";
const MAPS_LINK = "https://maps.app.goo.gl/PPPpan95twrdgU2d8";

function useRevealOnScroll() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.447-.521.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.521.074-.794.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069ZM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z" />
    </svg>
  );
}

function MapPinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function ClockIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function SectionHeading({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`font-display text-3xl leading-tight tracking-wide text-foreground sm:text-4xl md:text-5xl ${className}`}
    >
      {children}
    </h2>
  );
}

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, visible } = useRevealOnScroll();

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${className}`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function WhatsAppButton({
  id,
  href,
  children,
  variant = "primary",
  className = "",
}: {
  id?: string;
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline";
  className?: string;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2";
  const styles =
    variant === "primary"
      ? "bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-lg hover:-translate-y-0.5"
      : "border border-foreground/20 bg-transparent text-foreground hover:bg-foreground/5";

  return (
    <a
      id={id}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${styles} ${className}`}
    >
      <WhatsAppIcon className="h-4 w-4" />
      {children}
    </a>
  );
}

function SocialIcon({
  id,
  href,
  icon: Icon,
  label,
}: {
  id?: string;
  href: string;
  icon: typeof WhatsAppIcon;
  label: string;
}) {
  return (
    <a
      id={id}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-foreground/15 text-foreground/70 transition-all duration-300 hover:border-foreground/30 hover:text-foreground hover:bg-foreground/5"
    >
      <Icon className="h-5 w-5" />
    </a>
  );
}

function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[92vh] flex-col items-center justify-center overflow-hidden bg-cream px-4 py-16 sm:min-h-screen"
    >
      <div className="absolute inset-0 z-0 opacity-40">
        <img
          src={heroImage}
          alt="Interior elegante do Sisi Brechó com araras de roupas selecionadas"
          className="h-full w-full object-cover"
          width={1200}
          height={1600}
          fetchPriority="high"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cream/60 via-cream/40 to-cream/90" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center text-center">
        <h1
          id="hero-title"
          className="animate-fade-in-up font-display text-5xl font-semibold tracking-wide text-foreground sm:text-6xl md:text-7xl lg:text-8xl"
          style={{ animationDelay: "150ms" }}
        >
          Sisi Brechó
        </h1>
        <div
          className="animate-fade-in-up mt-6 h-px w-16 bg-caramel"
          style={{ animationDelay: "200ms" }}
        />
        <p
          className="animate-fade-in-up mt-6 font-display text-xl italic text-foreground/80 sm:text-2xl md:text-3xl"
          style={{ animationDelay: "300ms" }}
        >
          Estilo que conta histórias.
        </p>
        <div className="animate-fade-in-up mt-10" style={{ animationDelay: "500ms" }}>
          <WhatsAppButton id="btn-hero-whatsapp" href={WHATSAPP_LINK}>
            Fale conosco no WhatsApp
          </WhatsAppButton>
        </div>
      </div>

      <div className="absolute bottom-6 left-0 right-0 z-10 flex justify-center">
        <a
          id="btn-hero-scroll-down"
          href="#sobre"
          aria-label="Rolar para baixo"
          className="flex h-10 w-6 items-start justify-center rounded-full border border-foreground/20 p-1 transition-colors hover:border-foreground/40"
        >
          <span className="block h-2 w-1.5 animate-bounce rounded-full bg-foreground/50" />
        </a>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="sobre" className="bg-background px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <Reveal className="order-2 md:order-1">
            <div className="overflow-hidden rounded-2xl">
              <img
                src={aboutImage}
                alt="Roupas delicadas selecionadas no Sisi Brechó"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
                width={1200}
                height={900}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
          </Reveal>

          <div className="order-1 md:order-2">
            <Reveal>
              <span className="text-xs font-medium uppercase tracking-[0.25em] text-caramel">
                Sobre a Sisi
              </span>
            </Reveal>
            <Reveal delay={100}>
              <SectionHeading className="mt-4">
                Mais do que um brechó, um lugar para encontrar peças especiais.
              </SectionHeading>
            </Reveal>
            <Reveal delay={200}>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                <p>
                  A Sisi Brechó reúne peças selecionadas para todos que gostam de se vestir bem,
                  encontrar boas oportunidades e dar novas histórias à moda.
                </p>
                <p>Aqui, cada peça pode encontrar uma nova dona e ganhar um novo momento.</p>
              </div>
            </Reveal>
            <Reveal delay={300}>
              <div className="mt-8">
                <a
                  id="btn-whatsapp-sobre"
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-foreground underline-offset-4 transition-all hover:text-caramel hover:underline"
                >
                  Fale conosco pelo WhatsApp
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function FindPiece() {
  return (
    <section id="encontre-sua-peca" className="bg-cream px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <Reveal>
              <span className="text-xs font-medium uppercase tracking-[0.25em] text-caramel">
                Encontre sua próxima peça
              </span>
            </Reveal>
            <Reveal delay={100}>
              <SectionHeading className="mt-4">Garimpe. Encontre. Apaixone-se.</SectionHeading>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
                Novas peças, estilos e oportunidades esperando por você. Cada visita à Sisi Brechó é
                uma nova chance de encontrar aquela peça especial que combina com a sua história.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <div className="mt-8">
                <WhatsAppButton id="btn-whatsapp-find" href={WHATSAPP_LINK} variant="outline">
                  Falar pelo WhatsApp
                </WhatsAppButton>
              </div>
            </Reveal>
          </div>

          <Reveal className="md:delay-150">
            <div className="overflow-hidden rounded-2xl">
              <img
                src={findImage}
                alt="Seleção elegante de peças e acessórios no Sisi Brechó"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
                width={1200}
                height={900}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const GALLERY_ITEMS = [
  { src: gallery1, alt: "Vestido azul claro com bordados e mangas bufantes" },
  { src: gallery2, alt: "Vestido de veludo preto com punhos em pele" },
  { src: gallery3, alt: "Abajur duplo com cúpulas pretas e base cromada" },
  { src: gallery4, alt: "Vestido longo de tricô estampado com gola alta" },
  { src: gallery5, alt: "Aparelho de jantar e louças vintage em cristaleira" },
  { src: gallery6, alt: "Esculturas decorativas douradas e prato abacaxi Sisi Brechó" },
  { src: gallery7, alt: "Bolsa feminina metalizada dourada" },
  { src: gallery8, alt: "Vestido longo marrom com decote bordado" },
];

function Gallery() {
  return (
    <section id="galeria" className="bg-background px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <Reveal>
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-caramel">
              Peças especiais
            </span>
          </Reveal>
          <Reveal delay={100}>
            <SectionHeading className="mt-4">Alguns dos nossos achados</SectionHeading>
          </Reveal>
          <Reveal delay={200}>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Cada peça tem uma história. Veja alguns exemplos do que você pode encontrar por aqui.
            </p>
          </Reveal>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {GALLERY_ITEMS.map((item, i) => (
            <Reveal key={i} delay={i * 75}>
              <div className="group overflow-hidden rounded-2xl bg-cream shadow-xs">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  width={600}
                  height={800}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Instagram() {
  return (
    <section id="instagram" className="bg-background px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <InstagramIcon className="mx-auto h-8 w-8 text-caramel" />
        </Reveal>
        <Reveal delay={100}>
          <SectionHeading className="mt-5">Acompanhe nossas novidades</SectionHeading>
        </Reveal>
        <Reveal delay={200}>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Veja as peças disponíveis, novidades e inspirações diretamente no nosso Instagram.
          </p>
        </Reveal>
        <Reveal delay={300}>
          <div className="mt-8 flex flex-col items-center gap-4">
            <a
              id="btn-instagram"
              href={INSTAGRAM_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-foreground/20 bg-transparent px-7 py-3.5 text-sm font-medium tracking-wide text-foreground transition-all duration-300 hover:border-foreground/40 hover:bg-foreground/5"
            >
              <InstagramIcon className="h-4 w-4" />
              Seguir no Instagram
            </a>
            <span className="text-sm font-medium text-muted-foreground">@sisi_brecho_</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Visit() {
  return (
    <section id="visite-a-loja" className="bg-cream px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="overflow-hidden rounded-3xl bg-card shadow-xl shadow-foreground/5">
          <div className="grid md:grid-cols-2">
            <div className="bg-brown px-8 py-14 text-cream sm:px-12 sm:py-20">
              <Reveal>
                <span className="text-xs font-medium uppercase tracking-[0.25em] text-caramel">
                  Visite a loja
                </span>
              </Reveal>
              <Reveal delay={100}>
                <h2 className="mt-4 font-display text-3xl leading-tight tracking-wide text-cream sm:text-4xl md:text-5xl">
                  Venha nos visitar
                </h2>
              </Reveal>
              <Reveal delay={200}>
                <p className="mt-5 text-base leading-relaxed text-cream/80 sm:text-lg">
                  Escolha seu próximo achado pessoalmente e venha conhecer o Sisi Brechó.
                </p>
              </Reveal>
              <Reveal delay={300}>
                <div className="mt-8 space-y-4">
                  <div className="flex items-start gap-3 text-cream/90">
                    <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-caramel" />
                    <span className="text-sm leading-relaxed sm:text-base">
                      Rua Alcebiades Afonso Guimarães, 18. Campo Largo - PR
                    </span>
                  </div>
                  <div className="flex items-start gap-3 text-cream/90">
                    <ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-caramel" />
                    <span className="text-sm leading-relaxed sm:text-base">Das 10h às 17h</span>
                  </div>
                  <div className="flex items-start gap-3 text-cream/90">
                    <PhoneIcon className="mt-0.5 h-5 w-5 shrink-0 text-caramel" />
                    <span className="text-sm leading-relaxed sm:text-base">
                      WhatsApp: {WHATSAPP_DISPLAY}
                    </span>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={400}>
                <div className="mt-10">
                  <a
                    id="btn-como-chegar"
                    href={MAPS_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-cream px-7 py-3.5 text-sm font-medium tracking-wide text-brown transition-all duration-300 hover:bg-cream/90 hover:shadow-lg"
                  >
                    <MapPinIcon className="h-4 w-4" />
                    Como chegar
                  </a>
                </div>
              </Reveal>
            </div>

            <Reveal className="relative min-h-[320px] md:min-h-full">
              <iframe
                title="Localização do Sisi Brechó"
                src="https://maps.google.com/maps?q=Rua+Alcebiades+Afonso+Guimaraes,+18,+Campo+Largo+-+PR&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="rodape" className="bg-background px-4 py-16">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="font-display text-2xl font-medium uppercase tracking-[0.15em] text-foreground">
          Sisi Brechó
        </h2>
        <p className="mt-3 font-display text-lg italic text-muted-foreground">
          Estilo que conta histórias.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <SocialIcon
            id="btn-footer-whatsapp"
            href={WHATSAPP_LINK}
            icon={WhatsAppIcon}
            label="Fale pelo WhatsApp"
          />
          <SocialIcon
            id="btn-footer-instagram"
            href={INSTAGRAM_LINK}
            icon={InstagramIcon}
            label="Siga no Instagram"
          />
          <SocialIcon
            id="btn-footer-maps"
            href={MAPS_LINK}
            icon={MapPinIcon}
            label="Veja no Google Maps"
          />
        </div>

        <div className="mt-10 h-px w-24 bg-border mx-auto" />
        <p className="mt-8 text-xs text-muted-foreground">
          © Sisi Brechó — Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <main id="app-container" className="min-h-screen bg-background">
      <Hero />
      <About />
      <FindPiece />
      <Gallery />
      <Instagram />
      <Visit />
      <Footer />
    </main>
  );
}
