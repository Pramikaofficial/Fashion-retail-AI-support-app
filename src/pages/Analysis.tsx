import { useEffect, useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  Sparkles, 
  CheckCircle, 
  ArrowRight, 
  Zap,
  Leaf,
  Star,
  TrendingUp,
  IndianRupee,
  ShoppingBag,
  Eye,
  Heart
} from "lucide-react";
import Navbar from "@/components/Navbar";

const Analysis = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  const productData = location.state || {
    productName: "Sample Product",
    category: "Dresses",
    fileName: "sample.jpg",
    previewUrl: "/placeholder-product.jpg"
  };

  // Simulate AI analysis loading
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((oldProgress) => {
        const diff = Math.random() * 10;
        const newProgress = Math.min(oldProgress + diff, 100);
        
        if (newProgress >= 100) {
          setLoading(false);
          clearInterval(timer);
        }
        
        return newProgress;
      });
    }, 200);

    return () => clearInterval(timer);
  }, []);

  // Mock analysis results
  const analysisResults = {
    fabricType: "Premium Cotton Blend",
    styleDetected: "Bohemian Casual",
    fabricQuality: "Premium",
    ecoFriendliness: 78,
    designUniqueness: 92,
    priceRange: {
      min: 900,
      max: 1200,
      suggested: 1050
    },
    similarProducts: [
      { id: 1, name: "Floral Maxi Dress", price: "₹1,199", image: "/placeholder-1.jpg", rating: 4.8 },
      { id: 2, name: "Cotton Summer Dress", price: "₹899", image: "/placeholder-2.jpg", rating: 4.6 },
      { id: 3, name: "Bohemian Style Dress", price: "₹1,299", image: "/placeholder-3.jpg", rating: 4.9 },
      { id: 4, name: "Casual Day Dress", price: "₹799", image: "/placeholder-4.jpg", rating: 4.5 },
    ]
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-surface">
        <Navbar />
        
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <Card className="card-glow">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <Sparkles className="w-10 h-10 text-primary-foreground animate-pulse" />
                </div>
                
                <h2 className="text-2xl font-bold text-foreground mb-2">Analyzing Your Product</h2>
                <p className="text-muted-foreground mb-6">
                  Our AI is examining fabric, style, quality, and market trends...
                </p>
                
                <div className="space-y-4 max-w-md mx-auto">
                  <Progress value={progress} className="h-3" />
                  <p className="text-sm text-muted-foreground">
                    {progress < 30 ? "Detecting fabric properties..." :
                     progress < 60 ? "Analyzing design patterns..." :
                     progress < 90 ? "Calculating market positioning..." :
                     "Finalizing recommendations..."}
                  </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                  {["Fabric Analysis", "Style Detection", "Quality Assessment", "Price Optimization"].map((step, index) => (
                    <div key={step} className="text-center">
                      <div className={`w-8 h-8 rounded-full mx-auto mb-2 flex items-center justify-center ${
                        progress > (index + 1) * 25 ? "bg-success text-success-foreground" : "bg-muted"
                      }`}>
                        {progress > (index + 1) * 25 ? (
                          <CheckCircle className="w-4 h-4" />
                        ) : (
                          <span className="text-xs">{index + 1}</span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">{step}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-surface">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto animate-fade-in-up">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-4">
              <CheckCircle className="w-8 h-8 text-success" />
              <h1 className="text-3xl font-bold text-foreground">Analysis Complete!</h1>
            </div>
            <p className="text-muted-foreground">
              Here's what our AI discovered about "{productData.productName}"
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Product Preview */}
            <div className="lg:col-span-1">
              <Card className="card-soft sticky top-24">
                <CardContent className="p-6">
                  <div className="aspect-square bg-surface rounded-lg flex items-center justify-center mb-4">
                    {productData.previewUrl ? (
                      <img 
                        src={productData.previewUrl} 
                        alt={productData.productName}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    ) : (
                      <ShoppingBag className="w-16 h-16 text-muted-foreground" />
                    )}
                  </div>
                  <h3 className="font-semibold text-lg text-foreground mb-1">{productData.productName}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{productData.category}</p>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Suggested Price:</span>
                      <span className="font-semibold text-foreground">₹{analysisResults.priceRange.suggested}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Quality Score:</span>
                      <Badge className="badge-premium">{analysisResults.fabricQuality}</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Analysis Results */}
            <div className="lg:col-span-2 space-y-6">
              {/* Key Insights */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="card-soft hover-lift">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Zap className="w-5 h-5 text-primary" />
                      </div>
                      <h3 className="font-semibold">Fabric & Style</h3>
                    </div>
                    <div className="space-y-2">
                      <div>
                        <p className="text-sm text-muted-foreground">Fabric Type</p>
                        <p className="font-medium">{analysisResults.fabricType}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Style Detected</p>
                        <p className="font-medium">{analysisResults.styleDetected}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="card-soft hover-lift">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                        <Leaf className="w-5 h-5 text-success" />
                      </div>
                      <h3 className="font-semibold">Sustainability</h3>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-muted-foreground">Eco-Friendliness</span>
                          <span className="font-medium">{analysisResults.ecoFriendliness}%</span>
                        </div>
                        <Progress value={analysisResults.ecoFriendliness} className="h-2" />
                      </div>
                      <Badge className="badge-success">Eco-Friendly Materials</Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card className="card-soft hover-lift">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-tertiary/10 rounded-lg flex items-center justify-center">
                        <Star className="w-5 h-5 text-tertiary" />
                      </div>
                      <h3 className="font-semibold">Design Analysis</h3>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-muted-foreground">Uniqueness Score</span>
                          <span className="font-medium">{analysisResults.designUniqueness}/100</span>
                        </div>
                        <Progress value={analysisResults.designUniqueness} className="h-2" />
                      </div>
                      <Badge className="badge-premium">Highly Unique</Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card className="card-soft hover-lift">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
                        <IndianRupee className="w-5 h-5 text-warning" />
                      </div>
                      <h3 className="font-semibold">Price Optimization</h3>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Price Range</span>
                        <span className="font-medium">₹{analysisResults.priceRange.min} - ₹{analysisResults.priceRange.max}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Optimal Price</span>
                        <span className="font-bold text-lg text-primary">₹{analysisResults.priceRange.suggested}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Similar Products */}
              <Card className="card-soft">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    Similar Products in Market
                  </CardTitle>
                  <CardDescription>
                    Competitive analysis from popular e-commerce platforms
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {analysisResults.similarProducts.map((product) => (
                      <div key={product.id} className="flex items-center gap-4 p-4 bg-surface rounded-lg hover-lift">
                        <div className="w-16 h-16 bg-gradient-secondary rounded-lg flex items-center justify-center">
                          <ShoppingBag className="w-8 h-8 text-secondary-foreground" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-sm">{product.name}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="font-bold text-primary">{product.price}</span>
                            <div className="flex items-center gap-1">
                              <Star className="w-3 h-3 text-warning fill-current" />
                              <span className="text-xs text-muted-foreground">{product.rating}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/content" state={{ productData, analysisResults }} className="flex-1">
                  <Button className="w-full btn-hero">
                    <Sparkles className="w-4 h-4 mr-2" />
                    Generate Content
                  </Button>
                </Link>
                <Link to="/publishing" state={{ productData, analysisResults }} className="flex-1">
                  <Button variant="outline" className="w-full">
                    <ArrowRight className="w-4 h-4 mr-2" />
                    Publish Product
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Analysis;