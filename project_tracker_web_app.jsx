import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const STATUS_OPTIONS = [
  "Waiting on Engineer",
  "Released",
  "Routing",
  "Nesting",
  "Fabricating",
  "Done",
];

export default function ProjectTracker() {
  const [projects, setProjects] = useState([]);
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [color, setColor] = useState("#3b82f6");
  const [status, setStatus] = useState(STATUS_OPTIONS[0]);

  const addProject = () => {
    if (!name || !date) return;
    setProjects([
      ...projects,
      { id: Date.now(), name, date, color, status },
    ]);
    setName("");
    setDate("");
    setColor("#3b82f6");
    setStatus(STATUS_OPTIONS[0]);
  };

  const removeProject = (id) => {
    setProjects(projects.filter((p) => p.id !== id));
  };

  const updateStatus = (id, newStatus) => {
    setProjects(
      projects.map((p) =>
        p.id === id ? { ...p, status: newStatus } : p
      )
    );
  };

  const daysLeft = (date) => {
    const diff = new Date(date) - new Date();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  };

  const sortedProjects = [...projects].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Project Tracker</h1>

      {/* Add Project */}
      <Card className="mb-6">
        <CardContent className="p-4 grid grid-cols-1 md:grid-cols-6 gap-3">
          <Input
            placeholder="Project name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          <Input
            type="text"
            placeholder="#HEX"
            value={color}
            onChange={(e) => setColor(e.target.value)}
          />
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {STATUS_OPTIONS.map((s) => (
                <SelectItem key={s} value={s}>{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button className="md:col-span-2" onClick={addProject}>Add Project</Button>
        </CardContent>
      </Card>

      {/* Project Table */}
      <div className="grid gap-4">
        {sortedProjects.map((project) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card style={{ borderLeft: `8px solid ${project.color}` }}>
              <CardContent className="p-4 grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
                <div className="md:col-span-2">
                  <h2 className="font-semibold text-lg">{project.name}</h2>
                  <p className="text-sm text-gray-500">
                    {daysLeft(project.date)} days remaining
                  </p>
                </div>

                <Select
                  value={project.status}
                  onValueChange={(value) => updateStatus(project.id, value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {STATUS_OPTIONS.map((s) => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <div className="text-sm font-mono">{project.color}</div>

                <Button
                  variant="destructive"
                  onClick={() => removeProject(project.id)}
                >
                  Remove
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
