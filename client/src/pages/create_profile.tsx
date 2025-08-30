
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { GraduationCap, User } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const profileSchema = z.object({
  roles: z.string().min(1, "Please select your role"),
  coreIndustry: z.string().min(1, "Please select your core industry"),
  yearsOfExperience: z.string().min(1, "Please enter your years of experience"),
  currentGpaAtIsb: z.string().min(1, "Please enter your current GPA"),
});

type ProfileInput = z.infer<typeof profileSchema>;

export default function CreateProfile() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<ProfileInput>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      roles: "",
      coreIndustry: "",
      yearsOfExperience: "",
      currentGpaAtIsb: "",
    },
  });

  const profileMutation = useMutation({
    mutationFn: async (data: ProfileInput) => {
      // First get current user to get their ID
      const currentUserResponse = await apiRequest("GET", "/api/auth/me");
      const currentUser = await currentUserResponse.json();
      
      // Update user with profile data
      return apiRequest("PUT", `/api/users/${currentUser.id}`, {
        roles: data.roles,
        coreIndustry: data.coreIndustry,
        yearsOfExperience: parseInt(data.yearsOfExperience),
        currentGpaAtIsb: data.currentGpaAtIsb,
      });
    },
    onSuccess: () => {
      toast({
        title: "Profile created successfully!",
        description: "Welcome to MBB Prep Hub. Your profile is now complete.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/auth/me"] });
      setLocation("/dashboard");
    },
    onError: (error: any) => {
      toast({
        title: "Profile creation failed",
        description: error.message || "An error occurred while creating your profile",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ProfileInput) => {
    profileMutation.mutate(data);
  };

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
            Complete Your Profile
          </h2>
          <p 
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
            data-testid="text-welcome-description"
          >
            Let's set up your profile to find the perfect case study prep partners.
          </p>
        </div>

        <Card className="max-w-2xl mx-auto">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-serif font-bold">
              Profile Information
            </CardTitle>
            <p className="text-muted-foreground">
              This information will help us match you with the right prep partners
            </p>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="roles"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Current Role</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-role">
                            <SelectValue placeholder="Select your current role" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="student">Student</SelectItem>
                          <SelectItem value="consultant">Consultant</SelectItem>
                          <SelectItem value="analyst">Analyst</SelectItem>
                          <SelectItem value="manager">Manager</SelectItem>
                          <SelectItem value="senior_manager">Senior Manager</SelectItem>
                          <SelectItem value="director">Director</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="coreIndustry"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Core Industry</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-industry">
                            <SelectValue placeholder="Select your core industry" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="technology">Technology</SelectItem>
                          <SelectItem value="finance">Finance</SelectItem>
                          <SelectItem value="healthcare">Healthcare</SelectItem>
                          <SelectItem value="retail">Retail</SelectItem>
                          <SelectItem value="manufacturing">Manufacturing</SelectItem>
                          <SelectItem value="energy">Energy</SelectItem>
                          <SelectItem value="telecommunications">Telecommunications</SelectItem>
                          <SelectItem value="automotive">Automotive</SelectItem>
                          <SelectItem value="real_estate">Real Estate</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="yearsOfExperience"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Years of Experience</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-experience">
                            <SelectValue placeholder="Select your years of experience" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="0">0 years (Fresh Graduate)</SelectItem>
                          <SelectItem value="1">1 year</SelectItem>
                          <SelectItem value="2">2 years</SelectItem>
                          <SelectItem value="3">3 years</SelectItem>
                          <SelectItem value="4">4 years</SelectItem>
                          <SelectItem value="5">5 years</SelectItem>
                          <SelectItem value="6">6+ years</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="currentGpaAtIsb"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Current GPA at ISB</FormLabel>
                      <FormControl>
                        <Input
                          type="text"
                          placeholder="e.g., 3.8"
                          data-testid="input-gpa"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                      <p className="text-xs text-muted-foreground">
                        Enter your current GPA (optional for matching)
                      </p>
                    </FormItem>
                  )}
                />

                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
                  <Button
                    type="submit"
                    className="w-full sm:w-auto"
                    disabled={profileMutation.isPending}
                    data-testid="button-create-profile"
                  >
                    {profileMutation.isPending ? "Creating Profile..." : "Complete Profile"}
                  </Button>
                  <Link href="/dashboard">
                    <Button 
                      variant="outline" 
                      className="w-full sm:w-auto"
                      data-testid="button-skip-profile"
                    >
                      Skip for Now
                    </Button>
                  </Link>
                </div>
              </form>
            </Form>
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
