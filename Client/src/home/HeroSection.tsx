import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export function HeroSection() {
  return (
    <section className="section-container py-16 sm:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-300">
            <Sparkles className="h-4 w-4" />
            AI interview practice, feedback, and analytics in one workspace
          </div>
          <h1 className="mt-6 max-w-3xl text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl dark:text-white">
            Train for interviews with a coach that adapts to every answer.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
            Create interview sessions, answer tailored questions, and get actionable AI feedback that improves clarity, confidence, and technical depth.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/register">
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/dashboard">Dashboard</Link>
            </Button>
          </div>
          <div className="mt-8 grid max-w-xl grid-cols-3 gap-4 text-sm text-slate-600 dark:text-slate-300">
            <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-soft dark:border-slate-800 dark:bg-slate-950/80">AI-generated questions</div>
            <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-soft dark:border-slate-800 dark:bg-slate-950/80">Live scoring</div>
            <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-soft dark:border-slate-800 dark:bg-slate-950/80">Actionable analytics</div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.15 }}>
          <Card className="relative overflow-hidden p-0">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(99,102,241,0.18),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.18),_transparent_32%)]" />
            <div className="relative p-6 sm:p-8">
              <div className="rounded-3xl border border-white/70 bg-white/85 p-6 shadow-soft backdrop-blur dark:border-slate-800 dark:bg-slate-950/85">
                <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">Interview Preview</p>
                <h2 className="mt-3 text-2xl font-semibold text-slate-950 dark:text-white">Explain how you would optimize a React app.</h2>
                <div className="mt-6 space-y-3">
                  <div className="h-3 rounded-full bg-slate-100 dark:bg-slate-800" />
                  <div className="h-3 w-5/6 rounded-full bg-slate-100 dark:bg-slate-800" />
                  <div className="h-3 w-2/3 rounded-full bg-slate-100 dark:bg-slate-800" />
                </div>
                <div className="mt-8 flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3 dark:bg-slate-900">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">AI score</p>
                    <p className="text-2xl font-semibold text-slate-950 dark:text-white">87/100</p>
                  </div>
                  <div className="rounded-2xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-glow">Strong answer</div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}