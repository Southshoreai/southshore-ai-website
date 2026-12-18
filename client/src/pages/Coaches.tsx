import React from 'react';
import { Link } from 'wouter';
import { CALENDLY_LINK } from '@/data/siteData';
import { HeartHandshake, BookOpen, Users, Award, Calendar, CheckCircle2, ArrowRight } from 'lucide-react';

export const Coaches: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      <div className="max-w-4xl space-y-4">
        <span className="text-xs font-mono uppercase tracking-wider text-togetha-purpleLight font-bold">
          Human Guidance · Program Model
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          The Dating Coach: Where In-Person Meets Online.
        </h1>
        <p className="text-lg text-slate-300 font-serif leading-relaxed">
          Togetha is designed to complement in-person coaching. A coach could help someone start a conversation, plan a first date or decide how to stay in touch.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-togetha-purple/20 text-togetha-purpleLight flex items-center justify-center">
            <BookOpen className="w-5 h-5" />
          </div>
          <h3 className="text-xl font-bold text-white">Coaching Topics</h3>
          <p className="text-sm text-slate-300 leading-relaxed font-serif">
            Coaches could help people discuss boundaries, sensory needs and how quickly they want a relationship to develop.
          </p>
        </div>

        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-brand-teal/20 text-brand-tealLight flex items-center justify-center">
            <HeartHandshake className="w-5 h-5" />
          </div>
          <h3 className="text-xl font-bold text-white">Supported Matching Events</h3>
          <p className="text-sm text-slate-300 leading-relaxed font-serif">
            At a community gathering, a coach could help two people introduce themselves if they want support.
          </p>
        </div>

        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-togetha-green/20 text-togetha-greenLight flex items-center justify-center">
            <Award className="w-5 h-5" />
          </div>
          <h3 className="text-xl font-bold text-white">What Inspired Togetha</h3>
          <p className="text-sm text-slate-300 leading-relaxed font-serif">
            Earlier in-person dating events highlighted a need for people to stay in touch. Those events were separate from Togetha. South Shore AI is preparing its own supervised volunteer test.
          </p>
        </div>
      </div>

      <div className="p-8 rounded-2xl bg-brand-card border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-1">
          <h3 className="text-xl font-bold text-white">Interested in Becoming a Coach Partner?</h3>
          <p className="text-sm text-slate-300">Contact Scott Pralinsky at South Shore AI to discuss coaching.</p>
        </div>
        <Link
          href="/connect"
          className="px-6 py-3 rounded-xl bg-brand-orange hover:bg-brand-orangeHover text-white font-semibold text-sm shadow glow-orange flex items-center gap-2"
        >
          <span>Partner Inquiry</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};
