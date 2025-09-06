import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import {
  MessageSquare,
  FileText,
  Settings,
  Upload,
  Download,
  CheckCircle,
  Clock,
  Plus,
  Zap,
  ArrowLeft,
} from "lucide-react"
import Link from "next/link"

const projectData = {
  id: 1,
  title: "E-commerce Website Design",
  description: "Creating a modern e-commerce platform with React and UI/UX design",
  partner: { name: "Sarah Chen", avatar: "SC", university: "Stanford University" },
  skills: ["React Development", "UI/UX Design"],
  progress: 65,
  status: "In Progress",
  dueDate: "2025-02-15",
  createdDate: "2025-01-05",
}

const tasks = [
  { id: 1, title: "Set up project repository", completed: true, assignee: "John Doe", dueDate: "2025-01-07" },
  { id: 2, title: "Create wireframes and mockups", completed: true, assignee: "Sarah Chen", dueDate: "2025-01-10" },
  { id: 3, title: "Design system and components", completed: true, assignee: "Sarah Chen", dueDate: "2025-01-15" },
  { id: 4, title: "Implement homepage layout", completed: true, assignee: "John Doe", dueDate: "2025-01-18" },
  { id: 5, title: "Product catalog functionality", completed: false, assignee: "John Doe", dueDate: "2025-01-25" },
  { id: 6, title: "Shopping cart implementation", completed: false, assignee: "John Doe", dueDate: "2025-02-01" },
  { id: 7, title: "User authentication system", completed: false, assignee: "John Doe", dueDate: "2025-02-05" },
  { id: 8, title: "Payment integration design", completed: false, assignee: "Sarah Chen", dueDate: "2025-02-08" },
]

const messages = [
  {
    id: 1,
    sender: "Sarah Chen",
    avatar: "SC",
    message: "Great progress on the homepage! The responsive design looks perfect.",
    timestamp: "2 hours ago",
    isOwn: false,
  },
  {
    id: 2,
    sender: "You",
    avatar: "JD",
    message: "Thanks! I'm working on the product catalog next. Could you review the wireframes?",
    timestamp: "1 hour ago",
    isOwn: true,
  },
  {
    id: 3,
    sender: "Sarah Chen",
    avatar: "SC",
    message: "I'll take a look and provide feedback by tomorrow.",
    timestamp: "45 minutes ago",
    isOwn: false,
  },
]

const files = [
  { name: "Project Wireframes.fig", size: "2.4 MB", type: "Figma", uploadedBy: "Sarah Chen", date: "Jan 10" },
  { name: "Component Library.sketch", size: "1.8 MB", type: "Sketch", uploadedBy: "Sarah Chen", date: "Jan 12" },
  { name: "Homepage Code.zip", size: "856 KB", type: "Archive", uploadedBy: "John Doe", date: "Jan 18" },
  { name: "Style Guide.pdf", size: "1.2 MB", type: "PDF", uploadedBy: "Sarah Chen", date: "Jan 15" },
]

