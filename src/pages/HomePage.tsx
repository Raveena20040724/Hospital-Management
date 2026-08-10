import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import CountUp from 'react-countup';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { Seo } from '../components/common/Seo';
import { ShipmentTracker } from '../components/tracking/ShipmentTracker';
import { PriceCalculator } from '../components/forms/PriceCalculator';
import { InteractiveMap } from '../components/common/InteractiveMap';
import { QuoteForm } from '../components/forms/QuoteForm';
import {
  COMPANY_STATS,
  LOGISTICS_SERVICES,
  VEHICLES,
  WAREHOUSES,
  INDUSTRIES,
  TESTIMONIALS,
  BLOG_POSTS,
  FAQS
} from '../data/mockData';
import {
  Truck,
  ShieldCheck,
  Clock,
  Award,
  Globe,
  CheckCircle2,
  ChevronRight,
  ArrowRight,
  MapPin,
  Building2,
  Cpu,
  Star,
  Plus,
  Minus,
  Navigation as NavIcon,
  PackageCheck,
  Zap,
  BarChart3,
  PhoneCall,
  Search
} from 'lucide-react';

const CountUpComponent: any = (CountUp as any)?.default || CountUp;
const SwiperComponent: any = (Swiper as any)?.default || Swiper;
const SwiperSlideComponent: any = (SwiperSlide as any)?.default || SwiperSlide;

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  const processSteps = [
    { step: 1, title: 'Shipment Request', desc: 'Submit specs online or via API.' },
    { step: 2, title: 'Pickup Scheduling', desc: 'Automated dock driver dispatch.' },
    { step: 3, title: 'Packaging & Docs', desc: 'Barcoded manifests & customs.' },
    { step: 4, title: 'Route Planning', desc: 'AI traffic & fuel optimization.' },
    { step: 5, title: 'Transportation', desc: 'Live GPS monitored transit.' },
    { step: 6, title: 'Real-Time Tracking', desc: '24/7 telemetry customer portal.' },
    { step: 7, title: 'Delivery Confirmation', desc: 'Digital pPOD & photo proof.' },
    { step: 8, title: 'Customer Feedback', desc: 'Automated rating & audit.' }
  ];

  return (
    <div className="space-y-20 pb-20 overflow-x-hidden">
      <Seo title="Home | SwiftRoute Freight, Warehousing & Supply Chain" />

      {/* HERO BANNER SECTION */}
      <section className="relative bg-gradient-to-r from-navy-950 via-slate-900 to-navy-950 text-white min-h-[85vh] flex items-center overflow-hidden py-16 sm:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(#f97316_1px,transparent_1px)] [background-size:32px_32px] opacity-15" />
        <div className="absolute -right-20 -top-20 w-96 h-96 bg-brand-orange/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-20 -bottom-20 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Content Left */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-brand-orange/20 border border-brand-orange/40 text-brand-orange text-xs sm:text-sm font-bold tracking-wide backdrop-blur-md">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-orange animate-ping" />
              <span>Next-Gen Transport & Warehousing Ecosystem</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight">
              Smart Logistics Solutions for <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange via-amber-400 to-orange-400">Faster Business Growth</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              We provide secure, reliable, and technology-driven transportation, warehousing, freight, and supply chain services.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/contact#quote"
                className="px-8 py-4 bg-gradient-to-r from-brand-orange to-amber-600 hover:from-amber-600 hover:to-brand-orange text-white font-extrabold text-sm sm:text-base rounded-2xl shadow-xl shadow-brand-orange/30 transition-all transform hover:-translate-y-0.5 flex items-center space-x-2"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/services"
                className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold text-sm sm:text-base rounded-2xl backdrop-blur-md border border-white/20 transition-all flex items-center space-x-2"
              >
                <span>Explore Services</span>
                <ChevronRight className="w-5 h-5 opacity-70" />
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="pt-6 grid grid-cols-3 gap-4 border-t border-white/10 text-xs text-slate-300 font-semibold">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>100% Insured Fleet</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-brand-orange shrink-0" />
                <span>98% On-Time Guarantee</span>
              </div>
              <div className="flex items-center space-x-2">
                <Globe className="w-5 h-5 text-sky-400 shrink-0" />
                <span>180+ Global Routes</span>
              </div>
            </div>

          </div>

          {/* Hero Shipment Tracking Floating Box Right */}
          <div className="lg:col-span-5 relative">
            
            {/* Floating Live Card Badge 1 */}
            <div className="absolute -top-6 -left-6 z-20 bg-white/90 dark:bg-navy-900/90 backdrop-blur-md p-3.5 rounded-2xl shadow-2xl border border-slate-200 dark:border-navy-700 hidden sm:flex items-center space-x-3 text-xs">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-500 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <div className="font-extrabold text-slate-900 dark:text-white">SR-884920 Delivered</div>
                <div className="text-[11px] text-slate-500">New York Dock • Just Now</div>
              </div>
            </div>

            {/* Floating Live Card Badge 2 */}
            <div className="absolute -bottom-6 -right-6 z-20 bg-white/90 dark:bg-navy-900/90 backdrop-blur-md p-3.5 rounded-2xl shadow-2xl border border-slate-200 dark:border-navy-700 hidden sm:flex items-center space-x-3 text-xs">
              <div className="w-10 h-10 rounded-xl bg-brand-orange/20 text-brand-orange flex items-center justify-center">
                <Truck className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <div className="font-extrabold text-slate-900 dark:text-white">Active Convoys</div>
                <div className="text-[11px] text-slate-500">500+ Vehicles Monitored</div>
              </div>
            </div>

            <div className="relative z-10">
              <ShipmentTracker />
            </div>

          </div>

        </div>
      </section>

      {/* ANIMATED COMPANY STATS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-navy-950 via-slate-900 to-navy-950 p-8 sm:p-12 rounded-3xl border border-navy-800 shadow-2xl grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 text-center">
          {COMPANY_STATS.map((stat, idx) => (
            <div key={idx} className="space-y-1">
              <div className="text-3xl sm:text-4xl font-black text-brand-orange font-mono">
                {typeof CountUpComponent === 'function' || typeof CountUpComponent === 'object' ? (
                  <CountUpComponent end={stat.value} duration={2.5} separator="," />
                ) : (
                  stat.value.toLocaleString()
                )}
                {stat.suffix}
              </div>
              <div className="text-xs sm:text-sm font-semibold text-slate-300">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="px-3.5 py-1 rounded-full bg-brand-orange/10 text-brand-orange text-xs font-bold uppercase tracking-wider">
            Comprehensive Logistics Solutions
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            End-to-End Transportation & Supply Services
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Engineered for reliability, speed, and precision across every transport vector.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {LOGISTICS_SERVICES.map((srv) => (
            <div
              key={srv.id}
              className="bg-white dark:bg-navy-900 rounded-3xl border border-slate-200 dark:border-navy-700 overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                {/* Image header */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={srv.image}
                    alt={srv.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
                  <span className="absolute top-4 right-4 px-3 py-1 bg-navy-950/80 backdrop-blur-md text-brand-orange text-xs font-bold rounded-full">
                    {srv.pricingStartingAt}
                  </span>
                </div>

                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white group-hover:text-brand-orange transition-colors">
                    {srv.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                    {srv.shortDescription}
                  </p>

                  <div className="space-y-1.5 pt-2">
                    {srv.keyFeatures.slice(0, 3).map((ft, fidx) => (
                      <div key={fidx} className="flex items-center space-x-2 text-xs text-slate-500 dark:text-slate-400">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                        <span className="truncate">{ft}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <Link
                  to={`/services#${srv.id}`}
                  className="w-full py-3 bg-slate-100 dark:bg-navy-950 hover:bg-brand-orange hover:text-white dark:hover:bg-brand-orange text-slate-800 dark:text-slate-200 font-bold text-xs rounded-xl transition-all flex items-center justify-center space-x-2 group-hover:shadow-md"
                >
                  <span>Learn More & View Specs</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* DELIVERY PRICE CALCULATOR WIDGET SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PriceCalculator />
      </section>

      {/* 24/7 PHARMA & MEDICAL DELIVERY FEATURE BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-navy-950 via-slate-900 to-navy-950 rounded-3xl p-8 sm:p-12 border border-brand-orange/30 shadow-2xl relative overflow-hidden text-white flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-xl relative z-10">
            <span className="px-3.5 py-1 rounded-full bg-brand-orange/20 border border-brand-orange/40 text-brand-orange text-xs font-black uppercase tracking-wider inline-flex items-center space-x-1.5">
              <Zap className="w-3.5 h-3.5 animate-pulse text-brand-orange" />
              <span>24/7 Pharma & Express Medicine Store</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-black leading-tight">
              Emergency Medicines & First Aid Delivered <span className="text-brand-orange">In 35 Minutes</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Order prescription drugs, fever relief, blood pressure monitors, trauma kits, and vitamins 24 hours a day, 7 days a week. Add items directly to your cart for instant local dispatch.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/pharma"
                className="px-6 py-3 bg-gradient-to-r from-brand-orange to-amber-600 hover:from-amber-600 hover:to-brand-orange text-white font-extrabold text-xs rounded-xl shadow-lg shadow-brand-orange/30 transition-all flex items-center space-x-2"
              >
                <span>Shop 24/7 Pharma Store</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 w-full lg:w-auto relative z-10">
            <div className="p-4 bg-navy-900/90 border border-navy-700 rounded-2xl space-y-1 text-center">
              <span className="text-2xl font-black text-brand-orange font-mono">24/7</span>
              <p className="text-[11px] font-bold text-slate-300">Live Express Delivery</p>
            </div>
            <div className="p-4 bg-navy-900/90 border border-navy-700 rounded-2xl space-y-1 text-center">
              <span className="text-2xl font-black text-emerald-400 font-mono">35 Mins</span>
              <p className="text-[11px] font-bold text-slate-300">Avg Doorstep ETA</p>
            </div>
            <div className="p-4 bg-navy-900/90 border border-navy-700 rounded-2xl space-y-1 text-center">
              <span className="text-2xl font-black text-amber-400 font-mono">100%</span>
              <p className="text-[11px] font-bold text-slate-300">Genuine & Certified</p>
            </div>
            <div className="p-4 bg-navy-900/90 border border-navy-700 rounded-2xl space-y-1 text-center">
              <span className="text-2xl font-black text-blue-400 font-mono">FREE</span>
              <p className="text-[11px] font-bold text-slate-300">Shipping over $50</p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="px-3.5 py-1 rounded-full bg-brand-orange/10 text-brand-orange text-xs font-bold uppercase tracking-wider">
            The SwiftRoute Advantage
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Why Leading Enterprises Trust SwiftRoute
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Unrivaled nationwide network performance backed by smart technology.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: 'Guaranteed On-Time Delivery', desc: '98% historical on-time arrival rate with automated delay resolution protocols.', icon: Clock },
            { title: 'Real-Time Telemetry Tracking', desc: 'GPS-enabled tracking with live temperature, humidity, and location feeds.', icon: NavIcon },
            { title: 'Modern Eco-Fleet', desc: 'Over 500 late-model fuel-efficient, Euro-6, and electric transport units.', icon: Truck },
            { title: 'Secure Sealed Cargo Handling', desc: 'Tamper-evident digital lock seals and 24/7 CCTV yard monitoring.', icon: ShieldCheck },
            { title: 'Experienced Certified Drivers', desc: 'HAZMAT & GDP certified commercial drivers with 10+ years average safety record.', icon: Award },
            { title: 'Nationwide & Global Coverage', desc: 'Seamless transit across all US states, Canada, Mexico, and 180+ countries.', icon: Globe },
            { title: 'Transparent Competitive Pricing', desc: 'No hidden surcharges. Clear volume discounts and predictable freight tariffs.', icon: BarChart3 },
            { title: '24×7 Customer Operations', desc: 'Direct access to live dispatch operators and personal account managers.', icon: PhoneCall },
            { title: 'Full Cargo Insurance', desc: 'Comprehensive freight coverage up to $5M per load with instant claims.', icon: PackageCheck },
            { title: 'Technology-Enabled Operations', desc: 'Automated API sync with Shopify, SAP, Oracle, and enterprise WMS systems.', icon: Cpu }
          ].map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <div
                key={idx}
                className="bg-white dark:bg-navy-900 p-6 rounded-3xl border border-slate-200 dark:border-navy-700 shadow-sm hover:shadow-xl transition-all duration-300 space-y-3 group"
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center group-hover:scale-110 transition-transform">
                  <IconComponent className="w-6 h-6 stroke-[2.2]" />
                </div>
                <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* STEP-BY-STEP LOGISTICS PROCESS TIMELINE */}
      <section className="bg-navy-950 text-white py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="px-3.5 py-1 rounded-full bg-brand-orange/20 text-brand-orange text-xs font-bold uppercase tracking-wider">
              Seamless Workflow
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Our 8-Step Precision Logistics Process
            </h2>
            <p className="text-sm text-slate-400">
              From order booking to final recipient sign-off, every step is rigorously monitored.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((st) => (
              <div
                key={st.step}
                className="bg-navy-900 p-6 rounded-3xl border border-navy-800 relative group hover:border-brand-orange transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="w-10 h-10 rounded-xl bg-brand-orange text-white font-mono font-black text-lg flex items-center justify-center shadow-lg shadow-brand-orange/30">
                    0{st.step}
                  </span>
                  <Zap className="w-5 h-5 text-brand-orange opacity-40 group-hover:opacity-100 transition-opacity" />
                </div>
                <h4 className="text-base font-bold text-white mb-1">
                  {st.title}
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {st.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROUTE & COVERAGE MAP SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="px-3.5 py-1 rounded-full bg-brand-orange/10 text-brand-orange text-xs font-bold uppercase tracking-wider">
              Active Network Map
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-2">
              Nationwide Distribution Hubs & Corridors
            </h2>
          </div>
          <Link
            to="/warehousing"
            className="text-brand-orange text-xs font-bold flex items-center space-x-1 hover:underline"
          >
            <span>View All 25+ Warehouse Locations</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <InteractiveMap height="h-[500px]" />
      </section>

      {/* FLEET SECTION PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="px-3.5 py-1 rounded-full bg-brand-orange/10 text-brand-orange text-xs font-bold uppercase tracking-wider">
              Fleet Capabilities
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-2">
              Modern Transport Vehicles for Every Cargo Type
            </h2>
          </div>
          <Link
            to="/fleet"
            className="text-brand-orange text-xs font-bold flex items-center space-x-1 hover:underline"
          >
            <span>Explore Full Vehicle Fleet Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {VEHICLES.slice(0, 4).map((vh) => (
            <div
              key={vh.id}
              className="bg-white dark:bg-navy-900 rounded-3xl border border-slate-200 dark:border-navy-700 overflow-hidden shadow-lg hover:shadow-xl transition-all"
            >
              <div className="h-44 overflow-hidden relative">
                <img
                  src={vh.image}
                  alt={vh.name}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 px-3 py-1 bg-navy-950/80 backdrop-blur-md text-white text-[11px] font-bold rounded-full">
                  {vh.type}
                </span>
              </div>

              <div className="p-5 space-y-3">
                <h4 className="font-extrabold text-base text-slate-900 dark:text-white">
                  {vh.name}
                </h4>
                <div className="text-xs space-y-1 text-slate-600 dark:text-slate-400">
                  <div className="flex justify-between">
                    <span>Capacity:</span>
                    <span className="font-mono font-bold text-slate-900 dark:text-white">{vh.loadCapacity}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Dimensions:</span>
                    <span className="font-mono">{vh.dimensions}</span>
                  </div>
                </div>

                <Link
                  to="/contact#quote"
                  className="w-full py-2.5 bg-brand-orange text-white font-bold text-xs rounded-xl flex items-center justify-center space-x-1 shadow-md hover:bg-brand-orange-hover transition-colors"
                >
                  <span>Request Vehicle</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* INDUSTRIES SERVED PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="px-3.5 py-1 rounded-full bg-brand-orange/10 text-brand-orange text-xs font-bold uppercase tracking-wider">
            Industry Expertise
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
            Tailored Logistics for 12 Key Industries
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {INDUSTRIES.map((ind) => (
            <Link
              key={ind.id}
              to="/industries"
              className="bg-white dark:bg-navy-900 p-5 rounded-2xl border border-slate-200 dark:border-navy-700 hover:border-brand-orange text-center space-y-2 hover:shadow-lg transition-all group"
            >
              <div className="w-10 h-10 mx-auto rounded-xl bg-slate-100 dark:bg-navy-950 group-hover:bg-brand-orange text-slate-700 dark:text-slate-200 group-hover:text-white flex items-center justify-center transition-colors">
                <Truck className="w-5 h-5" />
              </div>
              <div className="font-extrabold text-xs text-slate-900 dark:text-white truncate">
                {ind.title}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CLIENT TESTIMONIALS SLIDER SECTION */}
      <section className="bg-slate-100 dark:bg-navy-900/60 py-20 border-y border-slate-200 dark:border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="px-3.5 py-1 rounded-full bg-brand-orange/10 text-brand-orange text-xs font-bold uppercase tracking-wider">
              Client Feedback
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
              What Our Freight Partners Say
            </h2>
          </div>

          <SwiperComponent
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 }
            }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            className="pb-12"
          >
            {TESTIMONIALS.map((t) => (
              <SwiperSlideComponent key={t.id}>
                <div className="bg-white dark:bg-navy-900 p-8 rounded-3xl border border-slate-200 dark:border-navy-700 shadow-xl space-y-4 h-full flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-1 text-amber-400">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 stroke-none" />
                      ))}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 italic leading-relaxed">
                      "{t.feedback}"
                    </p>
                  </div>

                  <div className="flex items-center space-x-3 pt-4 border-t border-slate-100 dark:border-navy-800">
                    <img
                      src={t.avatar}
                      alt={t.clientName}
                      className="w-11 h-11 rounded-full object-cover border-2 border-brand-orange"
                    />
                    <div>
                      <div className="font-extrabold text-sm text-slate-900 dark:text-white">
                        {t.clientName}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        {t.role}, <span className="text-brand-orange font-semibold">{t.company}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlideComponent>
            ))}
          </SwiperComponent>
        </div>
      </section>

      {/* REQUEST QUOTE FORM EMBED */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <QuoteForm />
      </section>

      {/* FAQ SECTION ACCORDION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-3">
          <span className="px-3.5 py-1 rounded-full bg-brand-orange/10 text-brand-orange text-xs font-bold uppercase tracking-wider">
            Frequently Asked Questions
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
            Everything You Need to Know About Shipping
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-700 overflow-hidden shadow-sm transition-all"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full px-6 py-4 text-left font-bold text-sm sm:text-base text-slate-900 dark:text-white flex items-center justify-between space-x-4"
                >
                  <span>{faq.question}</span>
                  {isOpen ? (
                    <Minus className="w-5 h-5 text-brand-orange shrink-0" />
                  ) : (
                    <Plus className="w-5 h-5 text-slate-400 shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-navy-800 pt-3 animate-fadeIn">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
};
