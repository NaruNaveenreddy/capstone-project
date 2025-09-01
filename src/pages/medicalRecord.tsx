import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useHealthcareStore } from '@/lib/store';
import { 
  FileText, 
  Plus, 
  Search,
  Calendar,
  User,
  Stethoscope,
  FileImage,
  Pill,
  TestTube,
  Activity
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

const MedicalRecords = () => {
  const { 
    medicalRecords, 
    addMedicalRecord, 
    getPatientRecords,
    patients, 
    doctors, 
    currentUser 
  } = useHealthcareStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const { toast } = useToast();

  // New record form state
  const [newRecord, setNewRecord] = useState({
    patientId: '',
    type: 'visit' as const,
    title: '',
    description: '',
    doctorId: '',
    diagnosis: '',
    treatment: '',
    notes: ''
  });

  // Get records based on user role
  const getFilteredRecords = () => {
    let records = medicalRecords;
    
    if (currentUser?.role === 'patient') {
      records = getPatientRecords(currentUser.id);
    } else if (currentUser?.role === 'doctor') {
      records = medicalRecords.filter(record => record.doctorId === currentUser.id);
    } else if (selectedPatient) {
      records = getPatientRecords(selectedPatient);
    }

    // Apply search filter
    if (searchTerm) {
      records = records.filter(record =>
        record.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        record.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (record.diagnosis && record.diagnosis.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Apply type filter
    if (selectedType !== 'all') {
      records = records.filter(record => record.type === selectedType);
    }

    return records.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  };

  const handleAddRecord = (e: React.FormEvent) => {
    e.preventDefault();
    
    const recordData = {
      ...newRecord,
      patientId: currentUser?.role === 'patient' ? currentUser.id : newRecord.patientId,
      doctorId: currentUser?.role === 'doctor' ? currentUser.id : newRecord.doctorId,
      date: new Date().toISOString().split('T')[0],
      doctorName: currentUser?.role === 'doctor' ? `${currentUser.firstName} ${currentUser.lastName}` : 
                  doctors.find(d => d.id === newRecord.doctorId)?.firstName + ' ' + doctors.find(d => d.id === newRecord.doctorId)?.lastName || 'Unknown'
    };
    
    addMedicalRecord(recordData);
    
    toast({
      title: "Medical Record Added",
      description: "The medical record has been successfully added.",
    });

    setIsAdding(false);
    setNewRecord({
      patientId: '',
      type: 'visit',
      title: '',
      description: '',
      doctorId: '',
      diagnosis: '',
      treatment: '',
      notes: ''
    });
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'visit':
        return <Stethoscope className="h-4 w-4" />;
      case 'lab':
        return <TestTube className="h-4 w-4" />;
      case 'imaging':
        return <FileImage className="h-4 w-4" />;
      case 'procedure':
        return <Activity className="h-4 w-4" />;
      case 'prescription':
        return <Pill className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'visit':
        return 'bg-primary/10 text-primary';
      case 'lab':
        return 'bg-success/10 text-success';
      case 'imaging':
        return 'bg-info/10 text-info';
      case 'procedure':
        return 'bg-warning/10 text-warning';
      case 'prescription':
        return 'bg-secondary/10 text-secondary';
      default:
        return 'bg-muted/10 text-muted-foreground';
    }
  };

  const filteredRecords = getFilteredRecords();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center space-x-2">
            <FileText className="h-8 w-8 text-primary" />
            <span>
              {currentUser?.role === 'patient' ? 'My Medical Records' : 'Medical Records'}
            </span>
          </h1>
          <p className="text-muted-foreground mt-1">
            {currentUser?.role === 'patient' 
              ? 'View your complete medical history and records'
              : 'Manage patient medical records and health history'
            }
          </p>
        </div>
        
        {(currentUser?.role === 'admin' || currentUser?.role === 'doctor') && (
          <Dialog open={isAdding} onOpenChange={setIsAdding}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-primary to-primary-light">
                <Plus className="h-4 w-4 mr-2" />
                Add Record
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add New Medical Record</DialogTitle>
              </DialogHeader>
              
              <form onSubmit={handleAddRecord} className="space-y-4">
                {currentUser?.role !== 'doctor' && (
                  <div>
                    <Label htmlFor="doctorId">Doctor</Label>
                    <Select 
                      value={newRecord.doctorId} 
                      onValueChange={(value) => setNewRecord({...newRecord, doctorId: value})}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select doctor" />
                      </SelectTrigger>
                      <SelectContent>
                        {doctors.map((doctor) => (
                          <SelectItem key={doctor.id} value={doctor.id}>
                            Dr. {doctor.firstName} {doctor.lastName} - {doctor.specialization}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {(currentUser?.role === 'admin' || currentUser?.role === 'doctor') && (
                  <div>
                    <Label htmlFor="patientId">Patient</Label>
                    <Select 
                      value={newRecord.patientId} 
                      onValueChange={(value) => setNewRecord({...newRecord, patientId: value})}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select patient" />
                      </SelectTrigger>
                      <SelectContent>
                        {patients.map((patient) => (
                          <SelectItem key={patient.id} value={patient.id}>
                            {patient.firstName} {patient.lastName}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="type">Record Type</Label>
                    <Select 
                      value={newRecord.type} 
                      onValueChange={(value: any) => setNewRecord({...newRecord, type: value})}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="visit">Doctor Visit</SelectItem>
                        <SelectItem value="lab">Lab Results</SelectItem>
                        <SelectItem value="imaging">Imaging</SelectItem>
                        <SelectItem value="procedure">Procedure</SelectItem>
                        <SelectItem value="prescription">Prescription</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="title">Title</Label>
                    <Input
                      id="title"
                      value={newRecord.title}
                      onChange={(e) => setNewRecord({...newRecord, title: e.target.value})}
                      placeholder="Record title..."
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={newRecord.description}
                    onChange={(e) => setNewRecord({...newRecord, description: e.target.value})}
                    placeholder="Detailed description of the record..."
                    required
                    rows={3}
                  />
                </div>

                <div>
                  <Label htmlFor="diagnosis">Diagnosis (Optional)</Label>
                  <Input
                    id="diagnosis"
                    value={newRecord.diagnosis}
                    onChange={(e) => setNewRecord({...newRecord, diagnosis: e.target.value})}
                    placeholder="Medical diagnosis..."
                  />
                </div>

                <div>
                  <Label htmlFor="treatment">Treatment (Optional)</Label>
                  <Textarea
                    id="treatment"
                    value={newRecord.treatment}
                    onChange={(e) => setNewRecord({...newRecord, treatment: e.target.value})}
                    placeholder="Treatment plan or recommendations..."
                    rows={2}
                  />
                </div>

                <div>
                  <Label htmlFor="notes">Additional Notes</Label>
                  <Textarea
                    id="notes"
                    value={newRecord.notes}
                    onChange={(e) => setNewRecord({...newRecord, notes: e.target.value})}
                    placeholder="Any additional notes or observations..."
                    rows={2}
                  />
                </div>

                <div className="flex justify-end space-x-2 pt-4">
                  <Button type="button" variant="outline" onClick={() => setIsAdding(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-gradient-to-r from-primary to-primary-light">
                    Add Record
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search medical records..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <div className="flex gap-2">
          {currentUser?.role === 'admin' && (
            <Select value={selectedPatient} onValueChange={setSelectedPatient}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Select patient" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Patients</SelectItem>
                {patients.map((patient) => (
                  <SelectItem key={patient.id} value={patient.id}>
                    {patient.firstName} {patient.lastName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
          
          <Select value={selectedType} onValueChange={setSelectedType}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Record type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="visit">Doctor Visits</SelectItem>
              <SelectItem value="lab">Lab Results</SelectItem>
              <SelectItem value="imaging">Imaging</SelectItem>
              <SelectItem value="procedure">Procedures</SelectItem>
              <SelectItem value="prescription">Prescriptions</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Records List */}
      <div className="space-y-4">
        {filteredRecords.map((record) => (
          <Card key={record.id} className="transition-all duration-300 hover:shadow-md">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    {getTypeIcon(record.type)}
                  </div>
                  <div>
                    <CardTitle className="text-lg">{record.title}</CardTitle>
                    <CardDescription className="flex items-center space-x-4 mt-1">
                      <span className="flex items-center space-x-1">
                        <Calendar className="h-3 w-3" />
                        <span>{new Date(record.date).toLocaleDateString()}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Stethoscope className="h-3 w-3" />
                        <span>{record.doctorName}</span>
                      </span>
                    </CardDescription>
                  </div>
                </div>
                
                <Badge variant="outline" className={getTypeColor(record.type)}>
                  {getTypeIcon(record.type)}
                  <span className="ml-1 capitalize">{record.type.replace('-', ' ')}</span>
                </Badge>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium text-sm mb-2">Description:</h4>
                <p className="text-sm text-muted-foreground">{record.description}</p>
              </div>

              {record.diagnosis && (
                <div>
                  <h4 className="font-medium text-sm mb-2">Diagnosis:</h4>
                  <p className="text-sm text-foreground">{record.diagnosis}</p>
                </div>
              )}

              {record.treatment && (
                <div>
                  <h4 className="font-medium text-sm mb-2">Treatment:</h4>
                  <p className="text-sm text-muted-foreground">{record.treatment}</p>
                </div>
              )}

              {record.notes && (
                <div>
                  <h4 className="font-medium text-sm mb-2">Notes:</h4>
                  <p className="text-sm text-muted-foreground">{record.notes}</p>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredRecords.length === 0 && (
        <div className="text-center py-12">
          <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">No medical records found</h3>
          <p className="text-muted-foreground">
            {searchTerm || selectedType !== 'all' 
              ? 'Try adjusting your search or filter criteria.' 
              : 'Medical records will appear here once they are added.'
            }
          </p>
        </div>
      )}
    </div>
  );
};

export default MedicalRecords;