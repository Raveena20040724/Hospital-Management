import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { DOCTORS } from '../data/mockData';
import { Seo } from '../components/common/Seo';
import { useAppointment } from '../context/AppointmentContext';
import {
  Star,
  Clock,
  Calendar,
  Award,
  BookOpen,
  CheckCircle,
  PhoneCall,
  MapPin,
  UserCheck,
  ShieldCheck
} from 'lucide-react';

export const DoctorProfilePage: React.FC = () => {
  const { doctorId } = useParams<{ doctorId: string }>();
  const { openBookingModal } = useAppointment();

  const doctor = DOCTORS.find((d) => d.id === doctorId) || DOCTORS[0];

  return (
    <>
      <Seo
        title={`${doctor.name} - ${doctor.department} Specialist | Medicare Plus`}
        description={`${doctor.name}, ${doctor.qualification} with ${doctor.experience} years experience in ${doctor.department}. Consultation fee ₹${doctor.consultationFee}.`}
      />

      <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-10 transition-colors font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          {/* Breadcrumb Navigation */}
          <div className="flex items-center space-x-2 text-xs font-semibold text-slate-500">
            <Link to="/" className="hover:text-blue-600">Home</Link>
            <span>/</span>
            <Link to="/doctors" className="hover:text-blue-600">Doctors</Link>
            <span>/</span>
            <span className="text-blue-600 dark:text-blue-400 font-bold">{doctor.name}</span>
          </div>

          {/* Doctor Header Banner Card */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-10 shadow-sm border border-slate-200/80 dark:border-slate-800 flex flex-col md:flex-row items-center md:items-start gap-8">
            <img
              src={doctor.image}
              alt={doctor.name}
              className="w-40 h-40 sm:w-48 sm:h-48 rounded-3xl object-cover shadow-xl border-4 border-blue-100 dark:border-slate-800 flex-shrink-0"
            />

            <div className="flex-grow space-y-4 text-center md:text-left">
              <div>
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 text-xs font-extrabold mb-2">
                  <span>{doctor.department} Department</span>
                </div>
                <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white">
                  {doctor.name}
                </h1>
                <p className="text-sm font-semibold text-slate-600 dark:text-slate-300 mt-1">
                  {doctor.qualification}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs font-semibold text-slate-600 dark:text-slate-400">
                <span className="flex items-center space-x-1 text-amber-500 bg-amber-50 dark:bg-amber-950/40 px-3 py-1 rounded-xl">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="font-extrabold">{doctor.rating}</span>
                  <span>({doctor.reviewsCount} Patient Reviews)</span>
                </span>
                <span className="bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-xl">
                  {doctor.experience} Years Clinical Experience
                </span>
                <span className="bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 px-3 py-1 rounded-xl font-bold">
                  Consultation Fee: ₹{doctor.consultationFee}
                </span>
              </div>

              <div className="pt-3 flex flex-wrap items-center justify-center md:justify-start gap-4">
                <button
                  onClick={() => openBookingModal(doctor.department, doctor.name)}
                  className="px-6 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-2xl shadow-xl flex items-center space-x-2 transition-transform hover:scale-105"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Appointment with {doctor.name}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Grid Layout: Details & Schedule Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Main Information */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* About Doctor */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm border border-slate-200/80 dark:border-slate-800 space-y-4">
                <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center space-x-2">
                  <UserCheck className="w-5 h-5 text-blue-600" />
                  <span>About Doctor</span>
                </h2>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {doctor.about || `${doctor.name} is a senior medical practitioner specialized in ${doctor.department} with over ${doctor.experience} years of clinical expertise, providing compassionate care and advanced medical treatments.`}
                </p>
              </div>

              {/* Specializations */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm border border-slate-200/80 dark:border-slate-800 space-y-4">
                <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center space-x-2">
                  <Award className="w-5 h-5 text-blue-600" />
                  <span>Areas of Specialization & Expertise</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {doctor.specialization.map((spec, idx) => (
                    <div key={idx} className="flex items-center space-x-2 p-3 rounded-2xl bg-blue-50/60 dark:bg-slate-800/60 border border-blue-100 dark:border-slate-800 text-xs font-bold text-slate-800 dark:text-slate-200">
                      <CheckCircle className="w-4 h-4 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education & Credentials */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm border border-slate-200/80 dark:border-slate-800 space-y-4">
                <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center space-x-2">
                  <BookOpen className="w-5 h-5 text-blue-600" />
                  <span>Education & Qualifications</span>
                </h2>
                <ul className="space-y-3 text-xs text-slate-700 dark:text-slate-300">
                  {(doctor.education || [doctor.qualification]).map((edu, idx) => (
                    <li key={idx} className="flex items-center space-x-2">
                      <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                      <span className="font-semibold">{edu}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Availability Sidebar */}
            <div className="space-y-6">
              
              {/* OPD Timing Card */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border border-slate-200/80 dark:border-slate-800 space-y-4">
                <h3 className="font-black text-lg text-slate-900 dark:text-white flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-blue-600" />
                  <span>OPD Consultation Schedule</span>
                </h3>

                <div className="space-y-3 text-xs">
                  <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 space-y-1">
                    <span className="font-bold text-slate-900 dark:text-white block">Available Days:</span>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {(doctor.availableDays || ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']).map((day) => (
                        <span key={day} className="px-2.5 py-1 rounded-lg bg-blue-600 text-white font-extrabold text-[10px]">
                          {day}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 space-y-1">
                    <span className="font-bold text-slate-900 dark:text-white block">OPD Time Slot:</span>
                    <span className="text-slate-600 dark:text-slate-300 font-semibold">{doctor.availableTime}</span>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 space-y-1">
                    <span className="font-bold text-slate-900 dark:text-white block">Consultation Fee:</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-black text-sm">₹{doctor.consultationFee} (Inc. Taxes)</span>
                  </div>
                </div>

                <button
                  onClick={() => openBookingModal(doctor.department, doctor.name)}
                  className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-2xl shadow-md transition-all"
                >
                  Book Appointment Now
                </button>
              </div>

            </div>

          </div>

        </div>
      </div>
    </>
  );
};
