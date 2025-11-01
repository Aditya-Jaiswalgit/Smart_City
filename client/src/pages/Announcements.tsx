import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import Navbar from "@/components/Navbar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Bell, Calendar, Search } from "lucide-react";

interface Announcement {
  id: string;
  title: string;
  description: string;
  date: string;
  category: string;
  priority: "high" | "medium" | "low";
}

const announcements: Announcement[] = [
  {
    id: "1",
    title: "Community Cleanup Drive",
    description:
      "Join us this Saturday for a city-wide cleanup initiative. Meet at Central Park at 8 AM. Refreshments will be provided.",
    date: "2025-11-02",
    category: "Community Event",
    priority: "high",
  },
  {
    id: "2",
    title: "Road Maintenance Schedule",
    description:
      "Main Street will be under maintenance from Nov 5-10. Please use alternative routes during this period.",
    date: "2025-10-28",
    category: "Infrastructure",
    priority: "high",
  },
  {
    id: "3",
    title: "New Recycling Program",
    description:
      "We are introducing a new recycling program. Blue bins will be distributed to all households next week.",
    date: "2025-10-25",
    category: "Environment",
    priority: "medium",
  },
  {
    id: "4",
    title: "Public Library Extended Hours",
    description:
      "Starting next month, the public library will be open until 9 PM on weekdays.",
    date: "2025-10-20",
    category: "Public Service",
    priority: "low",
  },
  {
    id: "5",
    title: "Water Supply Maintenance",
    description:
      "Scheduled water supply maintenance on Nov 15. Water will be unavailable from 2 AM to 6 AM.",
    date: "2025-10-30",
    category: "Utilities",
    priority: "high",
  },
];

const Announcements = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredAnnouncements, setFilteredAnnouncements] =
    useState(announcements);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    }
  }, [user, navigate]);

  useEffect(() => {
    const filtered = announcements.filter(
      (announcement) =>
        announcement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        announcement.description
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        announcement.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredAnnouncements(filtered);
  }, [searchTerm]);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-destructive text-destructive-foreground";
      case "medium":
        return "bg-yellow-500 text-white";
      case "low":
        return "bg-secondary text-secondary-foreground";
      default:
        return "bg-muted";
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Public Announcements
          </h1>
          <p className="text-muted-foreground">
            Stay updated with the latest city news and events
          </p>
        </div>

        <div className="mb-6 animate-slide-up">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search announcements..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 max-w-md"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredAnnouncements.map((announcement, index) => (
            <Card
              key={announcement.id}
              className="shadow-card border-border hover:shadow-lg transition-all animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="h-10 w-10 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                      <Bell className="h-5 w-5 text-accent-foreground" />
                    </div>
                    <div>
                      <CardTitle className="text-lg mb-2">
                        {announcement.title}
                      </CardTitle>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs">
                          {announcement.category}
                        </Badge>
                        <Badge
                          className={`${getPriorityColor(
                            announcement.priority
                          )} text-xs`}
                        >
                          {announcement.priority}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm mb-4">
                  {announcement.description}
                </CardDescription>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar className="h-3 w-3" />
                  <span>
                    {new Date(announcement.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredAnnouncements.length === 0 && (
          <Card className="shadow-card border-border">
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">
                No announcements found matching your search.
              </p>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
};

export default Announcements;