export default function ProjectDetailPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/projects" className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
                <ArrowLeft className="h-4 w-4" />
                Back to Projects
              </Link>
              <div className="h-6 w-px bg-border"></div>
              <Link href="/" className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                  <Zap className="h-5 w-5 text-primary-foreground" />
                </div>
                <h1 className="text-xl font-bold text-foreground">SkillSwap</h1>
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost">
                <Settings className="h-4 w-4 mr-2" />
                Settings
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
        {/* Project Header */}
        <div className="mb-8">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">{projectData.title}</h1>
              <p className="text-lg text-muted-foreground mb-4">{projectData.description}</p>
              <div className="flex flex-wrap gap-2">
                {projectData.skills.map((skill) => (
                  <Badge key={skill} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
            <Badge
              variant={projectData.status === "In Progress" ? "default" : "outline"}
              className={projectData.status === "In Progress" ? "bg-primary text-primary-foreground" : ""}
            >
              {projectData.status}
            </Badge>
          </div>

          {/* Project Stats */}
          <div className="grid md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src="/placeholder.svg?height=40&width=40" />
                    <AvatarFallback>{projectData.partner.avatar}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-foreground">{projectData.partner.name}</p>
                    <p className="text-sm text-muted-foreground">Collaboration Partner</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-foreground">{projectData.progress}%</p>
                  <p className="text-sm text-muted-foreground">Progress</p>
                  <Progress value={projectData.progress} className="h-2 mt-2" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-foreground">
                    {tasks.filter((t) => t.completed).length}/{tasks.length}
                  </p>
                  <p className="text-sm text-muted-foreground">Tasks Complete</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-foreground">12</p>
                  <p className="text-sm text-muted-foreground">Days Remaining</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Project Workspace */}
        <Tabs defaultValue="tasks" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="tasks">Tasks</TabsTrigger>
            <TabsTrigger value="chat">Messages</TabsTrigger>
            <TabsTrigger value="files">Files</TabsTrigger>
            <TabsTrigger value="timeline">Timeline</TabsTrigger>
          </TabsList>

          <TabsContent value="tasks" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-foreground">Project Tasks</h2>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Task
              </Button>
            </div>

            <div className="space-y-3">
              {tasks.map((task) => (
                <Card key={task.id} className={task.completed ? "opacity-75" : ""}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <Checkbox checked={task.completed} />
                      <div className="flex-1">
                        <h3
                          className={`font-medium ${task.completed ? "line-through text-muted-foreground" : "text-foreground"}`}
                        >
                          {task.title}
                        </h3>
                        <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                          <span>Assigned to: {task.assignee}</span>
                          <span>Due: {task.dueDate}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {task.completed ? (
                          <CheckCircle className="h-5 w-5 text-accent" />
                        ) : (
                          <Clock className="h-5 w-5 text-muted-foreground" />
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="chat" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5" />
                  Project Chat
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 mb-4 max-h-96 overflow-y-auto">
                  {messages.map((message) => (
                    <div key={message.id} className={`flex gap-3 ${message.isOwn ? "flex-row-reverse" : ""}`}>
                      <Avatar className="h-8 w-8">
                        <AvatarImage src="/placeholder.svg?height=32&width=32" />
                        <AvatarFallback>{message.avatar}</AvatarFallback>
                      </Avatar>
                      <div className={`flex-1 ${message.isOwn ? "text-right" : ""}`}>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-medium text-foreground">{message.sender}</span>
                          <span className="text-xs text-muted-foreground">{message.timestamp}</span>
                        </div>
                        <div
                          className={`inline-block p-3 rounded-lg max-w-xs ${
                            message.isOwn ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {message.message}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Textarea placeholder="Type your message..." className="flex-1" />
                  <Button>Send</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="files" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-foreground">Project Files</h2>
              <Button>
                <Upload className="h-4 w-4 mr-2" />
                Upload File
              </Button>
            </div>

            <div className="space-y-3">
              {files.map((file, index) => (
                <Card key={index}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <FileText className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-medium text-foreground">{file.name}</h3>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>{file.size}</span>
                            <span>Uploaded by {file.uploadedBy}</span>
                            <span>{file.date}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          View
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="timeline" className="space-y-6">
            <h2 className="text-xl font-semibold text-foreground">Project Timeline</h2>
            <div className="space-y-4">
              {[
                { date: "Jan 5", event: "Project created", type: "start" },
                { date: "Jan 7", event: "Repository set up", type: "task" },
                { date: "Jan 10", event: "Wireframes completed", type: "milestone" },
                { date: "Jan 15", event: "Design system finalized", type: "milestone" },
                { date: "Jan 18", event: "Homepage implemented", type: "task" },
                { date: "Jan 25", event: "Product catalog (in progress)", type: "current" },
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div
                    className={`h-3 w-3 rounded-full ${
                      item.type === "current"
                        ? "bg-primary"
                        : item.type === "milestone"
                          ? "bg-accent"
                          : "bg-muted-foreground"
                    }`}
                  ></div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{item.event}</p>
                    <p className="text-sm text-muted-foreground">{item.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
