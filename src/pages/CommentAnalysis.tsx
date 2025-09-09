import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/hooks/use-toast";
import { 
  MessageSquare, 
  ThumbsUp, 
  ThumbsDown, 
  Smile,
  Frown,
  Meh,
  Send,
  Filter,
  Search,
  TrendingUp,
  Users,
  Star,
  RefreshCw,
  Heart,
  Reply
} from "lucide-react";
import Navbar from "@/components/Navbar";

const CommentAnalysis = () => {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedComment, setSelectedComment] = useState<number | null>(null);
  const [responseText, setResponseText] = useState("");

  // Mock comments data
  const comments = [
    {
      id: 1,
      author: "Sarah Johnson",
      avatar: "SJ",
      comment: "Love this dress! The fabric looks so soft and the color is perfect for summer. How's the sizing?",
      sentiment: "positive",
      tags: ["fabric", "size", "color"],
      timestamp: "2 hours ago",
      platform: "Instagram",
      likes: 12,
      responses: 3
    },
    {
      id: 2,
      author: "Maya Patel",
      avatar: "MP",
      comment: "Beautiful piece! Is this available in other colors? The price seems a bit high though.",
      sentiment: "mixed",
      tags: ["price", "color", "availability"],
      timestamp: "4 hours ago",
      platform: "Facebook",
      likes: 8,
      responses: 1
    },
    {
      id: 3,
      author: "Emma Wilson",
      avatar: "EW",
      comment: "The delivery was super fast! The dress fits perfectly and the quality is amazing. Highly recommend!",
      sentiment: "positive",
      tags: ["delivery", "fit", "quality"],
      timestamp: "6 hours ago",
      platform: "Instagram",
      likes: 24,
      responses: 5
    },
    {
      id: 4,
      author: "Priya Singh",
      avatar: "PS",
      comment: "I'm not sure about the fabric quality from the photos. Can you share more details about the material?",
      sentiment: "neutral",
      tags: ["fabric", "quality"],
      timestamp: "8 hours ago",
      platform: "Pinterest",
      likes: 3,
      responses: 0
    },
    {
      id: 5,
      author: "Lisa Chen",
      avatar: "LC",
      comment: "Ordered this last week and it's exactly as pictured! The eco-friendly aspect is a huge plus for me.",
      sentiment: "positive",
      tags: ["eco-friendly", "delivery"],
      timestamp: "1 day ago",
      platform: "Instagram",
      likes: 18,
      responses: 2
    },
    {
      id: 6,
      author: "Rahul Kumar",
      avatar: "RK",
      comment: "Looking for something similar but in a different style. Do you have recommendations?",
      sentiment: "neutral",
      tags: ["style", "recommendations"],
      timestamp: "1 day ago",
      platform: "Facebook",
      likes: 5,
      responses: 1
    }
  ];

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case "positive": return <Smile className="w-4 h-4 text-success" />;
      case "negative": return <Frown className="w-4 h-4 text-destructive" />;
      case "mixed": return <Meh className="w-4 h-4 text-warning" />;
      default: return <Meh className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "positive": return "border-l-success";
      case "negative": return "border-l-destructive";
      case "mixed": return "border-l-warning";
      default: return "border-l-muted-foreground";
    }
  };

  const filteredComments = comments.filter(comment => {
    const matchesFilter = selectedFilter === "all" || 
                         comment.sentiment === selectedFilter ||
                         comment.tags.includes(selectedFilter);
    const matchesSearch = comment.comment.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         comment.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleSuggestResponse = (commentId: number) => {
    const comment = comments.find(c => c.id === commentId);
    if (!comment) return;

    let suggestedResponse = "";
    
    if (comment.tags.includes("size")) {
      suggestedResponse = "Thank you for your interest! Our sizing runs true to size. We have a detailed size guide on our website, and we're happy to help you find the perfect fit. Feel free to DM us with your measurements! 💕";
    } else if (comment.tags.includes("price")) {
      suggestedResponse = "We appreciate your feedback! Our pricing reflects the premium quality materials and sustainable production process. We often have special offers - follow us for updates on sales and discounts! ✨";
    } else if (comment.tags.includes("fabric")) {
      suggestedResponse = "Great question! This piece is made from premium cotton blend fabric that's soft, breathable, and eco-friendly. It's perfect for all-day comfort and maintains its shape beautifully. Would you like more detailed fabric information?";
    } else if (comment.tags.includes("delivery")) {
      suggestedResponse = "Thank you so much for the lovely review! We're thrilled you're happy with the fast delivery and quality. Your support means the world to us! 🌟";
    } else {
      suggestedResponse = "Thank you for your comment! We'd love to help you find exactly what you're looking for. Please feel free to DM us with any questions - our team is here to assist! 😊";
    }

    setResponseText(suggestedResponse);
    setSelectedComment(commentId);
  };

  const handleSendResponse = () => {
    toast({
      title: "Response sent!",
      description: "Your response has been posted successfully.",
    });
    setResponseText("");
    setSelectedComment(null);
  };

  const sentimentStats = {
    positive: comments.filter(c => c.sentiment === "positive").length,
    negative: comments.filter(c => c.sentiment === "negative").length,
    neutral: comments.filter(c => c.sentiment === "neutral").length,
    mixed: comments.filter(c => c.sentiment === "mixed").length
  };

  const topTags = ["fabric", "size", "price", "delivery", "quality", "color"];

  return (
    <div className="min-h-screen bg-gradient-surface">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto animate-fade-in-up">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Comment Analysis</h1>
            <p className="text-muted-foreground">
              Analyze customer feedback and respond with AI-powered suggestions
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar - Analytics */}
            <div className="lg:col-span-1 space-y-6">
              {/* Sentiment Overview */}
              <Card className="card-soft">
                <CardHeader>
                  <CardTitle className="text-lg">Sentiment Overview</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Smile className="w-4 h-4 text-success" />
                        <span className="text-sm">Positive</span>
                      </div>
                      <span className="font-semibold">{sentimentStats.positive}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Meh className="w-4 h-4 text-warning" />
                        <span className="text-sm">Mixed</span>
                      </div>
                      <span className="font-semibold">{sentimentStats.mixed}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Meh className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm">Neutral</span>
                      </div>
                      <span className="font-semibold">{sentimentStats.neutral}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Frown className="w-4 h-4 text-destructive" />
                        <span className="text-sm">Negative</span>
                      </div>
                      <span className="font-semibold">{sentimentStats.negative}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Top Concerns */}
              <Card className="card-soft">
                <CardHeader>
                  <CardTitle className="text-lg">Top Customer Topics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {topTags.map((tag, index) => (
                      <div key={tag} className="flex items-center justify-between">
                        <span className="text-sm capitalize">{tag}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-2 bg-muted rounded-full">
                            <div 
                              className="h-full bg-primary rounded-full" 
                              style={{ width: `${(comments.filter(c => c.tags.includes(tag)).length / comments.length) * 100}%` }}
                            />
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {comments.filter(c => c.tags.includes(tag)).length}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <div className="grid grid-cols-1 gap-4">
                <Card className="card-soft">
                  <CardContent className="p-4 text-center">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                      <MessageSquare className="w-4 h-4 text-primary" />
                    </div>
                    <p className="text-2xl font-bold">{comments.length}</p>
                    <p className="text-xs text-muted-foreground">Total Comments</p>
                  </CardContent>
                </Card>
                <Card className="card-soft">
                  <CardContent className="p-4 text-center">
                    <div className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                      <TrendingUp className="w-4 h-4 text-success" />
                    </div>
                    <p className="text-2xl font-bold">94%</p>
                    <p className="text-xs text-muted-foreground">Response Rate</p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3 space-y-6">
              {/* Filters and Search */}
              <Card className="card-soft">
                <CardContent className="p-4">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search comments..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 input-soft"
                      />
                    </div>
                    <Select value={selectedFilter} onValueChange={setSelectedFilter}>
                      <SelectTrigger className="w-full sm:w-48 input-soft">
                        <Filter className="w-4 h-4 mr-2" />
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Comments</SelectItem>
                        <SelectItem value="positive">Positive</SelectItem>
                        <SelectItem value="negative">Negative</SelectItem>
                        <SelectItem value="neutral">Neutral</SelectItem>
                        <SelectItem value="mixed">Mixed</SelectItem>
                        <SelectItem value="fabric">Fabric Questions</SelectItem>
                        <SelectItem value="size">Size Questions</SelectItem>
                        <SelectItem value="price">Price Feedback</SelectItem>
                        <SelectItem value="delivery">Delivery</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              {/* Comments List */}
              <div className="space-y-4">
                {filteredComments.map((comment) => (
                  <Card key={comment.id} className={`card-soft border-l-4 ${getSentimentColor(comment.sentiment)}`}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
                            <span className="text-sm font-medium text-primary-foreground">
                              {comment.avatar}
                            </span>
                          </div>
                          <div>
                            <h4 className="font-medium text-sm">{comment.author}</h4>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <span>{comment.platform}</span>
                              <span>•</span>
                              <span>{comment.timestamp}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {getSentimentIcon(comment.sentiment)}
                          <span className="text-xs text-muted-foreground capitalize">
                            {comment.sentiment}
                          </span>
                        </div>
                      </div>

                      <p className="text-sm text-foreground mb-4">{comment.comment}</p>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {comment.tags.map((tag) => (
                            <Badge key={tag} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Heart className="w-3 h-3" />
                            <span>{comment.likes}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Reply className="w-3 h-3" />
                            <span>{comment.responses}</span>
                          </div>
                        </div>
                      </div>

                      {/* Response Section */}
                      {selectedComment === comment.id && (
                        <div className="mt-4 pt-4 border-t border-border">
                          <div className="space-y-3">
                            <Textarea
                              placeholder="Write your response..."
                              value={responseText}
                              onChange={(e) => setResponseText(e.target.value)}
                              className="min-h-[100px] input-soft"
                            />
                            <div className="flex gap-2">
                              <Button 
                                onClick={handleSendResponse}
                                className="btn-hero"
                                disabled={!responseText.trim()}
                              >
                                <Send className="w-4 h-4 mr-2" />
                                Send Response
                              </Button>
                              <Button 
                                variant="outline" 
                                onClick={() => {
                                  setSelectedComment(null);
                                  setResponseText("");
                                }}
                              >
                                Cancel
                              </Button>
                            </div>
                          </div>
                        </div>
                      )}

                      {selectedComment !== comment.id && (
                        <div className="mt-4 pt-4 border-t border-border">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleSuggestResponse(comment.id)}
                          >
                            <RefreshCw className="w-4 h-4 mr-2" />
                            Suggest Response
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>

              {filteredComments.length === 0 && (
                <Card className="card-soft">
                  <CardContent className="p-8 text-center">
                    <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="font-medium text-foreground mb-2">No comments found</h3>
                    <p className="text-sm text-muted-foreground">
                      Try adjusting your filters or search terms.
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CommentAnalysis;