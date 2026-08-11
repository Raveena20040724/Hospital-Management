import React, { useState } from 'react';
import { Seo } from '../components/common/Seo';
import {
  MOCK_PATIENT_REPORTS,
  MOCK_MEDICAL_RECORDS,
  MOCK_PRESCRIPTIONS,
  MOCK_BILLS,
  HEALTH_PACKAGES
} from '../data/mockData';
import { useAppointment } from '../context/AppointmentContext';
import {
  LayoutDashboard,
  User,
  Calendar,
  FileText,
  FlaskConical,
  Pill,
  CreditCard,
  Package,
  Bell,
  LogOut,
  Download,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Printer,
  ChevronRight
} from 'lucide-react';
import { toast } from 'react-toastify';

export const PatientPortalPage: React.FC = () => {
  const { appointments } = useAppointment();
  const [activeTab, setActiveTab] = useState<
    'dashboard' | 'profile' | 'appointments' | 'records' | 'reports' | 'prescriptions' | 'bills' | 'packages' | 'notifications'
  >('dashboard');

  const handleDownload = (title: string) => {
    toast.info(`Downloading official document: ${title}`);
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'profile', label: 'My Profile', icon: User },
    { id: 'appointments', label: 'Appointments', icon: Calendar },
    { id: 'records', label: 'Medical Records', icon: FileText },
    { id: 'reports', label: 'Lab Reports', icon: FlaskConical },
    { id: 'prescriptions', label: 'Prescriptions', icon: Pill },
    { id: 'bills', label: 'Bills & Payments', icon: CreditCard },
    { id: 'packages', label: 'Health Packages', icon: Package },
    { id: 'notifications', label: 'Notifications', icon: Bell }
  ];

  return (
    <>
      <Seo
        title="Patient Medical Portal | Medicare Plus Hospital"
        description="Access your digital medical records, upcoming doctor appointments, downloadable lab test reports, digital prescriptions, and hospital billing."
      />

      <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-10 transition-colors font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          {/* Top Patient Welcome Header */}
          <div className="p-6 sm:p-8 bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-3xl shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-500 to-indigo-500 flex items-center justify-center text-xl font-black text-white shadow-lg">
                RV
              </div>
              <div>
                <div className="inline-flex items-center space-x-1.5 px-3 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-extrabold uppercase">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Verified Patient ID #MP-99482</span>
                </div>
                <h1 className="text-2xl font-black mt-1">Robert Vance</h1>
                <p className="text-xs text-blue-200">Age: 54 Yrs | Blood Group: O+ Positive | Primary Care: Dr. Arun Kumar</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={() => toast.info('Log Out simulated successfully.')}
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all flex items-center space-x-1.5"
              >
                <LogOut className="w-4 h-4" />
                <span>Log Out</span>
              </button>
            </div>
          </div>

          {/* Main Grid: Sidebar + Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Sidebar Navigation */}
            <div className="lg:col-span-3 space-y-2 bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm h-fit">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id as any)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-extrabold transition-all ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </div>
                    {isActive && <ChevronRight className="w-4 h-4 text-blue-200" />}
                  </button>
                );
              })}
            </div>

            {/* Main Portal View Area */}
            <div className="lg:col-span-9 space-y-6">
              
              {/* TAB 1: DASHBOARD OVERVIEW */}
              {activeTab === 'dashboard' && (
                <div className="space-y-8">
                  
                  {/* Dashboard 4 Metric Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {/* Card 1: Upcoming Appointment */}
                    <div className="p-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-wider">Appointment</span>
                        <div className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-slate-800 flex items-center justify-center text-blue-600">
                          <Calendar className="w-4 h-4" />
                        </div>
                      </div>
                      <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">Dr. Arun Kumar</h3>
                      <p className="text-xs text-slate-500">Aug 15, 2026 at 10:00 AM</p>
                    </div>

                    {/* Card 2: Recent Lab Report */}
                    <div className="p-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">Recent Report</span>
                        <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-slate-800 flex items-center justify-center text-emerald-600">
                          <FlaskConical className="w-4 h-4" />
                        </div>
                      </div>
                      <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">Full Body Checkup</h3>
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-600 font-bold text-[10px]">Ready to View</span>
                    </div>

                    {/* Card 3: Active Prescription */}
                    <div className="p-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-extrabold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">Prescription</span>
                        <div className="w-8 h-8 rounded-xl bg-indigo-50 dark:bg-slate-800 flex items-center justify-center text-indigo-600">
                          <Pill className="w-4 h-4" />
                        </div>
                      </div>
                      <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">Telmisartan & Statin</h3>
                      <p className="text-xs text-slate-500">Active (3 Medicines)</p>
                    </div>

                    {/* Card 4: Outstanding Bill */}
                    <div className="p-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-extrabold text-amber-600 dark:text-amber-400 uppercase tracking-wider">Pending Bill</span>
                        <div className="w-8 h-8 rounded-xl bg-amber-50 dark:bg-slate-800 flex items-center justify-center text-amber-600">
                          <CreditCard className="w-4 h-4" />
                        </div>
                      </div>
                      <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">₹1,999 Pending</h3>
                      <p className="text-xs text-slate-500">Due Aug 15, 2026</p>
                    </div>
                  </div>

                  {/* Health Summary Box */}
                  <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
                    <h2 className="text-lg font-black text-slate-900 dark:text-white">Personal Health Vitals Summary</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800">
                        <span className="text-slate-400 block font-semibold">Blood Pressure</span>
                        <span className="font-extrabold text-sm text-slate-900 dark:text-white">124/82 mmHg</span>
                      </div>
                      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800">
                        <span className="text-slate-400 block font-semibold">Heart Rate</span>
                        <span className="font-extrabold text-sm text-slate-900 dark:text-white">72 bpm</span>
                      </div>
                      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800">
                        <span className="text-slate-400 block font-semibold">Fasting Blood Sugar</span>
                        <span className="font-extrabold text-sm text-slate-900 dark:text-white">98 mg/dL</span>
                      </div>
                      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800">
                        <span className="text-slate-400 block font-semibold">BMI Score</span>
                        <span className="font-extrabold text-sm text-slate-900 dark:text-white">23.4 (Normal)</span>
                      </div>
                    </div>
                  </div>

                </div>
              )}

              {/* TAB 2: MY PROFILE */}
              {activeTab === 'profile' && (
                <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6">
                  <h2 className="text-lg font-black text-slate-900 dark:text-white">Patient Profile & Personal Info</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="text-slate-400 font-bold block">Full Name:</span>
                      <span className="font-extrabold text-slate-900 dark:text-white">Robert Vance</span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-bold block">Email:</span>
                      <span className="font-extrabold text-slate-900 dark:text-white">robert.vance@example.com</span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-bold block">Phone Number:</span>
                      <span className="font-extrabold text-slate-900 dark:text-white">+91 98765 12345</span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-bold block">Emergency Contact:</span>
                      <span className="font-extrabold text-slate-900 dark:text-white">+91 98765 99999 (Spouse)</span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-bold block">Address:</span>
                      <span className="font-extrabold text-slate-900 dark:text-white">742 Park Avenue, City Zone</span>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: APPOINTMENTS */}
              {activeTab === 'appointments' && (
                <div className="space-y-6">
                  <h2 className="text-lg font-black text-slate-900 dark:text-white">Booked Doctor OPD Tokens</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {appointments.length === 0 ? (
                      <div className="col-span-2 p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 text-center space-y-2">
                        <Calendar className="w-10 h-10 text-slate-400 mx-auto" />
                        <p className="text-xs text-slate-500 font-bold">No appointments booked yet.</p>
                      </div>
                    ) : (
                      appointments.map((apt) => (
                        <div key={apt.id} className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-black text-blue-600">Token: {apt.tokenNumber}</span>
                            <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-600 font-bold text-[10px]">{apt.status}</span>
                          </div>
                          <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">{apt.doctorName}</h3>
                          <p className="text-xs text-slate-500">{apt.department} Department</p>
                          <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{apt.date} ({apt.timeSlot})</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* TAB 4: MEDICAL RECORDS */}
              {activeTab === 'records' && (
                <div className="space-y-6">
                  <h2 className="text-lg font-black text-slate-900 dark:text-white">Consultation Medical History</h2>
                  <div className="space-y-4">
                    {MOCK_MEDICAL_RECORDS.map((rec) => (
                      <div key={rec.id} className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
                        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 text-xs">
                          <span className="font-extrabold text-blue-600">{rec.department} Department</span>
                          <span className="text-slate-400">{rec.date}</span>
                        </div>
                        <h3 className="font-black text-sm text-slate-900 dark:text-white">{rec.diagnosis}</h3>
                        <p className="text-xs text-slate-600 dark:text-slate-400">Doctor: <span className="font-bold text-slate-900 dark:text-white">{rec.doctorName}</span></p>
                        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 text-xs text-slate-700 dark:text-slate-300 space-y-1">
                          <span className="font-bold block">Prescription Summary:</span>
                          <p>{rec.prescriptionSummary}</p>
                        </div>
                        <button
                          onClick={() => handleDownload(`Consultation Record - ${rec.diagnosis}`)}
                          className="px-4 py-2 bg-blue-50 dark:bg-slate-800 text-blue-600 dark:text-blue-400 hover:bg-blue-600 hover:text-white text-xs font-bold rounded-xl transition-colors flex items-center space-x-1"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Download Case Summary</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 5: LAB REPORTS TABLE */}
              {activeTab === 'reports' && (
                <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6">
                  <h2 className="text-lg font-black text-slate-900 dark:text-white">Diagnostic & Pathology Lab Reports</h2>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-extrabold uppercase">
                          <th className="pb-3">Report Name</th>
                          <th className="pb-3">Category</th>
                          <th className="pb-3">Date</th>
                          <th className="pb-3">Doctor</th>
                          <th className="pb-3">Status</th>
                          <th className="pb-3">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {MOCK_PATIENT_REPORTS.map((rep) => (
                          <tr key={rep.id}>
                            <td className="py-3.5 font-extrabold text-slate-900 dark:text-white">{rep.reportName}</td>
                            <td className="py-3.5 text-slate-500">{rep.category}</td>
                            <td className="py-3.5 text-slate-500">{rep.date}</td>
                            <td className="py-3.5 font-bold text-slate-700 dark:text-slate-300">{rep.doctorName}</td>
                            <td className="py-3.5">
                              <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-600 font-extrabold text-[10px]">
                                {rep.status}
                              </span>
                            </td>
                            <td className="py-3.5">
                              <button
                                onClick={() => handleDownload(rep.reportName)}
                                className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-[11px] flex items-center space-x-1"
                              >
                                <Download className="w-3 h-3" />
                                <span>PDF</span>
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* TAB 6: PRESCRIPTIONS */}
              {activeTab === 'prescriptions' && (
                <div className="space-y-6">
                  <h2 className="text-lg font-black text-slate-900 dark:text-white">Active Digital Prescriptions</h2>
                  <div className="space-y-4">
                    {MOCK_PRESCRIPTIONS.map((rx) => (
                      <div key={rx.id} className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
                        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 text-xs">
                          <div>
                            <span className="font-extrabold text-slate-900 dark:text-white text-sm block">{rx.doctorName}</span>
                            <span className="text-slate-400">{rx.department} Department</span>
                          </div>
                          <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 font-extrabold text-xs">{rx.status}</span>
                        </div>
                        <div className="space-y-2">
                          {rx.medicines.map((med, idx) => (
                            <div key={idx} className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 flex items-center justify-between text-xs">
                              <div>
                                <span className="font-extrabold text-slate-900 dark:text-white">{med.name}</span>
                                <span className="text-slate-500 block">{med.dosage} ({med.frequency})</span>
                              </div>
                              <span className="font-bold text-blue-600">{med.duration}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 7: BILLS & PAYMENTS */}
              {activeTab === 'bills' && (
                <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6">
                  <h2 className="text-lg font-black text-slate-900 dark:text-white">Bills & Hospital Invoices</h2>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-extrabold uppercase">
                          <th className="pb-3">Invoice #</th>
                          <th className="pb-3">Service</th>
                          <th className="pb-3">Date</th>
                          <th className="pb-3">Amount</th>
                          <th className="pb-3">Status</th>
                          <th className="pb-3">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {MOCK_BILLS.map((bill) => (
                          <tr key={bill.id}>
                            <td className="py-3.5 font-bold text-blue-600">{bill.invoiceNumber}</td>
                            <td className="py-3.5 font-extrabold text-slate-900 dark:text-white">{bill.serviceName}</td>
                            <td className="py-3.5 text-slate-500">{bill.date}</td>
                            <td className="py-3.5 font-black text-slate-900 dark:text-white">₹{bill.amount}</td>
                            <td className="py-3.5">
                              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                                bill.status === 'Paid' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                              }`}>
                                {bill.status}
                              </span>
                            </td>
                            <td className="py-3.5">
                              <button
                                onClick={() => handleDownload(`Invoice ${bill.invoiceNumber}`)}
                                className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-bold rounded-xl text-[11px]"
                              >
                                Invoice PDF
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* TAB 8: HEALTH PACKAGES */}
              {activeTab === 'packages' && (
                <div className="space-y-6">
                  <h2 className="text-lg font-black text-slate-900 dark:text-white">Recommended Health Packages</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {HEALTH_PACKAGES.slice(0, 2).map((pkg) => (
                      <div key={pkg.id} className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
                        <span className="text-[10px] font-extrabold uppercase text-blue-600">{pkg.category}</span>
                        <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">{pkg.name}</h3>
                        <p className="text-xs text-slate-500">{pkg.description}</p>
                        <div className="flex items-center justify-between pt-2">
                          <span className="font-black text-sm">₹{pkg.price}</span>
                          <button
                            onClick={() => toast.success(`Booked ${pkg.name}`)}
                            className="px-4 py-2 bg-blue-600 text-white font-bold text-xs rounded-xl"
                          >
                            Book Package
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 9: NOTIFICATIONS */}
              {activeTab === 'notifications' && (
                <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
                  <h2 className="text-lg font-black text-slate-900 dark:text-white">Recent Portal Notifications</h2>
                  <div className="space-y-3 text-xs">
                    <div className="p-3.5 rounded-2xl bg-blue-50 dark:bg-slate-800 text-blue-900 dark:text-blue-200">
                      <span className="font-bold block">OPD Token Reminder</span>
                      Your OPD appointment with Dr. Arun Kumar is scheduled for Aug 15, 2026 at 10:00 AM.
                    </div>
                    <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-slate-800 text-emerald-900 dark:text-emerald-200">
                      <span className="font-bold block">Diagnostic Report Published</span>
                      Your Full Body Health Checkup report is now available for download.
                    </div>
                  </div>
                </div>
              )}

            </div>

          </div>

        </div>
      </div>
    </>
  );
};
