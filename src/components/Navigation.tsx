import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Users, UserPlus, Gift, MessageSquare, BarChart3, Settings } from 'lucide-react';

interface NavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  userRole: string;
}

const Navigation: React.FC<NavigationProps> = ({ activeTab, onTabChange, userRole }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3, roles: ['all'] },
    { id: 'registration', label: 'Registration', icon: UserPlus, roles: ['enrollment_agent', 'camp_manager'] },
    { id: 'beneficiaries', label: 'Beneficiaries', icon: Users, roles: ['all'] },
    { id: 'aid', label: 'Aid Distribution', icon: Gift, roles: ['aid_distributor', 'camp_manager', 'ministry_supervisor'] },
    { id: 'grievances', label: 'Grievances', icon: MessageSquare, roles: ['camp_manager', 'ministry_supervisor'] },
    { id: 'settings', label: 'Settings', icon: Settings, roles: ['ministry_supervisor'] }
  ];

  const filteredItems = menuItems.filter(item => 
    item.roles.includes('all') || item.roles.includes(userRole)
  );

  return (
    <nav className="flex flex-wrap gap-2 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-b">
      {filteredItems.map((item) => {
        const Icon = item.icon;
        return (
          <Button
            key={item.id}
            variant={activeTab === item.id ? 'default' : 'ghost'}
            onClick={() => onTabChange(item.id)}
            className={`flex items-center gap-2 transition-all ${
              activeTab === item.id 
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg' 
                : 'hover:bg-white hover:shadow-md'
            }`}
          >
            <Icon size={18} />
            {item.label}
          </Button>
        );
      })}
    </nav>
  );
};

export default Navigation;