// SkillSwap Reputation System
// Based on the specification document's reputation calculation

export interface Review {
  id: string
  projectId: string
  reviewerId: string
  revieweeId: string
  rating: number // 1-5 stars
  skills: string[]
  feedback: string
  date: Date
  verified: boolean
  helpfulVotes: number
}

export interface ReputationMetrics {
  overallRating: number
  totalReviews: number
  completedSwaps: number
  responseRate: number
  reliabilityScore: number
  skillRatings: { [skill: string]: { rating: number; count: number } }
  reputationLevel: "Bronze" | "Silver" | "Gold" | "Platinum" | "Diamond"
  trustScore: number
}

export class ReputationSystem {
  /**
   * Calculate comprehensive reputation metrics for a user
   */
  static calculateReputation(userId: string, reviews: Review[], swapHistory: any[]): ReputationMetrics {
    const userReviews = reviews.filter((r) => r.revieweeId === userId)

    const overallRating = this.calculateOverallRating(userReviews)
    const totalReviews = userReviews.length
    const completedSwaps = swapHistory.filter((s) => s.status === "completed").length
    const responseRate = this.calculateResponseRate(swapHistory)
    const reliabilityScore = this.calculateReliabilityScore(userReviews, swapHistory)
    const skillRatings = this.calculateSkillRatings(userReviews)
    const reputationLevel = this.determineReputationLevel(overallRating, totalReviews, completedSwaps)
    const trustScore = this.calculateTrustScore(overallRating, totalReviews, responseRate, reliabilityScore)

    return {
      overallRating,
      totalReviews,
      completedSwaps,
      responseRate,
      reliabilityScore,
      skillRatings,
      reputationLevel,
      trustScore,
    }
  }

  /**
   * Calculate weighted overall rating
   * Recent reviews have more weight, verified reviews have bonus weight
   */
  private static calculateOverallRating(reviews: Review[]): number {
    if (reviews.length === 0) return 0

    let totalWeightedScore = 0
    let totalWeight = 0

    reviews.forEach((review) => {
      const daysSinceReview = Math.floor((Date.now() - review.date.getTime()) / (1000 * 60 * 60 * 24))

      // Time decay: more recent reviews have higher weight
      const timeWeight = Math.max(0.5, 1 - daysSinceReview / 365) // Minimum 50% weight

      // Verification bonus
      const verificationWeight = review.verified ? 1.2 : 1.0

      // Helpful votes bonus (community validation)
      const helpfulnessWeight = 1 + Math.min(0.3, review.helpfulVotes * 0.02)

      const finalWeight = timeWeight * verificationWeight * helpfulnessWeight

      totalWeightedScore += review.rating * finalWeight
      totalWeight += finalWeight
    })

    return Math.round((totalWeightedScore / totalWeight) * 10) / 10
  }

  /**
   * Calculate skill-specific ratings
   */
  private static calculateSkillRatings(reviews: Review[]): { [skill: string]: { rating: number; count: number } } {
    const skillRatings: { [skill: string]: { total: number; count: number; rating: number } } = {}

    reviews.forEach((review) => {
      review.skills.forEach((skill) => {
        if (!skillRatings[skill]) {
          skillRatings[skill] = { total: 0, count: 0, rating: 0 }
        }
        skillRatings[skill].total += review.rating
        skillRatings[skill].count += 1
        skillRatings[skill].rating = Math.round((skillRatings[skill].total / skillRatings[skill].count) * 10) / 10
      })
    })

    // Convert to final format
    const result: { [skill: string]: { rating: number; count: number } } = {}
    Object.keys(skillRatings).forEach((skill) => {
      result[skill] = {
        rating: skillRatings[skill].rating,
        count: skillRatings[skill].count,
      }
    })

    return result
  }

  /**
   * Calculate response rate based on swap history
   */
  private static calculateResponseRate(swapHistory: any[]): number {
    const totalRequests = swapHistory.filter((s) => s.type === "incoming_request").length
    const respondedRequests = swapHistory.filter(
      (s) => s.type === "incoming_request" && s.responseTime <= 48 * 60 * 60 * 1000, // 48 hours
    ).length

    return totalRequests > 0 ? Math.round((respondedRequests / totalRequests) * 100) : 100
  }

