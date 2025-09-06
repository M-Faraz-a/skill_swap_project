import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Calendar, Users, FileText, MessageSquare, CheckCircle, Clock, Zap } from "lucide-react"
import Link from "next/link"

const activeProjects = [
  {
    id: 1,
    title: "E-commerce Website Design",
    description: "Creating a modern e-commerce platform with React and UI/UX design",
    partner: { name: "Sarah Chen", avatar: "SC" },
    skills: ["React Development", "UI/UX Design"],
    progress: 65,
    status: "In Progress",
    dueDate: "2025-02-15",
    tasks: { completed: 8, total: 12 },
    lastActivity: "2 hours ago",
  },
  {
    id: 2,
    title: "Photography Portfolio Website",
    description: "Building a portfolio website in exchange for photography lessons",
    partner: { name: "Alex Rodriguez", avatar: "AR" },
    skills: ["Web Development", "Photography"],
    progress: 40,
    status: "In Progress",
    dueDate: "2025-02-20",
    tasks: { completed: 5, total: 10 },
    lastActivity: "1 day ago",
  },
  {
    id: 3,
    title: "Spanish Learning App",
    description: "Developing a language learning app with native Spanish speaker",
    partner: { name: "Maria Santos", avatar: "MS" },
    skills: ["Python Programming", "Spanish Tutoring"],
    progress: 25,
    status: "Planning",
    dueDate: "2025-03-01",
    tasks: { completed: 3, total: 15 },
    lastActivity: "3 hours ago",
  },
]

