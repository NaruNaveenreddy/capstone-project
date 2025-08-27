import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Search, 
  Heart, 
  Brain, 
  Thermometer, 
  Activity, 
  Eye,
  Stethoscope,
  Shield,
  AlertTriangle,
  CheckCircle,
  Info,
  BookOpen
} from 'lucide-react';

const MedicalKnowledge = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const medicalKnowledge = [
    {
      id: 1,
      title: "Understanding Hypertension (High Blood Pressure)",
      category: "cardiovascular",
      icon: Heart,
      description: "High blood pressure affects millions worldwide. Learn about symptoms, causes, and management.",
      content: `Hypertension, commonly known as high blood pressure, is often called the "silent killer" because it typically has no symptoms until it reaches severe stages. 

**What is Normal Blood Pressure?**
- Normal: Less than 120/80 mmHg
- Elevated: 120-129 (systolic) and less than 80 (diastolic)
- Stage 1 High: 130-139/80-89 mmHg
- Stage 2 High: 140/90 mmHg or higher

**Common Symptoms (when severe):**
- Headaches
- Shortness of breath
- Nosebleeds
- Chest pain
- Visual changes

**Risk Factors:**
- Age (risk increases with age)
- Family history
- Obesity
- Lack of physical activity
- Too much salt in diet
- Excessive alcohol consumption
- Stress
- Chronic conditions like diabetes

**Management Tips:**
- Regular exercise (30 minutes most days)
- Maintain healthy weight
- Limit sodium intake
- Eat potassium-rich foods
- Limit alcohol
- Don't smoke
- Manage stress
- Take prescribed medications as directed

**When to Seek Help:**
Contact your healthcare provider if your blood pressure consistently reads 140/90 or higher, or if you experience severe headaches, chest pain, or difficulty breathing.`,
      severity: "high",
      lastUpdated: "2024-01-15"
    },
    {
      id: 2,
      title: "Diabetes Management: A Comprehensive Guide",
      category: "endocrine",
      icon: Activity,
      description: "Essential information about Type 1 and Type 2 diabetes, symptoms, and daily management strategies.",
      content: `Diabetes is a chronic condition that affects how your body processes blood sugar (glucose). Understanding your condition is the first step to managing it effectively.

**Types of Diabetes:**

**Type 1 Diabetes:**
- Usually develops in childhood or young adulthood
- Body doesn't produce insulin
- Requires daily insulin injections
- Not preventable

**Type 2 Diabetes:**
- Most common form (90-95% of cases)
- Body doesn't use insulin properly
- Often preventable and manageable through lifestyle changes
- May require medication

**Common Symptoms:**
- Increased thirst and urination
- Extreme hunger
- Unexplained weight loss
- Fatigue
- Blurred vision
- Slow-healing wounds
- Frequent infections

**Daily Management:**
- Monitor blood sugar levels regularly
- Take medications as prescribed
- Follow a balanced meal plan
- Exercise regularly (aim for 150 minutes per week)
- Maintain healthy weight
- Stay hydrated
- Get adequate sleep
- Manage stress

**Target Blood Sugar Levels:**
- Before meals: 80-130 mg/dL
- 2 hours after meals: Less than 180 mg/dL
- A1C: Less than 7% (for most adults)

**Preventing Complications:**
- Regular eye exams
- Foot care daily
- Dental care
- Blood pressure monitoring
- Cholesterol checks
- Kidney function tests

Remember: Diabetes is manageable! Many people with diabetes live full, healthy lives by following their treatment plan and working closely with their healthcare team.`,
      severity: "high",
      lastUpdated: "2024-01-20"
    },
    {
      id: 3,
      title: "Mental Health: Recognizing Depression and Anxiety",
      category: "mental-health",
      icon: Brain,
      description: "Understanding mental health conditions, recognizing symptoms, and finding appropriate support.",
      content: `Mental health is just as important as physical health. Depression and anxiety are common conditions that are treatable with proper care and support.

**Depression Symptoms:**
- Persistent sad, anxious, or "empty" mood
- Loss of interest in activities once enjoyed
- Feelings of hopelessness, pessimism
- Feelings of guilt, worthlessness, helplessness
- Decreased energy, fatigue
- Difficulty concentrating, remembering, making decisions
- Sleep disturbances
- Appetite changes
- Thoughts of death or suicide

**Anxiety Symptoms:**
- Excessive worry about everyday situations
- Restlessness or feeling on edge
- Difficulty concentrating
- Irritability
- Muscle tension
- Sleep problems
- Rapid heartbeat
- Sweating or trembling
- Avoiding certain situations

**Self-Care Strategies:**
- Maintain regular sleep schedule
- Exercise regularly (even light walking helps)
- Eat nutritious meals
- Limit alcohol and caffeine
- Practice relaxation techniques
- Stay connected with supportive people
- Engage in enjoyable activities
- Set realistic goals

**When to Seek Professional Help:**
- Symptoms persist for more than 2 weeks
- Symptoms interfere with daily life
- Thoughts of self-harm or suicide
- Substance abuse as coping mechanism
- Inability to function at work, school, or relationships

**Treatment Options:**
- Therapy (cognitive behavioral therapy, counseling)
- Medication (antidepressants, anti-anxiety medications)
- Support groups
- Lifestyle changes
- Alternative therapies (meditation, yoga)

**Crisis Resources:**
- National Suicide Prevention Lifeline: 988
- Crisis Text Line: Text HOME to 741741
- Emergency: 911

Remember: Seeking help is a sign of strength, not weakness. Mental health conditions are medical conditions that deserve proper treatment and support.`,
      severity: "medium",
      lastUpdated: "2024-01-18"
    },
    {
      id: 4,
      title: "Common Cold vs. Flu: Know the Difference",
      category: "respiratory",
      icon: Thermometer,
      description: "Learn to distinguish between cold and flu symptoms and when to seek medical attention.",
      content: `Both colds and flu are respiratory illnesses, but they're caused by different viruses. Understanding the differences can help you get appropriate care.

**Common Cold Symptoms:**
- Gradual onset
- Runny or stuffy nose
- Sore throat
- Mild cough
- Sneezing
- Low-grade fever (rare in adults)
- Mild fatigue
- Duration: 7-10 days

**Flu Symptoms:**
- Sudden onset
- High fever (100°F-104°F)
- Severe body aches
- Extreme fatigue
- Dry cough
- Headache
- Sore throat
- Runny/stuffy nose (sometimes)
- Duration: 1-2 weeks

**Home Care for Colds:**
- Rest and sleep
- Stay hydrated (water, herbal tea, clear broths)
- Use saline nasal rinses
- Gargle salt water for sore throat
- Use humidifier or breathe steam
- Over-the-counter pain relievers if needed

**Home Care for Flu:**
- Complete bed rest
- Plenty of fluids
- Antiviral medications (if prescribed within 48 hours)
- Pain relievers for aches and fever
- Warm baths or heating pads for muscle aches
- Avoid contact with others to prevent spread

**Prevention:**
- Wash hands frequently
- Avoid touching face
- Get annual flu vaccine
- Maintain healthy lifestyle
- Avoid close contact with sick people
- Clean and disinfect surfaces
- Cover coughs and sneezes

**When to Seek Medical Care:**
- Fever above 101.3°F for more than 3 days
- Difficulty breathing or shortness of breath
- Severe headache or sinus pain
- Persistent cough with thick, colored mucus
- Symptoms worsen after initial improvement
- Signs of dehydration

**Emergency Signs:**
- Difficulty breathing or chest pain
- Persistent dizziness
- Severe vomiting
- High fever with rash
- Confusion or altered mental state

Most people recover from colds and flu with rest and self-care, but don't hesitate to contact your healthcare provider if you're concerned.`,
      severity: "low",
      lastUpdated: "2024-01-22"
    },
    {
      id: 5,
      title: "Heart Health: Prevention and Warning Signs",
      category: "cardiovascular",
      icon: Heart,
      description: "Comprehensive guide to maintaining heart health and recognizing cardiac emergency symptoms.",
      content: `Your heart works 24/7 to keep you alive. Taking care of your heart health is one of the best investments you can make for your overall well-being.

**Heart Attack Warning Signs:**
**Common Signs:**
- Chest pain or discomfort (pressure, squeezing, fullness)
- Pain spreading to shoulders, neck, arms, or jaw
- Shortness of breath
- Nausea or vomiting
- Cold sweats
- Lightheadedness

**Women's Signs (may be different):**
- Unusual fatigue
- Back or jaw pain
- Nausea or vomiting
- Shortness of breath
- Pressure or pain in lower chest or upper abdomen

**Heart-Healthy Lifestyle:**
- Exercise regularly (150 minutes moderate activity per week)
- Eat heart-healthy diet rich in fruits, vegetables, whole grains
- Maintain healthy weight
- Don't smoke or use tobacco
- Limit alcohol consumption
- Manage stress effectively
- Get adequate sleep (7-9 hours)
- Control cholesterol and blood pressure

**Heart-Healthy Foods:**
- Fatty fish (salmon, mackerel, sardines)
- Leafy green vegetables
- Berries and fruits
- Whole grains
- Nuts and seeds
- Legumes
- Olive oil
- Avocados

**Foods to Limit:**
- Saturated and trans fats
- Excess sodium
- Added sugars
- Processed foods
- Excessive red meat

**Risk Factors You Can Control:**
- High blood pressure
- High cholesterol
- Smoking
- Diabetes
- Obesity
- Physical inactivity
- Poor diet
- Excessive alcohol

**Risk Factors You Cannot Control:**
- Age (risk increases with age)
- Gender (men at higher risk earlier)
- Family history
- Race/ethnicity

**Regular Screenings:**
- Blood pressure: At least every 2 years
- Cholesterol: Every 4-6 years (more often if high risk)
- Diabetes: Every 3 years starting at age 45
- Weight/BMI: Regularly

**Emergency Action:**
If you suspect a heart attack:
1. Call 911 immediately
2. Chew aspirin if not allergic (helps thin blood)
3. Stay calm and rest
4. Don't drive yourself to hospital

Remember: Time is muscle when it comes to heart attacks. Quick action can save your life and prevent permanent heart damage.`,
      severity: "high",
      lastUpdated: "2024-01-25"
    }
  ];

  const categories = [
    { id: 'all', name: 'All Categories', icon: BookOpen },
    { id: 'cardiovascular', name: 'Heart & Circulation', icon: Heart },
    { id: 'respiratory', name: 'Respiratory', icon: Thermometer },
    { id: 'endocrine', name: 'Diabetes & Hormones', icon: Activity },
    { id: 'mental-health', name: 'Mental Health', icon: Brain },
    { id: 'preventive', name: 'Preventive Care', icon: Shield }
  ];

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'high':
        return <AlertTriangle className="h-4 w-4 text-destructive" />;
      case 'medium':
        return <Info className="h-4 w-4 text-warning" />;
      case 'low':
        return <CheckCircle className="h-4 w-4 text-success" />;
      default:
        return <Info className="h-4 w-4 text-info" />;
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high':
        return 'bg-destructive/10 text-destructive border-destructive/20';
      case 'medium':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'low':
        return 'bg-success/10 text-success border-success/20';
      default:
        return 'bg-info/10 text-info border-info/20';
    }
  };

  const filteredKnowledge = medicalKnowledge.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-lg p-6">
        <h1 className="text-3xl font-bold flex items-center space-x-2 mb-2">
          <Shield className="h-8 w-8 text-primary" />
          <span>Medical Knowledge Base</span>
        </h1>
        <p className="text-muted-foreground text-lg">
          Reliable, easy-to-understand health information to help you make informed decisions about your care.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search health topics, symptoms, conditions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                className="flex items-center space-x-2"
              >
                <Icon className="h-4 w-4" />
                <span>{category.name}</span>
              </Button>
            );
          })}
        </div>
      </div>

      {/* Knowledge Cards */}
      <div className="space-y-6">
        {filteredKnowledge.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.id} className="transition-all duration-300 hover:shadow-lg">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{item.title}</CardTitle>
                      <CardDescription className="mt-1">
                        {item.description}
                      </CardDescription>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline" className={getSeverityColor(item.severity)}>
                      {getSeverityIcon(item.severity)}
                      <span className="ml-1 capitalize">{item.severity} Priority</span>
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="prose prose-sm max-w-none text-foreground">
                  {item.content.split('\n').map((paragraph, index) => {
                    if (paragraph.trim() === '') return null;
                    
                    // Handle markdown-style bold text
                    if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                      return (
                        <h3 key={index} className="font-semibold text-lg mt-4 mb-2 text-primary">
                          {paragraph.replace(/\*\*/g, '')}
                        </h3>
                      );
                    }
                    
                    // Handle bullet points
                    if (paragraph.trim().startsWith('- ')) {
                      return (
                        <div key={index} className="ml-4 mb-1">
                          <span className="inline-block w-2 h-2 bg-primary rounded-full mr-2"></span>
                          {paragraph.replace('- ', '')}
                        </div>
                      );
                    }
                    
                    // Regular paragraphs
                    return (
                      <p key={index} className="mb-3 leading-relaxed">
                        {paragraph.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                          .split('<strong>').map((part, i) => {
                            if (i === 0) return part;
                            const [boldText, ...rest] = part.split('</strong>');
                            return (
                              <span key={i}>
                                <strong className="font-semibold text-foreground">{boldText}</strong>
                                {rest.join('</strong>')}
                              </span>
                            );
                          })}
                      </p>
                    );
                  })}
                </div>
                
                <div className="mt-6 pt-4 border-t border-border flex items-center justify-between text-sm text-muted-foreground">
                  <span>Last updated: {new Date(item.lastUpdated).toLocaleDateString()}</span>
                  <span className="flex items-center space-x-1">
                    <Stethoscope className="h-4 w-4" />
                    <span>Medically reviewed content</span>
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredKnowledge.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">No articles found</h3>
          <p className="text-muted-foreground">
            Try adjusting your search terms or browse different categories.
          </p>
        </div>
      )}

      {/* Disclaimer */}
      <div className="mt-8 p-4 bg-warning/10 border border-warning/20 rounded-lg">
        <div className="flex items-start space-x-2">
          <AlertTriangle className="h-5 w-5 text-warning mt-0.5 flex-shrink-0" />
          <div className="text-sm">
            <p className="font-medium text-warning-foreground mb-1">Important Medical Disclaimer</p>
            <p className="text-muted-foreground">
              This information is for educational purposes only and should not replace professional medical advice. 
              Always consult with your healthcare provider for personalized medical guidance and treatment decisions. 
              In case of emergency, call 911 immediately.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MedicalKnowledge;