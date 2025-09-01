import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useHealthcareStore } from '@/lib/store';
import { 
  Apple, 
  Plus, 
  Search,
  Calendar,
  User,
  Target,
  CheckCircle,
  Clock,
  Utensils
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

const DietPlans = () => {
  const { 
    wellnessPlans, 
    addWellnessPlan, 
    getPatientWellnessPlans,
    patients, 
    currentUser 
  } = useHealthcareStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState('');
  const { toast } = useToast();

  // New diet plan form state
  const [newPlan, setNewPlan] = useState({
    patientId: '',
    title: '',
    description: '',
    goals: [''],
    recommendations: [''],
    duration: '4 weeks'
  });

  // Get diet plans based on user role
  const getFilteredPlans = () => {
    let plans = wellnessPlans.filter(plan => plan.type === 'diet' || plan.type === 'combined');
    
    if (currentUser?.role === 'patient') {
      plans = getPatientWellnessPlans(currentUser.id).filter(plan => plan.type === 'diet' || plan.type === 'combined');
    } else if (selectedPatient) {
      plans = getPatientWellnessPlans(selectedPatient).filter(plan => plan.type === 'diet' || plan.type === 'combined');
    }

    // Apply search filter
    if (searchTerm) {
      plans = plans.filter(plan =>
        plan.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        plan.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        plan.goals.some(goal => goal.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    return plans.sort((a, b) => new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime());
  };

  const handleCreatePlan = (e: React.FormEvent) => {
    e.preventDefault();
    
    const planData = {
      ...newPlan,
      patientId: currentUser?.role === 'patient' ? currentUser.id : newPlan.patientId,
      type: 'diet' as const,
      createdDate: new Date().toISOString().split('T')[0],
      goals: newPlan.goals.filter(goal => goal.trim() !== ''),
      recommendations: newPlan.recommendations.filter(rec => rec.trim() !== '')
    };
    
    addWellnessPlan(planData);
    
    toast({
      title: "Diet Plan Created",
      description: "The personalized diet plan has been successfully created.",
    });

    setIsCreating(false);
    setNewPlan({
      patientId: '',
      title: '',
      description: '',
      goals: [''],
      recommendations: [''],
      duration: '4 weeks'
    });
  };

  const addGoal = () => {
    setNewPlan(prev => ({
      ...prev,
      goals: [...prev.goals, '']
    }));
  };

  const addRecommendation = () => {
    setNewPlan(prev => ({
      ...prev,
      recommendations: [...prev.recommendations, '']
    }));
  };

  const updateGoal = (index: number, value: string) => {
    setNewPlan(prev => ({
      ...prev,
      goals: prev.goals.map((goal, i) => i === index ? value : goal)
    }));
  };

  const updateRecommendation = (index: number, value: string) => {
    setNewPlan(prev => ({
      ...prev,
      recommendations: prev.recommendations.map((rec, i) => i === index ? value : rec)
    }));
  };

  const removeGoal = (index: number) => {
    setNewPlan(prev => ({
      ...prev,
      goals: prev.goals.filter((_, i) => i !== index)
    }));
  };

  const removeRecommendation = (index: number) => {
    setNewPlan(prev => ({
      ...prev,
      recommendations: prev.recommendations.filter((_, i) => i !== index)
    }));
  };

  const filteredPlans = getFilteredPlans();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-success/10 via-primary/5 to-secondary/10 rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold flex items-center space-x-2">
              <Apple className="h-8 w-8 text-success" />
              <span>
                {currentUser?.role === 'patient' ? 'My Diet Plans' : 'Diet Plans Management'}
              </span>
            </h1>
            <p className="text-muted-foreground text-lg mt-1">
              {currentUser?.role === 'patient' 
                ? 'Personalized nutrition plans to support your health goals'
                : 'Create and manage personalized diet plans for patients'
              }
            </p>
          </div>
          
          {(currentUser?.role === 'admin' || currentUser?.role === 'doctor') && (
            <Dialog open={isCreating} onOpenChange={setIsCreating}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-success to-success/80">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Diet Plan
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Create New Diet Plan</DialogTitle>
                </DialogHeader>
                
                <form onSubmit={handleCreatePlan} className="space-y-6">
                  {(currentUser?.role === 'admin' || currentUser?.role === 'doctor') && (
                    <div>
                      <Label htmlFor="patientId">Patient</Label>
                      <Select 
                        value={newPlan.patientId} 
                        onValueChange={(value) => setNewPlan({...newPlan, patientId: value})}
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
                      <Label htmlFor="title">Plan Title</Label>
                      <Input
                        id="title"
                        value={newPlan.title}
                        onChange={(e) => setNewPlan({...newPlan, title: e.target.value})}
                        placeholder="e.g., Heart-Healthy Mediterranean Diet"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="duration">Duration</Label>
                      <Select 
                        value={newPlan.duration} 
                        onValueChange={(value) => setNewPlan({...newPlan, duration: value})}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="2 weeks">2 weeks</SelectItem>
                          <SelectItem value="4 weeks">4 weeks</SelectItem>
                          <SelectItem value="8 weeks">8 weeks</SelectItem>
                          <SelectItem value="12 weeks">12 weeks</SelectItem>
                          <SelectItem value="6 months">6 months</SelectItem>
                          <SelectItem value="ongoing">Ongoing</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={newPlan.description}
                      onChange={(e) => setNewPlan({...newPlan, description: e.target.value})}
                      placeholder="Describe the overall approach and benefits of this diet plan..."
                      required
                      rows={3}
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <Label>Health Goals</Label>
                      <Button type="button" variant="outline" size="sm" onClick={addGoal}>
                        <Plus className="h-3 w-3 mr-1" />
                        Add Goal
                      </Button>
                    </div>
                    <div className="space-y-2">
                      {newPlan.goals.map((goal, index) => (
                        <div key={index} className="flex gap-2">
                          <Input
                            value={goal}
                            onChange={(e) => updateGoal(index, e.target.value)}
                            placeholder="e.g., Reduce cholesterol levels by 15%"
                          />
                          {newPlan.goals.length > 1 && (
                            <Button 
                              type="button" 
                              variant="outline" 
                              size="sm"
                              onClick={() => removeGoal(index)}
                            >
                              Remove
                            </Button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <Label>Dietary Recommendations</Label>
                      <Button type="button" variant="outline" size="sm" onClick={addRecommendation}>
                        <Plus className="h-3 w-3 mr-1" />
                        Add Recommendation
                      </Button>
                    </div>
                    <div className="space-y-2">
                      {newPlan.recommendations.map((rec, index) => (
                        <div key={index} className="flex gap-2">
                          <Textarea
                            value={rec}
                            onChange={(e) => updateRecommendation(index, e.target.value)}
                            placeholder="e.g., Include 2 servings of fatty fish per week (salmon, mackerel)"
                            rows={2}
                          />
                          {newPlan.recommendations.length > 1 && (
                            <Button 
                              type="button" 
                              variant="outline" 
                              size="sm"
                              onClick={() => removeRecommendation(index)}
                            >
                              Remove
                            </Button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-end space-x-2 pt-4">
                    <Button type="button" variant="outline" onClick={() => setIsCreating(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" className="bg-gradient-to-r from-success to-success/80">
                      Create Diet Plan
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search diet plans..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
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
      </div>

      {/* Diet Plans List */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredPlans.map((plan) => (
          <Card key={plan.id} className="transition-all duration-300 hover:shadow-lg">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-success/10 rounded-lg">
                    <Utensils className="h-5 w-5 text-success" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{plan.title}</CardTitle>
                    <CardDescription className="flex items-center space-x-2 mt-1">
                      <Clock className="h-3 w-3" />
                      <span>{plan.duration}</span>
                    </CardDescription>
                  </div>
                </div>
                
                <Badge variant="outline" className="bg-success/10 text-success">
                  <Apple className="h-3 w-3 mr-1" />
                  Diet Plan
                </Badge>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">{plan.description}</p>

              {plan.goals.length > 0 && (
                <div>
                  <h4 className="font-medium text-sm mb-2 flex items-center">
                    <Target className="h-4 w-4 mr-1 text-primary" />
                    Goals:
                  </h4>
                  <ul className="space-y-1">
                    {plan.goals.slice(0, 3).map((goal, index) => (
                      <li key={index} className="text-xs text-muted-foreground flex items-start">
                        <CheckCircle className="h-3 w-3 mr-2 mt-0.5 text-success flex-shrink-0" />
                        {goal}
                      </li>
                    ))}
                    {plan.goals.length > 3 && (
                      <li className="text-xs text-muted-foreground">
                        +{plan.goals.length - 3} more goals
                      </li>
                    )}
                  </ul>
                </div>
              )}

              <div className="border-t pt-3">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center">
                    <Calendar className="h-3 w-3 mr-1" />
                    Created {new Date(plan.createdDate).toLocaleDateString()}
                  </span>
                  <span>{plan.recommendations.length} recommendations</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredPlans.length === 0 && (
        <div className="text-center py-12">
          <Apple className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">No diet plans found</h3>
          <p className="text-muted-foreground">
            {searchTerm || selectedPatient 
              ? 'Try adjusting your search or filter criteria.' 
              : 'Diet plans will appear here once they are created.'
            }
          </p>
        </div>
      )}
    </div>
  );
};

export default DietPlans;