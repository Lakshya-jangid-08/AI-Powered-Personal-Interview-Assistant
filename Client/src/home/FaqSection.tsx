import { SectionHeading } from '@/components/common/SectionHeading';

const faqs = [
  { question: 'Can I use this with my existing backend?', answer: 'Yes. The frontend is wired to Axios-based API services and JWT auth, so it connects cleanly to an Express backend.' },
  { question: 'Does it support dark mode?', answer: 'Yes. Theme state is stored locally and the UI switches between light and dark modes across the app.' },
  { question: 'Is the interview flow responsive?', answer: 'Yes. Layouts and modules are built for desktop, tablet, and mobile breakpoints.' },
];

export function FaqSection() {
  return (
    <section className="section-container py-16 sm:py-24">
      <SectionHeading eyebrow="FAQ" title="Common questions" />
      <div className="mt-10 space-y-4">
        {faqs.map((faq) => (
          <details key={faq.question} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft open:shadow-glow dark:border-slate-800 dark:bg-slate-950">
            <summary className="cursor-pointer text-lg font-semibold text-slate-950 dark:text-white">{faq.question}</summary>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}