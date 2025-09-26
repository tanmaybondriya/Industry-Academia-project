import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

function InstitutionProfile() {
  const [profile, setProfile] = useState({
    name: "",
    type: "",
    departments: "",
    labs: "",
    accreditation: "",
  });

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Institution Profile saved ✅\n" + JSON.stringify(profile, null, 2));
  };

  return (
    <Card className="max-w-3xl mx-auto shadow-lg">
      <CardHeader>
        <CardTitle>Institution Profile</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            name="name"
            placeholder="Institution Name"
            value={profile.name}
            onChange={handleChange}
          />
          <Input
            name="type"
            placeholder="Institution Type (University, Engineering College, etc.)"
            value={profile.type}
            onChange={handleChange}
          />
          <Textarea
            name="departments"
            placeholder="Departments / Programs Offered"
            value={profile.departments}
            onChange={handleChange}
          />
          <Textarea
            name="labs"
            placeholder="Labs / Infrastructure Available"
            value={profile.labs}
            onChange={handleChange}
          />
          <Textarea
            name="accreditation"
            placeholder="Accreditation Status (NBA/NAAC/NIRF details)"
            value={profile.accreditation}
            onChange={handleChange}
          />
          <Button type="submit">Save Institution Profile</Button>
        </form>
      </CardContent>
    </Card>
  );
}

export default InstitutionProfile;