const completedProjects = [
  {
    id: 4,
    title: "Data Visualization Dashboard",
    description: "Created interactive charts and learned advanced Python",
    partner: { name: "David Kim", avatar: "DK" },
    skills: ["Data Science", "Frontend Development"],
    completedDate: "2025-01-10",
    rating: 5,
    feedback: "Excellent collaboration and great learning experience!",
  },
  {
    id: 5,
    title: "Logo Design & Branding",
    description: "Designed brand identity in exchange for marketing consultation",
    partner: { name: "Emma Wilson", avatar: "EW" },
    skills: ["Graphic Design", "Digital Marketing"],
    completedDate: "2024-12-20",
    rating: 4.8,
    feedback: "Creative designs and valuable marketing insights.",
  },
]

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <Zap className="h-5 w-5 text-primary-foreground" />
              </div>
              <h1 className="text-xl font-bold text-foreground">SkillSwap</h1>
            </Link>
            <div className="flex items-center gap-4">
              <Button variant="ghost" asChild>
                <Link href="/discover">Discover</Link>
              </Button>
              <Button variant="ghost" asChild>
                <Link href="/profile">Profile</Link>
              </Button>
              <Avatar className="h-8 w-8">
                <AvatarImage src="/placeholder.svg?height=32&width=32" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">My Projects</h1>
            <p className="text-lg text-muted-foreground">Collaborate on skill exchanges and track your progress</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Project
          </Button>
        </div>

        {/* Project Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">3</p>
                  <p className="text-sm text-muted-foreground">Active Projects</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">2</p>
                  <p className="text-sm text-muted-foreground">Completed</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">5</p>
                  <p className="text-sm text-muted-foreground">Collaborators</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Clock className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">43%</p>
                  <p className="text-sm text-muted-foreground">Avg Progress</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Projects Tabs */}
        <Tabs defaultValue="active" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="active">Active Projects</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
            <TabsTrigger value="templates">Project Templates</TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {activeProjects.map((project) => (
                <Card key={project.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg mb-2">{project.title}</CardTitle>
                        <CardDescription className="mb-3">{project.description}</CardDescription>
                        <div className="flex flex-wrap gap-2 mb-3">
                          {project.skills.map((skill) => (
                            <Badge key={skill} variant="secondary">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <Badge
                        variant={project.status === "In Progress" ? "default" : "outline"}
                        className={project.status === "In Progress" ? "bg-primary text-primary-foreground" : ""}
                      >
                        {project.status}
                      </Badge>
                    </div>
                  </CardHeader>

                  <CardContent>
                    {/* Partner Info */}
                    <div className="flex items-center gap-3 mb-4">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src="/placeholder.svg?height=32&width=32" />
                        <AvatarFallback>{project.partner.avatar}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground">{project.partner.name}</p>
                        <p className="text-xs text-muted-foreground">Collaboration Partner</p>
                      </div>
                      <Button variant="ghost" size="sm">
                        <MessageSquare className="h-4 w-4" />
                      </Button>
                    </div>

                    {/* Progress */}
                    <div className="mb-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-foreground">Progress</span>
                        <span className="text-sm text-muted-foreground">{project.progress}%</span>
                      </div>
                      <Progress value={project.progress} className="h-2" />
                    </div>

                    {/* Project Stats */}
                    <div className="grid grid-cols-3 gap-4 mb-4 text-center">
                      <div>
                        <p className="text-lg font-bold text-foreground">
                          {project.tasks.completed}/{project.tasks.total}
                        </p>
                        <p className="text-xs text-muted-foreground">Tasks</p>
                      </div>
                      <div>
                        <p className="text-lg font-bold text-foreground">{project.dueDate.split("-")[2]}</p>
                        <p className="text-xs text-muted-foreground">Days Left</p>
                      </div>
                      <div>
                        <p className="text-lg font-bold text-foreground">{project.lastActivity.split(" ")[0]}</p>
                        <p className="text-xs text-muted-foreground">Last Activity</p>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <Button className="flex-1" asChild>
                        <Link href={`/projects/${project.id}`}>Open Project</Link>
                      </Button>
                      <Button variant="outline" size="sm">
                        <Calendar className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="completed" className="space-y-6">
            <div className="space-y-4">
              {completedProjects.map((project) => (
                <Card key={project.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold text-foreground">{project.title}</h3>
                          <Badge className="bg-accent text-accent-foreground">Completed</Badge>
                        </div>
                        <p className="text-muted-foreground mb-3">{project.description}</p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {project.skills.map((skill) => (
                            <Badge key={skill} variant="outline">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2">
                            <Avatar className="h-6 w-6">
                              <AvatarImage src="/placeholder.svg?height=24&width=24" />
                              <AvatarFallback className="text-xs">{project.partner.avatar}</AvatarFallback>
                            </Avatar>
                            <span className="text-sm text-muted-foreground">{project.partner.name}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <div className="flex">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <CheckCircle
                                  key={star}
                                  className={`h-4 w-4 ${
                                    star <= project.rating ? "text-accent fill-accent" : "text-muted-foreground"
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-sm text-muted-foreground">{project.rating}</span>
                          </div>
                          <span className="text-sm text-muted-foreground">Completed {project.completedDate}</span>
                        </div>
                      </div>
                      <Button variant="outline">View Details</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="templates" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  name: "Web Development Exchange",
                  description: "Template for trading web development skills",
                  skills: ["Frontend", "Backend", "Full-stack"],
                  duration: "4-6 weeks",
                },
                {
                  name: "Design & Development",
                  description: "Perfect for UI/UX and coding skill swaps",
                  skills: ["Design", "Development", "Prototyping"],
                  duration: "3-5 weeks",
                },
                {
                  name: "Language Learning",
                  description: "Structured template for language exchanges",
                  skills: ["Languages", "Cultural Exchange", "Conversation"],
                  duration: "6-8 weeks",
                },
                {
                  name: "Creative Arts",
                  description: "For photography, music, and creative skills",
                  skills: ["Photography", "Music", "Art"],
                  duration: "4-6 weeks",
                },
                {
                  name: "Business Skills",
                  description: "Marketing, entrepreneurship, and business",
                  skills: ["Marketing", "Business", "Strategy"],
                  duration: "3-4 weeks",
                },
                {
                  name: "Data & Analytics",
                  description: "Data science and analysis skill exchanges",
                  skills: ["Data Science", "Analytics", "Visualization"],
                  duration: "5-7 weeks",
                },
              ].map((template) => (
                <Card key={template.name} className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardHeader>
                    <CardTitle className="text-lg">{template.name}</CardTitle>
                    <CardDescription>{template.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {template.skills.map((skill) => (
                        <Badge key={skill} variant="outline">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">{template.duration}</span>
                      <Button size="sm">Use Template</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
