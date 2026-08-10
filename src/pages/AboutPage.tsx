import React from 'react';
import { Seo } from '../components/common/Seo';
import { COMPANY_STATS } from '../data/mockData';
import {
  ShieldCheck,
  Award,
  Globe,
  Truck,
  Users,
  Target,
  Eye,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const AboutPage: React.FC = () => {
  const leadership = [
    {
      name: 'Alexander Sterling',
      role: 'Chief Executive Officer & Founder',
      bio: '22+ years of global transport executive leadership. Former VP of Supply Chain at Global Logistics Corp.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400'
    },
    {
      name: 'Elena Rostova',
      role: 'Chief Operations Officer',
      bio: 'Expert in intermodal rail, maritime container freight, and cross-border customs regulations.',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400'
    },
    {
      name: 'Marcus Vance',
      role: 'Chief Technology Officer',
      bio: 'Pioneered SwiftRoute IoT telemetry sensors and automated dispatch algorithms.',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400'
    },
    {
      name: 'Dr. Sarah Jenkins',
      role: 'VP of Cold Chain Quality',
      bio: 'Specialist in pharmaceutical distribution, GDP compliance, and thermal storage vaults.',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400'
    }
  ];

  return (
    <div className="space-y-20 pb-16">
      <Seo title="About SwiftRoute Logistics | Premier Transport & Supply Chain Partner" />

      {/* Header Banner */}
      <section className="bg-gradient-to-r from-navy-950 via-slate-900 to-navy-950 text-white py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
          <span className="px-3.5 py-1 rounded-full bg-brand-orange/20 text-brand-orange text-xs font-bold uppercase tracking-wider">
            About SwiftRoute Logistics
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-white">
            Driven by Reliability, Powered by Technology
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Since 2011, SwiftRoute Logistics has transformed cargo movement with high-speed road freight, cold storage, ocean lanes, and real-time telemetry.
          </p>
        </div>
      </section>

      {/* Company Story & Mission/Vision Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <span className="px-3 py-1 rounded-full bg-brand-orange/10 text-brand-orange text-xs font-bold uppercase">
            Our Story & Legacy
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
            15+ Years of Supply Chain Innovation & Transport Excellence
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Founded with a single fleet of 5 trucks in Chicago, SwiftRoute has expanded into a premier multi-modal logistics network boasting over 500 transport units, 25 state-of-the-art warehouses, and operations spanning 180+ countries.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-5 bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-700 space-y-2 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-brand-orange/10 text-brand-orange flex items-center justify-center">
                <Target className="w-5 h-5" />
              </div>
              <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">Our Mission</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Deliver every cargo unit safely, on-time, and with total transparency using advanced IoT tracking and dedicated transport solutions.
              </p>
            </div>

            <div className="p-5 bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-700 space-y-2 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-500 flex items-center justify-center">
                <Eye className="w-5 h-5" />
              </div>
              <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">Our Vision</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Become the world’s most trusted eco-friendly logistics provider by automating freight matching and eliminating supply chain friction.
              </p>
            </div>
          </div>
        </div>

        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1000"
            alt="SwiftRoute Logistics Terminal"
            className="rounded-3xl shadow-2xl border border-slate-200 dark:border-navy-700 object-cover w-full h-[450px]"
          />
          <div className="absolute -bottom-6 -left-6 bg-brand-orange text-white p-6 rounded-3xl shadow-xl space-y-1">
            <div className="text-3xl font-black font-mono">98%</div>
            <div className="text-xs font-bold uppercase tracking-wider">Historical On-Time Rate</div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="px-3.5 py-1 rounded-full bg-brand-orange/10 text-brand-orange text-xs font-bold uppercase tracking-wider">
            Executive Leadership
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
            Meet the Minds Behind SwiftRoute
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {leadership.map((ldr, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-navy-900 rounded-3xl border border-slate-200 dark:border-navy-700 overflow-hidden shadow-lg space-y-4 p-5 text-center"
            >
              <img
                src={ldr.avatar}
                alt={ldr.name}
                className="w-24 h-24 rounded-full object-cover mx-auto border-4 border-brand-orange"
              />
              <div>
                <h4 className="font-extrabold text-base text-slate-900 dark:text-white">{ldr.name}</h4>
                <div className="text-xs text-brand-orange font-semibold">{ldr.role}</div>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {ldr.bio}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications & Quality Compliance */}
      <section className="bg-navy-950 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h3 className="text-2xl sm:text-3xl font-extrabold">
            Certified Quality & Regulatory Compliance
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {[
              { name: 'ISO 9001:2015', desc: 'Quality Management Certified' },
              { name: 'GDP Certified', desc: 'Good Distribution Practice (Pharma)' },
              { name: 'TAPA Class A', desc: 'Transport Security Standard' },
              { name: 'HACCP Compliant', desc: 'Food & Beverage Safety Vaults' }
            ].map((cert, idx) => (
              <div key={idx} className="p-6 bg-navy-900 rounded-2xl border border-navy-800 space-y-1">
                <Award className="w-8 h-8 text-brand-orange mx-auto mb-2" />
                <div className="font-extrabold text-sm text-white">{cert.name}</div>
                <div className="text-xs text-slate-400">{cert.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
