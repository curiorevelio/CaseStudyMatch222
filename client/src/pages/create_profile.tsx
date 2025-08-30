import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GraduationCap, User } from "lucide-react";
import { Link } from "wouter";

export default function CreateProfile() {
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
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <User className="h-8 w-8 text-primary" />
          </div>
          <h2 
            className="text-4xl font-serif font-bold text-foreground mb-4"
            data-testid="text-welcome-title"
          >
            Welcome to MBB Prep Hub!
          </h2>
          <p 
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
            data-testid="text-welcome-description"
          >
            Your account has been successfully created. Let's set up your profile to find the perfect case study prep partners.
          </p>
        </div>

        <Card className="max-w-2xl mx-auto">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-serif font-bold">
              Complete Your Profile
            </CardTitle>
            <p className="text-muted-foreground">
              This information will help us match you with the right prep partners
            </p>
          </CardHeader>
          <CardContent className="text-center py-12">
            <div className="space-y-6">
              <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto">
                <User className="h-12 w-12 text-muted-foreground" />
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  Profile Setup Coming Soon
                </h3>
                <p className="text-muted-foreground mb-6">
                  We're currently building the profile setup experience. 
                  You'll be able to add your industry background, experience level, 
                  and preferences here.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/dashboard">
                  <Button 
                    className="w-full sm:w-auto"
                    data-testid="button-go-to-dashboard"
                  >
                    Go to Dashboard
                  </Button>
                </Link>
                <Button 
                  variant="outline" 
                  className="w-full sm:w-auto"
                  disabled
                  data-testid="button-setup-profile"
                >
                  Set Up Profile (Coming Soon)
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="text-center mt-8">
          <p className="text-sm text-muted-foreground">
            You can always complete your profile later from the dashboard
          </p>
        </div>
      </main>
    </div>
  );
}