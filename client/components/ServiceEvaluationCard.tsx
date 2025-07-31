import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Star, MessageCircle, CheckCircle } from "lucide-react";

interface ServiceEvaluationCardProps {
  onSubmit?: (data: {
    feedbackRatings: { accuracy: number; ease: number; satisfaction: number };
    hasImprovement: boolean | null;
    improvementSuggestion: string;
  }) => void;
}

export default function ServiceEvaluationCard({
  onSubmit,
}: ServiceEvaluationCardProps) {
  const [feedbackRatings, setFeedbackRatings] = useState({
    accuracy: 0,
    ease: 0,
    satisfaction: 0,
  });
  const [hasImprovement, setHasImprovement] = useState<boolean | null>(null);
  const [improvementSuggestion, setImprovementSuggestion] = useState("");
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  const submitFeedback = () => {
    if (
      feedbackRatings.accuracy > 0 &&
      feedbackRatings.ease > 0 &&
      feedbackRatings.satisfaction > 0 &&
      hasImprovement !== null
    ) {
      const data = {
        feedbackRatings,
        hasImprovement,
        improvementSuggestion,
      };

      if (onSubmit) {
        onSubmit(data);
      } else {
        console.log("Feedback submitted:", data);
      }

      setFeedbackSubmitted(true);
      setTimeout(() => {
        setFeedbackSubmitted(false);
      }, 3000);
    }
  };

  return (
    <Card className="shadow-lg border-green-200 bg-white/70 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2 space-x-reverse text-green-700">
          <MessageCircle className="h-5 w-5" />
          <span>تقييم الخدمة</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {feedbackSubmitted && (
          <Alert className="border-green-200 bg-green-50">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-700">
              شكراً لك! تم إرسال تقييمك بنجاح وسيساعدنا في تحسين الخدمة.
            </AlertDescription>
          </Alert>
        )}

        <div className="space-y-4">
          <div>
            <Label className="text-sm font-medium text-gray-700">
              1. ما رأيك في دقة نتائج الخدمة؟
            </Label>
            <div className="flex space-x-1 rtl:space-x-reverse mt-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-5 w-5 cursor-pointer transition-colors ${
                    star <= feedbackRatings.accuracy
                      ? "text-yellow-400 fill-current"
                      : "text-gray-300"
                  }`}
                  onClick={() =>
                    setFeedbackRatings((prev) => ({
                      ...prev,
                      accuracy: star,
                    }))
                  }
                />
              ))}
            </div>
          </div>

          <div>
            <Label className="text-sm font-medium text-gray-700">
              2. ما رأيك في سهولة استخدام الخدمة؟
            </Label>
            <div className="flex space-x-1 rtl:space-x-reverse mt-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-5 w-5 cursor-pointer transition-colors ${
                    star <= feedbackRatings.ease
                      ? "text-yellow-400 fill-current"
                      : "text-gray-300"
                  }`}
                  onClick={() =>
                    setFeedbackRatings((prev) => ({
                      ...prev,
                      ease: star,
                    }))
                  }
                />
              ))}
            </div>
          </div>

          <div>
            <Label className="text-sm font-medium text-gray-700">
              3. ما مدى رضاك بشكل عام عن الخدمة؟
            </Label>
            <div className="flex space-x-1 rtl:space-x-reverse mt-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-5 w-5 cursor-pointer transition-colors ${
                    star <= feedbackRatings.satisfaction
                      ? "text-yellow-400 fill-current"
                      : "text-gray-300"
                  }`}
                  onClick={() =>
                    setFeedbackRatings((prev) => ({
                      ...prev,
                      satisfaction: star,
                    }))
                  }
                />
              ))}
            </div>
          </div>

          <div>
            <Label className="text-sm font-medium text-gray-700">
              4. هل لديك اقتراحات لتحسين أداء الخدمة؟
            </Label>
            <div className="flex space-x-2 rtl:space-x-reverse mt-2">
              <Button
                variant={hasImprovement === true ? "default" : "outline"}
                size="sm"
                onClick={() => setHasImprovement(true)}
                className="text-sm"
              >
                نعم
              </Button>
              <Button
                variant={hasImprovement === false ? "default" : "outline"}
                size="sm"
                onClick={() => {
                  setHasImprovement(false);
                  setImprovementSuggestion("");
                }}
                className="text-sm"
              >
                لا
              </Button>
            </div>
          </div>

          {hasImprovement === true && (
            <div>
              <Label className="text-sm font-medium text-gray-700">
                اقتراحاتك لتحسين الخدمة:
              </Label>
              <Textarea
                value={improvementSuggestion}
                onChange={(e) => setImprovementSuggestion(e.target.value)}
                placeholder="شاركنا اقتراحاتك لتحسين الخدمة..."
                className="mt-2 min-h-[80px] text-sm"
              />
            </div>
          )}

          <Button
            onClick={submitFeedback}
            disabled={
              feedbackRatings.accuracy === 0 ||
              feedbackRatings.ease === 0 ||
              feedbackRatings.satisfaction === 0 ||
              hasImprovement === null ||
              feedbackSubmitted
            }
            className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600"
          >
            إرسال التقييم
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
