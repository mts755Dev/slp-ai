"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  TrendingUp, 
  CheckCircle2, 
  AlertCircle,
  ArrowRight,
  RefreshCw,
  Download
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { useAuthStore, useReadinessStore } from '@/lib/store'
import { readinessQuestions, calculateReadinessScore, type ReadinessResult } from '@/lib/ai'
import { toast } from '@/components/ui/use-toast'

export default function ReadinessPage() {
  const { user } = useAuthStore()
  const { createScore, scores } = useReadinessStore()
  
  const [started, setStarted] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [result, setResult] = useState<ReadinessResult | null>(null)
  const [calculating, setCalculating] = useState(false)
  
  const handleAnswer = (questionId: string, value: number) => {
    setAnswers({ ...answers, [questionId]: value })
  }
  
  const handleNext = () => {
    if (currentQuestion < readinessQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      handleCalculate()
    }
  }
  
  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }
  
  const handleCalculate = async () => {
    setCalculating(true)
    
    // Simulate calculation delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const calculatedResult = calculateReadinessScore(answers)
    setResult(calculatedResult)
    
    // Save the score
    if (user) {
      createScore({
        userId: user.id,
        score: calculatedResult.score,
        answers,
        breakdown: calculatedResult.breakdown,
        recommendations: calculatedResult.recommendations,
      })
    }
    
    setCalculating(false)
  }
  
  const handleRestart = () => {
    setStarted(false)
    setCurrentQuestion(0)
    setAnswers({})
    setResult(null)
  }
  
  const question = readinessQuestions[currentQuestion]
  const progress = ((currentQuestion + 1) / readinessQuestions.length) * 100
  
  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'A': return 'text-emerald-600 bg-emerald-50 border-emerald-200'
      case 'B': return 'text-blue-600 bg-blue-50 border-blue-200'
      case 'C': return 'text-gold-600 bg-gold-50 border-gold-200'
      case 'D': return 'text-orange-600 bg-orange-50 border-orange-200'
      case 'F': return 'text-red-600 bg-red-50 border-red-200'
      default: return 'text-navy-600 bg-navy-50 border-navy-200'
    }
  }
  
  // Show result if available
  if (result) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-display font-bold text-navy-900">Deal Readiness Score</h1>
            <p className="text-navy-600 mt-1">Your business sale readiness assessment</p>
          </div>
          <Button variant="outline" onClick={handleRestart}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Retake Assessment
          </Button>
        </div>
        
        {/* Score overview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <Card className="overflow-hidden">
            <div className="bg-navy-900 p-8 text-center">
              <div className="inline-flex items-center justify-center h-24 w-24 rounded-full border-4 border-white/20 bg-white/10 mb-4">
                <span className="text-4xl font-display font-bold text-white">
                  {result.percentage}%
                </span>
              </div>
              <div className={`inline-flex items-center px-4 py-2 rounded-full border ${getGradeColor(result.grade)}`}>
                <span className="font-semibold">Grade: {result.grade}</span>
              </div>
              <p className="text-navy-300 mt-4 max-w-md mx-auto">
                {result.percentage >= 70 
                  ? "Your business is well-prepared for sale. You're in a strong position to attract serious buyers."
                  : result.percentage >= 50
                    ? "Your business has good fundamentals but could benefit from some preparation before listing."
                    : "We recommend addressing key areas before listing to maximize your sale potential."
                }
              </p>
            </div>
          </Card>
        </motion.div>
        
        {/* Category breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Score Breakdown</CardTitle>
            <CardDescription>Performance by category</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {result.breakdown.map((category, index) => (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-navy-900">{category.category}</span>
                  <span className="text-sm text-navy-600">
                    {category.score}/{category.maxScore} pts ({category.percentage}%)
                  </span>
                </div>
                <Progress value={category.percentage} className="h-3 mb-2" />
                <p className="text-sm text-navy-600">{category.feedback}</p>
              </motion.div>
            ))}
          </CardContent>
        </Card>
        
        {/* Recommendations */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-gold-600" />
              Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {result.recommendations.map((rec, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 className="h-5 w-5 text-gold-600 shrink-0 mt-0.5" />
                  <span className="text-navy-700">{rec}</span>
                </motion.li>
              ))}
            </ul>
          </CardContent>
        </Card>
        
        {/* Actions */}
        <div className="flex gap-4">
          <Button variant="outline" className="flex-1">
            <Download className="h-4 w-4 mr-2" />
            Download Report
          </Button>
          <Button variant="gold" className="flex-1" asChild>
            <a href="/dashboard/listings/new">
              Create Listing
              <ArrowRight className="h-4 w-4 ml-2" />
            </a>
          </Button>
        </div>
      </div>
    )
  }
  
  // Show questionnaire
  if (started) {
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Progress */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-navy-600">
              Question {currentQuestion + 1} of {readinessQuestions.length}
            </span>
            <span className="text-sm font-medium text-navy-900">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} />
        </div>
        
        {/* Question */}
        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Card>
            <CardHeader>
              <Badge variant="secondary" className="w-fit mb-2">{question.category}</Badge>
              <CardTitle className="text-xl">{question.question}</CardTitle>
            </CardHeader>
            <CardContent>
              {question.type === 'yesno' && (
                <RadioGroup
                  value={answers[question.id]?.toString()}
                  onValueChange={(v) => handleAnswer(question.id, parseInt(v))}
                  className="space-y-3"
                >
                  <label className="flex items-center gap-3 p-4 rounded-lg border-2 border-navy-200 cursor-pointer hover:border-navy-300 transition-colors has-[:checked]:border-gold-500 has-[:checked]:bg-gold-50">
                    <RadioGroupItem value="1" />
                    <span className="font-medium">Yes</span>
                  </label>
                  <label className="flex items-center gap-3 p-4 rounded-lg border-2 border-navy-200 cursor-pointer hover:border-navy-300 transition-colors has-[:checked]:border-gold-500 has-[:checked]:bg-gold-50">
                    <RadioGroupItem value="0" />
                    <span className="font-medium">No</span>
                  </label>
                </RadioGroup>
              )}
              
              {question.type === 'scale' && (
                <div className="space-y-6">
                  <div className="flex justify-between text-sm text-navy-500">
                    <span>Not at all</span>
                    <span>Completely</span>
                  </div>
                  <Slider
                    value={[answers[question.id] || 3]}
                    onValueChange={([v]) => handleAnswer(question.id, v)}
                    min={1}
                    max={5}
                    step={1}
                  />
                  <div className="flex justify-between">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        onClick={() => handleAnswer(question.id, n)}
                        className={`h-10 w-10 rounded-full flex items-center justify-center font-medium transition-colors ${
                          answers[question.id] === n
                            ? 'bg-gold-500 text-white'
                            : 'bg-navy-100 text-navy-700 hover:bg-navy-200'
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
        
        {/* Navigation */}
        <div className="flex justify-between">
          <Button 
            variant="outline" 
            onClick={handleBack}
            disabled={currentQuestion === 0}
          >
            Back
          </Button>
          <Button
            variant="gold"
            onClick={handleNext}
            disabled={answers[question.id] === undefined || calculating}
          >
            {calculating ? (
              <>
                <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                Calculating...
              </>
            ) : currentQuestion === readinessQuestions.length - 1 ? (
              'Calculate Score'
            ) : (
              <>
                Next
                <ArrowRight className="h-4 w-4 ml-2" />
              </>
            )}
          </Button>
        </div>
      </div>
    )
  }
  
  // Show intro
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-navy-900">Deal Readiness Score</h1>
        <p className="text-navy-600 mt-1">
          Assess how prepared your business is for sale
        </p>
      </div>
      
      <Card className="overflow-hidden">
        <div className="bg-navy-900 p-8 text-center">
          <div className="h-20 w-20 rounded-2xl bg-gold-500/20 flex items-center justify-center mx-auto mb-4">
            <TrendingUp className="h-10 w-10 text-gold-500" />
          </div>
          <h2 className="text-2xl font-display font-bold text-white mb-2">
            How Ready is Your Business?
          </h2>
          <p className="text-navy-300 max-w-md mx-auto">
            Answer a few questions about your business to get a comprehensive 
            readiness score and personalized recommendations.
          </p>
        </div>
        
        <CardContent className="p-8">
          <div className="space-y-4 mb-8">
            {[
              'Financial Documentation',
              'Operations & Systems',
              'Legal & Compliance',
              'Market Position',
              'Transition Readiness',
            ].map((category, index) => (
              <div key={category} className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-navy-100 flex items-center justify-center text-sm font-medium text-navy-700">
                  {index + 1}
                </div>
                <span className="text-navy-700">{category}</span>
              </div>
            ))}
          </div>
          
          <div className="flex items-center justify-between p-4 bg-navy-50 rounded-lg mb-6">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-500" />
              <span className="text-sm text-navy-700">Takes about 5 minutes</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-500" />
              <span className="text-sm text-navy-700">{readinessQuestions.length} questions</span>
            </div>
          </div>
          
          <Button variant="gold" className="w-full" size="lg" onClick={() => setStarted(true)}>
            Start Assessment
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
