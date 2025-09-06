import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Search, Filter, BookOpen, Users, Star, MapPin, Zap } from "lucide-react"
import Link from "next/link"

const skillCategories = [
  "All Categories",
  "Programming",
  "Design",
  "Marketing",
  "Languages",
  "Music",
  "Photography",
  "Writing",
  "Business",
  "Science",
]

const skillsData = [
  {
    id: 1,
    name: "React Development",
    category: "Programming",
    teacher: { name: "John Doe", avatar: "JD", rating: 4.9, location: "UC Berkeley" },
    level: "Expert",
    students: 23,
    description: "Learn modern React with hooks, context, and best practices",
  },
  {
    id: 2,
    name: "UI/UX Design",
    category: "Design",
    teacher: { name: "Sarah Chen", avatar: "SC", rating: 4.8, location: "Stanford" },
    level: "Advanced",
    students: 18,
    description: "Master user interface and experience design principles",
  },
  {
    id: 3,
    name: "Spanish Conversation",
    category: "Languages",
    teacher: { name: "Maria Rodriguez", avatar: "MR", rating: 5.0, location: "UCLA" },
    level: "Native",
    students: 31,
    description: "Practice conversational Spanish with a native speaker",
  },
  {
    id: 4,
    name: "Photography Basics",
    category: "Photography",
    teacher: { name: "Alex Kim", avatar: "AK", rating: 4.7, location: "Art Center" },
    level: "Intermediate",
    students: 15,
    description: "Learn composition, lighting, and camera fundamentals",
  },
  {
    id: 5,
    name: "Digital Marketing",
    category: "Marketing",
    teacher: { name: "Emma Wilson", avatar: "EW", rating: 4.6, location: "USC" },
    level: "Advanced",
    students: 27,
    description: "Social media strategy, SEO, and content marketing",
  },
  {
    id: 6,
    name: "Python Programming",
    category: "Programming",
    teacher: { name: "David Park", avatar: "DP", rating: 4.9, location: "Caltech" },
    level: "Expert",
    students: 42,
    description: "From basics to advanced Python programming concepts",
  },
]

export default function SkillsPage() {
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
                <Link href="/profile">Profile</Link>
              </Button>
              <Button variant="ghost">Messages</Button>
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
          <h1 className="text-3xl font-bold text-foreground mb-2">Discover Skills</h1>
          <p className="text-lg text-muted-foreground">
            Find students to learn from and share your expertise with others
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search skills, topics, or teachers..." className="pl-10" />
                </div>
                <Select defaultValue="All Categories">
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {skillCategories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select defaultValue="All Levels">
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All Levels">All Levels</SelectItem>
                    <SelectItem value="Beginner">Beginner</SelectItem>
                    <SelectItem value="Intermediate">Intermediate</SelectItem>
                    <SelectItem value="Advanced">Advanced</SelectItem>
                    <SelectItem value="Expert">Expert</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  More Filters
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData.map((skill) => (
            <Card key={skill.id} className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg mb-2">{skill.name}</CardTitle>
                    <div className="flex items-center gap-2 mb-3">
                      <Badge variant="secondary">{skill.category}</Badge>
                      <Badge variant="outline">{skill.level}</Badge>
                    </div>
                  </div>
                </div>

                <CardDescription className="text-sm">{skill.description}</CardDescription>
              </CardHeader>

              <CardContent>
                {/* Teacher Info */}
                <div className="flex items-center gap-3 mb-4">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src="/placeholder.svg?height=40&width=40" />
                    <AvatarFallback>{skill.teacher.avatar}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{skill.teacher.name}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      <span>{skill.teacher.location}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-accent text-accent" />
                      <span className="text-sm font-medium">{skill.teacher.rating}</span>
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{skill.students} students</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <BookOpen className="h-4 w-4" />
                    <span>Available now</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <Button className="flex-1" size="sm">
                    Request Swap
                  </Button>
                  <Button variant="outline" size="sm">
                    View Profile
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            Load More Skills
          </Button>
        </div>
      </div>
    </div>
  )
}
