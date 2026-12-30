import type { CSSProperties, ReactNode } from 'react';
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
} from 'lucide-react';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import CountdownTimer from '@/components/countdown-timer';
import Reveal from '@/components/reveal';
import TiltCard from '@/components/tilt-card';
import RollGroup from '@/components/roll-group';
import RollingNumber from '@/components/rolling-number';
import IlluminatedHeading from '@/components/illuminated-heading';
import TrainingEnRegistration from '@/components/training-en-registration';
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
  EARNINGS,
  BENEFITS,
} from '@/lib/training-en-content.mjs';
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
  REFUND_POLICY,
} from '@/lib/training-en-config.mjs';

type DayContent = { title: string; intro: string; items: string[] };
type EarningStep = {
  value: string;
  label: string;
  op: string | null;
  highlight?: boolean;
};
type Objection = { q: string; a: string };

const TITLE = GROUP_PAUSED
  ? 'Dispatch Training | DMG Agency Core'
  : 'Group Dispatch Training | DMG Agency Core';
// DAY_2_DISPLAY carries the year ("Sunday, January 3, 2027"), so the text stays right when a class crosses into a new year.
const DESCRIPTION = GROUP_PAUSED
  ? `Learn truck dispatching from scratch: one-on-one training with Cora ($${PRIVATE_PRICE}) or the recorded course ($${RECORDED_PRICE}). No truck, CDL or experience needed.`
  : `Live 2-day training to learn truck dispatching from scratch. ${DAY_1_SHORT} and ${DAY_2_DISPLAY}. $${PRICE} USD.`;

export const metadata: Metadata = {
  metadataBase: new URL('https://training.dmgagencycore.com'),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: '/',
    siteName: 'DMG Agency Core',
    images: [{ url: '/images/hero-truck.jpg', width: 2400, height: 1600 }],
    locale: 'en_US',
    type: 'website',
  },
  // Without this block the page inherits the webinar's twitter: tags from app/layout.tsx.
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/images/hero-truck.jpg'],
  },
};

// GHL Media → Dispatch Training (web copy, 720x1280, 10 MB).
const PROMO_VIDEO =
  'https://files.leadconnectorhq.com/file/6af4f7b5fbdd54a827cbf885/dmg-promo-en.mp4';

const CTA_CLASS =
  'btn-glow w-full sm:w-auto inline-flex items-center justify-center whitespace-nowrap bg-brand-red hover:bg-brand-red-hover text-white font-bold py-4 px-6 sm:px-10 rounded-full max-[359px]:text-sm text-base sm:text-lg';

// Shown while GROUP_PAUSED. Facts match the shop page of the recorded course.
const RECORDED_INCLUDED = [
  '2 video lessons, about 1½ hours in total',
  'English subtitles on every video',
  'Watch on your phone or computer',
  '60 days of access',
];

const INCLUDED = [
  'Two full days of live training',
  'Live Q&A on both days',
  'Templates and scripts you can use immediately',
  'Time to ask about your own situation',
  'Certificate of completion',
  '30-day access to the class recording',
  'Invite to our private community for ongoing support',
];

