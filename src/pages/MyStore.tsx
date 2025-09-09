import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { 
  Search, 
  Filter, 
  MoreHorizontal,
  Edit,
  Trash2,
  Eye,
  TrendingUp,
  ShoppingBag,
  Plus,
  Star,
  Heart,
  Share2,
  Package,
  DollarSign,
  BarChart3
} from "lucide-react";
import Navbar from "@/components/Navbar";

const MyStore = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  // Mock products data
  const products = [
    {
      id: 1,
      name: "Summer Floral Dress",
      category: "Dresses",
      price: 1299,
      originalPrice: 1599,
      status: "published",
      stock: 24,
      views: 1456,
      likes: 89,
      sales: 23,
      rating: 4.8,
      image: "/placeholder-product-1.jpg",
      tags: ["summer", "floral", "casual"],
      createdAt: "2024-01-15"
    },
    {
      id: 2,
      name: "Bohemian Maxi Dress",
      category: "Dresses",
      price: 1899,
      originalPrice: 2299,
      status: "published",
      stock: 12,
      views: 2341,
      likes: 156,
      sales: 31,
      rating: 4.9,
      image: "/placeholder-product-2.jpg",
      tags: ["bohemian", "maxi", "elegant"],
      createdAt: "2024-01-10"
    },
    {
      id: 3,
      name: "Cotton Casual T-Shirt",
      category: "Tops",
      price: 699,
      originalPrice: 899,
      status: "draft",
      stock: 48,
      views: 892,
      likes: 34,
      sales: 12,
      rating: 4.6,
      image: "/placeholder-product-3.jpg",
      tags: ["cotton", "casual", "basic"],
      createdAt: "2024-01-12"
    },
    {
      id: 4,
      name: "Denim Jacket",
      category: "Jackets",
      price: 2499,
      originalPrice: 2999,
      status: "published",
      stock: 8,
      views: 1789,
      likes: 112,
      sales: 18,
      rating: 4.7,
      image: "/placeholder-product-4.jpg",
      tags: ["denim", "jacket", "trendy"],
      createdAt: "2024-01-08"
    },
    {
      id: 5,
      name: "Silk Evening Gown",
      category: "Dresses",
      price: 4599,
      originalPrice: 5299,
      status: "published",
      stock: 3,
      views: 3421,
      likes: 234,
      sales: 8,
      rating: 4.9,
      image: "/placeholder-product-5.jpg",
      tags: ["silk", "evening", "luxury"],
      createdAt: "2024-01-05"
    },
    {
      id: 6,
      name: "Casual Linen Pants",
      category: "Pants",
      price: 1199,
      originalPrice: 1499,
      status: "out-of-stock",
      stock: 0,
      views: 654,
      likes: 28,
      sales: 15,
      rating: 4.4,
      image: "/placeholder-product-6.jpg",
      tags: ["linen", "casual", "comfort"],
      createdAt: "2024-01-03"
    }
  ];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = filterCategory === "all" || product.category.toLowerCase() === filterCategory;
    const matchesStatus = filterStatus === "all" || product.status === filterStatus;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "published":
        return <Badge className="badge-success">Published</Badge>;
      case "draft":
        return <Badge variant="outline">Draft</Badge>;
      case "out-of-stock":
        return <Badge className="badge-warning">Out of Stock</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const totalRevenue = products.reduce((sum, product) => sum + (product.price * product.sales), 0);
  const totalViews = products.reduce((sum, product) => sum + product.views, 0);
  const totalSales = products.reduce((sum, product) => sum + product.sales, 0);
  const averageRating = products.reduce((sum, product) => sum + product.rating, 0) / products.length;

  const handleDeleteProduct = (productId: number) => {
    toast({
      title: "Product deleted",
      description: "The product has been removed from your store.",
    });
  };

  const handlePublishProduct = (productId: number) => {
    toast({
      title: "Product published",
      description: "Your product is now live in your store.",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-surface">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto animate-fade-in-up">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">My Store</h1>
              <p className="text-muted-foreground">
                Manage your product inventory and track performance
              </p>
            </div>
            <Button className="btn-hero">
              <Plus className="w-4 h-4 mr-2" />
              Add New Product
            </Button>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="card-soft">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Revenue</p>
                    <p className="text-2xl font-bold text-foreground">₹{(totalRevenue / 1000).toFixed(1)}K</p>
                  </div>
                  <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-success" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="card-soft">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Views</p>
                    <p className="text-2xl font-bold text-foreground">{(totalViews / 1000).toFixed(1)}K</p>
                  </div>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Eye className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="card-soft">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Sales</p>
                    <p className="text-2xl font-bold text-foreground">{totalSales}</p>
                  </div>
                  <div className="w-12 h-12 bg-tertiary/10 rounded-lg flex items-center justify-center">
                    <ShoppingBag className="w-6 h-6 text-tertiary" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="card-soft">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Avg. Rating</p>
                    <p className="text-2xl font-bold text-foreground">{averageRating.toFixed(1)}</p>
                  </div>
                  <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
                    <Star className="w-6 h-6 text-warning" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Filters and Search */}
          <Card className="card-soft mb-6">
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 input-soft"
                  />
                </div>
                <Select value={filterCategory} onValueChange={setFilterCategory}>
                  <SelectTrigger className="w-full sm:w-48 input-soft">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="dresses">Dresses</SelectItem>
                    <SelectItem value="tops">Tops</SelectItem>
                    <SelectItem value="pants">Pants</SelectItem>
                    <SelectItem value="jackets">Jackets</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-full sm:w-48 input-soft">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="published">Published</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="out-of-stock">Out of Stock</SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex gap-2">
                  <Button
                    variant={viewMode === "grid" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                  >
                    Grid
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                  >
                    List
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Products Grid/List */}
          <Tabs defaultValue="products" className="space-y-6">
            <TabsList>
              <TabsTrigger value="products">Products ({filteredProducts.length})</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>

            <TabsContent value="products">
              {viewMode === "grid" ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredProducts.map((product) => (
                    <Card key={product.id} className="card-soft hover-lift">
                      <CardContent className="p-0">
                        <div className="aspect-square bg-surface rounded-t-lg flex items-center justify-center">
                          <Package className="w-16 h-16 text-muted-foreground" />
                        </div>
                        <div className="p-4">
                          <div className="flex items-start justify-between mb-2">
                            <h3 className="font-semibold text-sm line-clamp-2">{product.name}</h3>
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <MoreHorizontal className="w-4 h-4" />
                                </Button>
                              </DialogTrigger>
                              <DialogContent>
                                <DialogHeader>
                                  <DialogTitle>Product Actions</DialogTitle>
                                </DialogHeader>
                                <div className="space-y-2">
                                  <Button variant="outline" className="w-full justify-start">
                                    <Edit className="w-4 h-4 mr-2" />
                                    Edit Product
                                  </Button>
                                  <Button variant="outline" className="w-full justify-start">
                                    <BarChart3 className="w-4 h-4 mr-2" />
                                    View Analytics
                                  </Button>
                                  <Button
                                    variant="outline"
                                    className="w-full justify-start text-destructive"
                                    onClick={() => handleDeleteProduct(product.id)}
                                  >
                                    <Trash2 className="w-4 h-4 mr-2" />
                                    Delete Product
                                  </Button>
                                </div>
                              </DialogContent>
                            </Dialog>
                          </div>

                          <p className="text-xs text-muted-foreground mb-2">{product.category}</p>
                          
                          <div className="flex items-center gap-1 mb-2">
                            {getStatusBadge(product.status)}
                          </div>

                          <div className="flex items-center justify-between mb-3">
                            <div>
                              <p className="font-bold text-primary">₹{product.price}</p>
                              {product.originalPrice > product.price && (
                                <p className="text-xs text-muted-foreground line-through">
                                  ₹{product.originalPrice}
                                </p>
                              )}
                            </div>
                            <div className="text-right">
                              <p className="text-xs text-muted-foreground">Stock: {product.stock}</p>
                              <div className="flex items-center gap-1">
                                <Star className="w-3 h-3 text-warning fill-current" />
                                <span className="text-xs">{product.rating}</span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Eye className="w-3 h-3" />
                              <span>{product.views}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Heart className="w-3 h-3" />
                              <span>{product.likes}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <ShoppingBag className="w-3 h-3" />
                              <span>{product.sales}</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card className="card-soft">
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="border-b border-border">
                          <tr className="text-left">
                            <th className="p-4 font-medium">Product</th>
                            <th className="p-4 font-medium">Category</th>
                            <th className="p-4 font-medium">Price</th>
                            <th className="p-4 font-medium">Status</th>
                            <th className="p-4 font-medium">Stock</th>
                            <th className="p-4 font-medium">Views</th>
                            <th className="p-4 font-medium">Sales</th>
                            <th className="p-4 font-medium">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredProducts.map((product) => (
                            <tr key={product.id} className="border-b border-border hover:bg-surface/50">
                              <td className="p-4">
                                <div className="flex items-center gap-3">
                                  <div className="w-12 h-12 bg-surface rounded-lg flex items-center justify-center">
                                    <Package className="w-6 h-6 text-muted-foreground" />
                                  </div>
                                  <div>
                                    <p className="font-medium text-sm">{product.name}</p>
                                    <div className="flex items-center gap-1 mt-1">
                                      <Star className="w-3 h-3 text-warning fill-current" />
                                      <span className="text-xs text-muted-foreground">{product.rating}</span>
                                    </div>
                                  </div>
                                </div>
                              </td>
                              <td className="p-4 text-sm text-muted-foreground">{product.category}</td>
                              <td className="p-4">
                                <p className="font-medium">₹{product.price}</p>
                                {product.originalPrice > product.price && (
                                  <p className="text-xs text-muted-foreground line-through">
                                    ₹{product.originalPrice}
                                  </p>
                                )}
                              </td>
                              <td className="p-4">{getStatusBadge(product.status)}</td>
                              <td className="p-4 text-sm">{product.stock}</td>
                              <td className="p-4 text-sm">{product.views}</td>
                              <td className="p-4 text-sm">{product.sales}</td>
                              <td className="p-4">
                                <div className="flex items-center gap-2">
                                  <Button variant="ghost" size="sm">
                                    <Edit className="w-4 h-4" />
                                  </Button>
                                  <Button variant="ghost" size="sm">
                                    <BarChart3 className="w-4 h-4" />
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleDeleteProduct(product.id)}
                                  >
                                    <Trash2 className="w-4 h-4 text-destructive" />
                                  </Button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="analytics">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="card-soft">
                  <CardHeader>
                    <CardTitle>Top Performing Products</CardTitle>
                    <CardDescription>Based on sales and engagement</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {products
                        .sort((a, b) => b.sales - a.sales)
                        .slice(0, 5)
                        .map((product, index) => (
                          <div key={product.id} className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center">
                                <span className="text-xs font-medium text-primary-foreground">
                                  {index + 1}
                                </span>
                              </div>
                              <div>
                                <p className="font-medium text-sm">{product.name}</p>
                                <p className="text-xs text-muted-foreground">{product.sales} sales</p>
                              </div>
                            </div>
                            <Badge className="badge-success">₹{product.price * product.sales}</Badge>
                          </div>
                        ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="card-soft">
                  <CardHeader>
                    <CardTitle>Inventory Status</CardTitle>
                    <CardDescription>Stock levels across categories</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {["Dresses", "Tops", "Pants", "Jackets"].map((category) => {
                        const categoryProducts = products.filter(p => p.category === category);
                        const totalStock = categoryProducts.reduce((sum, p) => sum + p.stock, 0);
                        return (
                          <div key={category} className="flex items-center justify-between">
                            <span className="text-sm font-medium">{category}</span>
                            <div className="flex items-center gap-2">
                              <span className="text-sm text-muted-foreground">{totalStock} items</span>
                              <Badge variant={totalStock > 20 ? "default" : totalStock > 10 ? "secondary" : "destructive"}>
                                {totalStock > 20 ? "Good" : totalStock > 10 ? "Low" : "Critical"}
                              </Badge>
                            </div>
                          </div>
                        );
                      })}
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

export default MyStore;