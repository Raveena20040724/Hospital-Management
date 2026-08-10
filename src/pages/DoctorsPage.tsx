import React, { useState } from 'react';
import { Seo } from '../components/common/Seo';
import { DOCTORS, DEPARTMENTS } from '../data/mockData';
import { useAppointment } from '../context/AppointmentContext';
import { Doctor } from '../types';
import { Search, Star, Calendar, Award, Stethoscope, Clock } from 'lucide-react';

export const DoctorsPage: React.FC = () => {
  const { openBookingModal } = useAppointment();
  const [selectedDept, setSelectedDept] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredDoctors = DOCTORS.filter((doc) => {
    const matchesDept = selectedDept === 'All' || doc.department.toLowerCase().includes(selectedDept.toLowerCase());
    const matchesQuery =
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.qualification.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDept && matchesQuery;
  });

  return (
    <div className="font-sans max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-left">
      <Seo
        title="Find Doctors & Book Specialist Appointments | Medicare Plus Hospital"
        description="Search our directory of 150+ specialist doctors in Cardiology, Neurology, Orthopedics, Pediatrics, and Oncology."
      />

      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="px-3.5 py-1 bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-wider rounded-full">
          Medical Directory
        </span>
        <h1 className="text-4xl font-black text-slate-900 dark:text-white">
          Our Senior Specialists & Surgeons
        </h1>
        <p className="text-sm text-slate-500">
          Book online OPD appointments with board-certified consultants. Same-day tokens available.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
          <div className="sm:col-span-7 relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
            <input
              type="text"
              placeholder="Search doctor by name, qualification, or procedure..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-2xl text-xs font-semibold text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div className="sm:col-span-5">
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
        </div>
      </div>

      {/* Doctor Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredDoctors.map((doc) => (
          <div
            key={doc.id}
            className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl flex flex-col justify-between space-y-6 hover:border-blue-500 transition-colors"
          >
            <div className="space-y-4">
              <img
                src={doc.image}
                alt={doc.name}
                className="w-full h-52 rounded-2xl object-cover"
              />

              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-blue-600 dark:text-blue-400">{doc.department}</span>
                  <div className="flex items-center space-x-1 text-amber-500 text-xs font-bold">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span>{doc.rating} ({doc.reviewsCount})</span>
                  </div>
                </div>

                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">{doc.name}</h3>
                <p className="text-xs text-slate-500 mt-1">{doc.qualification}</p>
              </div>

              <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                <div className="flex justify-between">
                  <span>Experience:</span>
                  <span className="font-bold text-slate-900 dark:text-white">{doc.experience} Years</span>
                </div>
                <div className="flex justify-between">
                  <span>OPD Schedule:</span>
                  <span className="font-semibold text-blue-600 dark:text-blue-400">{doc.availableTime}</span>
                </div>
                <div className="flex justify-between">
                  <span>Fee:</span>
                  <span className="font-extrabold text-emerald-600">${doc.consultationFee}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => openBookingModal(doc)}
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-2xl shadow-lg transition-all flex items-center justify-center space-x-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment Slot</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
