import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

interface Complaint {
  id: string;
  userId: string;
  category: string;
  subject: string;
  description: string;
  status: "Pending" | "In Progress" | "Resolved";
  date: string;
}

const Complaints = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [category, setCategory] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [complaints, setComplaints] = useState<Complaint[]>([]);

  const API_URL = "http://localhost:5000";
  const token = localStorage.getItem("token");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }
    loadComplaints();
  }, [token, navigate]);

  const loadComplaints = async () => {
    try {
      const res = await fetch(`${API_URL}/complaints`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        toast.error("Failed to load complaints");
        return;
      }

      const data = await res.json();

      const formatted = data.map((c, index: number) => ({
        id: index.toString(),
        userId: c.user_id,
        category: c.category,
        subject: c.subject,
        description: c.description,
        status: "Pending",
        date: new Date().toISOString(),
      }));

      setComplaints(formatted);
    } catch (err) {
      console.error("Error loading complaints:", err);
      toast.error("Error fetching complaints");
    }
  };

  const { submitComplaint } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!category || !subject || !description) {
      toast.error("Please fill in all fields");
      return;
    }

    const success = await submitComplaint(category, subject, description);

    if (success) {
      toast.success("Complaint submitted successfully!");
      setCategory("");
      setSubject("");
      setDescription("");

      await loadComplaints();
    } else {
      toast.error("Failed to submit complaint. Please try again.");
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-500";
      case "In Progress":
        return "bg-blue-500";
      case "Resolved":
        return "bg-green-500";
      default:
        return "bg-gray-500";
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Submit a Complaint
          </h1>
          <p className="text-muted-foreground">
            Report issues and help improve our city
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="shadow-card border-border animate-slide-up">
            <CardHeader>
              <CardTitle>New Complaint</CardTitle>
              <CardDescription>
                Fill out the form below to submit your complaint
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent className="bg-popover">
                      <SelectItem value="sanitation">Sanitation</SelectItem>
                      <SelectItem value="roads">
                        Roads & Infrastructure
                      </SelectItem>
                      <SelectItem value="electricity">Electricity</SelectItem>
                      <SelectItem value="water">Water Supply</SelectItem>
                      <SelectItem value="parks">Parks & Recreation</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    placeholder="Brief description of the issue"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Provide detailed information about the issue"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={5}
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-hero hover:opacity-90"
                >
                  Submit Complaint
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="animate-slide-up" style={{ animationDelay: "0.1s" }}>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Your Complaints
            </h2>
            <div className="space-y-4">
              {complaints.length === 0 ? (
                <Card className="shadow-card border-border">
                  <CardContent className="py-8 text-center">
                    <p className="text-muted-foreground">
                      No complaints submitted yet
                    </p>
                  </CardContent>
                </Card>
              ) : (
                complaints.map((complaint) => (
                  <Card
                    key={complaint.id}
                    className="shadow-card border-border hover:shadow-md transition-shadow"
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-lg">
                            {complaint.subject}
                          </CardTitle>
                          <CardDescription className="mt-1">
                            {complaint.category.charAt(0).toUpperCase() +
                              complaint.category.slice(1)}
                          </CardDescription>
                        </div>
                        <Badge
                          className={`${getStatusColor(
                            complaint.status
                          )} text-white`}
                        >
                          {complaint.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-2">
                        {complaint.description}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Submitted:{" "}
                        {new Date(complaint.date).toLocaleDateString()}
                      </p>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Complaints;
