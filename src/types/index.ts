export interface User {
  id: string;
  name: string;
  role: 'enrollment_agent' | 'camp_manager' | 'aid_distributor' | 'ministry_supervisor';
  email: string;
}

export interface Beneficiary {
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  nationalId?: string;
  phoneNumber?: string;
  householdId: string;
  biometricData?: {
    fingerprint?: string;
    photo?: string;
  };
  location: {
    camp?: string;
    community?: string;
    coordinates?: { lat: number; lng: number };
  };
  registrationDate: string;
  status: 'active' | 'inactive' | 'pending';
}

export interface Household {
  id: string;
  headOfHouseholdId: string;
  members: string[];
  size: number;
  vulnerabilityScore: number;
  address: string;
  registrationDate: string;
}

export interface AidDistribution {
  id: string;
  beneficiaryId: string;
  type: 'cash' | 'food' | 'non_food';
  amount: number;
  description: string;
  distributionDate: string;
  distributorId: string;
  status: 'pending' | 'distributed' | 'redeemed';
  qrCode?: string;
}

export interface Grievance {
  id: string;
  beneficiaryId: string;
  title: string;
  description: string;
  category: 'aid_distribution' | 'registration' | 'general' | 'complaint';
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high';
  submissionDate: string;
  resolutionDate?: string;
  assignedTo?: string;
}