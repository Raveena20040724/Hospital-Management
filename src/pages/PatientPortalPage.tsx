import React, { useState } from 'react';
import { Seo } from '../components/common/Seo';
import { MOCK_PATIENT_REPORTS } from '../data/mockData';
import { useAppointment } from '../context/AppointmentContext';
import { FileText, Download, Calendar, User, ShieldCheck, Activity } from 'lucide-react';
import { toast } from 'react-toastify';

export const PatientPortalPage: React.FC = () => {
  const { appointments } = useAppointment();
  const [activeTab, setActiveTab] = useState<'reports' | 'appointments'>('reports');

  const handleDownloadReport = (reportName: string) => {
    toast.info(`Downloading digital PDF report: ${reportName}`);
  };

  return (
    <div className="font-sans max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-left">
      <Seo
        title="Patient Medical Portal & Lab Reports | Medicare Plus Hospital"
        description="Access digital lab test reports, view appointment tokens, check prescription records, and track personal medical history."
      />

      <div className="p-8 bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-3xl shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center text-2xl font-bold text-blue-300">
            JD
          </div>
          <div>
            <div className="inline-flex items-center space-x-1.5 px-3 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-extrabold uppercase">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Verified Patient ID #MED-99381</span>
            </div>
            <h1 className="text-2xl font-extrabold mt-1">Welcome back, Johnathan Doe</h1>
            <p className="text-xs text-blue-200">Blood Group: O+ Positive | Primary Care: Dr. Rajesh Sharma</p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setActiveTab('reports')}
            className={`px-5 py-2.5 rounded-2xl text-xs font-extrabold transition-all ${
              activeTab === 'reports' ? 'bg-blue-600 text-white shadow-lg' : 'bg-white/10 text-slate-300 hover:bg-white/20'
            }`}
          >
            Diagnostic Reports ({MOCK_PATIENT_REPORTS.length})
          </button>
          <button
            onClick={() => setActiveTab('appointments')}
            className={`px-5 py-2.5 rounded-2xl text-xs font-extrabold transition-all ${
              activeTab === 'appointments' ? 'bg-blue-600 text-white shadow-lg' : 'bg-white/10 text-slate-300 hover:bg-white/20'
            }`}
          >
            My OPD Tokens ({appointments.length})
          </button>
        </div>
      </div>

      {activeTab === 'reports' ? (
        <div className="space-y-6">
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Your Diagnostic Reports</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MOCK_PATIENT_REPORTS.map((rep) => (
              <div
                key={rep.id}
                className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold px-2.5 py-1 bg-emerald-50 dark:bg-emerald-950 text-emerald-600 rounded-full">
                      {rep.status}
                    </span>
                    <span className="text-xs text-slate-400">{rep.date}</span>
                  </div>

                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">{rep.reportName}</h3>
                  <p className="text-xs text-slate-500">Prescribing Doctor: <span className="font-bold text-slate-700 dark:text-slate-300">{rep.doctorName}</span></p>

                  <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl text-xs text-slate-600 dark:text-slate-400">
                    <span className="font-bold block text-slate-900 dark:text-white">Summary Notes:</span>
                    {rep.summary}
                  </div>
                </div>

                <button
                  onClick={() => handleDownloadReport(rep.reportName)}
                  className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold uppercase rounded-2xl shadow-md transition-all flex items-center justify-center space-x-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Signed PDF Report</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Booked Doctor OPD Tokens</h2>

          {appointments.length === 0 ? (
            <div className="p-12 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 text-center space-y-3">
              <Calendar className="w-12 h-12 text-slate-400 mx-auto" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">No Active Appointments Found</h3>
              <p className="text-xs text-slate-500">You haven't booked any OPD consultation token yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {appointments.map((apt) => (
                <div
                  key={apt.id}
                  className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-3"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                    <span className="text-xs font-bold text-blue-600 dark:text-blue-400">Token: {apt.tokenNumber}</span>
                    <span className="text-xs font-extrabold px-2.5 py-1 bg-blue-50 dark:bg-blue-950 text-blue-700 rounded-full">
                      {apt.status}
                    </span>
                  </div>

                  <div className="text-xs space-y-1">
                    <div className="font-extrabold text-sm text-slate-900 dark:text-white">{apt.doctorName}</div>
                    <div className="text-slate-500">{apt.department}</div>
                    <div className="text-blue-600 font-bold pt-1">Date: {apt.date} at {apt.timeSlot}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
