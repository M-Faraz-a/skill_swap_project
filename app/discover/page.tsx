import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Heart, Star, MapPin, Clock, Zap, Users, TrendingUp, Target } from "lucide-react"
import Link from "next/link"

const recommendedMatches = [
  {
    id: 1,
    name: "Sarah Chen",
    avatar: "SC",
    university: "Stanford University",
    rating: 4.9,
    matchScore: 95,
    distance: "2.3 miles",
    offers: ["UI/UX Design", "Figma", "User Research"],
    wants: ["React Development", "Frontend Development"],
    commonInterests: ["Web Development", "Design Systems"],
    lastActive: "2 hours ago",
    responseRate: "98%",
    completedSwaps: 23,
  },
  {
    id: 2,
    name: "Alex Rodriguez",
    avatar: "AR",
    university: "UC Berkeley",
    rating: 4.8,
    matchScore: 92,
    distance: "1.8 miles",
    offers: ["Photography", "Photo Editing", "Lightroom"],
    wants: ["Web Development", "Portfolio Website"],
    commonInterests: ["Creative Arts", "Technology"],
    lastActive: "1 hour ago",
    responseRate: "95%",
    completedSwaps: 18,
  },
  {
    id: 3,
    name: "Maria Santos",
    avatar: "MS",
    university: "UCLA",
    rating: 5.0,
    matchScore: 89,
    distance: "3.1 miles",
    offers: ["Spanish Tutoring", "Translation", "Cultural Exchange"],
    wants: ["Python Programming", "Data Analysis"],
    commonInterests: ["Education", "Languages"],
    lastActive: "30 minutes ago",
    responseRate: "100%",
    completedSwaps: 31,
  },
  {
    id: 4,
    name: "David Kim",
    avatar: "DK",
    university: "Caltech",
    rating: 4.7,
    matchScore: 87,
    distance: "4.2 miles",
    offers: ["Data Science", "Machine Learning", "Python"],
    wants: ["UI/UX Design", "Frontend Development"],
    commonInterests: ["Technology", "Problem Solving"],
    lastActive: "3 hours ago",
    responseRate: "92%",
    completedSwaps: 15,
  },
]

const trendingSkills = [
  { name: "AI/Machine Learning", growth: "+45%", students: 234 },
  { name: "UI/UX Design", growth: "+38%", students: 189 },
  { name: "React Development", growth: "+32%", students: 156 },
  { name: "Digital Marketing", growth: "+28%", students: 143 },
  { name: "Data Analysis", growth: "+25%", students: 128 },
]