  /**
   * Calculate reliability score based on completion rate and consistency
   */
  private static calculateReliabilityScore(reviews: Review[], swapHistory: any[]): number {
    const completedSwaps = swapHistory.filter((s) => s.status === "completed").length
    const totalSwaps = swapHistory.filter((s) => s.status !== "pending").length

    const completionRate = totalSwaps > 0 ? completedSwaps / totalSwaps : 1

    // Consistency bonus: users with consistent high ratings
    const recentReviews = reviews.filter(
      (r) => Date.now() - r.date.getTime() < 90 * 24 * 60 * 60 * 1000, // Last 90 days
    )

    const consistencyScore =
      recentReviews.length > 0 ? recentReviews.filter((r) => r.rating >= 4).length / recentReviews.length : 1

    return Math.round((completionRate * 0.7 + consistencyScore * 0.3) * 100)
  }

  /**
   * Determine reputation level based on metrics
   */
  private static determineReputationLevel(
    rating: number,
    reviewCount: number,
    completedSwaps: number,
  ): "Bronze" | "Silver" | "Gold" | "Platinum" | "Diamond" {
    const score = rating * 20 + Math.min(reviewCount * 2, 40) + Math.min(completedSwaps, 40)

    if (score >= 180 && rating >= 4.8) return "Diamond"
    if (score >= 150 && rating >= 4.5) return "Platinum"
    if (score >= 120 && rating >= 4.2) return "Gold"
    if (score >= 80 && rating >= 3.8) return "Silver"
    return "Bronze"
  }

  /**
   * Calculate overall trust score (0-100)
   */
  private static calculateTrustScore(
    rating: number,
    reviewCount: number,
    responseRate: number,
    reliabilityScore: number,
  ): number {
    // Weighted combination of all trust factors
    const ratingScore = (rating / 5) * 40 // Max 40 points
    const volumeScore = Math.min(reviewCount * 1.5, 25) // Max 25 points
    const responseScore = (responseRate / 100) * 20 // Max 20 points
    const reliabilityPoints = (reliabilityScore / 100) * 15 // Max 15 points

    return Math.round(ratingScore + volumeScore + responseScore + reliabilityPoints)
  }

  /**
   * Get reputation badge color and icon based on level
   */
  static getReputationBadge(level: string): { color: string; icon: string } {
    const badges = {
      Bronze: { color: "bg-orange-100 text-orange-800", icon: "🥉" },
      Silver: { color: "bg-gray-100 text-gray-800", icon: "🥈" },
      Gold: { color: "bg-yellow-100 text-yellow-800", icon: "🥇" },
      Platinum: { color: "bg-purple-100 text-purple-800", icon: "💎" },
      Diamond: { color: "bg-blue-100 text-blue-800", icon: "💠" },
    }
    return badges[level as keyof typeof badges] || badges.Bronze
  }

  /**
   * Calculate reputation impact of a new review
   */
  static calculateReputationImpact(
    currentMetrics: ReputationMetrics,
    newReview: Review,
  ): {
    ratingChange: number
    levelChange: string | null
    trustScoreChange: number
  } {
    // Simulate new metrics with the additional review
    const newRating =
      (currentMetrics.overallRating * currentMetrics.totalReviews + newReview.rating) /
      (currentMetrics.totalReviews + 1)

    const newLevel = this.determineReputationLevel(
      newRating,
      currentMetrics.totalReviews + 1,
      currentMetrics.completedSwaps,
    )
    const newTrustScore = this.calculateTrustScore(
      newRating,
      currentMetrics.totalReviews + 1,
      currentMetrics.responseRate,
      currentMetrics.reliabilityScore,
    )

    return {
      ratingChange: Math.round((newRating - currentMetrics.overallRating) * 10) / 10,
      levelChange: newLevel !== currentMetrics.reputationLevel ? newLevel : null,
      trustScoreChange: newTrustScore - currentMetrics.trustScore,
    }
  }
}
