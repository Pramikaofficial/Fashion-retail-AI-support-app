import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sparkles, ShoppingBag, BarChart3, MessageSquare } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Auto-redirect to login after 3 seconds, or user can click to go immediately
    const timer = setTimeout(() => {
      navigate("/login");
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-4">
      <div className="text-center max-w-2xl mx-auto animate-fade-in-up">
        <div className="mb-8">
          <div className="w-20 h-20 bg-gradient-primary rounded-xl flex items-center justify-center mx-auto mb-6 animate-float">
            <Sparkles className="w-10 h-10 text-primary-foreground" />
          </div>
          <h1 className="text-5xl font-bold text-foreground mb-4">
            AI Fashion Assistant
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Automate your clothing store business with AI-powered insights, content generation, and social media management
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="text-center p-4 bg-card/60 backdrop-blur-sm rounded-lg">
            <ShoppingBag className="w-8 h-8 text-primary mx-auto mb-2" />
            <h3 className="font-semibold mb-1">Smart Analysis</h3>
            <p className="text-sm text-muted-foreground">AI-powered product analysis and pricing optimization</p>
          </div>
          <div className="text-center p-4 bg-card/60 backdrop-blur-sm rounded-lg">
            <MessageSquare className="w-8 h-8 text-primary mx-auto mb-2" />
            <h3 className="font-semibold mb-1">Auto Content</h3>
            <p className="text-sm text-muted-foreground">Generate descriptions and social media content instantly</p>
          </div>
          <div className="text-center p-4 bg-card/60 backdrop-blur-sm rounded-lg">
            <BarChart3 className="w-8 h-8 text-primary mx-auto mb-2" />
            <h3 className="font-semibold mb-1">Business Insights</h3>
            <p className="text-sm text-muted-foreground">Track performance and customer engagement analytics</p>
          </div>
        </div>

        <Button onClick={() => navigate("/login")} className="btn-hero text-lg px-8 py-6">
          <Sparkles className="w-5 h-5 mr-2" />
          Get Started Now
        </Button>

        <p className="text-sm text-muted-foreground mt-4">
          Redirecting automatically in 3 seconds...
        </p>
      </div>
    </div>
  );
};

export default Index;
