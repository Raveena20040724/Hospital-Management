import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { DEPARTMENTS, DOCTORS, HOSPITAL_FAQS } from '../data/mockData';
import { Seo } from '../components/common/Seo';
import { useAppointment } from '../context/AppointmentContext';
import {
  Heart,
  Brain,
  Bone,
  Baby,
  Sparkles,
  Ear,
  Activity,
  UserPlus,
  Stethoscope,
  Scissors,
  Cross,
  Wind,
  Droplet,
  ShieldAlert,
  Eye,
  Smile,
  CheckCircle2,
  Calendar,
  PhoneCall,
  MapPin,
  ArrowRight,
  Clock,
  HelpCircle
} from 'lucide-react';
import { motion } from 'framer-motion';

const iconMap: Record<string, React.ReactNode> = {
  Heart: <Heart className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
  Brain: <Brain className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
  Bone: <Bone className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
  Baby: <Baby className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
  Sparkles: <Sparkles className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
  Ear: <Ear className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
  Activity: <Activity className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
  UserPlus: <UserPlus className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
  Stethoscope: <Stethoscope className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
  Scissors: <Scissors className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
  Cross: <Cross className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
  Wind: <Wind className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
  Droplet: <Droplet className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
  ShieldAlert: <ShieldAlert className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
  Eye: <Eye className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
  Smile: <Smile className="w-8 h-8 text-blue-600 dark:text-blue-400" />
};

