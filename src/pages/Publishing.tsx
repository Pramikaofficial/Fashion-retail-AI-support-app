import { useState } from "react";
import { useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import { 
  Instagram, 
  Facebook, 
  Globe,
  ShoppingBag,
  Clock,
  CalendarIcon,
  CheckCircle,
  Zap,
  Send,
  Calendar as CalendarLucide
} from "lucide-react";
import { format } from "date-fns";
import Navbar from "@/components/Navbar";

const Publishing = () => {
  const location = useLocation();
  const { productData, analysisResults, productDescription, socialCaption } = location.state || {};
  
  const [platforms, setPlatforms] = useState({
    instagram: true,
    facebook: true,
    pinterest: false,
    amazon: false,
    shopify: true
  });

  const [scheduledDate, setScheduledDate] = useState<Date>();
  const [scheduledTime, setScheduledTime] = useState("12:00");
  const [isScheduling, setIsScheduling] = useState(false);

  const handlePlatformToggle = (platform: string) => {
    setPlatforms(prev => ({
      ...prev,
      [platform]: !prev[platform]
    }));
  };

  const handlePublishNow = () => {
    const activePlatforms = Object.entries(platforms)
      .filter(([_, active]) => active)
      .map(([platform, _]) => platform);

    if (activePlatforms.length === 0) {
      toast({
        title: "No platforms selected",
        description: "Please select at least one platform to publish to.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Publishing started!",
      description: `Your product is being published to ${activePlatforms.length} platform(s).`,
    });

    // Simulate publishing process
    setTimeout(() => {
      toast({
        title: "Successfully published!",
        description: "Your product is now live across all selected platforms.",
      });
    }, 2000);
  };

  const handleSchedulePost = () => {
    if (!scheduledDate) {
      toast({
        title: "Date required",
        description: "Please select a date to schedule your post.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Post scheduled!",
      description: `Your post will be published on ${format(scheduledDate, "PPP")} at ${scheduledTime}.`,
    });
  };

  const platformData = [
    {
      id: "instagram",
      name: "Instagram",
      icon: Instagram,
      description: "Share to Instagram feed and stories",
      followers: "1.2K followers",
      color: "text-pink-500"
    },
    {
      id: "facebook",
      name: "Facebook",
      icon: Facebook,
      description: "Post to Facebook page",
      followers: "856 followers",
      color: "text-blue-500"
    },
    {
      id: "pinterest",
      name: "Pinterest",
      icon: Globe,
      description: "Pin to fashion boards",
      followers: "543 followers",
      color: "text-red-500"
    },
    {
      id: "amazon",
      name: "Amazon",
      icon: ShoppingBag,
      description: "List on Amazon marketplace",
      followers: "Marketplace",
      color: "text-orange-500"
    },
    {
      id: "shopify",
      name: "Shopify",
      icon: ShoppingBag,
      description: "Add to Shopify store",
      followers: "Your store",
      color: "text-green-500"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-surface">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto animate-fade-in-up">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Publish Your Product</h1>
            <p className="text-muted-foreground">
              Share your product across multiple platforms with one click
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Product Preview */}
            <div className="lg:col-span-1">
              <Card className="card-soft sticky top-24">
                <CardHeader>
                  <CardTitle className="text-lg">Publishing Preview</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="aspect-square bg-surface rounded-lg flex items-center justify-center">
                    {productData?.previewUrl ? (
                      <img 
                        src={productData.previewUrl} 
                        alt={productData.productName}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    ) : (
                      <ShoppingBag className="w-16 h-16 text-muted-foreground" />
                    )}
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-lg">{productData?.productName || "Product Name"}</h3>
                    <p className="text-muted-foreground text-sm">{productData?.category || "Category"}</p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Price:</span>
                      <span className="font-semibold text-primary">₹{analysisResults?.priceRange?.suggested || 999}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Quality:</span>
                      <Badge className="badge-premium">{analysisResults?.fabricQuality || "Premium"}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Content:</span>
                      <Badge className="badge-success">Ready</Badge>
                    </div>
                  </div>

                  {/* Content Preview */}
                  <div className="space-y-3">
                    <div>
                      <Label className="text-xs text-muted-foreground">DESCRIPTION PREVIEW</Label>
                      <p className="text-xs text-foreground bg-surface p-2 rounded max-h-20 overflow-y-auto">
                        {productDescription ? productDescription.substring(0, 150) + "..." : "Product description..."}
                      </p>
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">SOCIAL CAPTION PREVIEW</Label>
                      <p className="text-xs text-foreground bg-surface p-2 rounded max-h-20 overflow-y-auto">
                        {socialCaption ? socialCaption.substring(0, 100) + "..." : "Social media caption..."}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Publishing Options */}
            <div className="lg:col-span-2 space-y-6">
              {/* Platform Selection */}
              <Card className="card-soft">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Globe className="w-5 h-5 text-primary" />
                    Select Publishing Platforms
                  </CardTitle>
                  <CardDescription>
                    Choose where you want to publish your product
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {platformData.map((platform) => (
                      <div key={platform.id} className="flex items-center justify-between p-4 bg-surface rounded-lg border border-border/50">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 bg-background rounded-lg flex items-center justify-center ${platform.color}`}>
                            <platform.icon className="w-5 h-5" />
                          </div>
                          <div>
                            <h4 className="font-medium text-sm">{platform.name}</h4>
                            <p className="text-xs text-muted-foreground">{platform.description}</p>
                            <p className="text-xs text-muted-foreground">{platform.followers}</p>
                          </div>
                        </div>
                        <Switch
                          checked={platforms[platform.id as keyof typeof platforms]}
                          onCheckedChange={() => handlePlatformToggle(platform.id)}
                        />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Publishing Options */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Publish Now */}
                <Card className="card-soft">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="w-5 h-5 text-primary" />
                      Publish Now
                    </CardTitle>
                    <CardDescription>
                      Publish immediately to all selected platforms
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-sm text-muted-foreground">
                        Your product will be published instantly to:
                      </div>
                      <div className="space-y-1">
                        {Object.entries(platforms)
                          .filter(([_, active]) => active)
                          .map(([platform, _]) => (
                            <div key={platform} className="flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-success" />
                              <span className="text-sm capitalize">{platform}</span>
                            </div>
                          ))}
                      </div>
                      <Button className="w-full btn-hero" onClick={handlePublishNow}>
                        <Send className="w-4 h-4 mr-2" />
                        Publish Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Schedule Publication */}
                <Card className="card-soft">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="w-5 h-5 text-primary" />
                      Schedule Publication
                    </CardTitle>
                    <CardDescription>
                      Schedule your post for optimal engagement
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <Label htmlFor="date" className="text-sm">Date</Label>
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button
                                variant="outline"
                                className="w-full justify-start text-left font-normal input-soft"
                              >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {scheduledDate ? format(scheduledDate, "PPP") : "Pick a date"}
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                              <Calendar
                                mode="single"
                                selected={scheduledDate}
                                onSelect={setScheduledDate}
                                disabled={(date) => date < new Date()}
                                initialFocus
                              />
                            </PopoverContent>
                          </Popover>
                        </div>
                        <div>
                          <Label htmlFor="time" className="text-sm">Time</Label>
                          <Input
                            id="time"
                            type="time"
                            value={scheduledTime}
                            onChange={(e) => setScheduledTime(e.target.value)}
                            className="input-soft"
                          />
                        </div>
                      </div>
                      
                      <div className="text-xs text-muted-foreground">
                        💡 Best times: 11 AM - 2 PM and 7 PM - 9 PM for maximum engagement
                      </div>

                      <Button 
                        variant="outline" 
                        className="w-full" 
                        onClick={handleSchedulePost}
                        disabled={!scheduledDate}
                      >
                        <CalendarLucide className="w-4 h-4 mr-2" />
                        Schedule Post
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Engagement Optimization */}
              <Card className="card-soft">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="w-5 h-5 text-primary" />
                    Engagement Optimization
                  </CardTitle>
                  <CardDescription>
                    AI-powered recommendations for maximum reach
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-surface rounded-lg">
                      <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Clock className="w-6 h-6 text-success" />
                      </div>
                      <h4 className="font-medium text-sm">Optimal Timing</h4>
                      <p className="text-xs text-muted-foreground mt-1">
                        Tuesday 2:00 PM
                      </p>
                      <Badge className="badge-success mt-1 text-xs">+34% engagement</Badge>
                    </div>

                    <div className="text-center p-4 bg-surface rounded-lg">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Globe className="w-6 h-6 text-primary" />
                      </div>
                      <h4 className="font-medium text-sm">Best Platforms</h4>
                      <p className="text-xs text-muted-foreground mt-1">
                        Instagram + Facebook
                      </p>
                      <Badge className="badge-premium mt-1 text-xs">High conversion</Badge>
                    </div>

                    <div className="text-center p-4 bg-surface rounded-lg">
                      <div className="w-12 h-12 bg-tertiary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Zap className="w-6 h-6 text-tertiary" />
                      </div>
                      <h4 className="font-medium text-sm">Hashtag Score</h4>
                      <p className="text-xs text-muted-foreground mt-1">
                        92/100 reach potential
                      </p>
                      <Badge className="badge-success mt-1 text-xs">Excellent</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Publishing;