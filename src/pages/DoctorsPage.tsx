import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../components/common/Seo';
import { DOCTORS, DEPARTMENTS } from '../data/mockData';
import { useAppointment } from '../context/AppointmentContext';
import { Doctor } from '../types';
import { Search, Star, Calendar, UserCheck, RefreshCw, Filter } from 'lucide-react';

export const DoctorsPage: React.FC = () => {
  const { openBookingModal } = useAppointment();
  const [selectedDept, setSelectedDept] = useState<string>('All');
  const [selectedExp, setSelectedExp] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredDoctors = DOCTORS.filter((doc) => {
    const matchesDept = selectedDept === 'All' || doc.department.toLowerCase().includes(selectedDept.toLowerCase());
    const matchesQuery =
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.qualification.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.specialization.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));

    let matchesExp = true;
    if (selectedExp === '15+') matchesExp = doc.experience >= 15;
    else if (selectedExp === '10-15') matchesExp = doc.experience >= 10 && doc.experience < 15;
    else if (selectedExp === '<10') matchesExp = doc.experience < 10;

    return matchesDept && matchesQuery && matchesExp;
  });

  const handleReset = () => {
    setSelectedDept('All');
    setSelectedExp('All');
    setSearchQuery('');
  };

  return (
    <>
      <Seo
        title="Find Doctors & Book OPD Appointments | Medicare Plus Hospital"
        description="Search our directory of specialist doctors in Cardiology, Neurology, Orthopedics, Pediatrics, Gynecology, Oncology, and Surgery."
      />

      <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-12 transition-colors font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 text-xs font-extrabold uppercase tracking-widest border border-blue-200 dark:border-blue-900/50">
              Senior Medical Faculty
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">
              Specialist Doctors & Surgeons
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Book online OPD tokens with experienced consultants across 16 medical specialties.
            </p>
          </div>

          {/* Interactive Filter & Search Bar */}
          <div className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xl space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              
              {/* Search Field */}
              <div className="md:col-span-5 relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
                <input
                  type="text"
                  placeholder="Search doctor by name, qualification, or skill..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-2xl text-xs font-semibold text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              {/* Department Filter */}
              <div className="md:col-span-4">
                <select
                  value={selectedDept}
                  onChange={(e) => setSelectedDept(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-2xl text-xs font-semibold text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  <option value="All">All Medical Departments</option>
                  {DEPARTMENTS.map((dept) => (
                    <option key={dept.id} value={dept.name}>
                      {dept.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Experience Filter */}
              <div className="md:col-span-2">
                <select
                  value={selectedExp}
                  onChange={(e) => setSelectedExp(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-2xl text-xs font-semibold text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  <option value="All">All Experience</option>
                  <option value="15+">15+ Years</option>
                  <option value="10-15">10 - 15 Years</option>
                  <option value="<10">Under 10 Years</option>
                </select>
              </div>

              {/* Reset Button */}
              <div className="md:col-span-1">
                <button
                  onClick={handleReset}
                  className="w-full h-full py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-2xl flex items-center justify-center transition-colors"
                  title="Reset Filters"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>

            </div>
          </div>

          {/* Doctors Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDoctors.map((doc) => (
              <div
                key={doc.id}
                className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between space-y-6 group"
              >
                <div className="space-y-4">
                  <div className="relative h-56 rounded-2xl overflow-hidden">
                    <img
                      src={doc.image}
                      alt={doc.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3 bg-amber-500 text-white px-2.5 py-1 rounded-xl text-[11px] font-extrabold flex items-center space-x-1 shadow">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span>{doc.rating}</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-wider block">
                      {doc.department} Department
                    </span>
                    <h3 className="text-xl font-black text-slate-900 dark:text-white mt-0.5">{doc.name}</h3>
                    <p className="text-xs text-slate-500 font-semibold mt-1">{doc.qualification}</p>
                  </div>

                  <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Experience:</span>
                      <span className="font-bold text-slate-900 dark:text-white">{doc.experience} Years</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">OPD Slot:</span>
                      <span className="font-semibold text-blue-600 dark:text-blue-400">{doc.availableTime}</span>
                    </div>
                    <div className="flex justify-between border-t border-slate-200 dark:border-slate-700 pt-1">
                      <span className="text-slate-400">Consultation Fee:</span>
                      <span className="font-black text-emerald-600 dark:text-emerald-400">₹{doc.consultationFee}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex items-center gap-3">
                  <Link
                    to={`/doctors/${doc.id}`}
                    className="flex-1 py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 font-bold text-xs rounded-2xl text-center transition-colors"
                  >
                    View Profile
                  </Link>
                  <button
                    onClick={() => openBookingModal(doc)}
                    className="flex-1 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-2xl shadow-md transition-all flex items-center justify-center space-x-1"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Book OPD</span>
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
