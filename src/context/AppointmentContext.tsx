import React, { createContext, useContext, useState } from 'react';
import { Appointment, Doctor, EmergencyRequest } from '../types';
import { DOCTORS } from '../data/mockData';
import { toast } from 'react-toastify';

interface AppointmentContextType {
  appointments: Appointment[];
  isBookingOpen: boolean;
  selectedDoctor: Doctor | null;
  openBookingModal: (departmentOrDoctor?: Doctor | string, doctorName?: string) => void;
  closeBookingModal: () => void;
  bookAppointment: (
    doctorId: string,
    date: string,
    timeSlot: string,
    patientName: string,
    patientAge: number,
    patientGender: string,
    patientPhone: string,
    patientEmail: string,
    symptoms: string
  ) => Appointment;
  activeEmergency: EmergencyRequest | null;
  dispatchAmbulance: (patientName: string, phone: string, location: string, emergencyType: string) => EmergencyRequest;
  cancelEmergency: () => void;
}

const AppointmentContext = createContext<AppointmentContextType | undefined>(undefined);

export const AppointmentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [activeEmergency, setActiveEmergency] = useState<EmergencyRequest | null>(null);

  const openBookingModal = (departmentOrDoctor?: Doctor | string, doctorName?: string) => {
    if (typeof departmentOrDoctor === 'object' && departmentOrDoctor !== null) {
      setSelectedDoctor(departmentOrDoctor);
    } else if (typeof departmentOrDoctor === 'string') {
      const targetStr = departmentOrDoctor.toLowerCase();
      const targetDocName = doctorName?.toLowerCase();

      const doc =
        DOCTORS.find((d) => d.name.toLowerCase() === targetDocName || d.name.toLowerCase() === targetStr) ||
        DOCTORS.find((d) => d.department.toLowerCase() === targetStr || d.department.toLowerCase().includes(targetStr)) ||
        DOCTORS[0];

      setSelectedDoctor(doc);
    } else {
      setSelectedDoctor(DOCTORS[0]);
    }
    setIsBookingOpen(true);
  };

  const closeBookingModal = () => {
    setIsBookingOpen(false);
    setSelectedDoctor(null);
  };

  const bookAppointment = (
    doctorId: string,
    date: string,
    timeSlot: string,
    patientName: string,
    patientAge: number,
    patientGender: string,
    patientPhone: string,
    patientEmail: string,
    symptoms: string
  ): Appointment => {
    const doc = DOCTORS.find((d) => d.id === doctorId || d.name === doctorId) || DOCTORS[0];
    const tokenNumber = `MED-${Math.floor(100000 + Math.random() * 900000)}`;

    const newAppointment: Appointment = {
      id: `apt-${Date.now()}`,
      tokenNumber,
      doctorId: doc.id,
      doctorName: doc.name,
      department: doc.department,
      patientName,
      patientAge,
      patientGender,
      patientPhone,
      patientEmail,
      date,
      timeSlot,
      symptoms,
      status: 'Confirmed',
      createdAt: new Date().toLocaleDateString()
    };

    setAppointments((prev) => [newAppointment, ...prev]);
    toast.success(`Appointment Confirmed! Token: ${tokenNumber}`);
    return newAppointment;
  };

  const dispatchAmbulance = (
    patientName: string,
    phone: string,
    location: string,
    emergencyType: string
  ): EmergencyRequest => {
    const emergency: EmergencyRequest = {
      id: `emg-${Date.now()}`,
      patientName,
      phone,
      location,
      emergencyType,
      timestamp: new Date().toLocaleTimeString(),
      status: 'Dispatched',
      ambulanceId: `AMB-${Math.floor(100 + Math.random() * 900)}`,
      etaMinutes: Math.floor(6 + Math.random() * 8)
    };

    setActiveEmergency(emergency);
    toast.error(`Emergency Hotline: ICU Ambulance Dispatched (${emergency.ambulanceId})`);
    return emergency;
  };

  const cancelEmergency = () => {
    setActiveEmergency(null);
    toast.info('Emergency request cancelled');
  };

  return (
    <AppointmentContext.Provider
      value={{
        appointments,
        isBookingOpen,
        selectedDoctor,
        openBookingModal,
        closeBookingModal,
        bookAppointment,
        activeEmergency,
        dispatchAmbulance,
        cancelEmergency
      }}
    >
      {children}
    </AppointmentContext.Provider>
  );
};

export const useAppointment = () => {
  const context = useContext(AppointmentContext);
  if (!context) {
    throw new Error('useAppointment must be used within an AppointmentProvider');
  }
  return context;
};
