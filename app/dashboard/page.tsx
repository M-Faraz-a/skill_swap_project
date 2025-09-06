import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { ReputationBadge } from "@/components/reputation-badge"
import {
  BookOpen,
  Users,
  Star,
  TrendingUp,
  MessageSquare,
  Calendar,
  Target,
  Award,
  ArrowRight,
  Zap,
  Bell,
  Search,
} from "lucide-react"
import Link from "next/link"

const recentActivity = [
  { type: "match", text: "New perfect match found: Sarah Chen", time: "2 hours ago", link: "/discover" },
  {
    type: "message",
    text: "Message from Alex Rodriguez about photography swap",
    time: "4 hours ago",
    link: "/messages",
  },
  { type: "review", text: "Received 5-star review from Maria Santos", time: "1 day ago", link: "/reviews" },
  { type: "project", text: "Project milestone completed: E-commerce Design", time: "2 days ago", link: "/projects/1" },
]

const upcomingSwaps = [
  { partner: "Sarah Chen", skill: "UI/UX Design", date: "Tomorrow, 2:00 PM", type: "Virtual" },
  { partner: "Alex Rodriguez", skill: "Photography", date: "Friday, 10:00 AM", type: "In-person" },
  { partner: "David Kim", skill: "Data Science", date: "Next Monday, 3:00 PM", type: "Virtual" },
]

const skillProgress = [
  { name: "UI/UX Design", progress: 65, mentor: "Sarah Chen", nextSession: "Tomorrow" },
  { name: "Photography", progress: 30, mentor: "Alex Rodriguez", nextSession: "Friday" },
  { name: "Digital Marketing", progress: 15, mentor: null, nextSession: null },
]

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/dashboard" className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <Zap className="h-5 w-5 text-primary-foreground" />
              </div>
              <h1 className="text-xl font-bold text-foreground">SkillSwap</h1>
            </Link>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <Button variant="ghost" asChild>
                <Link href="/discover">Discover</Link>
              </Button>
              <Button variant="ghost" asChild>
                <Link href="/skills">Browse Skills</Link>
              </Button>
              <Button variant="ghost" asChild>
                <Link href="/projects">Projects</Link>
              </Button>
              <Button variant="ghost" asChild>
                <Link href="/skills/manage">My Skills</Link>
              </Button>
            </nav>

            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm">
                <Search className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Bell className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <MessageSquare className="h-4 w-4" />
              </Button>
              <Button variant="ghost" asChild>
                <Link href="/profile">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/placeholder.svg?height=32&width=32" />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Welcome back, John! 👋</h1>
              <p className="text-lg text-muted-foreground">Ready to continue your skill journey?</p>
            </div>
            <ReputationBadge level="Gold" rating={4.8} reviewCount={23} showDetails />
          </div>

          {/* Quick Stats */}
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
                    <p className="text-sm text-muted-foreground">Students Taught</p>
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
                    <p className="text-2xl font-bold text-foreground">4.8</p>
                    <p className="text-sm text-muted-foreground">Avg Rating</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Upcoming Skill Swaps */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-primary" />
                    Upcoming Skill Swaps
                  </CardTitle>
                  <Button variant="outline" size="sm" asChild>
                    <Link href="/projects">View All</Link>
                  </Button>
                </div>
                <CardDescription>Your scheduled learning sessions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingSwaps.map((swap, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage src="/placeholder.svg?height=40&width=40" />
                          <AvatarFallback>
                            {swap.partner
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-foreground">{swap.skill}</p>
                          <p className="text-sm text-muted-foreground">with {swap.partner}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-foreground">{swap.date}</p>
                        <Badge variant="outline" className="text-xs">
                          {swap.type}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Learning Progress */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-accent" />
                    Learning Progress
                  </CardTitle>
                  <Button variant="outline" size="sm" asChild>
                    <Link href="/skills/manage">Manage Skills</Link>
                  </Button>
                </div>
                <CardDescription>Track your skill development journey</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {skillProgress.map((skill, index) => (
                    <div key={index}>
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <p className="font-medium text-foreground">{skill.name}</p>
                          {skill.mentor && <p className="text-sm text-muted-foreground">Mentor: {skill.mentor}</p>}
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-foreground">{skill.progress}%</p>
                          {skill.nextSession && (
                            <p className="text-xs text-muted-foreground">Next: {skill.nextSession}</p>
                          )}
                        </div>
                      </div>
                      <Progress value={skill.progress} className="h-2" />
                      {!skill.mentor && (
                        <Button variant="outline" size="sm" className="mt-2 bg-transparent">
                          Find Mentor
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start" asChild>
                  <Link href="/discover">
                    <Users className="h-4 w-4 mr-2" />
                    Find New Matches
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                  <Link href="/skills">
                    <Search className="h-4 w-4 mr-2" />
                    Browse Skills
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                  <Link href="/projects">
                    <BookOpen className="h-4 w-4 mr-2" />
                    Start New Project
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="h-2 w-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                      <div className="flex-1">
                        <p className="text-sm text-foreground">{activity.text}</p>
                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4 bg-transparent" asChild>
                  <Link href="/profile">
                    View All Activity
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Achievement */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-accent" />
                  Latest Achievement
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="h-16 w-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-3">
                    <Award className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">Mentor Master</h3>
                  <p className="text-sm text-muted-foreground mb-3">Successfully taught 25+ students</p>
                  <Badge className="bg-accent text-accent-foreground">+50 XP</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