// One-on-one card. Wording approved by Cora on 2026-11-11; the community line is hers (same day).
const PRIVATE_INCLUDED = [
  GROUP_PAUSED ? 'All the guides, tools and templates listed above' : 'Everything in the group class',
  'Your own questions answered',
  '30-day access to the class recording',
  'Invite to our private community for ongoing support',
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


// Accent per detail card. Red for the two dates, amber for the warning about
// start times, then one hue each for where, equipment and language, so the six
// can be told apart at a glance.
const DETAIL_COLORS = {
  day1: '#DC143C',
  day2: '#E0452B',
  time: '#D97706',
  where: '#1B6B8F',
  need: '#4B5FBD',
  language: '#0F8A5F',
};

function Day({
  day,
  label,
  time,
  number,
  alt = false,
}: {
  day: DayContent;
  label: string;
  time: string;
  /** Watermark numeral behind the card. */
  number: string;
  /** Second card: offsets its glow so the pair do not pulse together. */
  alt?: boolean;
}) {
  return (
    <TiltCard max={5} className={`glow-card h-full ${alt ? 'glow-card-alt' : ''}`}>
      {/* Inner wrapper clips the watermark. The clip cannot live on .glow-card
          itself: its halo is painted outside the box and would be cut off. */}
      <div className="relative h-full overflow-hidden rounded-3xl p-8 md:p-10 flex flex-col">
        <span
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-5 right-5 font-heading text-[8.5rem] md:text-[10rem] font-black leading-none text-white/[0.05]"
        >
          {number}
        </span>

        {/* The time sits beside the day label because the two days start at
            different hours. Putting it only in the details grid lower down
            would let someone plan around the wrong one. */}
        <div className="relative flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-3">
          <p className="text-brand-red font-bold text-sm uppercase tracking-widest">
            {label}
          </p>
          <span className="text-xs font-bold uppercase tracking-widest text-gray-400">
            {time}
          </span>
        </div>

        <h3 className="relative font-heading text-2xl md:text-3xl font-black uppercase text-white leading-tight mb-3">
          {day.title}
        </h3>
        <p className="relative text-gray-400 mb-8 leading-relaxed">{day.intro}</p>

        <ul className="relative space-y-4 mt-auto">
          {day.items.map((item, i) => (
            <li
              key={item}
              className="stagger-item flex items-start"
              // The second card lands 140ms after the first, so its items
              // start two steps later to keep the cascade in order.
              style={{ '--s': i + (alt ? 2 : 0) } as CSSProperties}
            >
              <CheckCircle2 className="w-5 h-5 text-brand-red mr-3 shrink-0 mt-0.5" />
              <span className="text-gray-100 font-medium leading-snug">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </TiltCard>
  );
}

export default function TrainingEnPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* HERO — dusk landscape treatment, see .hero-dusk in globals.css */}
      <section className="hero-dusk relative text-white overflow-hidden">
        <SiteHeader
          ctaLabel={GROUP_PAUSED ? 'See my options' : 'Reserve my seat'}
          ctaHref={GROUP_PAUSED ? '/training#options' : '/training#register'}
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
            {GROUP_PAUSED ? 'ONE-ON-ONE · RECORDED COURSE · IN ENGLISH' : 'LIVE · 2 DAYS · IN ENGLISH'}
          </div>

          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight max-w-4xl leading-tight mb-6">
            Learn to dispatch trucks{' '}
            <span className="text-brand-red">from scratch</span>
          </h1>

          <p className="font-heading text-lg md:text-xl text-white/90 mb-4 tracking-wide">
            No truck. No CDL. No experience needed.
          </p>

          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mb-10 leading-relaxed">
            {GROUP_PAUSED
              ? 'Learn how to find loads, negotiate rates, get paid on time and build your own book of clients.'
              : 'Two live days to learn how to find loads, negotiate rates, get paid on time and build your own book of clients.'}
          </p>

          {/* Cora's promo video (approved Nov 11, 2026). Source files and the
              edit script: docs/cora-resources/promo-videos-2026-11/. */}
          {!GROUP_PAUSED && (
            <>
              <PromoVideo
                src={PROMO_VIDEO}
                poster="/images/promo-en-poster.jpg"
                label="Cora Matzek explains the 2-day dispatch training"
                cta="Watch the 1-min video"
                language="en"
              />

              <CountdownTimer
                target={TRAINING_TIMESTAMP}
                label="The training starts in"
              />
            </>
          )}

          <a
            href={GROUP_PAUSED ? '#options' : '#register'}
            className={CTA_CLASS}
          >
            {GROUP_PAUSED ? 'SEE MY OPTIONS' : `RESERVE MY SEAT — $${PRICE}`}
            <ArrowRight className="ml-2 w-5 h-5" />
          </a>
          <p className="mt-4 text-sm text-gray-400 font-medium">
            {GROUP_PAUSED
              ? 'Group classes are paused right now. One-on-one and the recorded course are open.'
              : `${DAY_1_SHORT} and ${DAY_2_SHORT} · limited seats`}
          </p>
          <p className="mt-2 text-sm text-gray-400 font-medium">
            Prefer one-on-one?{' '}
            <a
              href="#options"
              className="text-white underline underline-offset-4 decoration-brand-red hover:text-brand-red"
            >
              See private training
            </a>
          </p>
        </div>
      </section>

      {/* THE MATHS — Cora's framing. Shows the mechanism rather than asserting
          an outcome, which is both more persuasive and the only defensible way
          to put an income figure on a sales page. The disclaimer travels with
          the number and is not optional. */}
      {/* White, between the dark hero above and the dark curriculum below, so
          the three do not run together and the arithmetic gets clean contrast.
          The figures roll into place as the calculation plays left to right:
          see RollGroup and "Earnings equation" in globals.css. */}
      <section className="bg-white py-16 md:py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="font-heading text-2xl md:text-3xl font-bold text-brand-navy leading-tight">
              {EARNINGS.lead}
            </p>
            <RollGroup className="mt-2">
              <p className="font-heading text-5xl md:text-7xl font-black text-brand-navy leading-none">
                <RollingNumber value={EARNINGS.amount} />{' '}
                <span className="text-brand-red text-3xl md:text-5xl align-middle">
                  {EARNINGS.period}*
                </span>
              </p>
            </RollGroup>
            <p className="text-gray-600 max-w-2xl mx-auto mt-6 leading-relaxed">
              {EARNINGS.sub}
            </p>
          </div>

          {/* The equation. Wraps to a column on phones rather than shrinking
              the figures to the point of illegibility. */}
          <RollGroup className="flex flex-wrap items-stretch justify-center gap-3">
            {(EARNINGS.steps as EarningStep[]).map((step, i) => (
              <div
                key={step.label}
                className="flex items-stretch gap-3"
                // --i orders the sequence: card, number, operator, next card.
                style={{ '--i': i } as CSSProperties}
              >
                <div
                  className={`eq-step rounded-2xl px-5 py-4 text-center min-w-[9rem] flex flex-col justify-center ${
                    step.highlight
                      ? 'eq-total bg-brand-red text-white'
                      : 'bg-brand-gray border border-gray-200 text-brand-navy'
                  }`}
                >
                  <p className="font-heading text-2xl md:text-3xl font-black leading-none">
                    <RollingNumber value={step.value} />
                  </p>
                  <p
                    className={`text-[11px] leading-snug mt-2 ${
                      step.highlight ? 'text-white/85' : 'text-gray-500'
                    }`}
                  >
                    {step.label}
                  </p>
                </div>

                {step.op && (
                  <span className="eq-op self-center font-heading text-2xl font-black text-brand-red">
                    {step.op}
                  </span>
                )}
              </div>
            ))}
          </RollGroup>

          <p className="text-center text-xs text-gray-500 leading-relaxed max-w-2xl mx-auto mt-8">
            *{EARNINGS.disclaimer}
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12 max-w-4xl mx-auto">
            {(BENEFITS as string[]).map((b) => (
              <div key={b} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
                <span className="text-brand-navy font-medium leading-snug text-sm">
                  {b}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CURRICULUM — the centrepiece. Someone deciding on $197 decides here.
          Unlike the Spanish page there is no language-barrier section below
          this: that objection belongs to that audience, not this one. */}
      {/* Dark, like "What You'll Walk Away With" on the webinar page: the glow
          on the heading and on the card rims only reads against black. The
          section's overflow is hidden (.illuminated-bg), which the side-entry
          reveals rely on. */}
      <section className="illuminated-bg py-24 md:py-32 bg-black">
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-heading text-3xl md:text-5xl font-black uppercase text-white mb-6 leading-tight">
              <IlluminatedHeading text="What you will learn" />
            </h2>
            <p className="font-heading text-lg md:text-xl font-bold text-gray-300 uppercase tracking-wide">
              {CURRICULUM_KICKER}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <Reveal index={0} className="reveal-left h-full">
              <Day
                day={DAY_1 as DayContent}
                label={GROUP_PAUSED ? 'Part 1' : `Day 1 · ${DAY_1_SHORT}`}
                time={GROUP_PAUSED ? '' : DAY_1_TIME}
                number="01"
              />
            </Reveal>
            <Reveal index={1} className="reveal-right h-full">
              <Day
                day={DAY_2 as DayContent}
                label={GROUP_PAUSED ? 'Part 2' : `Day 2 · ${DAY_2_SHORT}`}
                time={GROUP_PAUSED ? '' : DAY_2_TIME}
                number="02"
                alt
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* WHO IT IS FOR + the fraud hook */}
      <section className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="flex-1">
              <h2 className="font-heading text-3xl md:text-4xl font-bold uppercase text-brand-navy mb-4">
                Is this for you?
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
                  What nobody tells you
                </span>
              </div>
              <p className="font-heading text-3xl md:text-4xl font-black text-brand-red mb-4">
                $725 million
              </p>
              <p className="text-xl font-heading leading-relaxed mb-6 text-gray-100">
                was lost to freight fraud in 2025 — and new operators are target
                number one.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Learning to read a rate confirmation and verify who you are dealing
                with is part of day 1, before it costs you money.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CERTIFICATE — what a student walks away with, just before the price.
          Copy checked against the live certificate flow on 2026-11-13. */}
      <CertificateSection
        kicker="Certificate of completion"
        heading="Finish with a certificate in your name"
        body={
          GROUP_PAUSED
            ? 'When you finish the training, we email you a certificate of completion with your name on it. It comes with one-on-one training.'
            : 'When you finish the training, we email you a certificate of completion with your name on it. It comes with the group class and with one-on-one.'
        }
        points={[
          'Signed by Cora Matzek, CEO of DMG Agency Core',
          'Your name and the date you completed the training',
          'Download it as a PDF or add it to your LinkedIn profile',
          'A credential link anyone can use to verify it',
        ]}
        note="The certificate recognizes completion of a DMG Agency Core training course. It is not a license or a government certification."
        image="/images/certificate-sample-en.jpg"
        imageAlt="Sample DMG Agency Core certificate of completion for the Freight Dispatch Training, signed by Cora Matzek"
        caption="Sample certificate"
      />

      {/* WHAT YOU GET — the full list, right before the price (Cora, Dec 30, 2026). */}
      <WhatYouGet
        kicker="With one-on-one training"
        heading="Everything you get"
        body="The files arrive by email after your sessions, ready to use in your own dispatch business."
        items={[
          {
            title: 'Two private Zoom sessions with Cora',
            text: 'Four hours in total, built around your own questions.',
          },
          {
            title: 'Two Quick Guides (PDF)',
            text: 'What to remember from each session, plus referral partner scripts, a carrier packet checklist and a 30-day plan.',
          },
          {
            title: 'Dispatcher Growth Toolkit (PDF)',
            text: 'Ten pages on signing carriers, negotiating with brokers and building referral partners, with scripts and a 14-day follow-up plan.',
          },
          {
            title: 'Dispatcher Tracker (Excel)',
            text: 'Your carriers, referral partners, loads and brokers in one file. It also works in Google Sheets.',
          },
          {
            title: 'Sample dispatch services agreement (Word)',
            text: 'An example to adapt for your business. Have a licensed attorney review it before you use it with clients.',
          },
          {
            title: '30 days of the class recording',
            text: 'Go back over the full two-day class at your own pace.',
          },
          {
            title: 'Private Facebook community',
            text: 'Ask questions and stay connected with other DMG Agency Core students.',
          },
          {
            title: 'Certificate of completion',
            text: 'With your name on it, ready to download or add to LinkedIn.',
          },
        ]}
        note="The recorded course includes the video lessons only."
        covers={[
          '/images/student-guide-day1-en.jpg',
          '/images/student-guide-day2-en.jpg',
          '/images/student-toolkit-en.jpg',
        ]}
        coversAlt="First pages of the Day 1 and Day 2 Quick Guides and the Dispatcher Growth Toolkit"
      />

      {/* PRICE — two ways to take the training. Group is the live class with a
          date; one-on-one is the DMG Shop private product, so it keeps selling
          between classes. The hero links here with #options. */}
      <section id="options" className="illuminated-bg py-24 md:py-32 bg-black scroll-mt-8">
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <h2 className="font-heading text-3xl md:text-5xl font-black uppercase text-white mb-6 leading-tight">
            <IlluminatedHeading text="Choose how you learn" />
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-2 md:gap-y-0">
            {!GROUP_PAUSED && (
              <PriceCard
                title="Group class"
                subtitle="Live 2-day class on Zoom"
                price={PRICE}
                priceNote="USD · one-time payment"
                items={INCLUDED}
              >
                <a href="#register" className={CTA_CLASS}>
                  RESERVE MY SEAT
                  <ArrowRight className="ml-2 w-5 h-5" />
                </a>
                <p className="text-sm text-gray-400 mt-4 leading-relaxed">
                  {DAY_1_SHORT} and {DAY_2_SHORT} · limited seats
                </p>
              </PriceCard>
            )}

            <PriceCard
              title="One-on-one with Cora"
              subtitle="2 private sessions with Cora, 4 hours total, on days that suit you"
              price={PRIVATE_PRICE}
              priceNote="USD · one-time payment"
              items={PRIVATE_INCLUDED}
            >
              <PrivateCheckoutLink
                href={PRIVATE_CHECKOUT_URL}
                price={PRIVATE_PRICE}
                name="Private training EN"
                className={CTA_CLASS}
              >
                BOOK ONE-ON-ONE
                <ArrowRight className="ml-2 w-5 h-5" />
              </PrivateCheckoutLink>
              <p className="text-sm text-gray-400 mt-4 leading-relaxed">
                After you pay, Cora contacts you within 1 business day to schedule
                both sessions.
              </p>
            </PriceCard>

            {GROUP_PAUSED && (
              <PriceCard
                title="Recorded course"
                subtitle="The full 2-day class on video, at your own pace"
                price={RECORDED_PRICE}
                priceNote="USD · one-time payment"
                items={RECORDED_INCLUDED}
              >
                <PrivateCheckoutLink
                  href={RECORDED_CHECKOUT_URL}
                  price={RECORDED_PRICE}
                  name="Recorded course EN"
                  className={CTA_CLASS}
                >
                  GET THE RECORDED COURSE
                  <ArrowRight className="ml-2 w-5 h-5" />
                </PrivateCheckoutLink>
                <p className="text-sm text-gray-400 mt-4 leading-relaxed">
                  Your login arrives by email right after checkout.
                </p>
              </PriceCard>
            )}
          </div>

          <p className="text-xs text-gray-500 mt-8 leading-relaxed">
            {REFUND_POLICY}
          </p>
        </div>
      </section>

      {/* DETAILS */}
      <section className="py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="font-heading text-3xl md:text-4xl font-bold uppercase text-brand-navy mb-4 text-center">
            The details
          </h2>
          <div className="w-24 h-1 bg-brand-red mx-auto rounded-full mb-14" />

          <div className="grid sm:grid-cols-2 gap-6">
            {(GROUP_PAUSED ? [
              {
                icon: Video,
                label: 'One-on-one',
                value: '2 private sessions on Zoom, 4 hours total, on days that suit you',
                color: DETAIL_COLORS.where,
              },
              {
                icon: Laptop,
                label: 'Recorded course',
                value: '2 video lessons to watch at your own pace for 60 days',
                color: DETAIL_COLORS.day1,
              },
              {
                icon: Laptop,
                label: 'What you need',
                value: 'A computer and internet. That is it.',
                color: DETAIL_COLORS.need,
              },
              {
                icon: ShieldCheck,
                label: 'Language',
                value: 'Everything is in English',
                color: DETAIL_COLORS.language,
              },
            ] : [
              {
                icon: Calendar,
                label: 'Day 1',
                value: `${DAY_1_DISPLAY} · ${DAY_1_TIME}`,
                color: DETAIL_COLORS.day1,
              },
              {
                icon: Calendar,
                label: 'Day 2',
                value: `${DAY_2_DISPLAY} · ${DAY_2_TIME}`,
                color: DETAIL_COLORS.day2,
              },
              {
                icon: Clock,
                label: 'Watch the time',
                value: 'Each day starts at a different hour. Check both.',
                color: DETAIL_COLORS.time,
              },
              {
                icon: Video,
                label: 'Where',
                value: 'Live on Zoom — you get the links as soon as payment clears',
                color: DETAIL_COLORS.where,
              },
              {
                icon: Laptop,
                label: 'What you need',
                value: 'A computer and internet. That is it.',
                color: DETAIL_COLORS.need,
              },
              {
                icon: ShieldCheck,
                label: 'Language',
                value: 'The entire training is in English',
                color: DETAIL_COLORS.language,
              },
            ]).map(({ icon: Icon, label, value, color }, i) => (
              // The hover lift sits on the inner card, not on Reveal: Reveal
              // carries an inline transition-delay for the cascade, and a
              // hover on that element would wait out the same delay.
              <Reveal key={label} index={i} className="h-full">
                <div
                  className="detail-card"
                  style={{ '--c': color } as CSSProperties}
                >
                  <div className="detail-icon">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="detail-label text-xs font-bold uppercase tracking-widest mb-1">
                      {label}
                    </p>
                    <p className="font-medium text-brand-navy leading-snug">{value}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* OBJECTIONS */}
      {/* overflow-hidden: the cards enter from off to either side. */}
      <section className="py-20 md:py-28 bg-brand-gray overflow-hidden">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="font-heading text-3xl md:text-4xl font-bold uppercase text-brand-navy mb-4">
              What you might be thinking
            </h2>
            <div className="w-24 h-1 bg-brand-red mx-auto rounded-full" />
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {(GROUP_PAUSED ? (OBJECTIONS as Objection[]).slice(0, 3) : (OBJECTIONS as Objection[])).map(({ q, a }, i) => (
              // Left column enters from the left, right column from the right.
              <Reveal
                key={q}
                index={i}
                className={`h-full ${i % 2 === 0 ? 'reveal-left' : 'reveal-right'}`}
              >
                <div className="think-card">
                  <span aria-hidden="true" className="think-mark">
                    ?
                  </span>
                  <p className="relative text-brand-red font-heading text-xs font-bold tracking-widest mb-3">
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  {/* The question lands first, the answer a beat later. */}
                  <p
                    className="stagger-item relative font-heading text-lg font-bold text-brand-navy mb-3"
                    style={{ '--s': i } as CSSProperties}
                  >
                    {q}
                  </p>
                  <p
                    className="stagger-item relative text-gray-600 leading-relaxed"
                    style={{ '--s': i + 2 } as CSSProperties}
                  >
                    {a}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {!GROUP_PAUSED && <TrainingEnRegistration />}

      {/* DISCLAIMER */}
      <section className="bg-white py-10 px-6 border-t border-gray-100">
        <p className="max-w-3xl mx-auto text-center text-xs text-gray-500 leading-relaxed">
          DMG Agency Core provides business education and consulting — not legal,
          tax or financial advice. We are not attorneys, CPAs or licensed tax
          advisors. For your specific situation, consult a licensed professional.
          Results vary and nothing here guarantees income or business success.
        </p>
      </section>

      <SiteFooter
        tagline="Launch · Operate · Earn · Protect"
        rightsText="All rights reserved."
      />
    </div>
  );
}
