import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Edit, Save, X, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface UserProfileData {
  id: string;
  fullName: string;
  roles: string | null;
  coreIndustry: string | null;
  yearsOfExperience: number | null;
  currentGpaAtIsb: string | null;
  feedbackScore: string | null;
}

interface UserProfileCardProps {
  user: UserProfileData;
  onSave: (updatedUser: Partial<UserProfileData>) => Promise<void>;
}

export default function UserProfileCard({ user, onSave }: UserProfileCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedData, setEditedData] = useState({
    roles: user.roles || "",
    coreIndustry: user.coreIndustry || "",
    yearsOfExperience: user.yearsOfExperience?.toString() || "0",
    currentGpaAtIsb: user.currentGpaAtIsb || "",
    feedbackScore: user.feedbackScore || "",
  });
  const [isSaving, setIsSaving] = useState(false);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditedData({
      roles: user.roles || "",
      coreIndustry: user.coreIndustry || "",
      yearsOfExperience: user.yearsOfExperience?.toString() || "0",
      currentGpaAtIsb: user.currentGpaAtIsb || "",
      feedbackScore: user.feedbackScore || "",
    });
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const updatedUser = {
        roles: editedData.roles,
        coreIndustry: editedData.coreIndustry,
        yearsOfExperience: parseInt(editedData.yearsOfExperience, 10),
        currentGpaAtIsb: editedData.currentGpaAtIsb,
        feedbackScore: editedData.feedbackScore || null,
      };
      await onSave(updatedUser);
      setIsEditing(false);
    } catch (error) {
      console.error("Failed to save user data:", error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setEditedData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <Card className="w-full max-w-2xl hover-lift">
      <CardHeader className="relative pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <User className="h-6 w-6 text-primary" />
            </div>
            <div>
              <CardTitle className="text-2xl font-serif font-bold text-foreground">
                User Profile
              </CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                Manage your profile information
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            {!isEditing ? (
              <Button
                variant="outline"
                size="sm"
                onClick={handleEdit}
                className="h-8 px-3"
              >
                <Edit className="h-4 w-4 mr-1" />
                Edit
              </Button>
            ) : (
              <div className="flex items-center space-x-1">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCancel}
                  className="h-8 px-3"
                  disabled={isSaving}
                >
                  <X className="h-4 w-4 mr-1" />
                  Cancel
                </Button>
                <Button
                  size="sm"
                  onClick={handleSave}
                  className="h-8 px-3"
                  disabled={isSaving}
                >
                  <Save className="h-4 w-4 mr-1" />
                  {isSaving ? "Saving..." : "Save"}
                </Button>
              </div>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Full Name - Not Editable */}
        <div className="space-y-2">
          <Label className="text-sm font-medium text-foreground">
            Full Name
          </Label>
          <div className="flex items-center space-x-2">
            <div className="px-3 py-2 bg-muted/50 rounded-md border text-foreground font-medium flex-1">
              {user.fullName}
            </div>
            <Badge variant="secondary" className="text-xs">
              Read Only
            </Badge>
          </div>
        </div>

        {/* Past Experience Section */}
        <div className="space-y-4 pt-2 border-t border-border">
          <h3 className="text-lg font-serif font-semibold text-foreground">
            Past Experience
          </h3>

          {/* Roles */}
          <div className="space-y-2">
            <Label className="text-sm font-medium text-foreground">Roles</Label>
            {isEditing ? (
              <Input
                value={editedData.roles}
                onChange={(e) => handleInputChange("roles", e.target.value)}
                placeholder="Enter your roles"
                className="w-full"
              />
            ) : (
              <div className="px-3 py-2 bg-background rounded-md border text-foreground">
                {user.roles || "Not specified"}
              </div>
            )}
          </div>

          {/* Core Industry */}
          <div className="space-y-2">
            <Label className="text-sm font-medium text-foreground">
              Core Industry
            </Label>
            {isEditing ? (
              <Input
                value={editedData.coreIndustry}
                onChange={(e) =>
                  handleInputChange("coreIndustry", e.target.value)
                }
                placeholder="Enter your core industry"
                className="w-full"
              />
            ) : (
              <div className="px-3 py-2 bg-background rounded-md border text-foreground">
                {user.coreIndustry || "Not specified"}
              </div>
            )}
          </div>

          {/* Years of Experience */}
          <div className="space-y-2">
            <Label className="text-sm font-medium text-foreground">
              Years of Experience
            </Label>
            {isEditing ? (
              <Input
                type="number"
                value={editedData.yearsOfExperience}
                onChange={(e) =>
                  handleInputChange("yearsOfExperience", e.target.value)
                }
                placeholder="Enter years of experience"
                min="0"
                max="50"
                className="w-full"
              />
            ) : (
              <div className="px-3 py-2 bg-background rounded-md border text-foreground">
                {user.yearsOfExperience?.toString() || "Not specified"}
              </div>
            )}
          </div>
        </div>

        {/* Academic & Performance Section */}
        <div className="space-y-4 pt-2 border-t border-border">
          <h3 className="text-lg font-serif font-semibold text-foreground">
            Academic & Performance
          </h3>

          {/* Current GPA at ISB */}
          <div className="space-y-2">
            <Label className="text-sm font-medium text-foreground">
              Current GPA at ISB
            </Label>
            {isEditing ? (
              <Input
                type="number"
                value={editedData.currentGpaAtIsb}
                onChange={(e) =>
                  handleInputChange("currentGpaAtIsb", e.target.value)
                }
                placeholder="Enter your current GPA"
                step="0.1"
                min="0"
                max="4.0"
                className="w-full"
              />
            ) : (
              <div className="px-3 py-2 bg-background rounded-md border text-foreground">
                {user.currentGpaAtIsb || "Not specified"}
              </div>
            )}
          </div>

          {/* Feedback Score */}
          <div className="space-y-2">
            <Label className="text-sm font-medium text-foreground">
              Feedback Score
            </Label>
            {isEditing ? (
              <Input
                type="number"
                value={editedData.feedbackScore}
                onChange={(e) =>
                  handleInputChange("feedbackScore", e.target.value)
                }
                placeholder="Enter feedback score (optional)"
                step="0.1"
                min="0"
                max="5.0"
                className="w-full"
              />
            ) : (
              <div className="px-3 py-2 bg-background rounded-md border text-foreground">
                {user.feedbackScore ? (
                  <div className="flex items-center space-x-2">
                    <span>{user.feedbackScore}</span>
                    <Badge
                      variant={
                        parseFloat(user.feedbackScore) >= 4.0
                          ? "default"
                          : parseFloat(user.feedbackScore) >= 3.0
                          ? "secondary"
                          : "outline"
                      }
                      className="text-xs"
                    >
                      {parseFloat(user.feedbackScore) >= 4.0
                        ? "Excellent"
                        : parseFloat(user.feedbackScore) >= 3.0
                        ? "Good"
                        : "Needs Improvement"}
                    </Badge>
                  </div>
                ) : (
                  <span className="text-muted-foreground italic">
                    No feedback score yet
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}