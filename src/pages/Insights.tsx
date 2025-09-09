import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Area,
  AreaChart
} from "recharts";
import { 
  TrendingUp, 
  Users, 
  ShoppingBag,
  MessageSquare,
  Star,
  Eye,
  Heart,
  Share2,
  Download,
  Calendar,
  ArrowUp,
  ArrowDown,
  Lightbulb,
  Target,
  Zap,
  Award
} from "lucide-react";
import Navbar from "@/components/Navbar";

const Insights = () => {
  // Mock data for charts
  const customerConcerns = [
    { name: "Size & Fit", value: 35, color: "#8b5cf6" },
    { name: "Price", value: 25, color: "#f59e0b" },
    { name: "Fabric Quality", value: 20, color: "#10b981" },
    { name: "Delivery", value: 12, color: "#ef4444" },
    { name: "Color Options", value: 8, color: "#06b6d4" }
  ];

  const sentimentOverTime = [
    { date: "Jan", positive: 85, negative: 10, neutral: 5 },
    { date: "Feb", positive: 88, negative: 8, neutral: 4 },
    { date: "Mar", positive: 92, negative: 5, neutral: 3 },
    { date: "Apr", positive: 89, negative: 7, neutral: 4 },
    { date: "May", positive: 94, negative: 4, neutral: 2 },
    { date: "Jun", positive: 96, negative: 3, neutral: 1 }
  ];

  const engagementTrend = [
    { day: "Mon", engagement: 65, sales: 12 },
    { day: "Tue", engagement: 78, sales: 18 },
    { day: "Wed", engagement: 85, sales: 24 },
    { day: "Thu", engagement: 72, sales: 15 },
    { day: "Fri", engagement: 95, sales: 32 },
    { day: "Sat", engagement: 88, sales: 28 },
    { day: "Sun", engagement: 70, sales: 16 }
  ];

  const productPerformance = [
    { feature: "Fabric Quality", feedback: 4.8, importance: 95 },
    { feature: "Design", feedback: 4.6, importance: 88 },
    { feature: "Fit", feedback: 4.4, importance: 92 },
    { feature: "Price Value", feedback: 4.2, importance: 85 },
    { feature: "Delivery Speed", feedback: 4.7, importance: 78 },
    { feature: "Color Options", feedback: 4.3, importance: 70 }
  ];

  // AI Suggestions Data
  const aiSuggestions = [
    {
      category: "Product Improvement",
      priority: "High",
      suggestion: "Introduce sustainable fabric options",
      impact: "Potential 25% increase in eco-conscious customer segment",
      timeline: "3-4 months",
      icon: Target,
      color: "success"
    },
    {
      category: "Customer Engagement",
      priority: "High", 
      suggestion: "Implement size recommendation AI",
      impact: "Reduce size-related returns by 40%",
      timeline: "2-3 months",
      icon: Zap,
      color: "primary"
    },
    {
      category: "Competitor Strategy",
      priority: "Medium",
      suggestion: "Launch limited edition collections like Zara",
      impact: "Create urgency and boost sales by 30%",
      timeline: "1-2 months",
      icon: Award,
      color: "warning"
    },
    {
      category: "Pricing Strategy",
      priority: "Medium",
      suggestion: "Dynamic pricing based on demand (H&M model)",
      impact: "Optimize margins and inventory turnover",
      timeline: "4-5 months",
      icon: TrendingUp,
      color: "success"
    }
  ];

  const competitorAnalysis = [
    {
      brand: "Zara",
      strength: "Fast Fashion & Trend Response",
      strategy: "Launch new collections every 2 weeks",
      ourOpportunity: "Implement trend prediction AI",
      metric: "15-day design-to-shelf cycle"
    },
    {
      brand: "H&M",
      strength: "Sustainable Collections",
      strategy: "Conscious Collection with recycled materials",
      ourOpportunity: "Partner with eco-fabric suppliers",
      metric: "30% sustainable materials by 2025"
    },
    {
      brand: "Myntra",
      strength: "AR/VR Try-On Technology",
      strategy: "Virtual fitting room experience",
      ourOpportunity: "Integrate AR for size recommendations",
      metric: "40% reduction in returns"
    },
    {
      brand: "Ajio",
      strength: "Influencer Collaborations",
      strategy: "Exclusive designer partnerships",
      ourOpportunity: "Micro-influencer marketing strategy",
      metric: "200% increase in brand awareness"
    }
  ];

  const kpis = [
    { 
      title: "Total Revenue", 
      value: "₹2.4L", 
      change: "+23%", 
      trend: "up", 
      icon: ShoppingBag,
      color: "text-success"
    },
    { 
      title: "Engagement Rate", 
      value: "94.2%", 
      change: "+8.1%", 
      trend: "up", 
      icon: Heart,
      color: "text-primary"
    },
    { 
      title: "Customer Satisfaction", 
      value: "4.8/5", 
      change: "+0.3", 
      trend: "up", 
      icon: Star,
      color: "text-warning"
    },
    { 
      title: "Response Rate", 
      value: "96%", 
      change: "-2%", 
      trend: "down", 
      icon: MessageSquare,
      color: "text-muted-foreground"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-surface">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto animate-fade-in-up">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Business Insights</h1>
              <p className="text-muted-foreground">
                Comprehensive analytics for your fashion business
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Select defaultValue="last-30-days">
                <SelectTrigger className="w-48 input-soft">
                  <Calendar className="w-4 h-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="last-7-days">Last 7 days</SelectItem>
                  <SelectItem value="last-30-days">Last 30 days</SelectItem>
                  <SelectItem value="last-90-days">Last 90 days</SelectItem>
                  <SelectItem value="last-year">Last year</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
            </div>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {kpis.map((kpi, index) => (
              <Card key={kpi.title} className="card-soft hover-lift" style={{ animationDelay: `${index * 100}ms` }}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">{kpi.title}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <p className="text-2xl font-bold">{kpi.value}</p>
                        <div className={`flex items-center gap-1 ${
                          kpi.trend === "up" ? "text-success" : "text-destructive"
                        }`}>
                          {kpi.trend === "up" ? (
                            <ArrowUp className="w-3 h-3" />
                          ) : (
                            <ArrowDown className="w-3 h-3" />
                          )}
                          <span className="text-xs font-medium">{kpi.change}</span>
                        </div>
                      </div>
                    </div>
                    <div className={`w-12 h-12 bg-${kpi.color.split('-')[1]}/10 rounded-lg flex items-center justify-center`}>
                      <kpi.icon className={`w-6 h-6 ${kpi.color}`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Charts Section */}
          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="customer">Customer Analysis</TabsTrigger>
              <TabsTrigger value="product">Product Performance</TabsTrigger>
              <TabsTrigger value="engagement">Engagement</TabsTrigger>
              <TabsTrigger value="ai-suggestions">AI Suggestions</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Customer Concerns Pie Chart */}
                <Card className="card-soft">
                  <CardHeader>
                    <CardTitle>Top Customer Concerns</CardTitle>
                    <CardDescription>
                      What customers are asking about most
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={customerConcerns}
                          cx="50%"
                          cy="50%"
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        >
                          {customerConcerns.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                {/* Sentiment Over Time */}
                <Card className="card-soft">
                  <CardHeader>
                    <CardTitle>Sentiment Trend</CardTitle>
                    <CardDescription>
                      Customer sentiment over the last 6 months
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <AreaChart data={sentimentOverTime}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip />
                        <Area
                          type="monotone"
                          dataKey="positive"
                          stackId="1"
                          stroke="#10b981"
                          fill="#10b981"
                          fillOpacity={0.6}
                        />
                        <Area
                          type="monotone"
                          dataKey="neutral"
                          stackId="1"
                          stroke="#f59e0b"
                          fill="#f59e0b"
                          fillOpacity={0.6}
                        />
                        <Area
                          type="monotone"
                          dataKey="negative"
                          stackId="1"
                          stroke="#ef4444"
                          fill="#ef4444"
                          fillOpacity={0.6}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Customer Analysis Tab */}
            <TabsContent value="customer">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="card-soft lg:col-span-2">
                  <CardHeader>
                    <CardTitle>Product Feature vs Customer Feedback</CardTitle>
                    <CardDescription>
                      Heatmap showing feature importance vs satisfaction
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={400}>
                      <BarChart data={productPerformance} layout="horizontal">
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" domain={[0, 100]} />
                        <YAxis dataKey="feature" type="category" width={100} />
                        <Tooltip />
                        <Bar dataKey="importance" fill="#8b5cf6" name="Importance %" />
                        <Bar dataKey="feedback" fill="#10b981" name="Satisfaction" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <div className="space-y-6">
                  <Card className="card-soft">
                    <CardHeader>
                      <CardTitle className="text-lg">Customer Demographics</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Age 18-25</span>
                          <span>32%</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div className="bg-primary h-2 rounded-full" style={{ width: "32%" }} />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Age 26-35</span>
                          <span>45%</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div className="bg-primary h-2 rounded-full" style={{ width: "45%" }} />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Age 36-45</span>
                          <span>18%</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div className="bg-primary h-2 rounded-full" style={{ width: "18%" }} />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Age 45+</span>
                          <span>5%</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div className="bg-primary h-2 rounded-full" style={{ width: "5%" }} />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="card-soft">
                    <CardHeader>
                      <CardTitle className="text-lg">Top Locations</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {["Mumbai", "Delhi", "Bangalore", "Chennai", "Hyderabad"].map((city, index) => (
                        <div key={city} className="flex items-center justify-between">
                          <span className="text-sm">{city}</span>
                          <Badge variant="outline">{Math.floor(Math.random() * 20) + 10}%</Badge>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            {/* Product Performance Tab */}
            <TabsContent value="product">
              <Card className="card-soft">
                <CardHeader>
                  <CardTitle>Product Performance Metrics</CardTitle>
                  <CardDescription>
                    Detailed analysis of your product portfolio
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    <div className="text-center p-4 bg-surface rounded-lg">
                      <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-2">
                        <TrendingUp className="w-6 h-6 text-success" />
                      </div>
                      <h4 className="font-medium">Best Performing</h4>
                      <p className="text-sm text-muted-foreground mt-1">Summer Floral Dress</p>
                      <Badge className="badge-success mt-1">+156% sales</Badge>
                    </div>

                    <div className="text-center p-4 bg-surface rounded-lg">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Eye className="w-6 h-6 text-primary" />
                      </div>
                      <h4 className="font-medium">Most Viewed</h4>
                      <p className="text-sm text-muted-foreground mt-1">Bohemian Maxi Dress</p>
                      <Badge className="badge-premium mt-1">2.4K views</Badge>
                    </div>

                    <div className="text-center p-4 bg-surface rounded-lg">
                      <div className="w-12 h-12 bg-warning/10 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Star className="w-6 h-6 text-warning" />
                      </div>
                      <h4 className="font-medium">Highest Rated</h4>
                      <p className="text-sm text-muted-foreground mt-1">Cotton Casual Dress</p>
                      <Badge className="badge-success mt-1">4.9★ rating</Badge>
                    </div>
                  </div>

                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={productPerformance}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="feature" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="feedback" fill="#8b5cf6" name="Customer Rating" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Engagement Tab */}
            <TabsContent value="engagement">
              <Card className="card-soft">
                <CardHeader>
                  <CardTitle>Engagement vs Sales Correlation</CardTitle>
                  <CardDescription>
                    Weekly engagement trends and their impact on sales
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <LineChart data={engagementTrend}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="day" />
                      <YAxis />
                      <Tooltip />
                      <Line 
                        type="monotone" 
                        dataKey="engagement" 
                        stroke="#8b5cf6" 
                        strokeWidth={3}
                        name="Engagement %"
                      />
                      <Line 
                        type="monotone" 
                        dataKey="sales" 
                        stroke="#10b981" 
                        strokeWidth={3}
                        name="Sales Count"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            {/* AI Suggestions Tab */}
            <TabsContent value="ai-suggestions">
              <div className="space-y-6">
                {/* AI Recommendations Header */}
                <Card className="card-soft bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Lightbulb className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold">AI-Powered Business Recommendations</h3>
                        <p className="text-sm text-muted-foreground">
                          Data-driven suggestions to improve your fashion business performance
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* AI Suggestions Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {aiSuggestions.map((suggestion, index) => (
                    <Card key={index} className="card-soft hover-lift" style={{ animationDelay: `${index * 100}ms` }}>
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className={`w-10 h-10 bg-${suggestion.color}/10 rounded-lg flex items-center justify-center flex-shrink-0`}>
                            <suggestion.icon className={`w-5 h-5 text-${suggestion.color}`} />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge variant={suggestion.priority === "High" ? "destructive" : "secondary"} className="text-xs">
                                {suggestion.priority} Priority
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                {suggestion.category}
                              </Badge>
                            </div>
                            <h4 className="font-semibold mb-2">{suggestion.suggestion}</h4>
                            <p className="text-sm text-muted-foreground mb-3">{suggestion.impact}</p>
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-muted-foreground">Timeline: {suggestion.timeline}</span>
                              <Button size="sm" variant="outline">
                                Implement
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Competitor Analysis Section */}
                <Card className="card-soft">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="w-5 h-5 text-primary" />
                      Competitor Strategy Analysis
                    </CardTitle>
                    <CardDescription>
                      Learn from top fashion retailers and adapt their successful strategies
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {competitorAnalysis.map((competitor, index) => (
                        <div key={index} className="p-4 border border-border rounded-lg bg-surface/50">
                          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <div>
                              <h5 className="font-semibold text-foreground mb-1">{competitor.brand}</h5>
                              <p className="text-sm text-muted-foreground">{competitor.strength}</p>
                            </div>
                            <div>
                              <h6 className="text-sm font-medium text-primary mb-1">Their Strategy</h6>
                              <p className="text-xs text-muted-foreground">{competitor.strategy}</p>
                            </div>
                            <div>
                              <h6 className="text-sm font-medium text-success mb-1">Our Opportunity</h6>
                              <p className="text-xs text-muted-foreground">{competitor.ourOpportunity}</p>
                            </div>
                            <div>
                              <h6 className="text-sm font-medium text-warning mb-1">Key Metric</h6>
                              <p className="text-xs text-muted-foreground">{competitor.metric}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    {/* Action Items */}
                    <div className="mt-6 p-4 bg-primary/5 rounded-lg border border-primary/20">
                      <h6 className="font-semibold text-primary mb-2 flex items-center gap-2">
                        <Zap className="w-4 h-4" />
                        Recommended Action Plan
                      </h6>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-success rounded-full"></div>
                          Immediate: Implement size recommendation AI (2-3 months)
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-warning rounded-full"></div>
                          Short-term: Launch limited edition collections (1-2 months)
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                          Medium-term: Sustainable fabric partnerships (3-4 months)
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-secondary rounded-full"></div>
                          Long-term: Dynamic pricing implementation (4-5 months)
                        </li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
};

export default Insights;