// SkillSwap Matching Algorithm
// Based on the specification document's weighted scoring system

export interface UserProfile {
  id: string
  name: string
  skills: Skill[]
  learningGoals: LearningGoal[]
  location: {
    lat: number
    lng: number
    university: string
  }
  reputation: {
    rating: number
    completedSwaps: number
    responseRate: number
  }
  preferences: {
    maxDistance: number
    minRating: number
    preferredMeetingTypes: ("online" | "in-person" | "hybrid")[]
  }
}

export interface Skill {
  name: string
  category: string
  level: "Beginner" | "Intermediate" | "Advanced" | "Expert"
  experience: number // years
  tags: string[]
}

export interface LearningGoal {
  skill: string
  category: string
  priority: "Low" | "Medium" | "High"
  currentLevel: "None" | "Beginner" | "Intermediate"
  targetLevel: "Beginner" | "Intermediate" | "Advanced" | "Expert"
}

export interface MatchResult {
  user: UserProfile
  score: number
  breakdown: {
    skillCompatibility: number
    experienceAlignment: number
    locationProximity: number
    reputationScore: number
    availabilityMatch: number
  }
  recommendedExchange: {
    userTeaches: string[]
    userLearns: string[]
  }
}

// Weighted scoring system from specification
const WEIGHTS = {
  skillCompatibility: 0.35,
  experienceAlignment: 0.25,
  locationProximity: 0.15,
  reputationScore: 0.15,
  availabilityMatch: 0.1,
}

export class MatchingAlgorithm {
  /**
   * Calculate match score between current user and potential match
   */
  static calculateMatchScore(currentUser: UserProfile, potentialMatch: UserProfile): MatchResult {
    const breakdown = {
      skillCompatibility: this.calculateSkillCompatibility(currentUser, potentialMatch),
      experienceAlignment: this.calculateExperienceAlignment(currentUser, potentialMatch),
      locationProximity: this.calculateLocationProximity(currentUser, potentialMatch),
      reputationScore: this.calculateReputationScore(potentialMatch),
      availabilityMatch: this.calculateAvailabilityMatch(currentUser, potentialMatch),
    }

    // Calculate weighted total score
    const score = Math.round(
      breakdown.skillCompatibility * WEIGHTS.skillCompatibility +
        breakdown.experienceAlignment * WEIGHTS.experienceAlignment +
        breakdown.locationProximity * WEIGHTS.locationProximity +
        breakdown.reputationScore * WEIGHTS.reputationScore +
        breakdown.availabilityMatch * WEIGHTS.availabilityMatch,
    )

    const recommendedExchange = this.findRecommendedExchange(currentUser, potentialMatch)

    return {
      user: potentialMatch,
      score,
      breakdown,
      recommendedExchange,
    }
  }

  /**
   * Calculate skill compatibility (35% weight)
   * Measures how well user's learning goals match potential teacher's skills
   */
  private static calculateSkillCompatibility(currentUser: UserProfile, potentialMatch: UserProfile): number {
    let totalScore = 0
    let maxPossibleScore = 0

    // Check how many of current user's learning goals can be fulfilled
    currentUser.learningGoals.forEach((goal) => {
      maxPossibleScore += this.getPriorityWeight(goal.priority)

      const matchingSkill = potentialMatch.skills.find(
        (skill) =>
          skill.name.toLowerCase().includes(goal.skill.toLowerCase()) ||
          skill.category === goal.category ||
          skill.tags.some((tag) => goal.skill.toLowerCase().includes(tag.toLowerCase())),
      )

      if (matchingSkill) {
        const levelScore = this.getLevelCompatibilityScore(goal.targetLevel, matchingSkill.level)
        totalScore += levelScore * this.getPriorityWeight(goal.priority)
      }
    })

    // Check reverse compatibility (what current user can teach)
    potentialMatch.learningGoals.forEach((goal) => {
      maxPossibleScore += this.getPriorityWeight(goal.priority)

      const matchingSkill = currentUser.skills.find(
        (skill) =>
          skill.name.toLowerCase().includes(goal.skill.toLowerCase()) ||
          skill.category === goal.category ||
          skill.tags.some((tag) => goal.skill.toLowerCase().includes(tag.toLowerCase())),
      )

      if (matchingSkill) {
        const levelScore = this.getLevelCompatibilityScore(goal.targetLevel, matchingSkill.level)
        totalScore += levelScore * this.getPriorityWeight(goal.priority)
      }
    })

    return maxPossibleScore > 0 ? Math.min(100, (totalScore / maxPossibleScore) * 100) : 0
  }

