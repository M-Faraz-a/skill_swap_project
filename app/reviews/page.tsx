import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Star, ThumbsUp, MessageSquare, Award, TrendingUp, Zap } from "lucide-react"
import Link from "next/link"

const receivedReviews = [
  {
    id: 1,
    reviewer: { name: "Sarah Chen", avatar: "SC", university: "Stanford" },
    project: "E-commerce Website Design",
    rating: 5,
    date: "2025-01-20",
    skills: ["React Development", "Problem Solving"],
    review:
      "John was an exceptional teacher and collaborator. His React expertise helped me build a complex e-commerce platform from scratch. He was patient, thorough in explanations, and always available for questions. The project exceeded my expectations!",
    helpful: 12,
    verified: true,
  },
  {
    id: 2,
    reviewer: { name: "Alex Rodriguez", avatar: "AR", university: "UC Berkeley" },
    project: "Photography Portfolio Website",
    rating: 4.5,
    date: "2025-01-15",
    skills: ["Web Development", "UI Implementation"],
    review:
      "Great collaboration on building my photography portfolio. John delivered clean, responsive code and was open to feedback. The website looks professional and functions perfectly across all devices.",
    helpful: 8,
    verified: true,
  },
  {
    id: 3,
    reviewer: { name: "Maria Santos", avatar: "MS", university: "UCLA" },
    project: "Spanish Learning App",
    rating: 4.8,
    date: "2025-01-10",
    skills: ["Python Programming", "App Development"],
    review:
      "Working with John on the language learning app was fantastic. His Python skills are solid and he helped me understand complex programming concepts while I taught him Spanish. Highly recommend!",
    helpful: 15,
    verified: true,
  },
]

const givenReviews = [
  {
    id: 1,
    reviewee: { name: "Sarah Chen", avatar: "SC", university: "Stanford" },
    project: "E-commerce Website Design",
    rating: 5,
    date: "2025-01-20",
    skills: ["UI/UX Design", "Figma"],
    review:
      "Sarah's design skills are incredible! She created beautiful, user-friendly interfaces and taught me design principles that I'll use forever. Her attention to detail and creative vision made our project outstanding.",
  },
  {
    id: 2,
    reviewee: { name: "Alex Rodriguez", avatar: "AR", university: "UC Berkeley" },
    project: "Photography Portfolio Website",
    rating: 4.7,
    date: "2025-01-15",
    skills: ["Photography", "Visual Composition"],
    review:
      "Alex is a talented photographer who taught me composition, lighting, and editing techniques. His portfolio work is inspiring and he's great at explaining complex photography concepts in simple terms.",
  },
]

const pendingReviews = [
  {
    id: 1,
    partner: { name: "David Kim", avatar: "DK", university: "Caltech" },
    project: "Data Visualization Dashboard",
    completedDate: "2025-01-25",
    skills: ["Data Science", "Python"],
  },
]

