import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export function CtaSection() {
  return (
    <section className="section-container py-16 sm:py-24">
      <Card className="overflow-hidden p-0">
        <div className="bg-[radial-gradient(circle_at_top_left,_rgba(99,102,241,0.22),_transparent_30%),linear-gradient(135deg,_#0f172a,_#1e1b4b)] p-8 text-white sm:p-12">
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">Start improving your interview performance with a cleaner feedback loop.</h2>
          <p className="mt-4 max-w-xl text-white/75">Create your first interview, answer AI-generated questions, and review structured feedback in minutes.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="secondary" size="lg" asChild>
              <Link to="/register">Create account <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </Card>
    </section>
  );
}