  /**
   * Calculate experience alignment (25% weight)
   */
  private static calculateExperienceAlignment(currentUser: UserProfile, potentialMatch: UserProfile): number {
    // Implementation for experience level matching
    // This would compare skill levels and experience years
    return 75 // Placeholder
  }

  /**
   * Calculate location proximity (15% weight)
   */
  private static calculateLocationProximity(currentUser: UserProfile, potentialMatch: UserProfile): number {
    const distance = this.calculateDistance(
      currentUser.location.lat,
      currentUser.location.lng,
      potentialMatch.location.lat,
      potentialMatch.location.lng,
    )

    // Same university bonus
    if (currentUser.location.university === potentialMatch.location.university) {
      return 100
    }

    // Distance-based scoring
    if (distance <= 1) return 90
    if (distance <= 5) return 80
    if (distance <= 10) return 60
    if (distance <= 25) return 40
    if (distance <= 50) return 20
    return 10
  }

  /**
   * Calculate reputation score (15% weight)
   */
  private static calculateReputationScore(potentialMatch: UserProfile): number {
    const { rating, completedSwaps, responseRate } = potentialMatch.reputation

    const ratingScore = (rating / 5) * 40 // Max 40 points
    const swapScore = Math.min(completedSwaps * 2, 30) // Max 30 points
    const responseScore = (responseRate / 100) * 30 // Max 30 points

    return Math.min(100, ratingScore + swapScore + responseScore)
  }

  /**
   * Calculate availability match (10% weight)
   */
  private static calculateAvailabilityMatch(currentUser: UserProfile, potentialMatch: UserProfile): number {
    // Implementation for schedule and availability matching
    return 80 // Placeholder
  }

  /**
   * Find recommended skill exchange between users
   */
  private static findRecommendedExchange(
    currentUser: UserProfile,
    potentialMatch: UserProfile,
  ): { userTeaches: string[]; userLearns: string[] } {
    const userTeaches: string[] = []
    const userLearns: string[] = []

    // What current user can teach to potential match
    potentialMatch.learningGoals.forEach((goal) => {
      const matchingSkill = currentUser.skills.find(
        (skill) => skill.name.toLowerCase().includes(goal.skill.toLowerCase()) || skill.category === goal.category,
      )
      if (matchingSkill && !userTeaches.includes(matchingSkill.name)) {
        userTeaches.push(matchingSkill.name)
      }
    })

    // What current user wants to learn from potential match
    currentUser.learningGoals.forEach((goal) => {
      const matchingSkill = potentialMatch.skills.find(
        (skill) => skill.name.toLowerCase().includes(goal.skill.toLowerCase()) || skill.category === goal.category,
      )
      if (matchingSkill && !userLearns.includes(matchingSkill.name)) {
        userLearns.push(matchingSkill.name)
      }
    })

    return { userTeaches, userLearns }
  }

  // Helper methods
  private static getPriorityWeight(priority: string): number {
    switch (priority) {
      case "High":
        return 3
      case "Medium":
        return 2
      case "Low":
        return 1
      default:
        return 1
    }
  }

  private static getLevelCompatibilityScore(targetLevel: string, teacherLevel: string): number {
    const levels = { Beginner: 1, Intermediate: 2, Advanced: 3, Expert: 4 }
    const target = levels[targetLevel as keyof typeof levels] || 1
    const teacher = levels[teacherLevel as keyof typeof levels] || 1

    if (teacher >= target) return 100
    if (teacher === target - 1) return 70
    if (teacher === target - 2) return 40
    return 10
  }

  private static calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
    const R = 3959 // Earth's radius in miles
    const dLat = this.toRadians(lat2 - lat1)
    const dLng = this.toRadians(lng2 - lng1)
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRadians(lat1)) * Math.cos(this.toRadians(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
    return R * c
  }

  private static toRadians(degrees: number): number {
    return degrees * (Math.PI / 180)
  }
}
