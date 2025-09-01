import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useHealthcareStore } from '@/lib/store';
import { 
  Users, 
  Search, 
  Plus, 
  Phone, 
  Mail, 
  Calendar,
  MapPin,
  FileText,
  Edit,
  Trash2,
  Eye,
  X
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';

const Patients = () => {
  const { patients, addPatient, updatePatient, deletePatient, getPatientRecords, currentUser } = useHealthcareStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddingPatient, setIsAddingPatient] = useState(false);
  const [editingPatient, setEditingPatient] = useState(null);
  const [viewingPatient, setViewingPatient] = useState(null);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const { toast } = useToast();

  // New patient form state
  const [newPatient, setNewPatient] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: '',
    address: '',
    emergencyContact: {
      name: '',
      phone: '',
      relationship: ''
    },
    allergies: '',
    medications: '',
    bloodType: '',
    insuranceInfo: {
      provider: '',
      policyNumber: ''
    }
  });

  const filteredPatients = patients.filter(patient =>
    `${patient.firstName} ${patient.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.phone.includes(searchTerm)
  );

  const resetPatientForm = () => ({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: '',
    address: '',
    emergencyContact: { name: '', phone: '', relationship: '' },
    allergies: '',
    medications: '',
    bloodType: '',
    insuranceInfo: { provider: '', policyNumber: '' }
  });

  const handleAddPatient = (e) => {
    e.preventDefault();
    
    const patientData = {
      ...newPatient,
      allergies: newPatient.allergies.split(',').map(a => a.trim()).filter(Boolean),
      medications: newPatient.medications.split(',').map(m => m.trim()).filter(Boolean),
      medicalHistory: [],
      gender: newPatient.gender as 'male' | 'female' | 'other'
    };

    addPatient(patientData);
    
    toast({
      title: "Patient Added Successfully",
      description: `${newPatient.firstName} ${newPatient.lastName} has been registered.`,
    });

    setIsAddingPatient(false);
    setNewPatient(resetPatientForm());
  };

  const handleEditPatient = (patient) => {
    setEditingPatient(patient);
    setNewPatient({
      ...patient,
      allergies: patient.allergies.join(', '),
      medications: patient.medications.join(', ')
    });
  };

  const handleUpdatePatient = (e) => {
    e.preventDefault();
    
    const patientData = {
      ...newPatient,
      allergies: newPatient.allergies.split(',').map(a => a.trim()).filter(Boolean),
      medications: newPatient.medications.split(',').map(m => m.trim()).filter(Boolean),
      gender: newPatient.gender as 'male' | 'female' | 'other'
    };

    updatePatient(editingPatient.id, patientData);
    
    toast({
      title: "Patient Updated Successfully",
      description: `${newPatient.firstName} ${newPatient.lastName}'s information has been updated.`,
    });

    setEditingPatient(null);
    setNewPatient(resetPatientForm());
  };

  const handleDeletePatient = (patient) => {
    deletePatient(patient.id);
    toast({
      title: "Patient Deleted",
      description: `${patient.firstName} ${patient.lastName} has been removed from the system.`,
      variant: "destructive"
    });
  };

  const handleViewPatient = (patient) => {
    setViewingPatient(patient);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const calculateAge = (dateOfBirth) => {
    const today = new Date();
    const birth = new Date(dateOfBirth);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center space-x-2">
            <Users className="h-8 w-8 text-primary" />
            <span>Patient Management</span>
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage patient records and information
          </p>
        </div>
        
        {(currentUser?.role === 'admin' || currentUser?.role === 'doctor') && (
          <Dialog open={isAddingPatient} onOpenChange={setIsAddingPatient}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-primary to-primary-light">
                <Plus className="h-4 w-4 mr-2" />
                Add New Patient
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Add New Patient</DialogTitle>
              </DialogHeader>
              
              <form onSubmit={handleAddPatient} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      value={newPatient.firstName}
                      onChange={(e) => setNewPatient({...newPatient, firstName: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      value={newPatient.lastName}
                      onChange={(e) => setNewPatient({...newPatient, lastName: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={newPatient.email}
                      onChange={(e) => setNewPatient({...newPatient, email: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      value={newPatient.phone}
                      onChange={(e) => setNewPatient({...newPatient, phone: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="dateOfBirth">Date of Birth</Label>
                    <Input
                      id="dateOfBirth"
                      type="date"
                      value={newPatient.dateOfBirth}
                      onChange={(e) => setNewPatient({...newPatient, dateOfBirth: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="gender">Gender</Label>
                    <Select 
                      value={newPatient.gender} 
                      onValueChange={(value) => setNewPatient({...newPatient, gender: value})}
                    >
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
                  <div>
                    <Label htmlFor="bloodType">Blood Type</Label>
                    <Select 
                      value={newPatient.bloodType} 
                      onValueChange={(value) => setNewPatient({...newPatient, bloodType: value})}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Blood type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="A+">A+</SelectItem>
                        <SelectItem value="A-">A-</SelectItem>
                        <SelectItem value="B+">B+</SelectItem>
                        <SelectItem value="B-">B-</SelectItem>
                        <SelectItem value="AB+">AB+</SelectItem>
                        <SelectItem value="AB-">AB-</SelectItem>
                        <SelectItem value="O+">O+</SelectItem>
                        <SelectItem value="O-">O-</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="address">Address</Label>
                  <Textarea
                    id="address"
                    value={newPatient.address}
                    onChange={(e) => setNewPatient({...newPatient, address: e.target.value})}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-base font-semibold">Emergency Contact</Label>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="emergencyName">Name</Label>
                      <Input
                        id="emergencyName"
                        value={newPatient.emergencyContact.name}
                        onChange={(e) => setNewPatient({
                          ...newPatient, 
                          emergencyContact: {...newPatient.emergencyContact, name: e.target.value}
                        })}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="emergencyPhone">Phone</Label>
                      <Input
                        id="emergencyPhone"
                        value={newPatient.emergencyContact.phone}
                        onChange={(e) => setNewPatient({
                          ...newPatient, 
                          emergencyContact: {...newPatient.emergencyContact, phone: e.target.value}
                        })}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="emergencyRelationship">Relationship</Label>
                      <Input
                        id="emergencyRelationship"
                        value={newPatient.emergencyContact.relationship}
                        onChange={(e) => setNewPatient({
                          ...newPatient, 
                          emergencyContact: {...newPatient.emergencyContact, relationship: e.target.value}
                        })}
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="allergies">Allergies (comma separated)</Label>
                    <Input
                      id="allergies"
                      value={newPatient.allergies}
                      onChange={(e) => setNewPatient({...newPatient, allergies: e.target.value})}
                      placeholder="e.g., Penicillin, Nuts"
                    />
                  </div>
                  <div>
                    <Label htmlFor="medications">Current Medications (comma separated)</Label>
                    <Input
                      id="medications"
                      value={newPatient.medications}
                      onChange={(e) => setNewPatient({...newPatient, medications: e.target.value})}
                      placeholder="e.g., Lisinopril 10mg, Aspirin"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-base font-semibold">Insurance Information</Label>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="insuranceProvider">Provider</Label>
                      <Input
                        id="insuranceProvider"
                        value={newPatient.insuranceInfo.provider}
                        onChange={(e) => setNewPatient({
                          ...newPatient, 
                          insuranceInfo: {...newPatient.insuranceInfo, provider: e.target.value}
                        })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="policyNumber">Policy Number</Label>
                      <Input
                        id="policyNumber"
                        value={newPatient.insuranceInfo.policyNumber}
                        onChange={(e) => setNewPatient({
                          ...newPatient, 
                          insuranceInfo: {...newPatient.insuranceInfo, policyNumber: e.target.value}
                        })}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end space-x-2 pt-4">
                  <Button type="button" variant="outline" onClick={() => setIsAddingPatient(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-gradient-to-r from-primary to-primary-light">
                    Add Patient
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <Input
          placeholder="Search patients by name, email, or phone..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Patients Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPatients.map((patient) => (
          <Card key={patient.id} className="transition-all duration-300 hover:shadow-lg hover:scale-105">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">
                  {patient.firstName} {patient.lastName}
                </CardTitle>
                <div className="flex space-x-1">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => handleViewPatient(patient)}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                  {(currentUser?.role === 'admin' || currentUser?.role === 'doctor') && (
                    <>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleEditPatient(patient)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Delete Patient</AlertDialogTitle>
                            <AlertDialogDescription>
                              Are you sure you want to delete {patient.firstName} {patient.lastName}? This action cannot be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction 
                              onClick={() => handleDeletePatient(patient)}
                              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                            >
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </>
                  )}
                </div>
              </div>
              <CardDescription className="flex items-center space-x-1">
                <Calendar className="h-4 w-4" />
                <span>Age: {calculateAge(patient.dateOfBirth)}</span>
                <span className="mx-2">•</span>
                <span className="capitalize">{patient.gender}</span>
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span className="truncate">{patient.email}</span>
              </div>
              
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>{patient.phone}</span>
              </div>
              
              <div className="flex items-start space-x-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span className="line-clamp-2">{patient.address}</span>
              </div>

              {patient.bloodType && (
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Blood Type:</span>
                  <span className="px-2 py-1 bg-destructive/10 text-destructive rounded-full text-xs font-semibold">
                    {patient.bloodType}
                  </span>
                </div>
              )}

              {patient.allergies.length > 0 && (
                <div className="space-y-1">
                  <span className="text-sm font-medium">Allergies:</span>
                  <div className="flex flex-wrap gap-1">
                    {patient.allergies.slice(0, 3).map((allergy, index) => (
                      <span key={index} className="px-2 py-1 bg-warning/10 text-warning rounded-full text-xs">
                        {allergy}
                      </span>
                    ))}
                    {patient.allergies.length > 3 && (
                      <span className="px-2 py-1 bg-muted text-muted-foreground rounded-full text-xs">
                        +{patient.allergies.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              )}

              <div className="pt-2 border-t">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full"
                  onClick={() => handleViewPatient(patient)}
                >
                  <FileText className="h-4 w-4 mr-2" />
                  View Records
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredPatients.length === 0 && (
        <div className="text-center py-12">
          <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">No patients found</h3>
          <p className="text-muted-foreground">
            {searchTerm ? 'Try adjusting your search terms.' : 'Start by adding your first patient.'}
          </p>
        </div>
      )}

      {/* Edit Patient Dialog */}
      <Dialog open={!!editingPatient} onOpenChange={(open) => !open && setEditingPatient(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Patient</DialogTitle>
          </DialogHeader>
          
          <form onSubmit={handleUpdatePatient} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">First Name</Label>
                <Input
                  id="firstName"
                  value={newPatient.firstName}
                  onChange={(e) => setNewPatient({...newPatient, firstName: e.target.value})}
                  required
                />
              </div>
              <div>
                <Label htmlFor="lastName">Last Name</Label>
                <Input
                  id="lastName"
                  value={newPatient.lastName}
                  onChange={(e) => setNewPatient({...newPatient, lastName: e.target.value})}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={newPatient.email}
                  onChange={(e) => setNewPatient({...newPatient, email: e.target.value})}
                  required
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  value={newPatient.phone}
                  onChange={(e) => setNewPatient({...newPatient, phone: e.target.value})}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="dateOfBirth">Date of Birth</Label>
                <Input
                  id="dateOfBirth"
                  type="date"
                  value={newPatient.dateOfBirth}
                  onChange={(e) => setNewPatient({...newPatient, dateOfBirth: e.target.value})}
                  required
                />
              </div>
              <div>
                <Label htmlFor="gender">Gender</Label>
                <Select 
                  value={newPatient.gender} 
                  onValueChange={(value) => setNewPatient({...newPatient, gender: value})}
                >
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
              <div>
                <Label htmlFor="bloodType">Blood Type</Label>
                <Select 
                  value={newPatient.bloodType} 
                  onValueChange={(value) => setNewPatient({...newPatient, bloodType: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Blood type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="A+">A+</SelectItem>
                    <SelectItem value="A-">A-</SelectItem>
                    <SelectItem value="B+">B+</SelectItem>
                    <SelectItem value="B-">B-</SelectItem>
                    <SelectItem value="AB+">AB+</SelectItem>
                    <SelectItem value="AB-">AB-</SelectItem>
                    <SelectItem value="O+">O+</SelectItem>
                    <SelectItem value="O-">O-</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="address">Address</Label>
              <Textarea
                id="address"
                value={newPatient.address}
                onChange={(e) => setNewPatient({...newPatient, address: e.target.value})}
                required
              />
            </div>

            <div className="space-y-2">
              <Label className="text-base font-semibold">Emergency Contact</Label>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="emergencyName">Name</Label>
                  <Input
                    id="emergencyName"
                    value={newPatient.emergencyContact.name}
                    onChange={(e) => setNewPatient({
                      ...newPatient, 
                      emergencyContact: {...newPatient.emergencyContact, name: e.target.value}
                    })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="emergencyPhone">Phone</Label>
                  <Input
                    id="emergencyPhone"
                    value={newPatient.emergencyContact.phone}
                    onChange={(e) => setNewPatient({
                      ...newPatient, 
                      emergencyContact: {...newPatient.emergencyContact, phone: e.target.value}
                    })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="emergencyRelationship">Relationship</Label>
                  <Input
                    id="emergencyRelationship"
                    value={newPatient.emergencyContact.relationship}
                    onChange={(e) => setNewPatient({
                      ...newPatient, 
                      emergencyContact: {...newPatient.emergencyContact, relationship: e.target.value}
                    })}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="allergies">Allergies (comma separated)</Label>
                <Input
                  id="allergies"
                  value={newPatient.allergies}
                  onChange={(e) => setNewPatient({...newPatient, allergies: e.target.value})}
                  placeholder="e.g., Penicillin, Nuts"
                />
              </div>
              <div>
                <Label htmlFor="medications">Current Medications (comma separated)</Label>
                <Input
                  id="medications"
                  value={newPatient.medications}
                  onChange={(e) => setNewPatient({...newPatient, medications: e.target.value})}
                  placeholder="e.g., Lisinopril 10mg, Aspirin"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-base font-semibold">Insurance Information</Label>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="insuranceProvider">Provider</Label>
                  <Input
                    id="insuranceProvider"
                    value={newPatient.insuranceInfo.provider}
                    onChange={(e) => setNewPatient({
                      ...newPatient, 
                      insuranceInfo: {...newPatient.insuranceInfo, provider: e.target.value}
                    })}
                  />
                </div>
                <div>
                  <Label htmlFor="policyNumber">Policy Number</Label>
                  <Input
                    id="policyNumber"
                    value={newPatient.insuranceInfo.policyNumber}
                    onChange={(e) => setNewPatient({
                      ...newPatient, 
                      insuranceInfo: {...newPatient.insuranceInfo, policyNumber: e.target.value}
                    })}
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-2 pt-4">
              <Button type="button" variant="outline" onClick={() => setEditingPatient(null)}>
                Cancel
              </Button>
              <Button type="submit" className="bg-gradient-to-r from-primary to-primary-light">
                Update Patient
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* View Patient Details Dialog */}
      <Dialog open={!!viewingPatient} onOpenChange={(open) => !open && setViewingPatient(null)}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <DialogTitle className="text-2xl">
                {viewingPatient?.firstName} {viewingPatient?.lastName}
              </DialogTitle>
              <Button variant="ghost" size="sm" onClick={() => setViewingPatient(null)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </DialogHeader>
          
          {viewingPatient && (
            <div className="space-y-6">
              {/* Basic Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Basic Information</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-muted-foreground">Full Name</Label>
                    <p className="font-medium">{viewingPatient.firstName} {viewingPatient.lastName}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Age</Label>
                    <p className="font-medium">{calculateAge(viewingPatient.dateOfBirth)} years old</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Gender</Label>
                    <p className="font-medium capitalize">{viewingPatient.gender}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Blood Type</Label>
                    <p className="font-medium">{viewingPatient.bloodType || 'Not specified'}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Date of Birth</Label>
                    <p className="font-medium">{formatDate(viewingPatient.dateOfBirth)}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Contact Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-muted-foreground">Email</Label>
                      <p className="font-medium">{viewingPatient.email}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Phone</Label>
                      <p className="font-medium">{viewingPatient.phone}</p>
                    </div>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Address</Label>
                    <p className="font-medium">{viewingPatient.address}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Emergency Contact */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Emergency Contact</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-3 gap-4">
                  <div>
                    <Label className="text-muted-foreground">Name</Label>
                    <p className="font-medium">{viewingPatient.emergencyContact.name}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Phone</Label>
                    <p className="font-medium">{viewingPatient.emergencyContact.phone}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Relationship</Label>
                    <p className="font-medium">{viewingPatient.emergencyContact.relationship}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Medical Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Medical Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-muted-foreground">Allergies</Label>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {viewingPatient.allergies.length > 0 ? (
                        viewingPatient.allergies.map((allergy, index) => (
                          <Badge key={index} variant="destructive" className="bg-warning/10 text-warning hover:bg-warning/20">
                            {allergy}
                          </Badge>
                        ))
                      ) : (
                        <p className="text-muted-foreground">No known allergies</p>
                      )}
                    </div>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Current Medications</Label>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {viewingPatient.medications.length > 0 ? (
                        viewingPatient.medications.map((medication, index) => (
                          <Badge key={index} variant="secondary">
                            {medication}
                          </Badge>
                        ))
                      ) : (
                        <p className="text-muted-foreground">No current medications</p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Insurance Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Insurance Information</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-muted-foreground">Insurance Provider</Label>
                    <p className="font-medium">{viewingPatient.insuranceInfo.provider || 'Not specified'}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Policy Number</Label>
                    <p className="font-medium">{viewingPatient.insuranceInfo.policyNumber || 'Not specified'}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Medical Records */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Medical Records</CardTitle>
                </CardHeader>
                <CardContent>
                  {getPatientRecords(viewingPatient.id).length > 0 ? (
                    <div className="space-y-3">
                      {getPatientRecords(viewingPatient.id).map((record) => (
                        <div key={record.id} className="border rounded p-3">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-semibold">{record.title}</h4>
                            <Badge variant="outline">{record.type}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-1">
                            {formatDate(record.date)} - Dr. {record.doctorName}
                          </p>
                          <p className="text-sm">{record.description}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground">No medical records available</p>
                  )}
                </CardContent>
              </Card>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Patients;