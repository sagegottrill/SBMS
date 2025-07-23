import React from 'react';
import { Users, Fingerprint, Database, Gift, MessageCircle, AlertTriangle, CheckCircle, Clock, FileText, UserPlus, Package2 } from 'lucide-react';

const Dashboard: React.FC = () => {
  return (
    <div className="p-6 min-h-screen bg-white">
      {/* Summary Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Total Beneficiaries */}
        <div className="border border-blue-300 rounded-lg bg-[#2563eb] p-6 flex flex-col justify-between min-h-[180px]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-base font-medium text-white">Total Beneficiaries</span>
            <Users className="h-6 w-6 text-white rotate-90" />
          </div>
          <div className="text-3xl font-bold text-white mb-1">12,847</div>
          <div className="text-sm text-white/80 mb-1">Registered individuals</div>
          <div className="text-xs text-green-200 font-semibold">+8.2% from last month</div>
        </div>
        {/* Verified Identities */}
        <div className="border border-blue-300 rounded-lg bg-[#2563eb] p-6 flex flex-col justify-between min-h-[180px]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-base font-medium text-white">Verified Identities</span>
            <Fingerprint className="h-6 w-6 text-green-200 rotate-90" />
          </div>
          <div className="text-3xl font-bold text-white mb-1">11,923</div>
          <div className="text-sm text-white/80 mb-1">Biometric verified</div>
          <div className="text-xs text-green-200 font-semibold">+12.5% from last month</div>
        </div>
        {/* Aid Distributed */}
        <div className="border border-blue-300 rounded-lg bg-[#2563eb] p-6 flex flex-col justify-between min-h-[180px]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-base font-medium text-white">Aid Distributed</span>
            <Gift className="h-6 w-6 text-white" />
          </div>
          <div className="text-3xl font-bold text-white mb-1">₦847,392</div>
          <div className="text-sm text-white/80 mb-1">This month</div>
          <div className="text-xs text-green-200 font-semibold">+5.3% from last month</div>
        </div>
        {/* Active Grievances */}
        <div className="border border-blue-300 rounded-lg bg-[#2563eb] p-6 flex flex-col justify-between min-h-[180px]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-base font-medium text-white">Active Grievances</span>
            <AlertTriangle className="h-6 w-6 text-yellow-200" />
          </div>
          <div className="text-3xl font-bold text-white mb-1">23</div>
          <div className="text-sm text-white/80 mb-1">Pending resolution</div>
          <div className="text-xs text-red-200 font-semibold">15.2% from last month</div>
        </div>
      </div>
      {/* System Modules Section */}
      <div className="mb-4">
        <h2 className="text-2xl font-bold text-[#2563eb] mb-1">System Modules</h2>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Modules */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Biometric Registration */}
          <div className="border border-blue-400 rounded-lg bg-[#2563eb] p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Fingerprint className="text-white h-6 w-6" />
                <span className="font-bold text-lg text-white">Biometric Registration</span>
              </div>
              <span className="bg-cyan-400 text-white text-xs px-3 py-1 rounded-full font-semibold">Active</span>
            </div>
            <div className="text-white text-sm mb-2">Capture fingerprints, photos, and household data</div>
            <div className="flex items-center gap-8 mb-2">
              <div>
                <div className="text-2xl font-bold text-white">47</div>
                <div className="text-xs text-white/70">Today's Registrations</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">98.2%</div>
                <div className="text-xs text-white/70">Success Rate</div>
              </div>
            </div>
            <div className="flex gap-2 mt-auto">
              <button className="bg-blue-700 text-white font-semibold px-4 py-2 rounded-md">New Registration</button>
              <button className="border border-blue-400 text-white font-semibold px-4 py-2 rounded-md bg-blue-200">View Queue</button>
            </div>
          </div>
          {/* Beneficiary Management */}
          <div className="border border-blue-400 rounded-lg bg-[#2563eb] p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Database className="text-white h-6 w-6" />
                <span className="font-bold text-lg text-white">Beneficiary Management</span>
              </div>
              <span className="bg-cyan-400 text-white text-xs px-3 py-1 rounded-full font-semibold">Active</span>
            </div>
            <div className="text-white text-sm mb-2">Central database with deduplication and verification</div>
            <div className="flex items-center gap-8 mb-2">
              <div>
                <div className="text-2xl font-bold text-white">12.8K</div>
                <div className="text-xs text-white/70">Database Size</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">14</div>
                <div className="text-xs text-white/70">Duplicates Found</div>
              </div>
            </div>
            <div className="flex gap-2 mt-auto">
              <button className="border border-blue-400 text-white font-semibold px-4 py-2 rounded-md bg-blue-200">Search Records</button>
              <button className="border border-blue-400 text-white font-semibold px-4 py-2 rounded-md bg-blue-200">Run Deduplication</button>
            </div>
          </div>
          {/* Aid Distribution */}
          <div className="border border-blue-400 rounded-lg bg-[#2563eb] p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Gift className="text-white h-6 w-6" />
                <span className="font-bold text-lg text-white">Aid Distribution</span>
              </div>
              <span className="bg-cyan-400 text-white text-xs px-3 py-1 rounded-full font-semibold">Active</span>
            </div>
            <div className="text-white text-sm mb-2">Track distribution of cash, food, and non-food items</div>
            <div className="flex items-center gap-8 mb-2">
              <div>
                <div className="text-2xl font-bold text-white">1,247</div>
                <div className="text-xs text-white/70">This Week</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">₦52.3K</div>
                <div className="text-xs text-white/70">Total Value</div>
              </div>
            </div>
            <div className="flex gap-2 mt-auto">
              <button className="bg-blue-700 text-white font-semibold px-4 py-2 rounded-md">New Distribution</button>
              <button className="border border-blue-400 text-white font-semibold px-4 py-2 rounded-md bg-blue-200">View History</button>
            </div>
          </div>
          {/* Grievance Redressal */}
          <div className="border border-blue-400 rounded-lg bg-[#2563eb] p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageCircle className="text-white h-6 w-6" />
                <span className="font-bold text-lg text-white">Grievance Redressal</span>
              </div>
              <span className="bg-blue-500 text-white text-xs px-3 py-1 rounded-full font-semibold">Pending</span>
            </div>
            <div className="text-white text-sm mb-2">Handle beneficiary complaints and issues</div>
            <div className="flex items-center gap-8 mb-2">
              <div>
                <div className="text-2xl font-bold text-white">23</div>
                <div className="text-xs text-white/70">Open Cases</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">3.2 days</div>
                <div className="text-xs text-white/70">Avg Resolution</div>
              </div>
            </div>
            <div className="flex gap-2 mt-auto">
              <button className="bg-blue-700 text-white font-semibold px-4 py-2 rounded-md">Review Cases</button>
              <button className="border border-blue-400 text-white font-semibold px-4 py-2 rounded-md bg-blue-200">Reports</button>
            </div>
          </div>
        </div>
        {/* Right: Quick Actions */}
        <div className="border border-blue-400 rounded-lg bg-[#2563eb] p-5 flex flex-col gap-4 h-full min-w-[320px]">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">Quick Actions</h3>
            <div className="text-sm text-white/70 mb-4">Common tasks and workflows</div>
            <div className="grid grid-cols-2 gap-3">
              <button className="flex flex-col items-start gap-1 border border-blue-400 bg-blue-200 text-white font-semibold px-3 py-2 rounded-md">
                <UserPlus className="h-5 w-5 mb-1" />
                <span>New Registration</span>
                <span className="text-xs font-normal text-white/60">Register new beneficiary</span>
              </button>
              <button className="flex flex-col items-start gap-1 border border-blue-400 bg-blue-200 text-white font-semibold px-3 py-2 rounded-md">
                <Package2 className="h-5 w-5 mb-1" />
                <span>Distribute Aid</span>
                <span className="text-xs font-normal text-white/60">Record aid distribution</span>
              </button>
              <button className="flex flex-col items-start gap-1 border border-blue-400 bg-blue-200 text-white font-semibold px-3 py-2 rounded-md">
                <FileText className="h-5 w-5 mb-1" />
                <span>Generate Report</span>
                <span className="text-xs font-normal text-white/60">Create system reports</span>
              </button>
              <button className="flex flex-col items-start gap-1 border border-blue-400 bg-blue-200 text-blue-700 font-semibold px-3 py-2 rounded-md">
                <AlertTriangle className="h-5 w-5 mb-1" />
                <span>Review Grievances</span>
                <span className="text-xs font-normal text-white/60">Handle reported issues</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;