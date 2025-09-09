import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload as UploadIcon, Image, X, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";

const Upload = () => {
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [productName, setProductName] = useState("");
  const [category, setCategory] = useState("");
  const navigate = useNavigate();

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleFile = (file: File) => {
    if (file.type.startsWith('image/')) {
      setUploadedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const removeFile = () => {
    setUploadedFile(null);
    setPreviewUrl("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (uploadedFile && productName && category) {
      // Simulate upload and redirect to analysis
      navigate("/analysis", { 
        state: { 
          productName, 
          category, 
          fileName: uploadedFile.name,
          previewUrl 
        }
      });
    }
  };

  const categories = [
    "Dresses", "Tops & Blouses", "Pants & Trousers", "Skirts", "Jackets & Coats",
    "Sweaters & Knitwear", "Jeans", "Shorts", "Activewear", "Sleepwear",
    "Underwear", "Accessories", "Footwear", "Bags", "Jewelry"
  ];

  return (
    <div className="min-h-screen bg-gradient-surface">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto animate-fade-in-up">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Upload Product</h1>
            <p className="text-muted-foreground">
              Upload your product image and get AI-powered insights instantly
            </p>
          </div>

          <Card className="card-soft">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                Product Analysis
              </CardTitle>
              <CardDescription>
                Upload a high-quality image of your product for detailed AI analysis
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* File Upload Area */}
                <div className="space-y-2">
                  <Label>Product Image</Label>
                  <div
                    className={`
                      relative border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200
                      ${dragActive 
                        ? "border-primary bg-primary/5" 
                        : "border-border hover:border-primary/50 hover:bg-surface/50"
                      }
                    `}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                  >
                    {previewUrl ? (
                      <div className="relative">
                        <img
                          src={previewUrl}
                          alt="Product preview"
                          className="mx-auto max-h-64 rounded-lg shadow-medium"
                        />
                        <Button
                          type="button"
                          variant="destructive"
                          size="icon"
                          className="absolute -top-2 -right-2 h-6 w-6 rounded-full"
                          onClick={removeFile}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                        <div className="mt-4 p-3 bg-surface rounded-lg">
                          <p className="text-sm font-medium text-foreground">{uploadedFile?.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {uploadedFile && (uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                          <UploadIcon className="w-8 h-8 text-primary" />
                        </div>
                        <div>
                          <p className="text-lg font-medium text-foreground">
                            Drag & drop your image here
                          </p>
                          <p className="text-muted-foreground">or click to browse files</p>
                        </div>
                        <Button type="button" variant="outline" className="mt-2">
                          <Image className="w-4 h-4 mr-2" />
                          Choose Image
                        </Button>
                      </div>
                    )}
                    
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileInput}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Supported formats: JPG, PNG, WEBP (Max 10MB)
                  </p>
                </div>

                {/* Product Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="product-name">Product Name</Label>
                    <Input
                      id="product-name"
                      type="text"
                      placeholder="e.g., Summer Floral Dress"
                      value={productName}
                      onChange={(e) => setProductName(e.target.value)}
                      className="input-soft"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select value={category} onValueChange={setCategory} required>
                      <SelectTrigger className="input-soft">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((cat) => (
                          <SelectItem key={cat} value={cat}>
                            {cat}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full btn-hero"
                  disabled={!uploadedFile || !productName || !category}
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  Start AI Analysis
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Tips Card */}
          <Card className="card-soft mt-6">
            <CardContent className="p-4">
              <h3 className="font-semibold text-foreground mb-2">📸 Tips for better analysis:</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Use well-lit, high-resolution images</li>
                <li>• Ensure the product is clearly visible and centered</li>
                <li>• Avoid busy backgrounds</li>
                <li>• Include multiple angles if possible</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Upload;