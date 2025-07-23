import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, Eye, Edit, MoreHorizontal } from 'lucide-react';
import { Beneficiary } from '@/types';

interface BeneficiaryListProps {
  beneficiaries: Beneficiary[];
}

const BeneficiaryList: React.FC<BeneficiaryListProps> = ({ beneficiaries }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredBeneficiaries = beneficiaries.filter(beneficiary => {
    const matchesSearch = 
      beneficiary.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      beneficiary.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      beneficiary.nationalId?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || beneficiary.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    const variants = {
      active: 'default',
      pending: 'secondary',
      inactive: 'destructive'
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
        <CardHeader className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
          <CardTitle className="flex items-center justify-between">
            <span>Beneficiary Management</span>
            <Badge variant="secondary" className="bg-white text-indigo-600">
              {filteredBeneficiaries.length} beneficiaries
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          {/* Search and Filter Controls */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search by name or ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              {['all', 'active', 'pending', 'inactive'].map(status => (
                <Button
                  key={status}
                  variant={statusFilter === status ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setStatusFilter(status)}
                  className="capitalize"
                >
                  {status}
                </Button>
              ))}
            </div>
          </div>

          {/* Beneficiaries Table */}
          <div className="rounded-lg border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50">
                  <TableHead>Name</TableHead>
                  <TableHead>ID</TableHead>
                  <TableHead>Gender</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Registration Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBeneficiaries.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                      No beneficiaries found matching your criteria.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredBeneficiaries.map((beneficiary) => (
                    <TableRow key={beneficiary.id} className="hover:bg-gray-50">
                      <TableCell className="font-medium">
                        <div>
                          <div>{beneficiary.firstName} {beneficiary.lastName}</div>
                          {beneficiary.phoneNumber && (
                            <div className="text-sm text-gray-500">{beneficiary.phoneNumber}</div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-mono text-sm">
                          {beneficiary.nationalId || beneficiary.id.slice(0, 8)}
                        </div>
                      </TableCell>
                      <TableCell className="capitalize">{beneficiary.gender}</TableCell>
                      <TableCell>
                        <div className="text-sm">
                          {beneficiary.location.camp && (
                            <div className="font-medium">{beneficiary.location.camp}</div>
                          )}
                          {beneficiary.location.community && (
                            <div className="text-gray-500">{beneficiary.location.community}</div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        {new Date(beneficiary.registrationDate).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        {getStatusBadge(beneficiary.status)}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          {/* Summary Stats */}
          {filteredBeneficiaries.length > 0 && (
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">
                  {filteredBeneficiaries.filter(b => b.status === 'active').length}
                </div>
                <div className="text-sm text-blue-600">Active Beneficiaries</div>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg">
                <div className="text-2xl font-bold text-yellow-600">
                  {filteredBeneficiaries.filter(b => b.status === 'pending').length}
                </div>
                <div className="text-sm text-yellow-600">Pending Verification</div>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <div className="text-2xl font-bold text-green-600">
                  {filteredBeneficiaries.filter(b => b.biometricData?.fingerprint).length}
                </div>
                <div className="text-sm text-green-600">With Biometric Data</div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default BeneficiaryList;