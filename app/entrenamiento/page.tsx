import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import {
  ArrowRight,
  CheckCircle2,
  Calendar,
  Clock,
  Video,
  ShieldCheck,
  AlertTriangle,
  Laptop,
  Languages,
} from 'lucide-react';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import CountdownTimer from '@/components/countdown-timer';
import { UNITS_ES } from '@/lib/ui-text-es';
import Reveal from '@/components/reveal';
import IlluminatedHeading from '@/components/illuminated-heading';
import TrainingRegistration from '@/components/training-registration';
import PrivateCheckoutLink from '@/components/private-checkout-link';
import PromoVideo from '@/components/promo-video';
import CertificateSection from '@/components/certificate-section';
import WhatYouGet from '@/components/what-you-get';
import {
  DAY_1,
  DAY_2,
  AUDIENCE,
  OBJECTIONS,
  CURRICULUM_KICKER,
  LANGUAGE,
  EARNINGS,
  BENEFITS,
} from '@/lib/training-content.mjs';
import {
  DAY_1_SHORT,
  DAY_2_SHORT,
  DAY_1_DISPLAY,
  DAY_2_DISPLAY,
  DAY_1_TIME,
  DAY_2_TIME,
  PRICE,
  PRIVATE_PRICE,
  PRIVATE_CHECKOUT_URL,
  TRAINING_TIMESTAMP,
  GROUP_PAUSED,
  RECORDED_PRICE,
  RECORDED_CHECKOUT_URL,
  REFUND_POLICY_ES,
} from '@/lib/training-config.mjs';

type DayContent = { title: string; intro: string; items: string[] };
type EarningStep = {
  value: string;
  label: string;
  op: string | null;
  highlight?: boolean;
};
type Objection = { q: string; a: string };

const TITLE = 'Entrenamiento de Despacho en Español | DMG Agency Core';
// DAY_2_DISPLAY lleva el año ("domingo, 13 de diciembre de 2026"), así el texto sigue bien si una clase cae en otro año.
const DESCRIPTION = GROUP_PAUSED
  ? `Aprende despacho de camiones desde cero: entrenamiento uno a uno con Cora ($${PRIVATE_PRICE}) o curso grabado ($${RECORDED_PRICE}). Sin camión, sin CDL y sin experiencia.`
  : `Entrenamiento en vivo de 2 días para aprender despacho de camiones desde cero. ${DAY_1_SHORT} y ${DAY_2_DISPLAY}. $${PRICE} USD.`;

export const metadata: Metadata = {
  metadataBase: new URL('https://entrenamiento.dmgagencycore.com'),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: '/',
    siteName: 'DMG Agency Core',
    images: [{ url: '/images/hero-truck.jpg', width: 2400, height: 1600 }],
    locale: 'es_US',
    type: 'website',
  },
  // Sin este bloque la página hereda las etiquetas twitter: del webinar (app/layout.tsx).
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/images/hero-truck.jpg'],
  },
};

// GHL Media → Dispatch Training (web copy, 720x1280, 10 MB).
const PROMO_VIDEO =
  'https://files.leadconnectorhq.com/file/6af4f7b7421749dec7d6e619/dmg-promo-es.mp4';

const CTA_CLASS =
  'btn-glow w-full sm:w-auto inline-flex items-center justify-center whitespace-nowrap bg-brand-red hover:bg-brand-red-hover text-white font-bold py-4 px-6 sm:px-10 rounded-full max-[359px]:text-sm text-base sm:text-lg';

// Se muestra con GROUP_PAUSED. Datos de la tarjeta del curso en la tienda.
const RECORDED_INCLUDED = [
  '2 lecciones en video, alrededor de 1 hora y 15 minutos en total',
  'Subtítulos en español en cada video',
  'Míralo en tu teléfono o computadora',
  '60 días de acceso',
];

