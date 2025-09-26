import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

function FacultyProfile() {
  const [profile, setProfile] = useState({
    name: "",
    designation: "",
    institution: "",
    researchAreas: "",
    publications: "",
  });

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Profile saved ✅\n" + JSON.stringify(profile, null, 2));
  };

  return (
    <Card className="max-w-2xl mx-auto shadow-lg">
      <CardHeader>
        <CardTitle>Faculty Profile</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            name="name"
            placeholder="Full Name"
            value={profile.name}
            onChange={handleChange}
          />
          <Input
            name="designation"
            placeholder="Designation (e.g., Professor)"
            value={profile.designation}
            onChange={handleChange}
          />
          <Input
            name="institution"
            placeholder="Institution"
            value={profile.institution}
            onChange={handleChange}
          />
          <Textarea
            name="researchAreas"
            placeholder="Research Areas"
            value={profile.researchAreas}
            onChange={handleChange}
          />
          <Textarea
            name="publications"
            placeholder="Key Publications / Patents"
            value={profile.publications}
            onChange={handleChange}
          />
          <Button type="submit">Save Profile</Button>
        </form>
      </CardContent>
    </Card>
  );
}

export default FacultyProfile;