export default function ReviewsPage() {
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
                <Link href="/projects">Projects</Link>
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
          <h1 className="text-3xl font-bold text-foreground mb-2">Reviews & Reputation</h1>
          <p className="text-lg text-muted-foreground">
            Manage your reviews and track your reputation in the SkillSwap community
          </p>
        </div>

        {/* Reputation Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Star className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">4.8</p>
                  <p className="text-sm text-muted-foreground">Average Rating</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <MessageSquare className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">23</p>
                  <p className="text-sm text-muted-foreground">Total Reviews</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Award className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">Gold</p>
                  <p className="text-sm text-muted-foreground">Reputation Level</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">98%</p>
                  <p className="text-sm text-muted-foreground">Response Rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Reviews Tabs */}
        <Tabs defaultValue="received" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="received">Reviews Received ({receivedReviews.length})</TabsTrigger>
            <TabsTrigger value="given">Reviews Given ({givenReviews.length})</TabsTrigger>
            <TabsTrigger value="pending">Pending Reviews ({pendingReviews.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="received" className="space-y-6">
            <div className="space-y-4">
              {receivedReviews.map((review) => (
                <Card key={review.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src="/placeholder.svg?height=48&width=48" />
                        <AvatarFallback>{review.reviewer.avatar}</AvatarFallback>
                      </Avatar>

                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-semibold text-foreground">{review.reviewer.name}</h3>
                              {review.verified && (
                                <Badge variant="secondary" className="text-xs">
                                  Verified
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground">{review.reviewer.university}</p>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center gap-1 mb-1">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                  key={star}
                                  className={`h-4 w-4 ${
                                    star <= review.rating ? "fill-accent text-accent" : "text-muted-foreground"
                                  }`}
                                />
                              ))}
                              <span className="ml-1 text-sm font-medium text-foreground">{review.rating}</span>
                            </div>
                            <p className="text-xs text-muted-foreground">{review.date}</p>
                          </div>
                        </div>

                        <div className="mb-3">
                          <p className="text-sm font-medium text-foreground mb-1">Project: {review.project}</p>
                          <div className="flex flex-wrap gap-2">
                            {review.skills.map((skill) => (
                              <Badge key={skill} variant="outline" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <p className="text-muted-foreground mb-3">{review.review}</p>

                        <div className="flex items-center gap-4">
                          <Button variant="ghost" size="sm">
                            <ThumbsUp className="h-4 w-4 mr-1" />
                            Helpful ({review.helpful})
                          </Button>
                          <Button variant="ghost" size="sm">
                            Reply
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="given" className="space-y-6">
            <div className="space-y-4">
              {givenReviews.map((review) => (
                <Card key={review.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src="/placeholder.svg?height=48&width=48" />
                        <AvatarFallback>{review.reviewee.avatar}</AvatarFallback>
                      </Avatar>

                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <h3 className="font-semibold text-foreground">{review.reviewee.name}</h3>
                            <p className="text-sm text-muted-foreground">{review.reviewee.university}</p>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center gap-1 mb-1">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                  key={star}
                                  className={`h-4 w-4 ${
                                    star <= review.rating ? "fill-accent text-accent" : "text-muted-foreground"
                                  }`}
                                />
                              ))}
                              <span className="ml-1 text-sm font-medium text-foreground">{review.rating}</span>
                            </div>
                            <p className="text-xs text-muted-foreground">{review.date}</p>
                          </div>
                        </div>

                        <div className="mb-3">
                          <p className="text-sm font-medium text-foreground mb-1">Project: {review.project}</p>
                          <div className="flex flex-wrap gap-2">
                            {review.skills.map((skill) => (
                              <Badge key={skill} variant="outline" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <p className="text-muted-foreground">{review.review}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="pending" className="space-y-6">
            <div className="space-y-4">
              {pendingReviews.map((pending) => (
                <Card key={pending.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src="/placeholder.svg?height=40&width=40" />
                          <AvatarFallback>{pending.partner.avatar}</AvatarFallback>
                        </Avatar>
                        <div>
                          <CardTitle className="text-lg">{pending.partner.name}</CardTitle>
                          <CardDescription>{pending.partner.university}</CardDescription>
                        </div>
                      </div>
                      <Badge variant="outline">Pending Review</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-4">
                      <p className="text-sm font-medium text-foreground mb-2">Project: {pending.project}</p>
                      <p className="text-sm text-muted-foreground mb-2">Completed: {pending.completedDate}</p>
                      <div className="flex flex-wrap gap-2">
                        {pending.skills.map((skill) => (
                          <Badge key={skill} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">Rate your experience</label>
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className="h-6 w-6 text-muted-foreground hover:text-accent cursor-pointer"
                            />
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-foreground mb-2 block">Write your review</label>
                        <Textarea
                          placeholder="Share your experience working with this person..."
                          className="min-h-[100px]"
                        />
                      </div>

                      <div className="flex gap-2">
                        <Button>Submit Review</Button>
                        <Button variant="outline">Skip for Now</Button>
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
