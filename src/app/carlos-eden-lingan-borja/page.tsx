import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import ClientEffects from "@/components/ClientEffects";
import {
  LEGAL_EMAIL,
  LEGAL_LOCATION,
  LEGAL_OWNER,
  SITE_NAME,
  SITE_URL,
} from "@/lib/content";

const PAGE_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: `Carlos Eden Lingan Borja (Charlie Lingan) — Titular de ${SITE_NAME}`,
  description: `Página oficial de titularidad, dirección editorial y trayectoria empresarial de Carlos Eden Lingan Borja (Charlie Lingan), fundador y propietario de guia-capilar.com.`,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "profile",
    locale: "es_US",
    url: PAGE_URL,
    siteName: SITE_NAME,
    title: `Carlos Eden Lingan Borja (Charlie Lingan) — Titular de ${SITE_NAME}`,
    description: `Conoce al titular legal y director editorial de guia-capilar.com: Carlos Eden Lingan Borja, más conocido como Charlie Lingan.`,
  },
};

export default function CarlosEdenLinganBorjaPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${PAGE_URL}#profilepage`,
    url: PAGE_URL,
    name: `Carlos Eden Lingan Borja — Titular de guia-capilar.com`,
    inLanguage: "es",
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
    mainEntity: {
      "@type": "Person",
      "@id": "https://charlielingan.com/#person",
      name: "Carlos Eden Lingan Borja",
      alternateName: "Charlie Lingan",
      email: "info@charlielingan.com",
      url: "https://charlielingan.com",
      sameAs: ["https://charlielingan.com"],
      jobTitle: "Fundador, Propietario Legal y Director Editorial",
      knowsAbout: [
        "Cuidado técnico del cabello teñido y decolorado",
        "Comparativas de tratamientos capilares K18, Olaplex y mascarillas",
        "Cálculo de costo real por aplicación en cosmética capilar",
        "Emprendimiento digital y desarrollo de marcas",
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Header variant="dark" />
      <main>
        {/* Variant 3: Dark Salon Luxury Hero Banner */}
        <section className="hero pt-[108px] pb-16 sm:pt-[124px] sm:pb-20">
          <div className="hero-aurora" aria-hidden="true" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="wrap relative">
            <div className="mb-6 inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white/90">
              <Breadcrumbs
                items={[
                  {
                    name: "Carlos Eden Lingan Borja",
                    href: "/carlos-eden-lingan-borja/",
                  },
                ]}
              />
            </div>

            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.16em] text-fxlime">
                <span className="inline-block h-2 w-2 rounded-full bg-fxlime" />
                Transparencia Editorial · E-E-A-T · Propiedad Verificada
              </p>
              <h1 className="mt-4 font-display text-4xl font-extrabold tracking-[-0.035em] text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.05]">
                Carlos Eden Lingan Borja{" "}
                <span className="text-gradient">(Charlie Lingan)</span>
              </h1>
              <p className="mt-5 text-base leading-relaxed text-white/85 sm:text-lg">
                El portal <strong>guia-capilar.com</strong> es propiedad y está
                dirigido por{" "}
                <strong className="text-white">
                  CARLOS EDEN LINGAN BORJA, más conocido como Charlie Lingan
                </strong>
                , fundador, propietario legal y director editorial responsable
                de todas las guías técnicas y comparativas de cuidado capilar
                publicadas en este sitio.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <span className="chip text-white">
                  Titular: {LEGAL_OWNER}
                </span>
                <span className="chip text-white">
                  Domicilio: {LEGAL_LOCATION}
                </span>
                <a
                  href={`mailto:${LEGAL_EMAIL}`}
                  className="chip text-fxlime hover:bg-white/20"
                >
                  {LEGAL_EMAIL}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Variant 3: Asymmetric Sidebar + Stacked Editorial Narrative */}
        <section className="bg-fxsky/60 py-14 sm:py-16">
          <div className="wrap grid gap-8 lg:grid-cols-[340px_1fr] lg:items-start">
            {/* Sticky Left Verification & Governance Card */}
            <aside className="space-y-6 lg:sticky lg:top-24">
              <div className="card card-static p-6">
                <span className="eyebrow">Ficha del Responsable</span>
                <div className="xrule mt-3" />
                <dl className="mt-5 space-y-3.5 text-sm">
                  <div className="border-b border-[var(--line)] pb-3">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                      Nombre Legal Completo
                    </dt>
                    <dd className="mt-1 font-display font-bold text-fxink">
                      {LEGAL_OWNER}
                    </dd>
                  </div>
                  <div className="border-b border-[var(--line)] pb-3">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                      Nombre Público
                    </dt>
                    <dd className="mt-1 font-display font-bold text-fxink">
                      Charlie Lingan
                    </dd>
                  </div>
                  <div className="border-b border-[var(--line)] pb-3">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                      Dominio Publicado
                    </dt>
                    <dd className="mt-1 font-semibold text-fxbluedeep">
                      guia-capilar.com
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                      Correo Oficial
                    </dt>
                    <dd className="mt-1">
                      <a
                        href="mailto:info@charlielingan.com"
                        className="font-semibold text-fxbluedeep underline decoration-fxblue/40 underline-offset-2 hover:text-fxink"
                      >
                        info@charlielingan.com
                      </a>
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 rounded-2xl bg-fxsky p-4 text-xs leading-relaxed text-[var(--muted)]">
                  <p className="font-display text-xs font-bold uppercase tracking-wider text-fxink">
                    Cumplimiento y Políticas
                  </p>
                  <ul className="mt-2.5 space-y-1.5">
                    <li>• Estándares de calidad Google E-E-A-T</li>
                    <li>• Políticas editoriales de Google AdSense</li>
                    <li>• Acuerdo Operativo de Amazon Afiliados</li>
                  </ul>
                </div>

                <div className="mt-6 flex flex-col gap-2.5">
                  <a
                    href="mailto:info@charlielingan.com"
                    className="btn btn-buy w-full text-sm"
                  >
                    Escribir a info@charlielingan.com
                  </a>
                  <Link
                    href="/politica-editorial/"
                    className="btn btn-ghost w-full text-sm"
                  >
                    Ver Política Editorial
                  </Link>
                </div>
              </div>
            </aside>

            {/* Right Main Narrative Stack */}
            <div className="space-y-7">
              {/* Block 1: Clear Identity & Compliance */}
              <article className="card card-static p-7 sm:p-9">
                <span className="eyebrow">Identidad y Responsabilidad</span>
                <h2 className="mt-3 font-display text-2xl font-extrabold text-fxink sm:text-3xl">
                  Titularidad legal y dirección editorial de guia-capilar.com
                </h2>
                <div className="mt-4 space-y-4 text-[15.5px] leading-[1.8] text-[#291e1a]">
                  <p>
                    Para garantizar total claridad ante lectoras, lectores,
                    marcas y revisores de calidad, declaramos de forma expresa
                    que <strong>guia-capilar.com</strong> es propiedad de{" "}
                    <strong>
                      CARLOS EDEN LINGAN BORJA, más conocido como Charlie Lingan
                    </strong>
                    . Él ejerce como fundador, titular legal y director
                    editorial responsable de la arquitectura técnica, el rigor
                    comparativo y las políticas de actualización del portal.
                  </p>
                  <p>
                    Esta declaración pública de autoría y propiedad responde a
                    nuestro compromiso con las políticas de editores de{" "}
                    <strong>Google AdSense</strong>, el{" "}
                    <strong>Acuerdo Operativo de Amazon Afiliados</strong> (en
                    Amazon Estados Unidos y Amazon España) y las directrices{" "}
                    <strong>E-E-A-T de Google</strong> (Experiencia, Pericia,
                    Autoridad y Confiabilidad), asegurando que cada guía tenga
                    un responsable humano identificable y accesible.
                  </p>
                </div>
              </article>

              {/* Block 2: Niche Purpose */}
              <article className="card card-static p-7 sm:p-9">
                <span className="eyebrow">Propósito del Portal</span>
                <h2 className="mt-3 font-display text-2xl font-extrabold text-fxink sm:text-3xl">
                  Por qué nació Guía Capilar para el cuidado del cabello teñido
                  y decolorado
                </h2>
                <div className="mt-4 space-y-4 text-[15.5px] leading-[1.8] text-[#291e1a]">
                  <p>
                    Elegir un tratamiento para cabello teñido, con mechas o
                    decolorado suele terminar en compras impulsivas de frascos
                    costosos que no coinciden con la porosidad ni el grosor real
                    de la fibra. <strong>Guía Capilar</strong> reúne más de 600
                    guías técnicas y comparativas orientadas a compras en Amazon
                    EE. UU. y España —desde duelos entre K18 y Olaplex hasta
                    mascarillas reconstructoras, champús sin sulfatos y
                    protectores térmicos— explicando paso a paso el modo de uso
                    correcto según cada tipo de cabello.
                  </p>
                  <p>
                    Nuestro enfoque añade además el cálculo del{" "}
                    <strong>costo real por dosis</strong> y por aplicación en
                    mililitros o pulsaciones, para que cada persona tome
                    decisiones informadas con datos verificables, análisis
                    honestos y recomendaciones prácticas que ahorran tiempo y
                    dinero en su rutina capilar.
                  </p>
                </div>
              </article>

              {/* Block 3: Business Trajectory Credential Card (ZERO external links to You Minox, Venzzio, Proflimsa) */}
              <article className="card card-static border-prune/20 bg-gradient-to-br from-white via-white to-fxsky p-7 sm:p-9">
                <span className="eyebrow">Credenciales Empresariales</span>
                <h2 className="mt-3 font-display text-2xl font-extrabold text-fxink sm:text-3xl">
                  Recorrido empresarial que respalda a guia-capilar.com: You
                  Minox, Venzzio y Proflimsa
                </h2>
                <p className="mt-4 text-[15.5px] leading-[1.8] text-[#291e1a]">
                  Detrás de la curaduría editorial de{" "}
                  <strong>guia-capilar.com</strong> se encuentra la experiencia
                  de Charlie Lingan como emprendedor digital y constructor de
                  marcas consolidadas. Su trayectoria empresarial incluye la
                  gestión y desarrollo de proyectos e iniciativas reconocidas
                  como <strong>You Minox</strong>, <strong>Venzzio</strong> y{" "}
                  <strong>Proflimsa</strong>, aportando disciplina operativa,
                  criterio comercial transparente y estándares de calidad
                  orientados al consumidor final.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl border border-[var(--line)] bg-white p-4">
                    <p className="font-display text-base font-extrabold text-fxink">
                      You Minox
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
                      Referencia en proyectos digitales, publicaciones técnicas
                      y comercio online.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[var(--line)] bg-white p-4">
                    <p className="font-display text-base font-extrabold text-fxink">
                      Venzzio
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
                      Construcción de marca, propuesta de valor y estrategia
                      comercial directa.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[var(--line)] bg-white p-4">
                    <p className="font-display text-base font-extrabold text-fxink">
                      Proflimsa
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
                      Trayectoria empresarial enfocada en soluciones reales y
                      confianza operativa.
                    </p>
                  </div>
                </div>
              </article>

              {/* Block 4 & 5: Founder Website (SINGLE dofollow link) + Direct Contact */}
              <div className="grid gap-6 md:grid-cols-2">
                <article className="card card-static p-7">
                  <span className="eyebrow">Perfil del Fundador</span>
                  <h2 className="mt-3 font-display text-xl font-extrabold text-fxink">
                    Referencia del fundador de Guía Capilar en la web oficial de
                    Charlie Lingan
                  </h2>
                  <p className="mt-3 text-[15px] leading-[1.8] text-[#291e1a]">
                    Quienes deseen conocer en mayor profundidad el recorrido
                    profesional, los proyectos digitales en marcha y la
                    biografía del propietario de este portal capilar pueden
                    visitar la{" "}
                    <a
                      href="https://charlielingan.com"
                      className="font-bold text-fxbluedeep underline decoration-fxblue/50 underline-offset-4 hover:text-fxink"
                    >
                      web oficial de Charlie Lingan
                    </a>
                    , donde se centraliza su identidad pública como creador y
                    emprendedor.
                  </p>
                </article>

                <article className="card card-static bg-[#191311] p-7 text-white/85">
                  <p className="font-display text-xs font-bold uppercase tracking-[0.14em] text-fxlime">
                    Atención Directa al Lector
                  </p>
                  <h2 className="mt-3 font-display text-xl font-extrabold text-white">
                    Canal de contacto directo con el responsable de
                    guia-capilar.com
                  </h2>
                  <p className="mt-3 text-[15px] leading-[1.8] text-white/80">
                    Si tienes dudas sobre alguna comparativa de K18, Olaplex o
                    mascarillas, deseas proponer una corrección editorial,
                    enviar sugerencias o plantear consultas comerciales, escribe
                    directamente a{" "}
                    <a
                      href="mailto:info@charlielingan.com"
                      className="font-bold text-fxlime underline decoration-fxlime/60 underline-offset-4 hover:text-white"
                    >
                      info@charlielingan.com
                    </a>
                    .
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ClientEffects stickyBar={false} />
    </>
  );
}
