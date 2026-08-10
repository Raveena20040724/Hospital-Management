import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import CountUp from 'react-countup';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { Seo } from '../components/common/Seo';
import { useAppointment } from '../context/AppointmentContext';
import {
  HOSPITAL_STATS,
  DEPARTMENTS,
  DOCTORS,
  HEALTH_PACKAGES,
  PATIENT_TESTIMONIALS,
  HOSPITAL_FAQS
} from '../data/mockData';
import {
  Heart,
  ShieldCheck,
  Award,
  PhoneCall,
  Calendar,
  Stethoscope,
  Activity,
  ArrowRight,
  ChevronRight,
  UserCheck,
  CheckCircle2,
  Clock,
  HelpCircle
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const { openBookingModal, dispatchAmbulance } = useAppointment();

  // Search Doctor / Department bar
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDoctors = DOCTORS.filter(
    (doc) =>
      doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="font-sans space-y-16 pb-16">
      <Seo
        title="Medicare Plus | Advanced Hospital Management System & Multispecialty Care"
        description="Premier multispecialty hospital offering 24/7 emergency trauma care, robotic joint surgeries, online doctor appointments, e-pharmacy, and diagnostic labs."
      />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white overflow-hidden pt-12 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-600/20 via-transparent to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-300 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-blue-400" />
              <span>NABH & JCI Accredited Hospital</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
              Advanced Medical Excellence, <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-sky-400">Compassionate Care.</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
              Equipped with 500+ beds, 24/7 Cath Labs, robotic joint restoration, 3T MRI, and Level-1 Trauma Emergency units. Book online OPD consultations or access 24/7 diagnostic labs instantly.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={() => openBookingModal()}
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-extrabold text-xs tracking-wider uppercase shadow-xl shadow-blue-600/30 hover:scale-105 transition-all flex items-center justify-center space-x-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Book OPD Doctor Slot</span>
              </button>

              <a
                href="tel:+18005559111"
                className="px-8 py-4 rounded-2xl bg-rose-600/90 hover:bg-rose-600 text-white font-extrabold text-xs tracking-wider uppercase shadow-xl hover:scale-105 transition-all flex items-center justify-center space-x-2 border border-rose-500/30"
              >
                <PhoneCall className="w-4 h-4" />
                <span>24/7 Emergency Hotline</span>
              </a>
            </div>

            {/* Quick Badges */}
            <div className="pt-6 grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-slate-800/80 text-xs">
              <div className="flex items-center space-x-2 text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>150+ Expert Doctors</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Cashless Insurance TPA</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Same-Day Lab Reports</span>
              </div>
            </div>

          </div>

          {/* Right Card / Doctor Quick Search */}
          <div className="lg:col-span-5 bg-white/10 backdrop-blur-xl p-8 rounded-3xl border border-white/20 shadow-2xl space-y-6 text-left">
            <div>
              <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">Find Doctor or Specialty</span>
              <h3 className="text-2xl font-extrabold text-white mt-1">Search & Book OPD</h3>
            </div>

            <input
              type="text"
              placeholder="Search by doctor name or specialty (e.g. Cardiology)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3.5 bg-slate-900/80 border border-slate-700 rounded-2xl text-xs font-semibold text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
              {filteredDoctors.slice(0, 3).map((doc) => (
                <div
                  key={doc.id}
                  onClick={() => openBookingModal(doc)}
                  className="p-3.5 bg-slate-900/60 hover:bg-slate-900 rounded-2xl border border-slate-800 flex items-center justify-between cursor-pointer group transition-all"
                >
                  <div className="flex items-center space-x-3">
                    <img src={doc.image} alt={doc.name} className="w-10 h-10 rounded-xl object-cover" />
                    <div className="text-xs">
                      <div className="font-extrabold text-white group-hover:text-blue-400">{doc.name}</div>
                      <div className="text-slate-400">{doc.department}</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold px-3 py-1 bg-blue-600/20 text-blue-300 rounded-full">
                    Book ${doc.consultationFee}
                  </span>
                </div>
              ))}
            </div>

            <Link
              to="/doctors"
              className="block text-center text-xs font-bold text-blue-300 hover:text-white transition-colors"
            >
              View All 150+ Doctors & Specialists →
            </Link>
          </div>

        </div>
      </section>

      {/* Hospital Impact Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {HOSPITAL_STATS.map((stat, idx) => (
            <div
              key={idx}
              className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl text-center space-y-1 hover:border-blue-500 transition-colors"
            >
              <div className="text-3xl font-black text-blue-600 dark:text-blue-400 font-mono">
                <CountUp end={stat.value} duration={2.5} decimals={stat.value % 1 !== 0 ? 1 : 0} />
                {stat.suffix}
              </div>
              <div className="text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Centers of Excellence / Specialties */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
            Medical Departments
          </span>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white">Centers of Excellence</h2>
          <p className="text-xs text-slate-500">World-class specialized healthcare institutes staffed by international fellowship doctors.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {DEPARTMENTS.map((dept) => (
            <div
              key={dept.id}
              className="group p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl hover:shadow-2xl transition-all duration-300 text-left space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center text-xl font-bold group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Stethoscope className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">
                  {dept.name}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                  {dept.shortDescription}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400">Head: {dept.headDoctor}</span>
                <Link
                  to={`/departments#${dept.id}`}
                  className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 group-hover:bg-blue-600 group-hover:text-white transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Doctors Carousel */}
      <section className="bg-slate-100 dark:bg-slate-950 py-16 px-4 sm:px-6 lg:px-8 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-left space-y-1">
              <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">Leading Specialists</span>
              <h2 className="text-3xl font-black text-slate-900 dark:text-white">Meet Our Chief Medical Officers</h2>
            </div>
            <Link
              to="/doctors"
              className="px-6 py-3 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs font-extrabold text-slate-800 dark:text-white rounded-2xl shadow-sm hover:border-blue-500 transition-all"
            >
              View Full Medical Directory →
            </Link>
          </div>

          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 4 }
            }}
            autoplay={{ delay: 3500 }}
            pagination={{ clickable: true }}
            className="pb-12"
          >
            {DOCTORS.map((doc) => (
              <SwiperSlide key={doc.id}>
                <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-lg text-left space-y-4 h-full flex flex-col justify-between">
                  <div className="space-y-3">
                    <img
                      src={doc.image}
                      alt={doc.name}
                      className="w-full h-48 rounded-2xl object-cover"
                    />
                    <div>
                      <h3 className="text-base font-extrabold text-slate-900 dark:text-white">{doc.name}</h3>
                      <p className="text-xs font-bold text-blue-600 dark:text-blue-400">{doc.department}</p>
                    </div>
                    <p className="text-[11px] text-slate-500 line-clamp-2">{doc.qualification}</p>
                  </div>

                  <button
                    onClick={() => openBookingModal(doc)}
                    className="w-full py-3 bg-blue-50 hover:bg-blue-600 dark:bg-blue-950/60 dark:hover:bg-blue-600 text-blue-700 dark:text-blue-300 hover:text-white text-xs font-extrabold rounded-xl transition-all"
                  >
                    Book Consultation (${doc.consultationFee})
                  </button>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Health Checkup Packages */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
            Preventive Healthcare
          </span>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white">Full Body Health Packages</h2>
          <p className="text-xs text-slate-500">Comprehensive screening profiles with home sample collection & same-day online reports.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {HEALTH_PACKAGES.slice(0, 3).map((pkg) => (
            <div
              key={pkg.id}
              className="p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl flex flex-col justify-between space-y-6 text-left relative overflow-hidden"
            >
              {pkg.isPopular && (
                <span className="absolute top-4 right-4 px-3 py-1 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[10px] font-extrabold uppercase rounded-full shadow-md">
                  Most Popular
                </span>
              )}

              <div className="space-y-4">
                <div>
                  <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase">{pkg.category}</span>
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">{pkg.name}</h3>
                </div>

                <div className="flex items-baseline space-x-2">
                  <span className="text-3xl font-black text-slate-900 dark:text-white">${pkg.price}</span>
                  <span className="text-xs text-slate-400 line-through">${pkg.originalPrice}</span>
                  <span className="text-xs font-bold text-emerald-500">{pkg.discount}</span>
                </div>

                <p className="text-xs text-slate-500 leading-relaxed">{pkg.description}</p>

                <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
                  {pkg.testsIncluded.slice(0, 5).map((t, i) => (
                    <li key={i} className="flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to="/diagnostics"
                className="w-full py-3.5 text-center bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold uppercase rounded-2xl shadow-lg transition-all"
              >
                Book Health Package Now
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Patient Testimonials */}
      <section className="bg-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-8 text-center">
          <div className="space-y-2">
            <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">Patient Success Stories</span>
            <h2 className="text-3xl font-black">Trusted by Over 50,000 Recovered Patients</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PATIENT_TESTIMONIALS.map((test) => (
              <div key={test.id} className="p-8 bg-slate-800/80 rounded-3xl border border-slate-700/80 space-y-4 text-left">
                <div className="flex items-center space-x-3">
                  <img src={test.image} alt={test.patientName} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <div className="font-extrabold text-sm text-white">{test.patientName}</div>
                    <div className="text-xs text-blue-400">{test.treatment}</div>
                  </div>
                </div>

                <p className="text-xs text-slate-300 italic leading-relaxed">
                  "{test.feedback}"
                </p>

                <div className="text-[10px] text-slate-400 pt-2 border-t border-slate-700">
                  Doctor: <span className="text-white font-bold">{test.doctorName}</span> • {test.date}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
            Frequently Asked Questions
          </span>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white">Patient Assistance & OPD Info</h2>
        </div>

        <div className="space-y-4">
          {HOSPITAL_FAQS.map((faq, idx) => (
            <div key={idx} className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 text-left space-y-2">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center space-x-2">
                <HelpCircle className="w-5 h-5 text-blue-500 flex-shrink-0" />
                <span>{faq.question}</span>
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed pl-7">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
