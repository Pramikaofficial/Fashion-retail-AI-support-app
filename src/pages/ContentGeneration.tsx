import React, { useState, useEffect } from "react"; // Fixed useEffect import
import { useLocation, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/hooks/use-toast";
import { 
  Copy, 
  Save, 
  Share2, 
  Wand2, 
  Instagram, 
  Facebook, 
  Globe,
  RefreshCw,
  Sparkles,
  ShoppingBag,
  Calendar,
  Users
} from "lucide-react";
import Navbar from "@/components/Navbar";

const ContentGeneration = () => {
  const location = useLocation();
  const { productData, analysisResults } = location.state || {};
  
  const [language, setLanguage] = useState("english");
  const [productDescription, setProductDescription] = useState("");
  const [socialCaption, setSocialCaption] = useState("");
  const [occasionTags, setOccasionTags] = useState<string[]>([]);

  // Generate initial content based on analysis
  const generateContent = () => {
    const occasions = ["Casual Outings", "Date Night", "Work Meetings", "Weekend Brunch", "Shopping"];
    setOccasionTags(occasions.slice(0, 3));

    setProductDescription(
      `Discover the perfect blend of style and comfort with our ${analysisResults?.styleDetected || "stylish"} ${productData?.productName || "fashion piece"}. ` +
      `Crafted from premium ${analysisResults?.fabricType || "quality materials"}, this piece embodies modern elegance with a touch of effortless charm.\n\n` +
      `✨ Key Features:\n` +
      `• Premium ${analysisResults?.fabricType || "fabric"} for superior comfort\n` +
      `• ${analysisResults?.styleDetected || "Versatile"} design perfect for multiple occasions\n` +
      `• Eco-friendly materials (${analysisResults?.ecoFriendliness || 75}% sustainable)\n` +
      `• Expert craftsmanship with attention to detail\n\n` +
      `Perfect for the modern woman who values both style and sustainability. Whether you're heading to a casual brunch or an evening out, ` +
      `this piece will keep you looking effortlessly chic.\n\n` +
      `Available now at our special price of ₹${analysisResults?.priceRange?.suggested || 999}!`
    );

    setSocialCaption(
      `✨ New arrival alert! ✨\n\n` +
      `Fall in love with our stunning ${productData?.productName || "latest piece"} 💕\n\n` +
      `🌿 Made from sustainable ${analysisResults?.fabricType || "materials"}\n` +
      `👗 Perfect ${analysisResults?.styleDetected || "versatile"} style\n` +
      `💝 Special launch price: ₹${analysisResults?.priceRange?.suggested || 999}\n\n` +
      `#SustainableFashion #OOTD #EcoFriendly #FashionForward #StyleMeChic #HandpickedStyle\n\n` +
      `Shop now! Link in bio 🛍️`
    );
  };

  // Use useEffect to generate content when component mounts
  useEffect(() => {
    if (analysisResults) {
      generateContent();
    }
  }, [analysisResults]);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied to clipboard!",
      description: "Content has been copied successfully.",
    });
  };

  const handleSave = () => {
    toast({
      title: "Content saved!",
      description: "Your generated content has been saved to your drafts.",
    });
  };

  const handleRegenerateDescription = () => {
    // Simulate regenerating with different tone
    setProductDescription(
      `Elevate your wardrobe with our exquisite ${productData?.productName || "fashion piece"}, ` +
      `a masterpiece that seamlessly blends contemporary design with timeless elegance.\n\n` +
      `This carefully curated piece features premium ${analysisResults?.fabricType || "materials"} ` +
      `that not only feel luxurious against your skin but also represent our commitment to sustainable fashion.\n\n` +
      `🌟 What makes it special:\n` +
      `• Thoughtfully designed ${analysisResults?.styleDetected || "silhouette"}\n` +
      `• ${analysisResults?.ecoFriendliness || 75}% eco-friendly production process\n` +
      `• Versatile styling options for day-to-night wear\n` +
      `• Premium quality that ensures lasting beauty\n\n` +
      `Invest in fashion that makes a statement while caring for our planet. ` +
      `At ₹${analysisResults?.priceRange?.suggested || 999}, it's more than just clothing – it's a lifestyle choice.`
    );
  };

  const handleRegenerateCaption = () => {
    // Simulate regenerating social caption
    setSocialCaption(
      `🎉 JUST DROPPED! 🎉\n\n` +
      `Our newest obsession: ${productData?.productName || "this gorgeous piece"} ✨\n\n` +
      `Why we're obsessed:\n` +
      `🌱 Sustainable & ethical\n` +
      `💫 ${analysisResults?.styleDetected || "Effortlessly chic"} vibes\n` +
      `🎯 Fits like a dream\n` +
      `💰 Amazing value at ₹${analysisResults?.priceRange?.suggested || 999}\n\n` +
      `Tag a friend who needs this in their closet! 👯‍♀️\n\n` +
      `#NewDrop #SustainableStyle #FashionLovers #EthicalFashion #OOTD #ChicStyle\n\n` +
      `Shop the collection 🛒 Link in bio!`
    );
  };

  return (
    <div className="min-h-screen bg-gradient-surface">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto animate-fade-in-up">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Content Generation</h1>
            <p className="text-muted-foreground">
              AI-powered content for your product listings and social media
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Product Preview */}
            <div className="lg:col-span-1">
              <Card className="card-soft sticky top-24">
                <CardContent className="p-6">
                  <div className="aspect-square bg-surface rounded-lg flex items-center justify-center mb-4">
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
                  <h3 className="font-semibold text-lg text-foreground mb-1">
                    {productData?.productName || "Product Name"}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {productData?.category || "Category"}
                  </p>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Price:</span>
                      <span className="font-semibold text-primary">
                        ₹{analysisResults?.priceRange?.suggested || 999}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Style:</span>
                      <Badge variant="secondary">
                        {analysisResults?.styleDetected || "Modern"}
                      </Badge>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Quality:</span>
                      <Badge className="badge-premium">
                        {analysisResults?.fabricQuality || "Premium"}
                      </Badge>
                    </div>
                  </div>

                  {/* Language Selection */}
                  <div className="mt-6 space-y-2">
                    <label className="text-sm font-medium">Content Language</label>
                    <Select value={language} onValueChange={setLanguage}>
                      <SelectTrigger className="input-soft">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="english">English</SelectItem>
                        <SelectItem value="hindi">Hindi</SelectItem>
                        <SelectItem value="spanish">Spanish</SelectItem>
                        <SelectItem value="french">French</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Content Generation */}
            <div className="lg:col-span-3">
              <Tabs defaultValue="description" className="space-y-6">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="description">Product Description</TabsTrigger>
                  <TabsTrigger value="social">Social Media</TabsTrigger>
                  <TabsTrigger value="occasions">Occasion Tags</TabsTrigger>
                </TabsList>

                {/* Product Description Tab */}
                <TabsContent value="description">
                  <Card className="card-soft">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="flex items-center gap-2">
                            <Wand2 className="w-5 h-5 text-primary" />
                            Product Description
                          </CardTitle>
                          <CardDescription>
                            Compelling product description for your e-commerce listing
                          </CardDescription>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handleRegenerateDescription}
                        >
                          <RefreshCw className="w-4 h-4 mr-2" />
                          Regenerate
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <Textarea
                        value={productDescription}
                        onChange={(e) => setProductDescription(e.target.value)}
                        className="min-h-[300px] input-soft"
                        placeholder="AI-generated product description will appear here..."
                      />
                      
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          onClick={() => handleCopy(productDescription)}
                        >
                          <Copy className="w-4 h-4 mr-2" />
                          Copy
                        </Button>
                        <Button variant="outline" onClick={handleSave}>
                          <Save className="w-4 h-4 mr-2" />
                          Save Draft
                        </Button>
                        <Link to="/publishing" state={{ productData, analysisResults, productDescription, socialCaption }}>
                          <Button className="btn-hero">
                            <Share2 className="w-4 h-4 mr-2" />
                            Publish
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Social Media Tab */}
                <TabsContent value="social">
                  <Card className="card-soft">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="flex items-center gap-2">
                            <Instagram className="w-5 h-5 text-primary" />
                            Social Media Caption
                          </CardTitle>
                          <CardDescription>
                            Engaging captions for Instagram, Facebook, and more
                          </CardDescription>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handleRegenerateCaption}
                        >
                          <RefreshCw className="w-4 h-4 mr-2" />
                          Regenerate
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex gap-2 mb-4">
                        <Badge variant="outline" className="flex items-center gap-1">
                          <Instagram className="w-3 h-3" />
                          Instagram
                        </Badge>
                        <Badge variant="outline" className="flex items-center gap-1">
                          <Facebook className="w-3 h-3" />
                          Facebook
                        </Badge>
                        <Badge variant="outline" className="flex items-center gap-1">
                          <Globe className="w-3 h-3" />
                          Pinterest
                        </Badge>
                      </div>

                      <Textarea
                        value={socialCaption}
                        onChange={(e) => setSocialCaption(e.target.value)}
                        className="min-h-[250px] input-soft"
                        placeholder="AI-generated social media caption will appear here..."
                      />
                      
                      <div className="text-sm text-muted-foreground">
                        Character count: {socialCaption.length} / 2200 (Instagram limit)
                      </div>

                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          onClick={() => handleCopy(socialCaption)}
                        >
                          <Copy className="w-4 h-4 mr-2" />
                          Copy
                        </Button>
                        <Button variant="outline" onClick={handleSave}>
                          <Save className="w-4 h-4 mr-2" />
                          Save Draft
                        </Button>
                        <Link to="/publishing" state={{ productData, analysisResults, productDescription, socialCaption }}>
                          <Button className="btn-hero">
                            <Share2 className="w-4 h-4 mr-2" />
                            Publish
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Occasion Tags Tab */}
                <TabsContent value="occasions">
                  <Card className="card-soft">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-primary" />
                        Occasion & Style Tags
                      </CardTitle>
                      <CardDescription>
                        Perfect occasions and styling suggestions for your product
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div>
                        <h4 className="font-medium mb-3">Recommended Occasions</h4>
                        <div className="flex flex-wrap gap-2">
                          {occasionTags.map((occasion, index) => (
                            <Badge key={index} className="badge-accent">
                              {occasion}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium mb-3">Style Suggestions</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="p-4 bg-surface rounded-lg">
                            <h5 className="font-medium text-sm mb-2">Day Look</h5>
                            <p className="text-sm text-muted-foreground">
                              Pair with white sneakers and a denim jacket for a casual, comfortable daytime outfit perfect for shopping or brunch.
                            </p>
                          </div>
                          <div className="p-4 bg-surface rounded-lg">
                            <h5 className="font-medium text-sm mb-2">Evening Look</h5>
                            <p className="text-sm text-muted-foreground">
                              Style with heeled sandals and statement jewelry for an elegant evening look perfect for dinner dates.
                            </p>
                          </div>
                          <div className="p-4 bg-surface rounded-lg">
                            <h5 className="font-medium text-sm mb-2">Work Look</h5>
                            <p className="text-sm text-muted-foreground">
                              Add a blazer and pointed toe flats for a professional yet stylish office-appropriate ensemble.
                            </p>
                          </div>
                          <div className="p-4 bg-surface rounded-lg">
                            <h5 className="font-medium text-sm mb-2">Weekend Look</h5>
                            <p className="text-sm text-muted-foreground">
                              Throw on with canvas shoes and a crossbody bag for relaxed weekend activities and errands.
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button variant="outline" onClick={handleSave}>
                          <Save className="w-4 h-4 mr-2" />
                          Save Suggestions
                        </Button>
                        <Link to="/publishing" state={{ productData, analysisResults, productDescription, socialCaption, occasionTags }}>
                          <Button className="btn-hero">
                            <Sparkles className="w-4 h-4 mr-2" />
                            Continue to Publishing
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ContentGeneration;