import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  GraduationCap,
  Users,
  TrendingUp,
  Trophy,
  Search,
  Calendar,
  BarChart3,
  ChevronDown,
  User,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";
import UserProfileCard from "@/components/UserProfileCard";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";

interface CollapsibleSectionProps {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  iconBg: string;
  isExpanded: boolean;
  onToggle: () => void;
}

function CollapsibleSection({
  id,
  title,
  description,
  icon,
  iconBg,
  isExpanded,
  onToggle,
}: CollapsibleSectionProps) {
  return (
    <Card className="hover-lift">
      <Button
        variant="ghost"
        className="w-full h-auto p-6 text-left justify-start hover:bg-transparent"
        onClick={onToggle}
        data-testid={`button-toggle-${id}`}
        aria-expanded={isExpanded}
        aria-controls={`${id}-content`}
      >
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center space-x-4">
            <div
              className={cn(
                "w-12 h-12 rounded-lg flex items-center justify-center",
                iconBg,
              )}
            >
              {icon}
            </div>
            <div>
              <h3 className="text-xl font-serif font-bold text-foreground">
                {title}
              </h3>
              <p className="text-muted-foreground mt-1">{description}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="secondary" className="hidden sm:inline-flex">
              Coming Soon
            </Badge>
            <ChevronDown
              className={cn(
                "h-5 w-5 text-muted-foreground transition-transform duration-300",
                isExpanded && "rotate-180",
              )}
            />
          </div>
        </div>
      </Button>

      <div
        id={`${id}-content`}
        className={cn(
          "overflow-hidden transition-all duration-300 ease-out",
          isExpanded ? "max-h-96" : "max-h-0",
        )}
      >
        <div className="px-6 pb-6 border-t border-border pt-6">
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Settings className="h-8 w-8 text-muted-foreground" />
            </div>
            <h4 className="text-lg font-medium text-foreground mb-2">
              Section Content Coming Soon
            </h4>
            <p className="text-muted-foreground">
              This section will contain functionality to help you{" "}
              {title.toLowerCase()}.
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [expandedSections, setExpandedSections] = useState<
    Record<string, boolean>
  >({
    section2: false,
    section3: false,
  });

  const toggleSection = (sectionId: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }));
  };

  // User data state
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoadingUser, setIsLoadingUser] = useState(true);

  // Fetch current authenticated user data
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        // Fetch current authenticated user
        const userResponse = await fetch("/api/auth/me");
        if (userResponse.ok) {
          const userData = await userResponse.json();
          setCurrentUser(userData);
        } else if (userResponse.status === 401) {
          // Not authenticated, redirect to auth page
          setLocation("/auth");
          return;
        }
      } catch (error) {
        console.error("Failed to fetch user data:", error);
        toast({
          title: "Error",
          description: "Failed to load user data",
          variant: "destructive",
        });
      } finally {
        setIsLoadingUser(false);
      }
    };

    fetchUserData();
  }, [setLocation, toast]);

  const handleLogout = async () => {
    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
      });

      if (response.ok) {
        toast({
          title: "Logged out",
          description: "You have been logged out successfully",
        });
        setLocation("/auth");
      } else {
        throw new Error("Logout failed");
      }
    } catch (error) {
      console.error("Logout error:", error);
      toast({
        title: "Error",
        description: "Failed to log out",
        variant: "destructive",
      });
    }
  };

  const handleSaveProfile = async (
    updatedUser: Partial<typeof currentUser>,
  ) => {
    if (!currentUser) return;

    try {
      const response = await fetch(`/api/users/${currentUser.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedUser),
      });

      if (response.ok) {
        const savedUser = await response.json();
        setCurrentUser(savedUser);
        console.log("User profile saved successfully");
      } else {
        console.error("Failed to save user profile");
      }
    } catch (error) {
      console.error("Error saving user profile:", error);
    }
  };

  const sections = [
    {
      id: "section2",
      title: "Matched Partners & Sessions",
      description: "See your matched partners and session schedule & histry",
      icon: <Calendar className="h-6 w-6 text-secondary-foreground" />,
      iconBg: "bg-secondary",
    },
    {
      id: "section3",
      title: "Your Progress",
      description: "Monitor your case prep progress",
      icon: <BarChart3 className="h-6 w-6 text-primary-foreground" />,
      iconBg: "bg-primary",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <header className="bg-primary shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-primary-foreground rounded-lg flex items-center justify-center">
                <GraduationCap className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h1
                  className="text-3xl font-serif font-bold text-primary-foreground"
                  data-testid="text-app-title"
                >
                  MBB Prep Hub
                </h1>
                <p
                  className="text-white text-sm font-medium"
                  data-testid="text-app-subtitle"
                >
                  ISB Case Study Partnership Platform
                </p>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <div className="text-primary-foreground/90 text-sm">
                <span className="font-medium">Welcome back,</span>
                <span className="font-bold ml-1" data-testid="text-username">
                  {currentUser?.fullName || 'Student'}
                </span>
              </div>
              <div className="w-8 h-8 bg-primary-foreground rounded-full flex items-center justify-center">
                <User className="h-4 w-4 text-primary" />
              </div>
              <Button
                variant="outline"
                size="sm"
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 border-primary-foreground"
                onClick={handleLogout}
                data-testid="button-logout"
              >
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard Overview */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h2
              className="text-4xl font-serif font-bold text-foreground mb-4"
              data-testid="text-main-heading"
            >
              Your Case Study Journey
            </h2>
            <p
              className="text-muted-foreground text-lg max-w-2xl mx-auto"
              data-testid="text-main-description"
            >
              Connect with fellow ISB students to practice and improve your case
              study prep for McKinsey, BCG, and Bain placements.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card
              className="text-center hover-lift"
              data-testid="card-active-groups"
            >
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3
                  className="text-2xl font-bold text-foreground mb-2"
                  data-testid="text-stat-groups"
                >
                  12 Days
                </h3>
                <p className="text-muted-foreground font-medium">
                  Longest Streak
                </p>
              </CardContent>
            </Card>

            <Card
              className="text-center hover-lift"
              data-testid="card-cases-completed"
            >
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-accent/50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-6 w-6 text-secondary" />
                </div>
                <h3
                  className="text-2xl font-bold text-foreground mb-2"
                  data-testid="text-stat-cases"
                >
                  47
                </h3>
                <p className="text-muted-foreground font-medium">
                  Cases Completed
                </p>
              </CardContent>
            </Card>

            <Card
              className="text-center hover-lift"
              data-testid="card-success-rate"
            >
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Trophy className="h-6 w-6 text-primary" />
                </div>
                <h3
                  className="text-2xl font-bold text-foreground mb-2"
                  data-testid="text-stat-success"
                >
                  85%
                </h3>
                <p className="text-muted-foreground font-medium">
                  Success Rate
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* User Profile Card */}
        <div className="mb-8">
          {isLoadingUser ? (
            <Card className="hover-lift">
              <CardContent className="p-6">
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                    <User className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <p className="text-muted-foreground">Loading profile...</p>
                </div>
              </CardContent>
            </Card>
          ) : currentUser ? (
            <UserProfileCard user={currentUser} onSave={handleSaveProfile} />
          ) : (
            <Card className="hover-lift">
              <CardContent className="p-6">
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                    <User className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <p className="text-muted-foreground">
                    Failed to load profile
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Collapsible Sections */}
        <div className="space-y-6">
          {sections.map((section) => (
            <CollapsibleSection
              key={section.id}
              id={section.id}
              title={section.title}
              description={section.description}
              icon={section.icon}
              iconBg={section.iconBg}
              isExpanded={expandedSections[section.id]}
              onToggle={() => toggleSection(section.id)}
            />
          ))}
        </div>

        {/* Footer Info */}
        <div className="mt-12 text-center">
          <p
            className="text-muted-foreground text-sm"
            data-testid="text-footer"
          >
            Built for ISB students preparing for McKinsey, BCG & Bain placements
          </p>
        </div>
      </main>
    </div>
  );
}
