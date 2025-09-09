import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { 
  Upload, 
  Store, 
  BarChart3, 
  Settings, 
  Sparkles, 
  TrendingUp, 
  Users, 
  ShoppingBag,
  MessageSquare,
  Eye,
  Heart,
  Share2
} from "lucide-react";
import Navbar from "@/components/Navbar";

const Dashboard = () => {
  const stats = [
    { label: "Products Analyzed", value: "24", change: "+12%", icon: ShoppingBag },
    { label: "Engagement Rate", value: "94%", change: "+8%", icon: Heart },
    { label: "Followers", value: "1.2K", change: "+15%", icon: Users },
    { label: "Revenue", value: "₹45K", change: "+23%", icon: TrendingUp },
  ];

  const recentUploads = [
    { id: 1, name: "Summer Floral Dress", status: "Analyzed", engagement: "High", price: "₹1,299" },
    { id: 2, name: "Denim Jacket", status: "Published", engagement: "Medium", price: "₹2,499" },
    { id: 3, name: "Cotton T-Shirt", status: "Processing", engagement: "-", price: "₹699" },
  ];

  return (
    <div className="min-h-screen bg-gradient-surface">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8 animate-fade-in-up">
          <div className="flex items-center gap-4 mb-6">
            <Avatar className="h-16 w-16">
              <AvatarImage src="/placeholder-avatar.jpg" />
              <AvatarFallback className="bg-gradient-primary text-primary-foreground text-lg">SA</AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Welcome back, Sarah!</h1>
              <p className="text-muted-foreground">Chic Boutique • Let's grow your fashion business today</p>
            </div>
          </div>

          <Card className="card-glow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Ready to analyze new products?</h3>
                  <p className="text-muted-foreground mb-4">Upload product images and get AI-powered insights instantly</p>
                  <Link to="/upload">
                    <Button className="btn-hero">
                      <Upload className="w-4 h-4 mr-2" />
                      Upload Product Image
                    </Button>
                  </Link>
                </div>
                <div className="hidden md:block">
                  <Sparkles className="w-24 h-24 text-primary/20 animate-float" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={stat.label} className="card-soft hover-lift" style={{ animationDelay: `${index * 100}ms` }}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <Badge className="badge-success text-xs">
                        {stat.change}
                      </Badge>
                    </div>
                  </div>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <stat.icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions & Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Quick Actions */}
          <div className="lg:col-span-1">
            <Card className="card-soft">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Streamline your workflow</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link to="/upload" className="block">
                  <Button variant="outline" className="w-full justify-start">
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Products
                  </Button>
                </Link>
                <Link to="/store" className="block">
                  <Button variant="outline" className="w-full justify-start">
                    <Store className="w-4 h-4 mr-2" />
                    Manage Store
                  </Button>
                </Link>
                <Link to="/insights" className="block">
                  <Button variant="outline" className="w-full justify-start">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    View Insights
                  </Button>
                </Link>
                <Link to="/comments" className="block">
                  <Button variant="outline" className="w-full justify-start">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Comment Analysis
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          {/* Recent Uploads */}
          <div className="lg:col-span-2">
            <Card className="card-soft">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Recent Products</CardTitle>
                    <CardDescription>Your latest analyzed products</CardDescription>
                  </div>
                  <Link to="/store">
                    <Button variant="outline" size="sm">View All</Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentUploads.map((product, index) => (
                    <div key={product.id} className="flex items-center justify-between p-4 bg-surface rounded-lg hover-lift">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-secondary rounded-lg flex items-center justify-center">
                          <ShoppingBag className="w-6 h-6 text-secondary-foreground" />
                        </div>
                        <div>
                          <h4 className="font-medium">{product.name}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge 
                              variant={product.status === "Analyzed" ? "default" : 
                                      product.status === "Published" ? "secondary" : "outline"}
                            >
                              {product.status}
                            </Badge>
                            {product.engagement !== "-" && (
                              <span className="text-sm text-muted-foreground">
                                {product.engagement} engagement
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{product.price}</p>
                        <div className="flex items-center gap-1 mt-1">
                          <Eye className="w-3 h-3 text-muted-foreground" />
                          <span className="text-xs text-muted-foreground">
                            {Math.floor(Math.random() * 100) + 50} views
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;