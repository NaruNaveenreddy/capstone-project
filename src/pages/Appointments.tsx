import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useHealthcareStore } from '@/lib/store';
import { 
  Calendar, 
  Clock, 
  Plus, 
  Search,
  User,
  Stethoscope,
  MapPin,
  Phone,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

const Appointments = () => {
  const { 
    appointments, 
    addAppointment, 
    updateAppointment, 
    patients, 
    doctors, 
    currentUser 
  } = useHealthcareStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [isBooking, setIsBooking] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState('all');
  const { toast } = useToast();

  // New appointment form state
  const [newAppointment, setNewAppointment] = useState({
    patientId: '',
    doctorId: '',
    date: '',
    time: '',
    duration: 30,
    type: 'consultation',
    reason: '',
    notes: ''
  });

  // Filter appointments based on user role
  const getFilteredAppointments = () => {
    let filtered = appointments;
    
    if (currentUser?.role === 'doctor') {
      filtered = appointments.filter(apt => apt.doctorId === currentUser.id);
    } else if (currentUser?.role === 'patient') {
      filtered = appointments.filter(apt => apt.patientId === currentUser.id);
    }

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(apt =>
        apt.patientName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        apt.doctorName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        apt.reason.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply status filter
    if (selectedStatus !== 'all') {
      filtered = filtered.filter(apt => apt.status === selectedStatus);
    }

    return filtered.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  };

  const handleBookAppointment = (e) => {
    e.preventDefault();
    
    // Auto-assign patient ID if current user is a patient
    const appointmentData = {
      ...newAppointment,
      patientId: currentUser?.role === 'patient' ? currentUser.id : newAppointment.patientId,
      status: 'scheduled' as const,
      duration: parseInt(newAppointment.duration.toString()),
      type: newAppointment.type as 'consultation' | 'follow-up' | 'checkup' | 'procedure' | 'emergency'
    };
    
    addAppointment(appointmentData);
    
    toast({
      title: "Appointment Booked Successfully",
      description: "The appointment has been scheduled.",
    });

    setIsBooking(false);
    setNewAppointment({
      patientId: '',
      doctorId: '',
      date: '',
      time: '',
      duration: 30,
      type: 'consultation',
      reason: '',
      notes: ''
    });
  };

  const handleStatusUpdate = (appointmentId, newStatus) => {
    updateAppointment(appointmentId, { status: newStatus });
    toast({
      title: "Appointment Updated",
      description: `Status changed to ${newStatus}.`,
    });
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'scheduled':
        return <Clock className="h-4 w-4 text-info" />;
      case 'confirmed':
        return <CheckCircle className="h-4 w-4 text-success" />;
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-success" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-destructive" />;
      case 'no-show':
        return <AlertCircle className="h-4 w-4 text-warning" />;
      default:
        return <Clock className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'scheduled':
        return 'bg-info/10 text-info';
      case 'confirmed':
        return 'bg-success/10 text-success';
      case 'completed':
        return 'bg-success/10 text-success';
      case 'cancelled':
        return 'bg-destructive/10 text-destructive';
      case 'no-show':
        return 'bg-warning/10 text-warning';
      default:
        return 'bg-muted/10 text-muted-foreground';
    }
  };

  const filteredAppointments = getFilteredAppointments();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center space-x-2">
            <Calendar className="h-8 w-8 text-primary" />
            <span>
              {currentUser?.role === 'patient' ? 'My Appointments' : 'Appointment Management'}
            </span>
          </h1>
          <p className="text-muted-foreground mt-1">
            {currentUser?.role === 'patient' 
              ? 'View and manage your scheduled appointments'
              : 'Schedule and manage patient appointments'
            }
          </p>
        </div>
        
        <Dialog open={isBooking} onOpenChange={setIsBooking}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-primary to-primary-light">
              <Plus className="h-4 w-4 mr-2" />
              Book Appointment
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Book New Appointment</DialogTitle>
            </DialogHeader>
            
            <form onSubmit={handleBookAppointment} className="space-y-4">
              {currentUser?.role !== 'patient' && (
                <div>
                  <Label htmlFor="patientId">Patient</Label>
                  <Select 
                    value={newAppointment.patientId} 
                    onValueChange={(value) => setNewAppointment({...newAppointment, patientId: value})}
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

              <div>
                <Label htmlFor="doctorId">Doctor</Label>
                <Select 
                  value={newAppointment.doctorId} 
                  onValueChange={(value) => setNewAppointment({...newAppointment, doctorId: value})}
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

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="date">Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={newAppointment.date}
                    onChange={(e) => setNewAppointment({...newAppointment, date: e.target.value})}
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="time">Time</Label>
                  <Input
                    id="time"
                    type="time"
                    value={newAppointment.time}
                    onChange={(e) => setNewAppointment({...newAppointment, time: e.target.value})}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="type">Appointment Type</Label>
                  <Select 
                    value={newAppointment.type} 
                    onValueChange={(value) => setNewAppointment({...newAppointment, type: value})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="consultation">Consultation</SelectItem>
                      <SelectItem value="follow-up">Follow-up</SelectItem>
                      <SelectItem value="checkup">Check-up</SelectItem>
                      <SelectItem value="procedure">Procedure</SelectItem>
                      <SelectItem value="emergency">Emergency</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="duration">Duration (minutes)</Label>
                  <Input
                    id="duration"
                    type="number"
                    value={newAppointment.duration}
                    onChange={(e) => setNewAppointment({...newAppointment, duration: parseInt(e.target.value)})}
                    min="15"
                    max="180"
                    step="15"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="reason">Reason for Visit</Label>
                <Textarea
                  id="reason"
                  value={newAppointment.reason}
                  onChange={(e) => setNewAppointment({...newAppointment, reason: e.target.value})}
                  placeholder="Describe the reason for this appointment..."
                  required
                />
              </div>

              <div>
                <Label htmlFor="notes">Additional Notes (Optional)</Label>
                <Textarea
                  id="notes"
                  value={newAppointment.notes}
                  onChange={(e) => setNewAppointment({...newAppointment, notes: e.target.value})}
                  placeholder="Any additional information..."
                />
              </div>

              <div className="flex justify-end space-x-2 pt-4">
                <Button type="button" variant="outline" onClick={() => setIsBooking(false)}>
                  Cancel
                </Button>
                <Button type="submit" className="bg-gradient-to-r from-primary to-primary-light">
                  Book Appointment
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search appointments..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <Select value={selectedStatus} onValueChange={setSelectedStatus}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="scheduled">Scheduled</SelectItem>
            <SelectItem value="confirmed">Confirmed</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
            <SelectItem value="no-show">No Show</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Appointments List */}
      <div className="space-y-4">
        {filteredAppointments.map((appointment) => (
          <Card key={appointment.id} className="transition-all duration-300 hover:shadow-md">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between space-y-4 lg:space-y-0">
                <div className="flex-1 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(appointment.status)}
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(appointment.status)}`}>
                          {appointment.status.replace('-', ' ').toUpperCase()}
                        </span>
                      </div>
                      <span className="px-2 py-1 bg-muted text-muted-foreground rounded-full text-xs font-medium">
                        {appointment.type}
                      </span>
                    </div>
                    
                    <div className="text-sm text-muted-foreground">
                      {new Date(appointment.date).toLocaleDateString()} at {appointment.time}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">Patient:</span>
                      <span>{appointment.patientName}</span>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Stethoscope className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">Doctor:</span>
                      <span>{appointment.doctorName}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">Duration:</span>
                      <span>{appointment.duration} minutes</span>
                    </div>
                    
                    <div>
                      <span className="font-medium text-sm">Reason:</span>
                      <p className="text-sm text-muted-foreground mt-1">{appointment.reason}</p>
                    </div>

                    {appointment.notes && (
                      <div>
                        <span className="font-medium text-sm">Notes:</span>
                        <p className="text-sm text-muted-foreground mt-1">{appointment.notes}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action buttons for doctors and admins */}
                {(currentUser?.role === 'doctor' || currentUser?.role === 'admin') && 
                 appointment.status !== 'completed' && appointment.status !== 'cancelled' && (
                  <div className="flex flex-col space-y-2 lg:ml-6">
                    {appointment.status === 'scheduled' && (
                      <Button
                        size="sm"
                        onClick={() => handleStatusUpdate(appointment.id, 'confirmed')}
                        className="bg-success hover:bg-success/90"
                      >
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Confirm
                      </Button>
                    )}
                    
                    {(appointment.status === 'scheduled' || appointment.status === 'confirmed') && (
                      <>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleStatusUpdate(appointment.id, 'completed')}
                        >
                          Mark Complete
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleStatusUpdate(appointment.id, 'cancelled')}
                        >
                          <XCircle className="h-4 w-4 mr-2" />
                          Cancel
                        </Button>
                      </>
                    )}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredAppointments.length === 0 && (
        <div className="text-center py-12">
          <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">No appointments found</h3>
          <p className="text-muted-foreground">
            {searchTerm || selectedStatus !== 'all' 
              ? 'Try adjusting your search or filter criteria.' 
              : 'Start by booking your first appointment.'
            }
          </p>
        </div>
      )}
    </div>
  );
};

export default Appointments;