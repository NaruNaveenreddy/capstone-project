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
  Edit
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

const Patients = () => {
  const { patients, addPatient, currentUser } = useHealthcareStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddingPatient, setIsAddingPatient] = useState(false);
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
    setNewPatient({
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
                <Button variant="ghost" size="sm">
                  <Edit className="h-4 w-4" />
                </Button>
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
                <Button variant="outline" size="sm" className="w-full">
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
    </div>
  );
};

export default Patients;