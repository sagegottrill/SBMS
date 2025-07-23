import React, { createContext, useContext, useState } from 'react';
import { Beneficiary, AidDistribution, Grievance } from '@/types';

interface AppContextType {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  currentUser: { id: string; name: string; role: string };
  beneficiaries: Beneficiary[];
  aidDistributions: AidDistribution[];
  grievances: Grievance[];
  addBeneficiary: (beneficiary: Beneficiary) => void;
  addAidDistribution: (aid: AidDistribution) => void;
  addGrievance: (grievance: Grievance) => void;
}

const AppContext = createContext<AppContextType>({} as AppContextType);

export const useAppContext = () => useContext(AppContext);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>([
    {
      id: 'ben_1',
      firstName: 'John',
      lastName: 'Doe',
      dateOfBirth: '1985-06-15',
      gender: 'male',
      nationalId: 'ID123456',
      phoneNumber: '+234-800-123-4567',
      householdId: 'hh_1',
      biometricData: { photo: 'captured', fingerprint: 'captured' },
      location: { camp: 'Camp Alpha', community: 'District 1' },
      registrationDate: '2024-01-15T10:00:00Z',
      status: 'active'
    }
  ]);
  const [aidDistributions, setAidDistributions] = useState<AidDistribution[]>([]);
  const [grievances, setGrievances] = useState<Grievance[]>([]);

  const currentUser = {
    id: 'user_1',
    name: 'Admin User',
    role: 'ministry_supervisor'
  };

  const toggleSidebar = () => setSidebarOpen(prev => !prev);
  const addBeneficiary = (beneficiary: Beneficiary) => setBeneficiaries(prev => [...prev, beneficiary]);
  const addAidDistribution = (aid: AidDistribution) => setAidDistributions(prev => [...prev, aid]);
  const addGrievance = (grievance: Grievance) => setGrievances(prev => [...prev, grievance]);

  return (
    <AppContext.Provider value={{
      sidebarOpen,
      toggleSidebar,
      currentUser,
      beneficiaries,
      aidDistributions,
      grievances,
      addBeneficiary,
      addAidDistribution,
      addGrievance
    }}>
      {children}
    </AppContext.Provider>
  );
};