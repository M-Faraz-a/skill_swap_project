import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Star, MapPin, Calendar, Edit, Plus, BookOpen, Users, Award } from "lucide-react"
import Link from "next/link"

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-primary-foreground" />
              </div>
              <h1 className="text-xl font-bold text-foreground">SkillSwap</h1>
            </Link>
            <div className="flex items-center gap-4">
              <Button variant="ghost">Dashboard</Button>
              <Button variant="ghost">Messages</Button>
              <Avatar className="h-8 w-8">
                <AvatarImage src="/placeholder.svg?height=32&width=32" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Profile Header */}
        <div className="mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex flex-col items-center md:items-start">
                  <Avatar className="h-24 w-24 mb-4">
                    <AvatarImage src="/placeholder.svg?height=96&width=96" />
                    <AvatarFallback className="text-2xl">JD</AvatarFallback>
                  </Avatar>
                  <Button variant="outline" size="sm">
                    <Edit className="h-4 w-4 mr-2" />
                    Edit Profile
                  </Button>
                </div>

                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                    <div>
                      <h1 className="text-3xl font-bold text-foreground mb-2">John Doe</h1>
                      <div className="flex items-center gap-4 text-muted-foreground mb-2">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          <span>University of California</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          <span>Joined March 2024</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mb-4">
                        <div className="flex items-center">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star key={star} className="h-4 w-4 fill-accent text-accent" />
                          ))}
                        </div>
                        <span className="text-sm text-muted-foreground">4.9 (23 reviews)</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button>Message</Button>
                      <Button variant="outline">Propose Swap</Button>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-4">
                    Computer Science student passionate about web development and design. I love helping others learn
                    programming while expanding my own creative skills.
                  </p>

                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">Web Development</Badge>
                    <Badge variant="secondary">React</Badge>
                    <Badge variant="secondary">Python</Badge>
                    <Badge variant="outline">Learning: UI/UX Design</Badge>
                    <Badge variant="outline">Learning: Photography</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Profile Tabs */}
        <Tabs defaultValue="skills" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="skills">Skills & Interests</TabsTrigger>
            <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
          </TabsList>

          <TabsContent value="skills" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Skills I Can Teach */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-primary" />
                    Skills I Can Teach
                  </CardTitle>
                  <CardDescription>Areas where I can help others learn and grow</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Web Development</span>
                        <Badge>Expert</Badge>
                      </div>
                      <Progress value={90} className="h-2" />
                      <p className="text-sm text-muted-foreground mt-1">React, Node.js, Full-stack development</p>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Python Programming</span>
                        <Badge>Advanced</Badge>
                      </div>
                      <Progress value={80} className="h-2" />
                      <p className="text-sm text-muted-foreground mt-1">Data structures, algorithms, web scraping</p>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Database Design</span>
                        <Badge>Intermediate</Badge>
                      </div>
                      <Progress value={70} className="h-2" />
                      <p className="text-sm text-muted-foreground mt-1">SQL, MongoDB, database optimization</p>
                    </div>
                  </div>

                  <Button variant="outline" className="w-full bg-transparent">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Skill
                  </Button>
                </CardContent>
              </Card>

              {/* Skills I Want to Learn */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-accent" />
                    Skills I Want to Learn
                  </CardTitle>
                  <CardDescription>Areas where I'm looking for mentorship and guidance</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="p-3 border border-border rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">UI/UX Design</span>
                        <Badge variant="outline">High Priority</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">Figma, user research, prototyping, design systems</p>
                    </div>

                    <div className="p-3 border border-border rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Photography</span>
                        <Badge variant="outline">Medium Priority</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">Portrait photography, photo editing, composition</p>
                    </div>

                    <div className="p-3 border border-border rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Digital Marketing</span>
                        <Badge variant="outline">Low Priority</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Social media strategy, content creation, analytics
                      </p>
                    </div>
                  </div>

                  <Button variant="outline" className="w-full bg-transparent">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Learning Goal
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="portfolio" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <Card key={item} className="overflow-hidden">
                  <div className="aspect-video bg-muted"></div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold mb-2">E-commerce Website</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      Full-stack web application built with React and Node.js
                    </p>
                    <div className="flex gap-2">
                      <Badge variant="secondary" className="text-xs">
                        React
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        Node.js
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="reviews" className="space-y-6">
            <div className="space-y-4">
              {[1, 2, 3].map((review) => (
                <Card key={review}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <Avatar>
                        <AvatarImage src="/placeholder.svg?height=40&width=40" />
                        <AvatarFallback>SA</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-semibold">Sarah Anderson</span>
                          <div className="flex items-center">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star key={star} className="h-4 w-4 fill-accent text-accent" />
                            ))}
                          </div>
                          <span className="text-sm text-muted-foreground">2 weeks ago</span>
                        </div>
                        <p className="text-muted-foreground">
                          John was an excellent teacher! He helped me understand React concepts that I was struggling
                          with. Very patient and knowledgeable.
                        </p>
                        <div className="flex gap-2 mt-2">
                          <Badge variant="outline" className="text-xs">
                            Web Development
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="activity" className="space-y-6">
            <div className="space-y-4">
              {[
                { type: "swap", text: "Completed a skill swap with Sarah Anderson", time: "2 days ago" },
                { type: "review", text: "Received a 5-star review for React tutoring", time: "1 week ago" },
                { type: "skill", text: "Added new skill: Database Design", time: "2 weeks ago" },
                { type: "join", text: "Joined SkillSwap community", time: "1 month ago" },
              ].map((activity, index) => (
                <Card key={index}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <Award className="h-4 w-4 text-primary" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm">{activity.text}</p>
                        <p className="text-xs text-muted-foreground">{activity.time}</p>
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
