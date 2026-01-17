// Database Problem type matching the SQL table schema
export interface DatabaseProblem {
  id: string
  title: string
  content: string
  difficulty: 'Easy' | 'Medium' | 'Hard'
  theme: string
  points: number
  // Criteria Weight Fields (all floats, 0.0 to 1.0)
  weight_customer_satisfaction: number
  weight_customer_retention: number
  weight_customer_loyalty: number
  weight_complaint_prevention: number
  weight_information_accuracy: number
  weight_friendliness_tone: number
  weight_customer_involvement: number
  weight_meeting_needs: number
  weight_punctuality: number
  weight_professional_attitude: number
  weight_attention_detail: number
  weight_adaptability: number
  weight_cooperation: number
  weight_reliability: number
  weight_presentation_clarity: number
}
