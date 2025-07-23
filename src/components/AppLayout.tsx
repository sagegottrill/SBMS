import React, { useState } from 'react';
import { useAppContext } from '@/contexts/AppContext';
import Navigation from './Navigation';
import Dashboard from './Dashboard';
import Registration from './Registration';
import BeneficiaryList from './BeneficiaryList';
import AidDistribution from './AidDistribution';
import Grievances from './Grievances';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, Shield } from 'lucide-react';

const AppLayout: React.FC = () => {
  const { 
    currentUser, 
    beneficiaries, 
    aidDistributions, 
    grievances,
    addBeneficiary,
    addAidDistribution,
    addGrievance
  } = useAppContext();
  
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard 
            beneficiaries={beneficiaries}
            aidDistributions={aidDistributions}
            grievances={grievances}
          />
        );
      case 'registration':
        return <Registration onAddBeneficiary={addBeneficiary} />;
      case 'beneficiaries':
        return <BeneficiaryList beneficiaries={beneficiaries} />;
      case 'aid':
        return (
          <AidDistribution 
            beneficiaries={beneficiaries}
            aidDistributions={aidDistributions}
            onAddAidDistribution={addAidDistribution}
          />
        );
      case 'grievances':
        return (
          <Grievances 
            beneficiaries={beneficiaries}
            grievances={grievances}
            onAddGrievance={addGrievance}
          />
        );
      case 'settings':
        return (
          <div className="p-6">
            <Card>
              <CardHeader>
                <CardTitle>System Settings</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Settings panel coming soon...</p>
              </CardContent>
            </Card>
          </div>
        );
      default:
        return <Dashboard beneficiaries={beneficiaries} aidDistributions={aidDistributions} grievances={grievances} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-[#2563eb] border-b">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Left: Logo and Title */}
            <div className="flex items-center gap-3 sm:gap-4 md:gap-6 flex-col xs:flex-row sm:flex-row md:flex-row">
              <div className="h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16 overflow-hidden flex items-center justify-center rounded-full border-4 border-white shadow-md bg-white/10 mb-2 xs:mb-0 sm:mb-0 md:mb-0">
                <img src="/SBMSLOGOnew.svg" alt="SBMS Logo" className="h-10 w-10 sm:h-14 sm:w-14 md:h-16 md:w-16 object-cover" />
              </div>
              <div className="text-center xs:text-left sm:text-left md:text-left">
                <h1 className="text-lg sm:text-xl md:text-2xl font-extrabold text-white leading-tight">
                  SBMS
                </h1>
                <p className="text-xs sm:text-sm md:text-base text-white/80 font-medium">
                  IDP & Social Register Management
                </p>
              </div>
            </div>
            {/* Right: User Info and Sign Out */}
            <div className="flex items-center gap-4">
              <div className="flex flex-col items-end mr-2">
                <span className="font-semibold text-white">Kabir Mohammed Wanori</span>
                <span className="text-xs text-white/80">Executive Secretary</span>
              </div>
              <button className="flex items-center gap-2 border border-white/30 rounded-lg px-4 py-2 font-semibold text-white bg-transparent hover:bg-white/10 transition">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <Navigation 
        activeTab={activeTab}
        onTabChange={setActiveTab}
        userRole={currentUser.role}
      />

      {/* Main Content */}
      <main className="flex-1">
        {renderContent()}
      </main>
    </div>
  );
};

export default AppLayout;