"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { Building2, Users, Search, MessageSquare, FileText, TrendingUp, AlertCircle, CheckCircle, Download, Plus, Trash2, BarChart3, PieChart, Target, Zap } from 'lucide-react'

interface BusinessProcess {
  id: string
  name: string
  description: string
  currentState: string
  issues: string[]
  stakeholders: string[]
  priority: 'High' | 'Medium' | 'Low'
  completed: boolean
  efficiency: number
}

interface Competitor {
  id: string
  name: string
  website: string
  marketPosition: string
  targetMarket: string
  services: string[]
  pricing: string
  strengths: string[]
  weaknesses: string[]
  marketShare: number
  competitiveAdvantage: string
  notes: string
}

interface Question {
  id: string
  category: string
  question: string
  purpose: string
  stakeholder: string
  priority: 'High' | 'Medium' | 'Low'
}

export default function CDSAnalysisToolkitV4() {
  const [businessProcesses, setBusinessProcesses] = useState<BusinessProcess[]>([
    {
      id: "1",
      name: "Customer Acquisition & Onboarding",
      description: "Complete process from lead generation to service activation",
      currentState: "Manual quotation process, limited CRM capabilities, no automated follow-up",
      issues: ["Time-intensive manual processes", "Inconsistent service delivery", "Potential leads lost", "No standardized procedures"],
      stakeholders: ["Sales Representatives", "Customer Service Coordinator", "Managing Director"],
      priority: "High",
      completed: false,
      efficiency: 45
    },
    {
      id: "2",
      name: "Document Storage & Management",
      description: "Core process for document intake, storage, retrieval, and maintenance",
      currentState: "Physical and digital storage with manual indexing and basic backup procedures",
      issues: ["Limited retrieval speed", "Manual quality control", "Scalability constraints", "Environmental control challenges"],
      stakeholders: ["Document Processing Team", "Storage Specialists", "Quality Control Coordinator"],
      priority: "High",
      completed: false,
      efficiency: 65
    },
    {
      id: "3",
      name: "Customer Service & Support",
      description: "Service delivery framework including communication and problem resolution",
      currentState: "Manual inquiry handling with basic escalation procedures",
      issues: ["Inconsistent response times", "Limited first-call resolution", "No formal escalation management", "Basic performance monitoring"],
      stakeholders: ["Customer Service Team", "Operations Manager", "Account Managers"],
      priority: "High",
      completed: false,
      efficiency: 55
    },
    {
      id: "4",
      name: "Financial Management",
      description: "Billing, invoicing, payment processing, and financial reporting",
      currentState: "Manual billing processes with basic financial reporting",
      issues: ["Manual invoice generation", "Payment processing delays", "Limited financial analytics", "Cash flow management challenges"],
      stakeholders: ["Financial Staff", "Administrative Assistant", "Managing Director"],
      priority: "Medium",
      completed: false,
      efficiency: 50
    }
  ])

  const [competitors, setCompetitors] = useState<Competitor[]>([
    {
      id: "1",
      name: "Metrofile Holdings Limited",
      website: "metrofilegroup.com",
      marketPosition: "Largest document management company in Africa",
      targetMarket: "Large corporations, government entities, multinational companies",
      services: ["Document management", "Digital solutions", "Business process outsourcing"],
      pricing: "Enterprise pricing - premium rates for comprehensive services",
      strengths: ["Scale advantage", "Established relationships", "Comprehensive services", "JSE listed company"],
      weaknesses: ["High cost", "Complex for SMEs", "Bureaucratic processes", "Focus on large clients"],
      marketShare: 35,
      competitiveAdvantage: "Market leadership and comprehensive service portfolio",
      notes: "Dominant player but focuses on large enterprises, leaving SME market underserved"
    },
    {
      id: "2",
      name: "Iron Mountain Incorporated",
      website: "ironmountain.com",
      marketPosition: "Global market leader with local South African operations",
      targetMarket: "Large enterprises, multinational corporations",
      services: ["Physical storage", "Digital transformation", "Data management", "Secure shredding"],
      pricing: "Premium global pricing - typically highest in market",
      strengths: ["Global scale", "Advanced technology", "Comprehensive security", "International expertise"],
      weaknesses: ["Very high cost", "Complex for small businesses", "Limited local customization", "Long contracts"],
      marketShare: 25,
      competitiveAdvantage: "Global expertise and advanced technology solutions",
      notes: "International leader but pricing and complexity make it unsuitable for CDS target market"
    },
    {
      id: "3",
      name: "Docu-Vault Secure Storage",
      website: "docu-vault.co.za",
      marketPosition: "Significant regional player in Western Cape and Gauteng",
      targetMarket: "Small to Medium Enterprises, accounting practices, professional services",
      services: ["Physical document storage", "Secure document shredding", "Scanning-on-demand"],
      pricing: "Competitive pricing for SME market - R25-60 per box/month",
      strengths: ["Strong local relationships", "Personalized service", "Competitive pricing", "SME focus"],
      weaknesses: ["Limited geographic coverage", "Basic technology", "Limited digital services", "Regional only"],
      marketShare: 15,
      competitiveAdvantage: "Local relationships and SME-focused service model",
      notes: "Direct competitor in SME segment - similar target market and service approach"
    },
    {
      id: "4",
      name: "LexiSafe Digital Archiving",
      website: "lexisafe.co.za",
      marketPosition: "Niche market leader for digital solutions in legal and financial sectors",
      targetMarket: "Law firms, corporate legal departments, financial institutions",
      services: ["Cloud-based document management", "POPIA-compliant archiving", "Workflow automation", "E-discovery support"],
      pricing: "Premium pricing for specialized digital services - R500-2000/month",
      strengths: ["Industry expertise", "Advanced security", "Digital focus", "Compliance specialization"],
      weaknesses: ["Limited physical storage", "Niche market only", "High pricing", "Complex implementation"],
      marketShare: 10,
      competitiveAdvantage: "Deep industry-specific expertise and digital innovation",
      notes: "Technology leader showing market direction - opportunity for CDS to learn from digital approach"
    }
  ])

  const [questions, setQuestions] = useState<Question[]>([
    {
      id: "1",
      category: "Strategic Vision",
      question: "What do you see as CDS's primary competitive advantages in the current market?",
      purpose: "Understand leadership perspective on market positioning and unique value proposition",
      stakeholder: "Managing Director/Owner",
      priority: "High"
    },
    {
      id: "2",
      category: "Operational Performance",
      question: "Which operational processes work most effectively, and which need improvement?",
      purpose: "Identify process strengths and improvement opportunities from operational perspective",
      stakeholder: "Operations Manager",
      priority: "High"
    },
    {
      id: "3",
      category: "Customer Insights",
      question: "What do customers value most about CDS's services compared to competitors?",
      purpose: "Understand customer value proposition and competitive differentiation",
      stakeholder: "Sales and Customer Service Staff",
      priority: "High"
    },
    {
      id: "4",
      category: "Financial Management",
      question: "How effectively do current billing and collection processes work?",
      purpose: "Assess financial process efficiency and identify improvement opportunities",
      stakeholder: "Administrative and Financial Staff",
      priority: "Medium"
    },
    {
      id: "5",
      category: "Market Position",
      question: "When customers compare CDS to competitors, what factors usually determine their choice?",
      purpose: "Understand competitive decision factors and market positioning",
      stakeholder: "Managing Director/Owner",
      priority: "High"
    },
    {
      id: "6",
      category: "Service Experience",
      question: "How would you describe your overall experience with CDS's services?",
      purpose: "Gather direct customer feedback on service quality and satisfaction",
      stakeholder: "Current Customers",
      priority: "High"
    }
  ])

  const [newCompetitor, setNewCompetitor] = useState({
    name: "",
    website: "",
    marketPosition: "",
    targetMarket: "",
    services: "",
    pricing: "",
    strengths: "",
    weaknesses: "",
    marketShare: "",
    competitiveAdvantage: "",
    notes: ""
  })

  const [newQuestion, setNewQuestion] = useState({
    category: "",
    question: "",
    purpose: "",
    stakeholder: "",
    priority: "Medium" as 'High' | 'Medium' | 'Low'
  })

  const toggleProcessCompletion = (id: string) => {
    setBusinessProcesses(processes =>
      processes.map(process =>
        process.id === id ? { ...process, completed: !process.completed } : process
      )
    )
  }

  const addCompetitor = () => {
    if (newCompetitor.name && newCompetitor.website) {
      const competitor: Competitor = {
        id: Date.now().toString(),
        ...newCompetitor,
        services: newCompetitor.services.split(',').map(s => s.trim()),
        strengths: newCompetitor.strengths.split(',').map(s => s.trim()),
        weaknesses: newCompetitor.weaknesses.split(',').map(s => s.trim()),
        marketShare: parseFloat(newCompetitor.marketShare) || 0
      }
      setCompetitors([...competitors, competitor])
      setNewCompetitor({
        name: "",
        website: "",
        marketPosition: "",
        targetMarket: "",
        services: "",
        pricing: "",
        strengths: "",
        weaknesses: "",
        marketShare: "",
        competitiveAdvantage: "",
        notes: ""
      })
    }
  }

  const addQuestion = () => {
    if (newQuestion.question && newQuestion.category) {
      const question: Question = {
        id: Date.now().toString(),
        ...newQuestion
      }
      setQuestions([...questions, question])
      setNewQuestion({
        category: "",
        question: "",
        purpose: "",
        stakeholder: "",
        priority: "Medium"
      })
    }
  }

  const completedProcesses = businessProcesses.filter(p => p.completed).length
  const totalProcesses = businessProcesses.length
  const averageEfficiency = businessProcesses.reduce((sum, p) => sum + p.efficiency, 0) / businessProcesses.length

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-gray-900">CDS Analysis Toolkit v4</h1>
          <p className="text-lg text-gray-600">Enhanced Research & Analysis Framework</p>
          <div className="flex items-center justify-center gap-4 text-sm">
            <Badge variant="secondary">Phase 1 - Comprehensive Analysis</Badge>
            <Badge variant="outline">{completedProcesses}/{totalProcesses} Processes Analyzed</Badge>
            <Badge variant="outline">Avg. Efficiency: {Math.round(averageEfficiency)}%</Badge>
          </div>
        </div>

        {/* Key Metrics Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-600">{businessProcesses.length}</div>
                  <div className="text-sm text-gray-600">Business Processes</div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Building2 className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-600">{competitors.length}</div>
                  <div className="text-sm text-gray-600">Competitors Analyzed</div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <MessageSquare className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-purple-600">{questions.length}</div>
                  <div className="text-sm text-gray-600">Interview Questions</div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-orange-600">{Math.round(averageEfficiency)}%</div>
                  <div className="text-sm text-gray-600">Process Efficiency</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="processes" className="space-y-4">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="processes">Business Processes</TabsTrigger>
            <TabsTrigger value="competitors">Competitor Analysis</TabsTrigger>
            <TabsTrigger value="market">Market Analysis</TabsTrigger>
            <TabsTrigger value="questions">Stakeholder Questions</TabsTrigger>
            <TabsTrigger value="charts">Analytics & Charts</TabsTrigger>
            <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
          </TabsList>

          {/* Business Processes Tab */}
          <TabsContent value="processes" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  CDS Business Process Analysis
                </CardTitle>
                <CardDescription>
                  Comprehensive analysis of current business processes with efficiency metrics
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {businessProcesses.map(process => (
                    <div key={process.id} className="border rounded-lg p-4 space-y-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <Checkbox
                            checked={process.completed}
                            onCheckedChange={() => toggleProcessCompletion(process.id)}
                          />
                          <div>
                            <h4 className="font-medium">{process.name}</h4>
                            <p className="text-sm text-gray-600">{process.description}</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Badge variant={process.priority === 'High' ? 'destructive' : process.priority === 'Medium' ? 'secondary' : 'outline'}>
                            {process.priority}
                          </Badge>
                          <Badge variant={process.completed ? "default" : "secondary"}>
                            {process.completed ? "Analyzed" : "Pending"}
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="ml-6 space-y-3">
                        <div>
                          <h5 className="text-sm font-medium text-gray-700 mb-1">Current State</h5>
                          <p className="text-sm text-gray-600">{process.currentState}</p>
                        </div>
                        
                        <div>
                          <h5 className="text-sm font-medium text-gray-700 mb-1">Process Efficiency</h5>
                          <div className="flex items-center gap-3">
                            <Progress value={process.efficiency} className="flex-1" />
                            <span className="text-sm font-medium">{process.efficiency}%</span>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <h5 className="text-sm font-medium text-gray-700 mb-1">Key Issues</h5>
                            <ul className="text-sm text-gray-600 space-y-1">
                              {process.issues.map((issue, index) => (
                                <li key={index} className="flex items-start gap-2">
                                  <AlertCircle className="w-3 h-3 text-red-500 mt-0.5 flex-shrink-0" />
                                  {issue}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h5 className="text-sm font-medium text-gray-700 mb-1">Key Stakeholders</h5>
                            <div className="flex flex-wrap gap-1">
                              {process.stakeholders.map((stakeholder, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {stakeholder}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Process Improvement Recommendations */}
            <Card>
              <CardHeader>
                <CardTitle>Process Improvement Roadmap</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <h4 className="font-medium text-red-800">Priority 1: Immediate Improvements</h4>
                    <div className="space-y-2">
                      <div className="p-3 bg-red-50 border border-red-200 rounded">
                        <h5 className="font-medium text-red-800 text-sm">Standardize Procedures</h5>
                        <p className="text-xs text-red-700">Develop SOPs for all major processes</p>
                      </div>
                      <div className="p-3 bg-red-50 border border-red-200 rounded">
                        <h5 className="font-medium text-red-800 text-sm">Implement Basic CRM</h5>
                        <p className="text-xs text-red-700">Centralize customer information and automate follow-ups</p>
                      </div>
                      <div className="p-3 bg-red-50 border border-red-200 rounded">
                        <h5 className="font-medium text-red-800 text-sm">Automate Billing</h5>
                        <p className="text-xs text-red-700">Reduce manual errors and processing time</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <h4 className="font-medium text-yellow-800">Priority 2: Medium-Term Enhancements</h4>
                    <div className="space-y-2">
                      <div className="p-3 bg-yellow-50 border border-yellow-200 rounded">
                        <h5 className="font-medium text-yellow-800 text-sm">Digital Transformation</h5>
                        <p className="text-xs text-yellow-700">Increase digital service offerings and capabilities</p>
                      </div>
                      <div className="p-3 bg-yellow-50 border border-yellow-200 rounded">
                        <h5 className="font-medium text-yellow-800 text-sm">Customer Self-Service</h5>
                        <p className="text-xs text-yellow-700">Online portal for basic requests and account management</p>
                      </div>
                      <div className="p-3 bg-yellow-50 border border-yellow-200 rounded">
                        <h5 className="font-medium text-yellow-800 text-sm">Process Automation</h5>
                        <p className="text-xs text-yellow-700">Workflow management systems and quality assurance</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Competitor Analysis Tab */}
          <TabsContent value="competitors" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Search className="w-5 h-5" />
                    Detailed Competitor Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {competitors.map(competitor => (
                    <div key={competitor.id} className="border rounded-lg p-4 space-y-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-medium">{competitor.name}</h4>
                          <p className="text-sm text-blue-600">{competitor.website}</p>
                          <p className="text-sm text-gray-600 mt-1">{competitor.marketPosition}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-blue-600">{competitor.marketShare}%</div>
                          <div className="text-xs text-gray-500">Market Share</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div>
                          <h5 className="text-sm font-medium text-gray-700">Target Market</h5>
                          <p className="text-sm text-gray-600">{competitor.targetMarket}</p>
                        </div>
                        
                        <div>
                          <h5 className="text-sm font-medium text-gray-700">Competitive Advantage</h5>
                          <p className="text-sm text-gray-600">{competitor.competitiveAdvantage}</p>
                        </div>
                        
                        <div>
                          <h5 className="text-sm font-medium text-gray-700">Services</h5>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {competitor.services.map((service, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {service}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                          <div>
                            <h5 className="font-medium text-green-700">Strengths</h5>
                            <ul className="text-green-600 text-xs">
                              {competitor.strengths.map((strength, index) => (
                                <li key={index}>• {strength}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h5 className="font-medium text-red-700">Weaknesses</h5>
                            <ul className="text-red-600 text-xs">
                              {competitor.weaknesses.map((weakness, index) => (
                                <li key={index}>• {weakness}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                        
                        <div>
                          <h5 className="text-sm font-medium text-gray-700">Pricing</h5>
                          <p className="text-sm text-gray-600">{competitor.pricing}</p>
                        </div>
                        
                        {competitor.notes && (
                          <div>
                            <h5 className="text-sm font-medium text-gray-700">Strategic Notes</h5>
                            <p className="text-sm text-gray-600">{competitor.notes}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Add New Competitor</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <Input
                      placeholder="Company name"
                      value={newCompetitor.name}
                      onChange={(e) => setNewCompetitor({...newCompetitor, name: e.target.value})}
                    />
                    <Input
                      placeholder="Website"
                      value={newCompetitor.website}
                      onChange={(e) => setNewCompetitor({...newCompetitor, website: e.target.value})}
                    />
                  </div>
                  <Input
                    placeholder="Market position"
                    value={newCompetitor.marketPosition}
                    onChange={(e) => setNewCompetitor({...newCompetitor, marketPosition: e.target.value})}
                  />
                  <Input
                    placeholder="Target market"
                    value={newCompetitor.targetMarket}
                    onChange={(e) => setNewCompetitor({...newCompetitor, targetMarket: e.target.value})}
                  />
                  <Input
                    placeholder="Services (comma-separated)"
                    value={newCompetitor.services}
                    onChange={(e) => setNewCompetitor({...newCompetitor, services: e.target.value})}
                  />
                  <Input
                    placeholder="Pricing model"
                    value={newCompetitor.pricing}
                    onChange={(e) => setNewCompetitor({...newCompetitor, pricing: e.target.value})}
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <Input
                      placeholder="Strengths (comma-separated)"
                      value={newCompetitor.strengths}
                      onChange={(e) => setNewCompetitor({...newCompetitor, strengths: e.target.value})}
                    />
                    <Input
                      placeholder="Weaknesses (comma-separated)"
                      value={newCompetitor.weaknesses}
                      onChange={(e) => setNewCompetitor({...newCompetitor, weaknesses: e.target.value})}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <Input
                      placeholder="Market share (%)"
                      type="number"
                      value={newCompetitor.marketShare}
                      onChange={(e) => setNewCompetitor({...newCompetitor, marketShare: e.target.value})}
                    />
                    <Input
                      placeholder="Competitive advantage"
                      value={newCompetitor.competitiveAdvantage}
                      onChange={(e) => setNewCompetitor({...newCompetitor, competitiveAdvantage: e.target.value})}
                    />
                  </div>
                  <Textarea
                    placeholder="Strategic notes and analysis"
                    value={newCompetitor.notes}
                    onChange={(e) => setNewCompetitor({...newCompetitor, notes: e.target.value})}
                  />
                  <Button onClick={addCompetitor} className="w-full">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Competitor
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Market Analysis Tab */}
          <TabsContent value="market" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5" />
                    Market Segmentation Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 border rounded-lg bg-blue-50">
                      <h4 className="font-medium text-blue-800">Large Enterprise Segment</h4>
                      <p className="text-sm text-blue-700 mt-1">Served by Metrofile and Iron Mountain</p>
                      <div className="mt-2">
                        <div className="text-xs text-blue-600">Market Share: 60%</div>
                        <Progress value={60} className="h-2 mt-1" />
                      </div>
                    </div>
                    
                    <div className="p-4 border rounded-lg bg-green-50">
                      <h4 className="font-medium text-green-800">SME Segment (CDS Target)</h4>
                      <p className="text-sm text-green-700 mt-1">Underserved market with significant opportunity</p>
                      <div className="mt-2">
                        <div className="text-xs text-green-600">Market Share: 25%</div>
                        <Progress value={25} className="h-2 mt-1" />
                      </div>
                    </div>
                    
                    <div className="p-4 border rounded-lg bg-purple-50">
                      <h4 className="font-medium text-purple-800">Specialized/Niche Segment</h4>
                      <p className="text-sm text-purple-700 mt-1">Legal, financial, and compliance-focused services</p>
                      <div className="mt-2">
                        <div className="text-xs text-purple-600">Market Share: 15%</div>
                        <Progress value={15} className="h-2 mt-1" />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>CDS Competitive Positioning</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <h4 className="font-medium text-green-800">Market Opportunities</h4>
                      <ul className="text-sm text-green-700 mt-2 space-y-1">
                        <li>• SME market gap - limited affordable options</li>
                        <li>• Local service advantage and relationships</li>
                        <li>• Cost position due to lower overhead</li>
                        <li>• Service flexibility and customization</li>
                      </ul>
                    </div>
                    
                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <h4 className="font-medium text-blue-800">Competitive Strategy</h4>
                      <ul className="text-sm text-blue-700 mt-2 space-y-1">
                        <li>• Focus on underserved SME segment</li>
                        <li>• Emphasize personal service advantage</li>
                        <li>• Competitive pricing strategy</li>
                        <li>• Local market expertise</li>
                      </ul>
                    </div>
                    
                    <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                      <h4 className="font-medium text-orange-800">Key Success Factors</h4>
                      <ul className="text-sm text-orange-700 mt-2 space-y-1">
                        <li>• Operational efficiency improvements</li>
                        <li>• Technology adoption for scalability</li>
                        <li>• Customer relationship management</li>
                        <li>• Service quality consistency</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Organizational Structure */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  CDS Organizational Structure Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-medium">Current Structure</h4>
                    <div className="space-y-3">
                      <div className="text-center">
                        <div className="inline-block p-3 bg-blue-100 rounded-lg font-medium">
                          Managing Director/Owner
                        </div>
                      </div>
                      
                      <div className="text-center">
                        <div className="inline-block p-2 bg-gray-100 rounded text-sm">
                          Operations Manager
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-2">
                        <div className="p-2 bg-green-100 rounded text-xs text-center">
                          Sales & Customer<br/>Relations (2-3)
                        </div>
                        <div className="p-2 bg-purple-100 rounded text-xs text-center">
                          Operations &<br/>Processing (3-5)
                        </div>
                        <div className="p-2 bg-orange-100 rounded text-xs text-center">
                          Administration &<br/>Support (2)
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-green-800 mb-2">Structural Strengths</h4>
                      <ul className="text-sm text-green-700 space-y-1">
                        <li>• Flat hierarchy - quick decision-making</li>
                        <li>• Flexibility and adaptability</li>
                        <li>• Personal service capability</li>
                        <li>• Cost efficiency advantage</li>
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-red-800 mb-2">Structural Challenges</h4>
                      <ul className="text-sm text-red-700 space-y-1">
                        <li>• Limited specialization</li>
                        <li>• Heavy dependence on key individuals</li>
                        <li>• Scalability constraints</li>
                        <li>• Skills gaps in specialized areas</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Stakeholder Questions Tab */}
          <TabsContent value="questions" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5" />
                    Strategic Stakeholder Interview Questions
                  </CardTitle>
                  <CardDescription>
                    Research-based questions for comprehensive stakeholder analysis
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {questions.map(question => (
                    <div key={question.id} className="border rounded-lg p-4 space-y-2">
                      <div className="flex items-start justify-between">
                        <div className="flex gap-2">
                          <Badge variant="outline" className="text-xs">
                            {question.category}
                          </Badge>
                          <Badge variant={question.priority === 'High' ? 'destructive' : question.priority === 'Medium' ? 'secondary' : 'outline'} className="text-xs">
                            {question.priority}
                          </Badge>
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          {question.stakeholder}
                        </Badge>
                      </div>
                      <h4 className="font-medium text-sm">{question.question}</h4>
                      <p className="text-xs text-gray-600">
                        <strong>Purpose:</strong> {question.purpose}
                      </p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Add New Question</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <Input
                      placeholder="Category"
                      value={newQuestion.category}
                      onChange={(e) => setNewQuestion({...newQuestion, category: e.target.value})}
                    />
                    <Input
                      placeholder="Stakeholder"
                      value={newQuestion.stakeholder}
                      onChange={(e) => setNewQuestion({...newQuestion, stakeholder: e.target.value})}
                    />
                  </div>
                  <select
                    className="w-full p-2 border rounded-md"
                    value={newQuestion.priority}
                    onChange={(e) => setNewQuestion({...newQuestion, priority: e.target.value as 'High' | 'Medium' | 'Low'})}
                  >
                    <option value="High">High Priority</option>
                    <option value="Medium">Medium Priority</option>
                    <option value="Low">Low Priority</option>
                  </select>
                  <Textarea
                    placeholder="Question"
                    value={newQuestion.question}
                    onChange={(e) => setNewQuestion({...newQuestion, question: e.target.value})}
                  />
                  <Textarea
                    placeholder="Purpose of this question"
                    value={newQuestion.purpose}
                    onChange={(e) => setNewQuestion({...newQuestion, purpose: e.target.value})}
                  />
                  <Button onClick={addQuestion} className="w-full">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Question
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Interview Methodology */}
            <Card>
              <CardHeader>
                <CardTitle>Interview Methodology & Best Practices</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium text-blue-800 mb-2">Preparation</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Schedule appropriate time</li>
                      <li>• Prepare follow-up questions</li>
                      <li>• Create comfortable environment</li>
                      <li>• Review stakeholder background</li>
                    </ul>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium text-green-800 mb-2">Techniques</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Use open-ended questions</li>
                      <li>• Ask for specific examples</li>
                      <li>• Maintain neutral phrasing</li>
                      <li>• Probe deeper into key topics</li>
                    </ul>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium text-purple-800 mb-2">Documentation</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Take detailed notes</li>
                      <li>• Record immediate summaries</li>
                      <li>• Identify common patterns</li>
                      <li>• Conduct gap analysis</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics & Charts Tab */}
          <TabsContent value="charts" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Market Share Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PieChart className="w-5 h-5" />
                    Market Share Distribution
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {competitors.map((competitor, index) => (
                      <div key={competitor.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div 
                            className={`w-4 h-4 rounded ${
                              index === 0 ? 'bg-blue-500' : 
                              index === 1 ? 'bg-green-500' : 
                              index === 2 ? 'bg-purple-500' : 'bg-orange-500'
                            }`}
                          />
                          <span className="text-sm font-medium">{competitor.name}</span>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-bold">{competitor.marketShare}%</div>
                          <Progress value={competitor.marketShare} className="w-20 h-2" />
                        </div>
                      </div>
                    ))}
                    <div className="flex items-center justify-between border-t pt-2">
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded bg-gray-400" />
                        <span className="text-sm font-medium">Others</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold">15%</div>
                        <Progress value={15} className="w-20 h-2" />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Process Efficiency Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5" />
                    Process Efficiency Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {businessProcesses.map(process => (
                      <div key={process.id} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium">{process.name}</span>
                          <span className="text-gray-600">{process.efficiency}%</span>
                        </div>
                        <Progress 
                          value={process.efficiency} 
                          className={`h-3 ${
                            process.efficiency >= 70 ? 'text-green-600' :
                            process.efficiency >= 50 ? 'text-yellow-600' : 'text-red-600'
                          }`}
                        />
                      </div>
                    ))}
                    <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                      <div className="text-sm font-medium">Average Efficiency</div>
                      <div className="text-2xl font-bold text-blue-600">{Math.round(averageEfficiency)}%</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Competitive Positioning Matrix */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  Competitive Positioning Matrix
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 h-80">
                  <div className="border-r border-b p-4 bg-red-50">
                    <h4 className="font-medium text-red-800 mb-2">High Cost / Low Service</h4>
                    <p className="text-sm text-red-700">Avoid this quadrant</p>
                  </div>
                  <div className="border-b p-4 bg-green-50">
                    <h4 className="font-medium text-green-800 mb-2">High Cost / High Service</h4>
                    <div className="space-y-1">
                      <div className="text-xs bg-green-200 p-1 rounded">Iron Mountain</div>
                      <div className="text-xs bg-green-200 p-1 rounded">Metrofile</div>
                    </div>
                  </div>
                  <div className="border-r p-4 bg-yellow-50">
                    <h4 className="font-medium text-yellow-800 mb-2">Low Cost / Low Service</h4>
                    <p className="text-sm text-yellow-700">Basic service providers</p>
                  </div>
                  <div className="p-4 bg-blue-50">
                    <h4 className="font-medium text-blue-800 mb-2">Low Cost / High Service</h4>
                    <div className="space-y-1">
                      <div className="text-xs bg-blue-200 p-1 rounded font-bold">CDS Target Position</div>
                      <div className="text-xs bg-blue-200 p-1 rounded">Docu-Vault</div>
                    </div>
                  </div>
                </div>
                <div className="mt-4 text-center">
                  <div className="text-sm text-gray-600">
                    <span className="font-medium">X-Axis:</span> Service Quality | 
                    <span className="font-medium ml-2">Y-Axis:</span> Cost/Pricing
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Recommendations Tab */}
          <TabsContent value="recommendations" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  Strategic Recommendations for CDS
                </CardTitle>
                <CardDescription>
                  Based on comprehensive research and analysis findings
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Immediate Actions */}
                  <div>
                    <h3 className="text-lg font-semibold text-red-800 mb-3">Immediate Actions (0-6 months)</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                        <h4 className="font-medium text-red-800 mb-2">Process Standardization</h4>
                        <ul className="text-sm text-red-700 space-y-1">
                          <li>• Develop SOPs for all major processes</li>
                          <li>• Implement quality control checkpoints</li>
                          <li>• Establish performance KPIs</li>
                          <li>• Create process documentation</li>
                        </ul>
                      </div>
                      <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                        <h4 className="font-medium text-red-800 mb-2">Basic Technology Implementation</h4>
                        <ul className="text-sm text-red-700 space-y-1">
                          <li>• Implement basic CRM system</li>
                          <li>• Automate billing processes</li>
                          <li>• Set up customer database</li>
                          <li>• Establish backup procedures</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Short-term Improvements */}
                  <div>
                    <h3 className="text-lg font-semibold text-yellow-800 mb-3">Short-term Improvements (6-12 months)</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <h4 className="font-medium text-yellow-800 mb-2">Organizational Development</h4>
                        <ul className="text-sm text-yellow-700 space-y-1">
                          <li>• Cross-training program implementation</li>
                          <li>• Performance management system</li>
                          <li>• Skills development training</li>
                          <li>• Communication system enhancement</li>
                        </ul>
                      </div>
                      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <h4 className="font-medium text-yellow-800 mb-2">Customer Experience Enhancement</h4>
                        <ul className="text-sm text-yellow-700 space-y-1">
                          <li>• Customer feedback system</li>
                          <li>• Service level agreements</li>
                          <li>• Response time improvements</li>
                          <li>• Customer portal development</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Medium-term Strategy */}
                  <div>
                    <h3 className="text-lg font-semibold text-green-800 mb-3">Medium-term Strategy (1-2 years)</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h4 className="font-medium text-green-800 mb-2">Digital Transformation</h4>
                        <ul className="text-sm text-green-700 space-y-1">
                          <li>• Cloud-based document management</li>
                          <li>• Mobile access capabilities</li>
                          <li>• Workflow automation systems</li>
                          <li>• Advanced analytics implementation</li>
                        </ul>
                      </div>
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h4 className="font-medium text-green-800 mb-2">Market Expansion</h4>
                        <ul className="text-sm text-green-700 space-y-1">
                          <li>• SME market penetration strategy</li>
                          <li>• Service portfolio expansion</li>
                          <li>• Geographic expansion planning</li>
                          <li>• Strategic partnerships development</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Success Metrics */}
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <h3 className="text-lg font-semibold text-blue-800 mb-3">Key Success Metrics</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">30%</div>
                        <div className="text-sm text-blue-700">ROI Growth Target</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">85%</div>
                        <div className="text-sm text-blue-700">Process Efficiency</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">90%</div>
                        <div className="text-sm text-blue-700">Customer Satisfaction</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">50%</div>
                        <div className="text-sm text-blue-700">Market Share Growth</div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Implementation Roadmap */}
            <Card>
              <CardHeader>
                <CardTitle>Implementation Roadmap</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-3 bg-red-50 rounded-lg">
                    <div className="w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center text-sm font-bold">1</div>
                    <div>
                      <h4 className="font-medium">Immediate Process Improvements</h4>
                      <p className="text-sm text-gray-600">Focus on operational efficiency and basic technology</p>
                    </div>
                    <Badge variant="destructive">0-6 months</Badge>
                  </div>
                  
                  <div className="flex items-center gap-4 p-3 bg-yellow-50 rounded-lg">
                    <div className="w-8 h-8 bg-yellow-500 text-white rounded-full flex items-center justify-center text-sm font-bold">2</div>
                    <div>
                      <h4 className="font-medium">Organizational Development</h4>
                      <p className="text-sm text-gray-600">Build capabilities and enhance customer experience</p>
                    </div>
                    <Badge variant="secondary">6-12 months</Badge>
                  </div>
                  
                  <div className="flex items-center gap-4 p-3 bg-green-50 rounded-lg">
                    <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold">3</div>
                    <div>
                      <h4 className="font-medium">Digital Transformation & Growth</h4>
                      <p className="text-sm text-gray-600">Scale operations and expand market presence</p>
                    </div>
                    <Badge variant="default">1-2 years</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Action Buttons */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-wrap gap-3 justify-center">
              <Button className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export Complete Analysis
              </Button>
              <Button variant="outline" className="flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Generate Executive Summary
              </Button>
              <Button variant="outline" className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                Create Presentation
              </Button>
              <Button variant="outline" className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Implementation Plan
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
