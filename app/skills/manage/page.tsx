import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Edit, Trash2, BookOpen, Users, TrendingUp, Zap, Target } from "lucide-react"
import Link from "next/link"

const mySkills = [
  {
    id: 1,
    name: "React Development",
    category: "Programming",
    level: "Expert",
    progress: 90,
    students: 12,
    rating: 4.9,
    description: "Modern React with hooks, context, and best practices",
  },
  {
    id: 2,
    name: "Python Programming",
    category: "Programming",
    level: "Advanced",
    progress: 80,
    students: 8,
    rating: 4.7,
    description: "Data structures, algorithms, and web development",
  },
  {
    id: 3,
    name: "Database Design",
    category: "Programming",
    level: "Intermediate",
    progress: 70,
    students: 5,
    rating: 4.5,
    description: "SQL, MongoDB, and database optimization",
  },
]

const learningGoals = [
  {
    id: 1,
    name: "UI/UX Design",
    category: "Design",
    priority: "High",
    progress: 30,
    mentor: "Sarah Chen",
    description: "Figma, user research, prototyping, design systems",
  },
  {
    id: 2,
    name: "Photography",
    category: "Creative",
    priority: "Medium",
    progress: 15,
    mentor: null,
    description: "Portrait photography, photo editing, composition",
  },
  {
    id: 3,
    name: "Digital Marketing",
    category: "Business",
    priority: "Low",
    progress: 5,
    mentor: null,
    description: "Social media strategy, content creation, analytics",
  },
]

export default function ManageSkillsPage() {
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
                <Link href="/skills">Browse Skills</Link>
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

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Manage Your Skills</h1>
          <p className="text-lg text-muted-foreground">Track your teaching skills and learning progress</p>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">3</p>
                  <p className="text-sm text-muted-foreground">Skills Teaching</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Target className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">3</p>
                  <p className="text-sm text-muted-foreground">Learning Goals</p>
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
                  <p className="text-2xl font-bold text-foreground">25</p>
                  <p className="text-sm text-muted-foreground">Total Students</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">4.7</p>
                  <p className="text-sm text-muted-foreground">Avg Rating</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Skills Management Tabs */}
        <Tabs defaultValue="teaching" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="teaching">Skills I Teach</TabsTrigger>
            <TabsTrigger value="learning">Skills I'm Learning</TabsTrigger>
          </TabsList>

          <TabsContent value="teaching" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-foreground">Your Teaching Skills</h2>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add New Skill
              </Button>
            </div>

            <div className="space-y-4">
              {mySkills.map((skill) => (
                <Card key={skill.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <h3 className="text-lg font-semibold text-foreground">{skill.name}</h3>
                          <Badge variant="secondary">{skill.category}</Badge>
                          <Badge variant="outline">{skill.level}</Badge>
                        </div>

                        <p className="text-muted-foreground mb-4">{skill.description}</p>

                        <div className="grid md:grid-cols-3 gap-4 mb-4">
                          <div>
                            <p className="text-sm text-muted-foreground mb-1">Skill Level</p>
                            <Progress value={skill.progress} className="h-2" />
                            <p className="text-xs text-muted-foreground mt-1">{skill.progress}% mastery</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground mb-1">Students Taught</p>
                            <p className="text-2xl font-bold text-foreground">{skill.students}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground mb-1">Average Rating</p>
                            <p className="text-2xl font-bold text-foreground">{skill.rating}</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-2 ml-4">
                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="learning" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-foreground">Your Learning Goals</h2>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Learning Goal
              </Button>
            </div>

            <div className="space-y-4">
              {learningGoals.map((goal) => (
                <Card key={goal.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <h3 className="text-lg font-semibold text-foreground">{goal.name}</h3>
                          <Badge variant="secondary">{goal.category}</Badge>
                          <Badge
                            variant={goal.priority === "High" ? "default" : "outline"}
                            className={goal.priority === "High" ? "bg-accent text-accent-foreground" : ""}
                          >
                            {goal.priority} Priority
                          </Badge>
                        </div>

                        <p className="text-muted-foreground mb-4">{goal.description}</p>

                        <div className="grid md:grid-cols-3 gap-4 mb-4">
                          <div>
                            <p className="text-sm text-muted-foreground mb-1">Learning Progress</p>
                            <Progress value={goal.progress} className="h-2" />
                            <p className="text-xs text-muted-foreground mt-1">{goal.progress}% complete</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground mb-1">Current Mentor</p>
                            {goal.mentor ? (
                              <div className="flex items-center gap-2">
                                <Avatar className="h-6 w-6">
                                  <AvatarImage src="/placeholder.svg?height=24&width=24" />
                                  <AvatarFallback className="text-xs">SC</AvatarFallback>
                                </Avatar>
                                <span className="text-sm font-medium">{goal.mentor}</span>
                              </div>
                            ) : (
                              <p className="text-sm text-muted-foreground">No mentor yet</p>
                            )}
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground mb-1">Status</p>
                            <Badge variant="outline">{goal.mentor ? "In Progress" : "Looking for Mentor"}</Badge>
                          </div>
                        </div>

                        {!goal.mentor && (
                          <Button variant="outline" size="sm">
                            Find Mentor
                          </Button>
                        )}
                      </div>

                      <div className="flex gap-2 ml-4">
                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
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