const INCLUDED = [
  'Dos días completos de entrenamiento en vivo',
  'Preguntas y respuestas en vivo los dos días',
  'Todo el material en español',
  'Plantillas y guiones que puedes usar de inmediato',
  'Certificado de finalización',
  'Acceso de 30 días a la grabación de la clase',
  'Invitación a nuestra comunidad privada para apoyo continuo',
];

// Tarjeta uno a uno. Texto aprobado por Cora el 2026-11-11. La línea de la
// grabación se agregó el 2026-11-18, cuando el curso en español quedó listo.
const PRIVATE_INCLUDED = [
  GROUP_PAUSED ? 'Todas las guías, herramientas y plantillas de la lista de arriba' : 'Todo lo de la clase en grupo',
  'Respuestas a tus propias preguntas',
  'Acceso de 30 días a la grabación de la clase',
  'Invitación a nuestra comunidad privada para apoyo continuo',
];

// One price card. The group class and the one-on-one share this shell so the
// two read as a choice; the button and the line under it come in as children.
function PriceCard({
  title,
  subtitle,
  price,
  priceNote,
  items,
  children,
}: {
  title: string;
  subtitle: string;
  price: string;
  priceNote: string;
  items: string[];
  children: ReactNode;
}) {
  return (
    // On desktop each card spans the parent's 4 rows as a subgrid, so the
    // title block, price, list and button sit at the same height in both
    // cards even when one title wraps. On phones it is a plain column.
    <div className="flex flex-col md:grid md:grid-rows-subgrid md:row-span-4 md:gap-y-0 bg-white/[0.04] backdrop-blur-sm border border-white/10 rounded-3xl p-8 md:p-10 text-center">
      <div>
        <h3 className="font-heading text-2xl md:text-3xl font-black uppercase text-white leading-tight">
          {title}
        </h3>
        <p className="text-gray-300 mt-3 leading-relaxed">{subtitle}</p>
      </div>
      <div className="mt-8">
        <p className="font-heading text-6xl md:text-7xl font-black text-brand-red leading-none">
          ${price}
        </p>
        <p className="text-sm font-bold uppercase tracking-widest text-gray-400 mt-3 mb-8">
          {priceNote}
        </p>
      </div>
      <ul className="space-y-4 text-left max-w-sm w-full mx-auto mb-10">
        {items.map((i) => (
          <li key={i} className="flex items-start">
            <CheckCircle2 className="w-5 h-5 text-brand-red mr-3 shrink-0 mt-0.5" />
            <span className="text-gray-200 leading-relaxed">{i}</span>
          </li>
        ))}
      </ul>
      <div className="mt-auto">{children}</div>
    </div>
  );
}


