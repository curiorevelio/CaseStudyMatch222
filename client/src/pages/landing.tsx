import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  GraduationCap,
  Users,
  Search,
  TrendingUp,
  ChevronRight,
  Network,
  UserX,
  Repeat,
} from "lucide-react";
import { Link } from "wouter";

interface ChallengeCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  iconBg: string;
}

function ChallengeCard({ icon, title, description, iconBg }: ChallengeCardProps) {
  return (
    <Card className="hover-lift h-full">
      <CardContent className="p-6 text-center h-full flex flex-col">
        <div className={`w-16 h-16 ${iconBg} rounded-full flex items-center justify-center mx-auto mb-4`}>
          {icon}
        </div>
        <h3 className="text-xl font-serif font-bold text-foreground mb-3">
          {title}
        </h3>
        <p className="text-muted-foreground leading-relaxed flex-grow">
          {description}
        </p>
      </CardContent>
    </Card>
  );
}

export default function Landing() {
  const challenges = [
    {
      icon: <UserX className="h-8 w-8 text-primary-foreground" />,
      title: "Limited Network Access",
      description: "Finding a case-study prep partner outside my network is hard. Most platforms don't connect you with relevant peers in your field.",
      iconBg: "bg-primary",
    },
    {
      icon: <Search className="h-8 w-8 text-secondary-foreground" />,
      title: "Mismatched Skill Levels",
      description: "Finding prep partners who are at a similar prep level is almost impossible. You either mentor beginners or feel intimidated by experts.",
      iconBg: "bg-secondary",
    },
    {
      icon: <Repeat className="h-8 w-8 text-primary-foreground" />,
      title: "Progress Plateau",
      description: "Practicing with the same people builds an echo chamber and my progress plateaus. You need diverse perspectives to truly improve.",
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
                  className="text-primary-foreground/80 text-sm font-medium"
                  data-testid="text-app-subtitle"
                >
                  ISB Case Study Partnership Platform
                </p>
              </div>
            </div>
            <Link href="/dashboard">
              <Button 
                variant="outline" 
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 border-primary-foreground"
                data-testid="button-dashboard"
              >
                Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 
            className="text-5xl md:text-6xl font-serif font-bold text-foreground mb-6"
            data-testid="text-hero-title"
          >
            Convert Your <span className="text-primary">Consulting Shortlist</span>
          </h2>
          <p 
            className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed"
            data-testid="text-hero-description"
          >
            Stop struggling alone. Connect with the perfect case-study prep partners who match your skill level and accelerate your McKinsey, BCG, and Bain preparation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/auth">
              <Button 
                size="lg" 
                className="text-lg px-8 py-6 bg-primary hover:bg-primary/90"
                data-testid="button-get-started"
              >
                Find Your Perfect Prep Partner
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <p className="text-sm text-muted-foreground">
              Join 500+ ISB students already practicing
            </p>
          </div>
        </div>
      </section>

      {/* Challenges Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 
              className="text-4xl font-serif font-bold text-foreground mb-4"
              data-testid="text-challenges-title"
            >
              The 3 Problems We Solve
            </h3>
            <p 
              className="text-lg text-muted-foreground max-w-2xl mx-auto"
              data-testid="text-challenges-subtitle"
            >
              Traditional case prep methods leave you frustrated and unprepared. Here's how we change that.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {challenges.map((challenge, index) => (
              <ChallengeCard
                key={index}
                icon={challenge.icon}
                title={challenge.title}
                description={challenge.description}
                iconBg={challenge.iconBg}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Solution Preview */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 
              className="text-4xl font-serif font-bold text-foreground mb-4"
              data-testid="text-solution-title"
            >
              Smart Partner Matching
            </h3>
            <p 
              className="text-lg text-muted-foreground max-w-2xl mx-auto"
              data-testid="text-solution-description"
            >
              Our intelligent algorithm connects you with case-study partners based on your prep level, target companies, and availability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            <Card className="hover-lift">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Network className="h-6 w-6 text-primary" />
                </div>
                <h4 className="text-lg font-bold text-foreground mb-2">
                  Skill-Based Matching
                </h4>
                <p className="text-muted-foreground text-sm">
                  Connect with partners at your exact prep level
                </p>
              </CardContent>
            </Card>

            <Card className="hover-lift">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-6 w-6 text-secondary" />
                </div>
                <h4 className="text-lg font-bold text-foreground mb-2">
                  Progress Tracking
                </h4>
                <p className="text-muted-foreground text-sm">
                  Monitor improvement with detailed analytics
                </p>
              </CardContent>
            </Card>

            <Card className="hover-lift">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h4 className="text-lg font-bold text-foreground mb-2">
                  Diverse Network
                </h4>
                <p className="text-muted-foreground text-sm">
                  Practice with different perspectives and styles
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 
            className="text-4xl font-serif font-bold mb-6"
            data-testid="text-cta-title"
          >
            Ready to Convert Your Shortlist?
          </h3>
          <p 
            className="text-xl mb-8 opacity-90"
            data-testid="text-cta-description"
          >
            Join hundreds of ISB students who've already found their perfect case-study partners and landed offers at top consulting firms.
          </p>
          <Link href="/auth">
            <Button 
              size="lg" 
              variant="outline"
              className="text-lg px-8 py-6 bg-primary-foreground text-primary hover:bg-primary-foreground/90 border-primary-foreground"
              data-testid="button-cta-main"
            >
              Find Your Best Case-Study Partners Now
              <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <p className="mt-4 text-sm opacity-75">
            No commitment required • Match in under 2 minutes
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-background border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p 
            className="text-muted-foreground text-sm"
            data-testid="text-footer"
          >
            Built for ISB students preparing for McKinsey, BCG & Bain placements
          </p>
        </div>
      </footer>
    </div>
  );
}