export const DepartmentDetailsPage: React.FC = () => {
  const { departmentId } = useParams<{ departmentId: string }>();
  const navigate = useNavigate();
  const { openBookingModal } = useAppointment();

  const department = DEPARTMENTS.find((d) => d.id === departmentId) || DEPARTMENTS[0];
  const assignedDoctors = DOCTORS.filter((doc) => doc.department.toLowerCase().includes(department.name.toLowerCase()) || department.name.toLowerCase().includes(doc.department.toLowerCase()));

  return (
    <>
      <Seo
        title={`${department.name} Department | Medicare Plus Hospital`}
        description={department.description}
      />

      <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-10 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Breadcrumb Navigation */}
          <div className="flex items-center space-x-2 text-xs font-semibold text-slate-500">
            <Link to="/" className="hover:text-blue-600">Home</Link>
            <span>/</span>
            <Link to="/departments" className="hover:text-blue-600">Departments</Link>
            <span>/</span>
            <span className="text-blue-600 dark:text-blue-400 font-bold">{department.name}</span>
          </div>

          {/* Department Hero Section */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white min-h-[380px] flex items-center">
            <img
              src={department.image}
              alt={department.name}
              className="absolute inset-0 w-full h-full object-cover opacity-25"
            />
            <div className="relative p-8 sm:p-12 max-w-3xl space-y-6">
              <div className="inline-flex items-center space-x-3 bg-white/10 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/20">
                {iconMap[department.iconName] || <Stethoscope className="w-6 h-6 text-white" />}
                <span className="font-extrabold text-sm uppercase tracking-wider text-blue-200">Department of Excellence</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                {department.name}
              </h1>

              <p className="text-base text-slate-200 leading-relaxed font-normal">
                {department.description}
              </p>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => openBookingModal(department.name)}
                  className="px-6 py-3.5 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-2xl shadow-xl flex items-center space-x-2 transition-transform hover:scale-105"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Department Appointment</span>
                </button>
                <a
                  href={`tel:${department.phone}`}
                  className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-extrabold text-xs uppercase tracking-wider rounded-2xl border border-white/20 flex items-center space-x-2 backdrop-blur-md"
                >
                  <PhoneCall className="w-4 h-4 text-emerald-400" />
                  <span>Direct Desk: {department.phone}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Grid Layout: Key Treatments, Procedures & Details */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-10">
              
              {/* Overview & Key Services */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm border border-slate-200/80 dark:border-slate-800 space-y-6">
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                  Key Medical Services Offered
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {department.keyServices.map((service, idx) => (
                    <div key={idx} className="flex items-start space-x-3 p-3.5 rounded-2xl bg-blue-50/50 dark:bg-slate-800/50 border border-blue-100/50 dark:border-slate-800">
                      <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                      <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">{service}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Treatments */}
              {department.keyTreatments && (
                <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm border border-slate-200/80 dark:border-slate-800 space-y-6">
                  <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                    Advanced Surgical & Clinical Treatments
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {department.keyTreatments.map((treatment, idx) => (
                      <div key={idx} className="flex items-start space-x-3 p-3.5 rounded-2xl bg-emerald-50/50 dark:bg-slate-800/50 border border-emerald-100/50 dark:border-slate-800">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">{treatment}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Diagnostic Procedures */}
              {department.diagnosticProcedures && (
                <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm border border-slate-200/80 dark:border-slate-800 space-y-6">
                  <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                    Specialized Diagnostic Procedures
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {department.diagnosticProcedures.map((proc, idx) => (
                      <div key={idx} className="flex items-start space-x-3 p-3.5 rounded-2xl bg-indigo-50/50 dark:bg-slate-800/50 border border-indigo-100/50 dark:border-slate-800">
                        <CheckCircle2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400 flex-shrink-0 mt-0.5" />
                        <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">{proc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Available Department Doctors */}
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                    Specialist Doctors in {department.name}
                  </h2>
                  <Link to="/doctors" className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline">
                    View All Doctors →
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {(assignedDoctors.length > 0 ? assignedDoctors : DOCTORS.slice(0, 2)).map((doc) => (
                    <div
                      key={doc.id}
                      className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border border-slate-200/80 dark:border-slate-800 space-y-4 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center space-x-4">
                        <img
                          src={doc.image}
                          alt={doc.name}
                          className="w-16 h-16 rounded-2xl object-cover border border-slate-200 dark:border-slate-700"
                        />
                        <div>
                          <h3 className="font-extrabold text-base text-slate-900 dark:text-white">{doc.name}</h3>
                          <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">{doc.qualification}</p>
                          <p className="text-[11px] text-slate-500">{doc.experience} Years Experience</p>
                        </div>
                      </div>

                      <div className="pt-2 flex items-center justify-between border-t border-slate-100 dark:border-slate-800">
                        <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                          Fee: ₹{doc.consultationFee}
                        </span>
                        <Link
                          to={`/doctors/${doc.id}`}
                          className="px-3.5 py-1.5 bg-blue-50 dark:bg-slate-800 text-blue-600 dark:text-blue-400 hover:bg-blue-600 hover:text-white text-xs font-bold rounded-xl transition-colors"
                        >
                          View Profile
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Sidebar Info & Appointment Card */}
            <div className="space-y-6">
              
              {/* Department Location & Details Card */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border border-slate-200/80 dark:border-slate-800 space-y-4">
                <h3 className="font-black text-lg text-slate-900 dark:text-white">Department Information</h3>
                
                <div className="space-y-3 text-xs">
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-4 h-4 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-slate-900 dark:text-white block">Location / OPD Room:</span>
                      <span className="text-slate-600 dark:text-slate-400">{department.roomNumber}</span>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <PhoneCall className="w-4 h-4 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-slate-900 dark:text-white block">Direct Helpline:</span>
                      <a href={`tel:${department.phone}`} className="text-blue-600 font-bold hover:underline">
                        {department.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Clock className="w-4 h-4 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-slate-900 dark:text-white block">OPD Working Hours:</span>
                      <span className="text-slate-600 dark:text-slate-400">Mon - Sat (08:00 AM - 08:00 PM)</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => openBookingModal(department.name)}
                  className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-2xl shadow-md transition-all"
                >
                  Book OPD Appointment
                </button>
              </div>

              {/* Quick FAQ Card */}
              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-6 text-white space-y-4 shadow-lg">
                <div className="flex items-center space-x-2">
                  <HelpCircle className="w-5 h-5 text-blue-200" />
                  <h3 className="font-extrabold text-base">Department FAQs</h3>
                </div>
                <p className="text-xs text-blue-100 leading-relaxed">
                  Have questions regarding treatments, consultations, or insurance pre-authorizations for {department.name}?
                </p>
                <Link
                  to="/contact"
                  className="inline-block px-4 py-2.5 bg-white text-blue-700 hover:bg-blue-50 font-bold text-xs rounded-xl shadow transition-colors"
                >
                  Contact Department Desk
                </Link>
              </div>

            </div>

          </div>

        </div>
      </div>
    </>
  );
};