export default function DiscoverPage() {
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

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Discover Perfect Matches</h1>
          <p className="text-lg text-muted-foreground">
            AI-powered recommendations based on your skills and learning goals
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="matches" className="space-y-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="matches">Perfect Matches</TabsTrigger>
                <TabsTrigger value="nearby">Nearby Students</TabsTrigger>
                <TabsTrigger value="trending">Trending Skills</TabsTrigger>
              </TabsList>

              <TabsContent value="matches" className="space-y-6">
                <div className="space-y-6">
                  {recommendedMatches.map((match) => (
                    <Card key={match.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-6">
                          {/* Avatar and Basic Info */}
                          <div className="flex flex-col items-center">
                            <Avatar className="h-16 w-16 mb-3">
                              <AvatarImage src="/placeholder.svg?height=64&width=64" />
                              <AvatarFallback className="text-lg">{match.avatar}</AvatarFallback>
                            </Avatar>
                            <div className="text-center">
                              <div className="flex items-center gap-1 mb-1">
                                <div className="h-3 w-3 rounded-full bg-primary"></div>
                                <span className="text-xs font-bold text-primary">{match.matchScore}% Match</span>
                              </div>
                              <Progress value={match.matchScore} className="h-1 w-16" />
                            </div>
                          </div>

                          {/* Main Content */}
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-4">
                              <div>
                                <h3 className="text-xl font-semibold text-foreground mb-1">{match.name}</h3>
                                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                                  <div className="flex items-center gap-1">
                                    <MapPin className="h-3 w-3" />
                                    <span>{match.university}</span>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <Star className="h-3 w-3 fill-accent text-accent" />
                                    <span>{match.rating}</span>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <Clock className="h-3 w-3" />
                                    <span>{match.lastActive}</span>
                                  </div>
                                </div>
                              </div>
                              <Button variant="outline" size="sm">
                                <Heart className="h-4 w-4 mr-2" />
                                Save
                              </Button>
                            </div>

                            {/* Skills Exchange */}
                            <div className="grid md:grid-cols-2 gap-4 mb-4">
                              <div>
                                <p className="text-sm font-medium text-foreground mb-2">Can teach you:</p>
                                <div className="flex flex-wrap gap-2">
                                  {match.offers.map((skill) => (
                                    <Badge key={skill} className="bg-primary text-primary-foreground">
                                      {skill}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                              <div>
                                <p className="text-sm font-medium text-foreground mb-2">Wants to learn:</p>
                                <div className="flex flex-wrap gap-2">
                                  {match.wants.map((skill) => (
                                    <Badge key={skill} variant="outline">
                                      {skill}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                            </div>

                            {/* Stats and Actions */}
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-6 text-sm text-muted-foreground">
                                <div className="flex items-center gap-1">
                                  <Users className="h-4 w-4" />
                                  <span>{match.completedSwaps} swaps</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <TrendingUp className="h-4 w-4" />
                                  <span>{match.responseRate} response rate</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <Target className="h-4 w-4" />
                                  <span>{match.distance} away</span>
                                </div>
                              </div>
                              <div className="flex gap-2">
                                <Button variant="outline">View Profile</Button>
                                <Button>Propose Swap</Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="nearby" className="space-y-6">
                <div className="text-center py-12">
                  <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">Find Students Near You</h3>
                  <p className="text-muted-foreground mb-4">
                    Connect with fellow students in your area for in-person skill exchanges
                  </p>
                  <Button>Enable Location</Button>
                </div>
              </TabsContent>

              <TabsContent value="trending" className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {trendingSkills.map((skill, index) => (
                    <Card key={skill.name}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center">
                              <span className="text-lg font-bold text-accent">#{index + 1}</span>
                            </div>
                            <div>
                              <h3 className="font-semibold text-foreground">{skill.name}</h3>
                              <p className="text-sm text-muted-foreground">{skill.students} students learning</p>
                            </div>
                          </div>
                          <Badge className="bg-accent text-accent-foreground">{skill.growth}</Badge>
                        </div>
                        <Button variant="outline" className="w-full bg-transparent">
                          Find Teachers
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Match Preferences */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Match Preferences</CardTitle>
                <CardDescription>Customize your recommendations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Maximum Distance</label>
                  <Progress value={60} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-1">Within 5 miles</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Minimum Rating</label>
                  <Progress value={80} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-1">4.0+ stars</p>
                </div>
                <Button variant="outline" className="w-full bg-transparent">
                  Update Preferences
                </Button>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Your Discovery Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Profile Views</span>
                  <span className="font-semibold text-foreground">47</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Swap Requests</span>
                  <span className="font-semibold text-foreground">12</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Match Rate</span>
                  <span className="font-semibold text-foreground">89%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Response Rate</span>
                  <span className="font-semibold text-foreground">95%</span>
                </div>
              </CardContent>
            </Card>

            {/* Skill Suggestions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Suggested Skills</CardTitle>
                <CardDescription>Based on your interests</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {["TypeScript", "Node.js", "GraphQL", "Docker"].map((skill) => (
                    <div key={skill} className="flex items-center justify-between">
                      <span className="text-sm text-foreground">{skill}</span>
                      <Button variant="ghost" size="sm">
                        Add
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
