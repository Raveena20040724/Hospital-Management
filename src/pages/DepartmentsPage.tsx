import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../components/common/Seo';
import { DEPARTMENTS } from '../data/mockData';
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
  ArrowRight,
  Search
} from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Heart: <Heart className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
  Brain: <Brain className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
  Bone: <Bone className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
  Baby: <Baby className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
  Sparkles: <Sparkles className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
  Ear: <Ear className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
  Activity: <Activity className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
  UserPlus: <UserPlus className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
  Stethoscope: <Stethoscope className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
  Scissors: <Scissors className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
  Cross: <Cross className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
  Wind: <Wind className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
  Droplet: <Droplet className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
  ShieldAlert: <ShieldAlert className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
  Eye: <Eye className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
  Smile: <Smile className="w-6 h-6 text-blue-600 dark:text-blue-400" />
};

export const DepartmentsPage: React.FC = () => {
  const { openBookingModal } = useAppointment();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDepts = DEPARTMENTS.filter(
    (dept) =>
      dept.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dept.shortDescription.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <Seo
        title="Medical Departments & Centers of Excellence | Medicare Plus"
        description="Explore 16 specialized medical departments: Cardiology, Neurology, Orthopedics, Pediatrics, Gynecology, Dermatology, ENT, Oncology, Gastroenterology, Urology & more."
      />

      <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-12 transition-colors font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 text-xs font-extrabold uppercase tracking-widest border border-blue-200 dark:border-blue-900/50">
              Centers of Excellence
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
              16 Medical Departments
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Equipped with 24/7 ICUs, catheterization labs, robotic surgery suites, digital diagnostic labs, and internationally trained clinical specialists.
            </p>
          </div>

          {/* Search Input */}
          <div className="max-w-md mx-auto relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
            <input
              type="text"
              placeholder="Search department or medical specialty..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-xs font-semibold text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none shadow-sm"
            />
          </div>

          {/* Departments Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDepts.map((dept) => (
              <div
                key={dept.id}
                id={dept.id}
                className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="relative h-48 rounded-2xl overflow-hidden">
                    <img
                      src={dept.image}
                      alt={dept.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-white/90 dark:bg-slate-950/90 backdrop-blur-md flex items-center justify-center shadow-md">
                      {iconMap[dept.iconName] || <Stethoscope className="w-5 h-5 text-blue-600" />}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-black text-slate-900 dark:text-white">{dept.name}</h3>
                      <span className="text-[10px] font-bold px-2.5 py-1 bg-blue-50 dark:bg-slate-800 text-blue-600 dark:text-blue-400 rounded-lg">
                        {dept.availableDoctorsCount || 3} Doctors
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                      {dept.shortDescription}
                    </p>
                  </div>

                  <div className="space-y-1.5 pt-1">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">
                      Key Services:
                    </span>
                    {dept.keyServices.slice(0, 3).map((service, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-xs text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
                        <span className="truncate">{service}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 flex items-center gap-3 border-t border-slate-100 dark:border-slate-800 mt-6">
                  <Link
                    to={`/departments/${dept.id}`}
                    className="flex-1 py-2.5 bg-blue-50 dark:bg-slate-800 text-blue-600 dark:text-blue-400 hover:bg-blue-600 hover:text-white font-extrabold text-xs rounded-xl text-center transition-colors flex items-center justify-center space-x-1"
                  >
                    <span>View Department</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <button
                    onClick={() => openBookingModal(dept.name)}
                    className="py-2.5 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-extrabold text-xs rounded-xl hover:from-blue-700 hover:to-indigo-700 shadow transition-all"
                  >
                    Book
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </>
  );
};