function Day({
  day,
  label,
  time,
}: {
  day: DayContent;
  label: string;
  time: string;
}) {
  return (
    <div className="bg-white rounded-3xl border border-gray-200 shadow-xl p-8 md:p-10 h-full flex flex-col">
      {/* The time sits beside the day label because the two days start at
          different hours. Putting it only in the details grid lower down
          would let someone plan around the wrong one. */}
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-3">
        <p className="text-brand-red font-bold text-sm uppercase tracking-widest">
          {label}
        </p>
        <span className="text-xs font-bold uppercase tracking-widest text-gray-400">
          {time}
        </span>
      </div>

      <h3 className="font-heading text-2xl md:text-3xl font-black uppercase text-brand-navy leading-tight mb-3">
        {day.title}
      </h3>
      <p className="text-gray-600 mb-8 leading-relaxed">{day.intro}</p>

      <ul className="space-y-4 mt-auto">
        {day.items.map((item) => (
          <li key={item} className="flex items-start">
            <CheckCircle2 className="w-5 h-5 text-brand-red mr-3 shrink-0 mt-0.5" />
            <span className="text-brand-navy font-medium leading-snug">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function TrainingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* HERO — dusk landscape treatment, see .hero-dusk in globals.css */}
      <section className="hero-dusk relative text-white overflow-hidden">
        <SiteHeader
          ctaLabel={GROUP_PAUSED ? 'Ver mis opciones' : 'Reservar mi lugar'}
          ctaHref={GROUP_PAUSED ? '/entrenamiento#opciones' : '/entrenamiento#registro'}
        />

        <div className="absolute inset-0 z-0">
          <div className="hero-dusk-sky" />
          <Image
            src="/images/hero-truck.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            quality={85}
            className="hero-dusk-terrain object-cover object-[40%_bottom] opacity-[0.55]"
          />
          <div className="hero-dusk-horizon" />
          <div className="hero-dusk-vignette" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-24 md:pt-40 md:pb-32 lg:pt-44 lg:pb-40 flex flex-col items-center text-center">
          <div className="inline-block bg-brand-red/10 border border-brand-red text-brand-red px-4 py-1.5 rounded-full text-sm font-bold tracking-wider mb-6">
            {GROUP_PAUSED ? 'UNO A UNO · CURSO GRABADO · EN ESPAÑOL' : 'EN VIVO · 2 DÍAS · EN ESPAÑOL'}
          </div>

          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight max-w-4xl leading-tight mb-6">
            Aprende a despachar camiones{' '}
            <span className="text-brand-red">desde cero</span>
          </h1>

          <p className="font-heading text-lg md:text-xl text-white/90 mb-4 tracking-wide">
            Sin camión. Sin CDL. Sin experiencia previa.
          </p>

          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mb-10 leading-relaxed">
            {GROUP_PAUSED
              ? 'Aprende cómo encontrar cargas, negociar tarifas, cobrar a tiempo y construir tu propia cartera de clientes.'
              : 'Dos días en vivo para aprender cómo encontrar cargas, negociar tarifas, cobrar a tiempo y construir tu propia cartera de clientes.'}
          </p>

          {/* Video promocional de Cora (aprobado el 11 de nov. de 2026). Archivos
              y script de edición: docs/cora-resources/promo-videos-2026-11/. */}
          {!GROUP_PAUSED && (
            <>
              <PromoVideo
                src={PROMO_VIDEO}
                poster="/images/promo-es-poster.jpg"
                label="Cora Matzek explica la capacitación de despacho de 2 días"
                cta="Mira el video de 1 min"
                language="es"
              />

              <CountdownTimer
                target={TRAINING_TIMESTAMP}
                label="El entrenamiento empieza en"
                units={UNITS_ES}
                liveText="El entrenamiento está en vivo ahora"
              />
            </>
          )}

          <a
            href={GROUP_PAUSED ? '#opciones' : '#registro'}
            className={CTA_CLASS}
          >
            {GROUP_PAUSED ? 'VER MIS OPCIONES' : `RESERVAR MI LUGAR — $${PRICE}`}
            <ArrowRight className="ml-2 w-5 h-5" />
          </a>
          <p className="mt-4 text-sm text-gray-400 font-medium">
            {GROUP_PAUSED
              ? 'Las clases en grupo están en pausa por ahora. El uno a uno y el curso grabado están abiertos.'
              : `${DAY_1_SHORT} y ${DAY_2_SHORT} · cupo limitado`}
          </p>
          <p className="mt-2 text-sm text-gray-400 font-medium">
            ¿Prefieres uno a uno?{' '}
            <a
              href="#opciones"
              className="text-white underline underline-offset-4 decoration-brand-red hover:text-brand-red"
            >
              Ver entrenamiento privado
            </a>
          </p>
        </div>
      </section>

      {/* THE MATHS — Cora's framing. Shows the mechanism rather than asserting
          an outcome, which is both more persuasive and the only defensible way
          to put an income figure on a sales page. The disclaimer travels with
          the number and is not optional. */}
      <section className="bg-brand-navy border-t border-white/10 py-16 md:py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <p className="font-heading text-2xl md:text-3xl font-bold text-white leading-tight">
              {EARNINGS.lead}
            </p>
            <p className="font-heading text-5xl md:text-7xl font-black text-white leading-none mt-2">
              {EARNINGS.amount}{' '}
              <span className="text-brand-red text-3xl md:text-5xl align-middle">
                {EARNINGS.period}*
              </span>
            </p>
            <p className="text-gray-400 max-w-2xl mx-auto mt-6 leading-relaxed">
              {EARNINGS.sub}
            </p>
          </div>

          {/* The equation. Wraps to a column on phones rather than shrinking
              the figures to the point of illegibility. */}
          <div className="flex flex-wrap items-stretch justify-center gap-3">
            {(EARNINGS.steps as EarningStep[]).map((step) => (
              <div key={step.label} className="flex items-stretch gap-3">
                <div
                  className={`rounded-2xl px-5 py-4 text-center min-w-[9rem] flex flex-col justify-center ${
                    step.highlight
                      ? 'bg-brand-red text-white'
                      : 'bg-white/[0.06] border border-white/10 text-white'
                  }`}
                >
                  <p className="font-heading text-2xl md:text-3xl font-black leading-none">
                    {step.value}
                  </p>
                  <p
                    className={`text-[11px] leading-snug mt-2 ${
                      step.highlight ? 'text-white/85' : 'text-gray-400'
                    }`}
                  >
                    {step.label}
                  </p>
                </div>

                {step.op && (
                  <span className="self-center font-heading text-2xl font-black text-brand-red">
                    {step.op}
                  </span>
                )}
              </div>
            ))}
          </div>

          <p className="text-center text-xs text-gray-500 leading-relaxed max-w-2xl mx-auto mt-8">
            *{EARNINGS.disclaimer}
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12 max-w-4xl mx-auto">
            {(BENEFITS as string[]).map((b) => (
              <div key={b} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
                <span className="text-gray-200 font-medium leading-snug text-sm">
                  {b}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CURRICULUM — the centrepiece. Someone deciding on $197 decides here. */}
      <section className="py-20 md:py-28 bg-brand-gray">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold uppercase text-brand-navy mb-4">
              Lo que vas a aprender
            </h2>
            <div className="w-24 h-1 bg-brand-red mx-auto rounded-full mb-6" />
            <p className="font-heading text-lg md:text-xl font-bold text-brand-navy uppercase tracking-wide">
              {CURRICULUM_KICKER}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <Reveal index={0}>
              <Day
                day={DAY_1 as DayContent}
                label={GROUP_PAUSED ? 'Parte 1' : `Día 1 · ${DAY_1_SHORT}`}
                time={GROUP_PAUSED ? '' : DAY_1_TIME}
              />
            </Reveal>
            <Reveal index={1}>
              <Day
                day={DAY_2 as DayContent}
                label={GROUP_PAUSED ? 'Parte 2' : `Día 2 · ${DAY_2_SHORT}`}
                time={GROUP_PAUSED ? '' : DAY_2_TIME}
              />
            </Reveal>
          </div>

          {/* LANGUAGE — the objection that stops this audience buying more than
              price does, so it sits directly under the curriculum rather than
              among the smaller FAQ cards further down. */}
          <Reveal index={2} className="mt-8">
            <div className="bg-brand-navy rounded-3xl p-8 md:p-12 text-white shadow-2xl">
              <div className="flex items-center gap-3 mb-6 text-brand-red">
                <Languages className="w-7 h-7" />
                <span className="font-heading text-sm font-bold uppercase tracking-widest">
                  Hablemos del idioma
                </span>
              </div>

              <h3 className="font-heading text-2xl md:text-4xl font-black uppercase leading-tight mb-4">
                {LANGUAGE.heading}
              </h3>

              <p className="font-heading text-xl md:text-2xl text-brand-red font-bold mb-8">
                {LANGUAGE.lead}
              </p>

              <div className="grid md:grid-cols-3 gap-6 mb-8">
                {(LANGUAGE.body as string[]).map((para) => (
                  <p key={para} className="text-gray-300 leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>

              <p className="font-heading text-lg md:text-xl font-bold border-t border-white/10 pt-6">
                {LANGUAGE.close}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* WHO IT IS FOR + the fraud hook */}
      <section className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="flex-1">
              <h2 className="font-heading text-3xl md:text-4xl font-bold uppercase text-brand-navy mb-4">
                ¿Es para ti?
              </h2>
              <div className="w-24 h-1 bg-brand-red rounded-full mb-8" />
              <ul className="space-y-4">
                {(AUDIENCE as string[]).map((a) => (
                  <li key={a} className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-brand-red mr-3 shrink-0 mt-1" />
                    <span className="text-gray-700 font-medium leading-relaxed">{a}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex-1 w-full bg-brand-navy rounded-3xl p-8 md:p-10 text-white shadow-2xl">
              <div className="flex items-center gap-3 mb-6 text-brand-red">
                <AlertTriangle className="w-7 h-7" />
                <span className="font-heading text-sm font-bold uppercase tracking-widest">
                  Lo que nadie te cuenta
                </span>
              </div>
              <p className="font-heading text-3xl md:text-4xl font-black text-brand-red mb-4">
                $725 millones
              </p>
              <p className="text-xl font-heading leading-relaxed mb-6 text-gray-100">
                se perdieron por fraude en el transporte en 2025 — y los operadores
                nuevos son el blanco número uno.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Aprender a leer un rate confirmation y a verificar con quién estás
                tratando es parte del día 1, antes de que te cueste dinero.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CERTIFICADO — lo que el alumno se lleva, justo antes del precio.
          Texto revisado contra el flujo real del certificado el 2026-11-13. */}
      <CertificateSection
        kicker="Certificado de finalización"
        heading="Termina con un certificado a tu nombre"
        body={
          GROUP_PAUSED
            ? 'Al terminar el entrenamiento te enviamos por correo un certificado de finalización con tu nombre. Viene con el entrenamiento uno a uno.'
            : 'Al terminar el entrenamiento te enviamos por correo un certificado de finalización con tu nombre. Viene con la clase en grupo y con el uno a uno.'
        }
        points={[
          'Firmado por Cora Matzek, CEO de DMG Agency Core',
          'Con tu nombre y la fecha en que terminaste',
          'Descárgalo en PDF o agrégalo a tu perfil de LinkedIn',
          'Un enlace con el que cualquiera puede verificarlo',
        ]}
        note="El certificado reconoce que completaste un curso de capacitación de DMG Agency Core. No es una licencia ni una certificación del gobierno."
        image="/images/certificate-sample-es.jpg"
        imageAlt="Certificado de finalización de muestra de DMG Agency Core para la Capacitación de Despacho de Carga, firmado por Cora Matzek"
        caption="Certificado de muestra"
      />

      {/* TODO LO QUE RECIBES — la lista completa, justo antes del precio (Cora, 30 de dic. de 2026). */}
      <WhatYouGet
        kicker="Con el entrenamiento uno a uno"
        heading="Todo lo que recibes"
        body="Los archivos te llegan por correo después de tus sesiones, listos para usar en tu propio negocio de despacho."
        items={[
          {
            title: 'Dos sesiones privadas con Cora por Zoom',
            text: 'Cuatro horas en total, según tus propias preguntas.',
          },
          {
            title: 'Dos Guías Rápidas (PDF)',
            text: 'Lo que tienes que recordar de cada sesión, más guiones para socios de referidos, la lista del paquete del transportista y un plan de 30 días.',
          },
          {
            title: 'Kit de Crecimiento del Despachador (PDF)',
            text: 'Diez páginas para conseguir transportistas, negociar con brokers y crear socios de referidos, con guiones y un plan de seguimiento de 14 días.',
          },
          {
            title: 'Tracker del Despachador (Excel)',
            text: 'Tus transportistas, socios de referidos, cargas y brokers en un solo archivo. También funciona en Google Sheets.',
          },
          {
            title: 'Acuerdo de servicios de despacho de ejemplo (Word)',
            text: 'En español y en inglés, para adaptarlo a tu negocio. Pídele a un abogado con licencia que lo revise antes de usarlo con clientes.',
          },
          {
            title: '30 días de la grabación de la clase',
            text: 'Repasa a tu ritmo la clase completa de dos días.',
          },
          {
            title: 'Comunidad privada de Facebook',
            text: 'Haz preguntas y mantente en contacto con otros estudiantes de DMG Agency Core.',
          },
          {
            title: 'Certificado de finalización',
            text: 'Con tu nombre, listo para descargar o agregar a LinkedIn.',
          },
        ]}
        note="El curso grabado incluye solo las lecciones en video."
        covers={[
          '/images/student-guide-day1-es.jpg',
          '/images/student-guide-day2-es.jpg',
          '/images/student-toolkit-es.jpg',
        ]}
        coversAlt="Primeras páginas de las Guías Rápidas del Día 1 y del Día 2 y del Kit de Crecimiento del Despachador"
      />

      {/* PRICE — dos formas de tomar el entrenamiento. La clase en grupo tiene
          fecha; el uno a uno es el producto privado de DMG Shop y sigue
          vendiéndose entre clases. El hero enlaza aquí con #opciones. */}
      <section id="opciones" className="illuminated-bg py-24 md:py-32 bg-black scroll-mt-8">
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <h2 className="font-heading text-3xl md:text-5xl font-black uppercase text-white mb-6 leading-tight">
            <IlluminatedHeading text="Elige cómo aprender" />
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-2 md:gap-y-0">
            {!GROUP_PAUSED && (
              <PriceCard
                title="Clase en grupo"
                subtitle="Clase en vivo de 2 días por Zoom"
                price={PRICE}
                priceNote="USD · pago único"
                items={INCLUDED}
              >
                <a href="#registro" className={CTA_CLASS}>
                  RESERVAR MI LUGAR
                  <ArrowRight className="ml-2 w-5 h-5" />
                </a>
                <p className="text-sm text-gray-400 mt-4 leading-relaxed">
                  {DAY_1_SHORT} y {DAY_2_SHORT} · cupo limitado
                </p>
              </PriceCard>
            )}

            <PriceCard
              title="Uno a uno con Cora"
              subtitle="2 sesiones privadas con Cora, 4 horas en total, en los días que te convengan"
              price={PRIVATE_PRICE}
              priceNote="USD · pago único"
              items={PRIVATE_INCLUDED}
            >
              <PrivateCheckoutLink
                href={PRIVATE_CHECKOUT_URL}
                price={PRIVATE_PRICE}
                name="Private training ES"
                className={CTA_CLASS}
              >
                RESERVAR UNO A UNO
                <ArrowRight className="ml-2 w-5 h-5" />
              </PrivateCheckoutLink>
              <p className="text-sm text-gray-400 mt-4 leading-relaxed">
                Después de pagar, Cora te contacta en 1 día hábil para agendar
                las dos sesiones.
              </p>
            </PriceCard>

            {GROUP_PAUSED && (
              <PriceCard
                title="Curso grabado"
                subtitle="La clase completa de 2 días en video, a tu ritmo"
                price={RECORDED_PRICE}
                priceNote="USD · pago único"
                items={RECORDED_INCLUDED}
              >
                <PrivateCheckoutLink
                  href={RECORDED_CHECKOUT_URL}
                  price={RECORDED_PRICE}
                  name="Recorded course ES"
                  className={CTA_CLASS}
                >
                  QUIERO EL CURSO GRABADO
                  <ArrowRight className="ml-2 w-5 h-5" />
                </PrivateCheckoutLink>
                <p className="text-sm text-gray-400 mt-4 leading-relaxed">
                  Tu acceso llega por correo justo después de pagar.
                </p>
              </PriceCard>
            )}
          </div>

          <p className="text-xs text-gray-500 mt-8 leading-relaxed">
            {REFUND_POLICY_ES}
          </p>
        </div>
      </section>

      {/* DETAILS */}
      <section className="py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="font-heading text-3xl md:text-4xl font-bold uppercase text-brand-navy mb-4 text-center">
            Los detalles
          </h2>
          <div className="w-24 h-1 bg-brand-red mx-auto rounded-full mb-14" />

          <div className="grid sm:grid-cols-2 gap-6">
            {(GROUP_PAUSED ? [
              {
                icon: Video,
                label: 'Uno a uno',
                value: '2 sesiones privadas por Zoom, 4 horas en total, en los días que te convengan',
              },
              {
                icon: Laptop,
                label: 'Curso grabado',
                value: '2 lecciones en video para ver a tu ritmo durante 60 días',
              },
              {
                icon: Laptop,
                label: 'Qué necesitas',
                value: 'Una computadora e internet. Nada más.',
              },
              {
                icon: ShieldCheck,
                label: 'Idioma',
                value: 'Todo es en español',
              },
            ] : [
              {
                icon: Calendar,
                label: 'Día 1',
                value: `${DAY_1_DISPLAY} · ${DAY_1_TIME}`,
              },
              {
                icon: Calendar,
                label: 'Día 2',
                value: `${DAY_2_DISPLAY} · ${DAY_2_TIME}`,
              },
              {
                icon: Clock,
                label: 'Ojo con la hora',
                value: 'Cada día empieza a una hora distinta. Revisa las dos.',
              },
              {
                icon: Video,
                label: 'Dónde',
                value: 'En vivo por Zoom — recibes los enlaces al completar tu pago',
              },
              {
                icon: Laptop,
                label: 'Qué necesitas',
                value: 'Una computadora e internet. Nada más.',
              },
              {
                icon: ShieldCheck,
                label: 'Idioma',
                value: 'Todo el entrenamiento es en español',
              },
            ]).map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex items-start gap-4 bg-brand-gray rounded-2xl p-6"
              >
                <div className="mt-0.5 shrink-0 text-brand-teal">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-1">
                    {label}
                  </p>
                  <p className="font-medium text-brand-navy leading-snug">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OBJECTIONS */}
      <section className="py-20 md:py-28 bg-brand-gray">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="font-heading text-3xl md:text-4xl font-bold uppercase text-brand-navy mb-4">
              Lo que quizás estás pensando
            </h2>
            <div className="w-24 h-1 bg-brand-red mx-auto rounded-full" />
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {(GROUP_PAUSED ? (OBJECTIONS as Objection[]).slice(0, 3) : (OBJECTIONS as Objection[])).map(({ q, a }, i) => (
              <Reveal
                key={q}
                index={i}
                className="bg-white rounded-2xl p-7 border border-gray-200 h-full"
              >
                <p className="font-heading text-lg font-bold text-brand-navy mb-3">
                  {q}
                </p>
                <p className="text-gray-600 leading-relaxed">{a}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {!GROUP_PAUSED && <TrainingRegistration />}

      {/* DISCLAIMER */}
      <section className="bg-white py-10 px-6 border-t border-gray-100">
        <p className="max-w-3xl mx-auto text-center text-xs text-gray-500 leading-relaxed">
          DMG Agency Core ofrece educación y consultoría de negocios — no asesoría
          legal, fiscal ni financiera. No somos abogados, contadores públicos ni
          asesores fiscales autorizados. Para tu situación específica, consulta a un
          profesional con licencia. Los resultados varían y nada aquí garantiza
          ingresos ni éxito comercial.
        </p>
      </section>

      <SiteFooter
        tagline="Lanzar · Operar · Generar ingresos · Proteger"
        rightsText="Todos los derechos reservados."
      />
    </div>
  );
}
