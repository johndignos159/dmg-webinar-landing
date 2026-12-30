import Image from 'next/image';
import { PackageCheck } from 'lucide-react';
import Reveal from '@/components/reveal';

type Props = {
  kicker: string;
  heading: string;
  body: string;
  items: { title: string; text: string }[];
  note: string;
  /** First pages of the real files, back to front. The last one sits on top. */
  covers: [string, string, string];
  coversAlt: string;
};

// Back to front: left, right, then the toolkit in the middle on top.
const COVER_POS = [
  'left-0 top-6 w-[46%] -rotate-6',
  'right-0 top-6 w-[46%] rotate-6',
  'left-1/2 top-0 w-[50%] -translate-x-1/2',
];

/**
 * Everything a one-on-one student receives, between the certificate and the
 * prices on both training pages (Cora, Dec 30, 2026: "it only shows they get a
 * certificate").
 *
 * The list is what the GHL Day 1 / Day 2 emails and the 30-day recording
 * workflow really send (source: docs/emails/training-postclass-build.py). If
 * those change, change this too. The recorded course does not include it.
 */
export default function WhatYouGet({ kicker, heading, body, items, note, covers, coversAlt }: Props) {
  return (
    <section className="bg-white py-20 md:py-28 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-12 lg:gap-16 items-start">
        <div className="lg:sticky lg:top-12">
          <div className="flex items-center gap-3 mb-4 text-brand-red">
            <PackageCheck className="w-6 h-6 shrink-0" />
            <span className="font-heading text-sm font-bold uppercase tracking-widest">{kicker}</span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold uppercase text-brand-navy leading-tight mb-4">
            {heading}
          </h2>
          <div className="w-24 h-1 bg-brand-red rounded-full mb-8" />
          <p className="text-gray-700 text-lg leading-relaxed">{body}</p>

          <Reveal className="mt-10">
            <div role="img" aria-label={coversAlt} className="relative mx-auto max-w-md aspect-[4/3]">
              {covers.map((src, i) => (
                <Image
                  key={src}
                  src={src}
                  alt=""
                  width={600}
                  height={776}
                  sizes="(min-width: 640px) 230px, 48vw"
                  className={`absolute h-auto rounded-lg ring-1 ring-black/10 shadow-[0_24px_40px_-20px_rgba(0,0,0,0.5)] ${COVER_POS[i]}`}
                />
              ))}
            </div>
          </Reveal>
        </div>

        <div>
          <ul className="divide-y divide-gray-200 border-y border-gray-200">
            {items.map(({ title, text }) => (
              <li key={title} className="py-5">
                <h3 className="text-lg font-bold text-brand-navy leading-snug">{title}</h3>
                <p className="mt-1 text-gray-700 leading-relaxed">{text}</p>
              </li>
            ))}
          </ul>
          <p className="text-sm text-gray-500 leading-relaxed mt-6">{note}</p>
        </div>
      </div>
    </section>
  );
}
