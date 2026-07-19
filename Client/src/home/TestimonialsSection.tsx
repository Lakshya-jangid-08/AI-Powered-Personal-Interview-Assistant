import { SectionHeading } from '@/components/common/SectionHeading';
import { Card } from '@/components/ui/Card';

const testimonials = [
  { name: 'Aarav', role: 'Frontend Engineer', quote: 'The feedback was specific enough to help me rework my answers without guessing what to improve.' },
  { name: 'Neha', role: 'Product Designer', quote: 'The dashboard made practice feel organized. I could see progress instead of just repeating mock calls.' },
  { name: 'Rohit', role: 'SDE Intern', quote: 'The interview flow and analytics felt polished enough to make daily practice stick.' },
];

export function TestimonialsSection() {
  return (
    <section className="section-container py-16 sm:py-24">
      <SectionHeading eyebrow="Testimonials" title="Loved by candidates who want consistent improvement" />
      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {testimonials.map((testimonial) => (
          <Card key={testimonial.name}>
            <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">“{testimonial.quote}”</p>
            <div className="mt-6">
              <p className="font-semibold text-slate-950 dark:text-white">{testimonial.name}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">{testimonial.role}</p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}