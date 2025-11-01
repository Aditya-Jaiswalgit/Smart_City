import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import Navbar from "@/components/Navbar";
import DashboardCard from "@/components/DashboardCard";
import { FileText, AlertCircle, CheckCircle, Bell } from "lucide-react";

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    }
  }, [user, navigate]);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Welcome back, {user.name}!
          </h1>
          <p className="text-muted-foreground">
            Here's an overview of your Smart City account
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <DashboardCard
            title="Total Complaints"
            value={
              localStorage.getItem("complaints")
                ? JSON.parse(localStorage.getItem("complaints") || "[]").length
                : 0
            }
            icon={FileText}
            description="All time submissions"
          />
          <DashboardCard
            title="Pending"
            value={
              localStorage.getItem("complaints")
                ? JSON.parse(localStorage.getItem("complaints") || "[]").filter(
                    (c) => c.status === "Pending"
                  ).length
                : 0
            }
            icon={AlertCircle}
            description="Awaiting review"
            trend="Under investigation"
          />
          <DashboardCard
            title="Resolved"
            value={
              localStorage.getItem("complaints")
                ? JSON.parse(localStorage.getItem("complaints") || "[]").filter(
                    (c) => c.status === "Resolved"
                  ).length
                : 0
            }
            icon={CheckCircle}
            description="Successfully addressed"
            trend="+2 this week"
          />
          <DashboardCard
            title="Announcements"
            value="5"
            icon={Bell}
            description="Active city updates"
            trend="2 new today"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-slide-up">
          <div className="bg-card p-6 rounded-lg shadow-card border border-border">
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Quick Actions
            </h2>
            <div className="space-y-3">
              <button
                onClick={() => navigate("/complaints")}
                className="w-full text-left p-4 bg-accent hover:bg-accent/80 rounded-lg transition-colors border border-border"
              >
                <h3 className="font-medium text-accent-foreground mb-1">
                  Submit a Complaint
                </h3>
                <p className="text-sm text-muted-foreground">
                  Report issues in your area
                </p>
              </button>
              <button
                onClick={() => navigate("/announcements")}
                className="w-full text-left p-4 bg-accent hover:bg-accent/80 rounded-lg transition-colors border border-border"
              >
                <h3 className="font-medium text-accent-foreground mb-1">
                  View Announcements
                </h3>
                <p className="text-sm text-muted-foreground">
                  Stay updated with city news
                </p>
              </button>
              <button
                onClick={() => navigate("/profile")}
                className="w-full text-left p-4 bg-accent hover:bg-accent/80 rounded-lg transition-colors border border-border"
              >
                <h3 className="font-medium text-accent-foreground mb-1">
                  Update Profile
                </h3>
                <p className="text-sm text-muted-foreground">
                  Manage your account settings
                </p>
              </button>
            </div>
          </div>

          <div className="bg-card p-6 rounded-lg shadow-card border border-border">
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Recent Activity
            </h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3 pb-3 border-b border-border">
                <div className="h-2 w-2 rounded-full bg-secondary mt-2"></div>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    New announcement posted
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Community cleanup event - 2 hours ago
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 pb-3 border-b border-border">
                <div className="h-2 w-2 rounded-full bg-primary mt-2"></div>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Complaint status updated
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Road repair request marked as resolved - 1 day ago
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="h-2 w-2 rounded-full bg-secondary mt-2"></div>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Welcome to Smart City
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Account created successfully - 3 days ago
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
