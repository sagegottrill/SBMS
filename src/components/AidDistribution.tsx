import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Gift, QrCode, DollarSign, Package, Utensils } from 'lucide-react';
import { AidDistribution as AidDistributionType, Beneficiary } from '@/types';
import { toast } from '@/components/ui/use-toast';

interface AidDistributionProps {
  beneficiaries: Beneficiary[];
  aidDistributions: AidDistributionType[];
  onAddAidDistribution: (aid: AidDistributionType) => void;
}

const AidDistribution: React.FC<AidDistributionProps> = ({ 
  beneficiaries, 
  aidDistributions, 
  onAddAidDistribution 
}) => {
  const [activeTab, setActiveTab] = useState<'distribute' | 'history'>('distribute');
  const [formData, setFormData] = useState({
    beneficiaryId: '',
    type: '',
    amount: '',
    description: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const generateQRCode = () => {
    return `QR_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  };

  const handleDistribute = () => {
    if (!formData.beneficiaryId || !formData.type || !formData.amount) {
      toast({
        title: 'Missing Information',
        description: 'Please fill in all required fields.',
        variant: 'destructive'
      });
      return;
    }

    const selectedBeneficiary = beneficiaries.find(b => b.id === formData.beneficiaryId);
    if (!selectedBeneficiary) {
      toast({
        title: 'Invalid Beneficiary',
        description: 'Selected beneficiary not found.',
        variant: 'destructive'
      });
      return;
    }

    const newAid: AidDistributionType = {
      id: `aid_${Date.now()}`,
      beneficiaryId: formData.beneficiaryId,
      type: formData.type as 'cash' | 'food' | 'non_food',
      amount: parseFloat(formData.amount),
      description: formData.description,
      distributionDate: new Date().toISOString(),
      distributorId: 'current_user',
      status: 'pending',
      qrCode: generateQRCode()
    };

    onAddAidDistribution(newAid);
    
    // Reset form
    setFormData({
      beneficiaryId: '',
      type: '',
      amount: '',
      description: ''
    });

    toast({
      title: 'Aid Distribution Created',
      description: `Aid package created for ${selectedBeneficiary.firstName} ${selectedBeneficiary.lastName}`
    });
  };

  const getAidIcon = (type: string) => {
    switch (type) {
      case 'cash': return <DollarSign className="h-4 w-4" />;
      case 'food': return <Utensils className="h-4 w-4" />;
      case 'non_food': return <Package className="h-4 w-4" />;
      default: return <Gift className="h-4 w-4" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      pending: 'secondary',
      distributed: 'default',
      redeemed: 'destructive'
    } as const;
    
    return (
      <Badge variant={variants[status as keyof typeof variants] || 'secondary'}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  return (
    <div className="p-6">
      <Card className="shadow-lg">
        <CardHeader className="bg-gradient-to-r from-green-500 to-emerald-600 text-white">
          <CardTitle className="flex items-center gap-2">
            <Gift className="h-6 w-6" />
            Aid Distribution Management
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          {/* Tab Navigation */}
          <div className="flex gap-2 mb-6">
            <Button
              variant={activeTab === 'distribute' ? 'default' : 'outline'}
              onClick={() => setActiveTab('distribute')}
            >
              Distribute Aid
            </Button>
            <Button
              variant={activeTab === 'history' ? 'default' : 'outline'}
              onClick={() => setActiveTab('history')}
            >
              Distribution History
            </Button>
          </div>

          {activeTab === 'distribute' ? (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-800">Distribution Details</h3>
                  
                  <div>
                    <Label htmlFor="beneficiary">Select Beneficiary *</Label>
                    <Select value={formData.beneficiaryId} onValueChange={(value) => handleInputChange('beneficiaryId', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose beneficiary" />
                      </SelectTrigger>
                      <SelectContent>
                        {beneficiaries.filter(b => b.status === 'active').map(beneficiary => (
                          <SelectItem key={beneficiary.id} value={beneficiary.id}>
                            {beneficiary.firstName} {beneficiary.lastName} - {beneficiary.nationalId || beneficiary.id.slice(0, 8)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="type">Aid Type *</Label>
                    <Select value={formData.type} onValueChange={(value) => handleInputChange('type', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select aid type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cash">Cash Assistance</SelectItem>
                        <SelectItem value="food">Food Package</SelectItem>
                        <SelectItem value="non_food">Non-Food Items</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="amount">Amount/Value (USD) *</Label>
                    <Input
                      id="amount"
                      type="number"
                      value={formData.amount}
                      onChange={(e) => handleInputChange('amount', e.target.value)}
                      placeholder="Enter amount or estimated value"
                    />
                  </div>

                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      placeholder="Describe the aid package contents..."
                      rows={3}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-800">Distribution Summary</h3>
                  
                  {formData.beneficiaryId && (
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="font-medium text-blue-800 mb-2">Selected Beneficiary</h4>
                      {(() => {
                        const beneficiary = beneficiaries.find(b => b.id === formData.beneficiaryId);
                        return beneficiary ? (
                          <div className="text-sm text-blue-700">
                            <div>{beneficiary.firstName} {beneficiary.lastName}</div>
                            <div>ID: {beneficiary.nationalId || beneficiary.id.slice(0, 8)}</div>
                            <div>Location: {beneficiary.location.camp || beneficiary.location.community}</div>
                          </div>
                        ) : null;
                      })()}
                    </div>
                  )}

                  {formData.type && formData.amount && (
                    <div className="bg-green-50 p-4 rounded-lg">
                      <h4 className="font-medium text-green-800 mb-2">Aid Package</h4>
                      <div className="flex items-center gap-2 text-green-700">
                        {getAidIcon(formData.type)}
                        <span className="capitalize">{formData.type.replace('_', ' ')}</span>
                        <span className="font-semibold">${formData.amount}</span>
                      </div>
                    </div>
                  )}

                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <h4 className="font-medium text-yellow-800 mb-2">QR Code Generation</h4>
                    <div className="flex items-center gap-2 text-yellow-700">
                      <QrCode className="h-4 w-4" />
                      <span className="text-sm">QR code will be generated for beneficiary redemption</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <Button 
                  onClick={handleDistribute}
                  className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-8"
                >
                  <Gift className="mr-2 h-4 w-4" />
                  Create Aid Distribution
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-gray-800">Distribution History</h3>
                <Badge variant="secondary">{aidDistributions.length} distributions</Badge>
              </div>

              <div className="rounded-lg border overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50">
                      <TableHead>Beneficiary</TableHead>
                      <TableHead>Aid Type</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>QR Code</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {aidDistributions.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                          No aid distributions recorded yet.
                        </TableCell>
                      </TableRow>
                    ) : (
                      aidDistributions.map((aid) => {
                        const beneficiary = beneficiaries.find(b => b.id === aid.beneficiaryId);
                        return (
                          <TableRow key={aid.id} className="hover:bg-gray-50">
                            <TableCell className="font-medium">
                              {beneficiary ? `${beneficiary.firstName} ${beneficiary.lastName}` : 'Unknown'}
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                {getAidIcon(aid.type)}
                                <span className="capitalize">{aid.type.replace('_', ' ')}</span>
                              </div>
                            </TableCell>
                            <TableCell className="font-semibold">${aid.amount}</TableCell>
                            <TableCell>{new Date(aid.distributionDate).toLocaleDateString()}</TableCell>
                            <TableCell>{getStatusBadge(aid.status)}</TableCell>
                            <TableCell>
                              <div className="font-mono text-xs bg-gray-100 px-2 py-1 rounded">
                                {aid.qrCode?.slice(0, 12)}...
                              </div>
                            </TableCell>
                          </TableRow>
                        );
                      })
                    )}
                  </TableBody>
                </Table>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default AidDistribution;