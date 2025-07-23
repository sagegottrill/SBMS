import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { MessageSquare, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { Grievance, Beneficiary } from '@/types';
import { toast } from '@/components/ui/use-toast';

interface GrievancesProps {
  beneficiaries: Beneficiary[];
  grievances: Grievance[];
  onAddGrievance: (grievance: Grievance) => void;
}

const Grievances: React.FC<GrievancesProps> = ({ beneficiaries, grievances, onAddGrievance }) => {
  const [activeTab, setActiveTab] = useState<'submit' | 'manage'>('submit');
  const [formData, setFormData] = useState({
    beneficiaryId: '',
    title: '',
    description: '',
    category: '',
    priority: 'medium'
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    if (!formData.beneficiaryId || !formData.title || !formData.description) {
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

    const newGrievance: Grievance = {
      id: `grv_${Date.now()}`,
      beneficiaryId: formData.beneficiaryId,
      title: formData.title,
      description: formData.description,
      category: formData.category as 'aid_distribution' | 'registration' | 'general' | 'complaint',
      status: 'open',
      priority: formData.priority as 'low' | 'medium' | 'high',
      submissionDate: new Date().toISOString()
    };

    onAddGrievance(newGrievance);
    
    // Reset form
    setFormData({
      beneficiaryId: '',
      title: '',
      description: '',
      category: '',
      priority: 'medium'
    });

    toast({
      title: 'Grievance Submitted',
      description: `Grievance submitted for ${selectedBeneficiary.firstName} ${selectedBeneficiary.lastName}`
    });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'open': return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case 'in_progress': return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'resolved': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'closed': return <CheckCircle className="h-4 w-4 text-gray-500" />;
      default: return <MessageSquare className="h-4 w-4" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      open: 'destructive',
      in_progress: 'secondary',
      resolved: 'default',
      closed: 'outline'
    } as const;
    
    return (
      <Badge variant={variants[status as keyof typeof variants] || 'secondary'}>
        {status.replace('_', ' ').charAt(0).toUpperCase() + status.replace('_', ' ').slice(1)}
      </Badge>
    );
  };

  const getPriorityBadge = (priority: string) => {
    const variants = {
      high: 'destructive',
      medium: 'secondary',
      low: 'outline'
    } as const;
    
    return (
      <Badge variant={variants[priority as keyof typeof variants] || 'secondary'}>
        {priority.charAt(0).toUpperCase() + priority.slice(1)}
      </Badge>
    );
  };

  return (
    <div className="p-6">
      <Card className="shadow-lg">
        <CardHeader className="bg-gradient-to-r from-orange-500 to-red-600 text-white">
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="h-6 w-6" />
            Grievance Management System
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          {/* Tab Navigation */}
          <div className="flex gap-2 mb-6">
            <Button
              variant={activeTab === 'submit' ? 'default' : 'outline'}
              onClick={() => setActiveTab('submit')}
            >
              Submit Grievance
            </Button>
            <Button
              variant={activeTab === 'manage' ? 'default' : 'outline'}
              onClick={() => setActiveTab('manage')}
            >
              Manage Grievances
            </Button>
          </div>

          {activeTab === 'submit' ? (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-800">Grievance Details</h3>
                  
                  <div>
                    <Label htmlFor="beneficiary">Select Beneficiary *</Label>
                    <Select value={formData.beneficiaryId} onValueChange={(value) => handleInputChange('beneficiaryId', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose beneficiary" />
                      </SelectTrigger>
                      <SelectContent>
                        {beneficiaries.map(beneficiary => (
                          <SelectItem key={beneficiary.id} value={beneficiary.id}>
                            {beneficiary.firstName} {beneficiary.lastName} - {beneficiary.nationalId || beneficiary.id.slice(0, 8)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="title">Grievance Title *</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => handleInputChange('title', e.target.value)}
                      placeholder="Brief description of the issue"
                    />
                  </div>

                  <div>
                    <Label htmlFor="category">Category</Label>
                    <Select value={formData.category} onValueChange={(value) => handleInputChange('category', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="aid_distribution">Aid Distribution</SelectItem>
                        <SelectItem value="registration">Registration Issues</SelectItem>
                        <SelectItem value="general">General Inquiry</SelectItem>
                        <SelectItem value="complaint">Complaint</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="priority">Priority Level</Label>
                    <Select value={formData.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-800">Description</h3>
                  
                  <div>
                    <Label htmlFor="description">Detailed Description *</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      placeholder="Please provide detailed information about the grievance..."
                      rows={8}
                    />
                  </div>

                  {formData.beneficiaryId && (
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="font-medium text-blue-800 mb-2">Beneficiary Information</h4>
                      {(() => {
                        const beneficiary = beneficiaries.find(b => b.id === formData.beneficiaryId);
                        return beneficiary ? (
                          <div className="text-sm text-blue-700">
                            <div>{beneficiary.firstName} {beneficiary.lastName}</div>
                            <div>ID: {beneficiary.nationalId || beneficiary.id.slice(0, 8)}</div>
                            <div>Phone: {beneficiary.phoneNumber || 'Not provided'}</div>
                            <div>Location: {beneficiary.location.camp || beneficiary.location.community}</div>
                          </div>
                        ) : null;
                      })()}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex justify-end">
                <Button 
                  onClick={handleSubmit}
                  className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8"
                >
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Submit Grievance
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-gray-800">Grievance Management</h3>
                <div className="flex gap-2">
                  <Badge variant="destructive">{grievances.filter(g => g.status === 'open').length} Open</Badge>
                  <Badge variant="secondary">{grievances.filter(g => g.status === 'in_progress').length} In Progress</Badge>
                  <Badge variant="default">{grievances.filter(g => g.status === 'resolved').length} Resolved</Badge>
                </div>
              </div>

              <div className="rounded-lg border overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50">
                      <TableHead>Beneficiary</TableHead>
                      <TableHead>Title</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {grievances.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                          No grievances submitted yet.
                        </TableCell>
                      </TableRow>
                    ) : (
                      grievances.map((grievance) => {
                        const beneficiary = beneficiaries.find(b => b.id === grievance.beneficiaryId);
                        return (
                          <TableRow key={grievance.id} className="hover:bg-gray-50">
                            <TableCell className="font-medium">
                              {beneficiary ? `${beneficiary.firstName} ${beneficiary.lastName}` : 'Unknown'}
                            </TableCell>
                            <TableCell>
                              <div>
                                <div className="font-medium">{grievance.title}</div>
                                <div className="text-sm text-gray-500 truncate max-w-xs">
                                  {grievance.description}
                                </div>
                              </div>
                            </TableCell>
                            <TableCell className="capitalize">
                              {grievance.category.replace('_', ' ')}
                            </TableCell>
                            <TableCell>
                              {getPriorityBadge(grievance.priority)}
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                {getStatusIcon(grievance.status)}
                                {getStatusBadge(grievance.status)}
                              </div>
                            </TableCell>
                            <TableCell>
                              {new Date(grievance.submissionDate).toLocaleDateString()}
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

export default Grievances;