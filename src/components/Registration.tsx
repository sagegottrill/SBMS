import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Camera, Fingerprint, Save, UserPlus } from 'lucide-react';
import { Beneficiary } from '@/types';
import { toast } from '@/components/ui/use-toast';

interface RegistrationProps {
  onAddBeneficiary: (beneficiary: Beneficiary) => void;
}

const Registration: React.FC<RegistrationProps> = ({ onAddBeneficiary }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    gender: '',
    nationalId: '',
    phoneNumber: '',
    camp: '',
    community: '',
    address: ''
  });

  const [biometricCaptured, setBiometricCaptured] = useState({
    photo: false,
    fingerprint: false
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleBiometricCapture = (type: 'photo' | 'fingerprint') => {
    setBiometricCaptured(prev => ({ ...prev, [type]: true }));
    toast({
      title: `${type} captured`,
      description: `${type} has been successfully captured and stored.`
    });
  };

  const handleSubmit = () => {
    if (!formData.firstName || !formData.lastName || !formData.dateOfBirth) {
      toast({
        title: 'Missing Information',
        description: 'Please fill in all required fields.',
        variant: 'destructive'
      });
      return;
    }

    const newBeneficiary: Beneficiary = {
      id: `ben_${Date.now()}`,
      firstName: formData.firstName,
      lastName: formData.lastName,
      dateOfBirth: formData.dateOfBirth,
      gender: formData.gender as 'male' | 'female' | 'other',
      nationalId: formData.nationalId,
      phoneNumber: formData.phoneNumber,
      householdId: `hh_${Date.now()}`,
      biometricData: {
        photo: biometricCaptured.photo ? 'captured' : undefined,
        fingerprint: biometricCaptured.fingerprint ? 'captured' : undefined
      },
      location: {
        camp: formData.camp,
        community: formData.community
      },
      registrationDate: new Date().toISOString(),
      status: 'pending'
    };

    onAddBeneficiary(newBeneficiary);
    
    // Reset form
    setFormData({
      firstName: '',
      lastName: '',
      dateOfBirth: '',
      gender: '',
      nationalId: '',
      phoneNumber: '',
      camp: '',
      community: '',
      address: ''
    });
    setBiometricCaptured({ photo: false, fingerprint: false });

    toast({
      title: 'Registration Successful',
      description: `${newBeneficiary.firstName} ${newBeneficiary.lastName} has been registered.`
    });
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <Card className="shadow-lg">
        <CardHeader className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
          <CardTitle className="flex items-center gap-2">
            <UserPlus className="h-6 w-6" />
            Beneficiary Registration
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Personal Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800">Personal Information</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input
                    id="firstName"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    placeholder="Enter first name"
                  />
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input
                    id="lastName"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    placeholder="Enter last name"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                  <Input
                    id="dateOfBirth"
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="gender">Gender</Label>
                  <Select value={formData.gender} onValueChange={(value) => handleInputChange('gender', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="nationalId">National ID</Label>
                <Input
                  id="nationalId"
                  value={formData.nationalId}
                  onChange={(e) => handleInputChange('nationalId', e.target.value)}
                  placeholder="Enter national ID number"
                />
              </div>

              <div>
                <Label htmlFor="phoneNumber">Phone Number</Label>
                <Input
                  id="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                  placeholder="Enter phone number"
                />
              </div>
            </div>

            {/* Location & Biometric Data */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800">Location & Biometric Data</h3>
              
              <div>
                <Label htmlFor="camp">Camp/Settlement</Label>
                <Input
                  id="camp"
                  value={formData.camp}
                  onChange={(e) => handleInputChange('camp', e.target.value)}
                  placeholder="Enter camp or settlement name"
                />
              </div>

              <div>
                <Label htmlFor="community">Community</Label>
                <Input
                  id="community"
                  value={formData.community}
                  onChange={(e) => handleInputChange('community', e.target.value)}
                  placeholder="Enter community name"
                />
              </div>

              <div>
                <Label htmlFor="address">Address</Label>
                <Textarea
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  placeholder="Enter full address"
                  rows={3}
                />
              </div>

              {/* Biometric Capture */}
              <div className="space-y-3">
                <h4 className="font-medium text-gray-700">Biometric Data</h4>
                <div className="flex gap-3">
                  <Button
                    variant={biometricCaptured.photo ? 'default' : 'outline'}
                    onClick={() => handleBiometricCapture('photo')}
                    className="flex items-center gap-2"
                  >
                    <Camera size={16} />
                    {biometricCaptured.photo ? 'Photo Captured' : 'Capture Photo'}
                  </Button>
                  <Button
                    variant={biometricCaptured.fingerprint ? 'default' : 'outline'}
                    onClick={() => handleBiometricCapture('fingerprint')}
                    className="flex items-center gap-2"
                  >
                    <Fingerprint size={16} />
                    {biometricCaptured.fingerprint ? 'Fingerprint Captured' : 'Capture Fingerprint'}
                  </Button>
                </div>
                <div className="flex gap-2">
                  {biometricCaptured.photo && <Badge variant="secondary">Photo ✓</Badge>}
                  {biometricCaptured.fingerprint && <Badge variant="secondary">Fingerprint ✓</Badge>}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex justify-end">
            <Button onClick={handleSubmit} className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-8">
              <Save className="mr-2 h-4 w-4" />
              Register Beneficiary
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Registration;