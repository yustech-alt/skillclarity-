"use client";

import { useState } from "react";
import { DiscoveryHub3D } from "@/components/discovery/DiscoveryHub3D";

export default function DiscoveryPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});

  // Simple questions for discovery
  const questions = [
    {
      id: "stage",
      question: "What stage are you at in your journey?",
      options: ["Student", "Final-year student", "Recent graduate", "Working", "Career changer", "Other"]
    },
    {
      id: "interests",
      question: "What areas interest you?",
      options: ["Business", "Technology", "Creative", "Finance", "Education", "Healthcare", "Agriculture", "Not sure"]
    }
  ];

  const currentQuestion = questions[currentStep];
  
  const handleAnswerChange = (value) => {
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: value }));
  };
  
  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Submit and go to recommendation
      alert("Discovery completed!");
    }
  };
  
  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="wrap">
      <h1>Career Discovery</h1>
      
      <div style={{ marginBottom: "30px" }}>
        <DiscoveryHub3D />
      </div>
      
      <div>
        <h2>{currentQuestion.question}</h2>
        
        <div>
          {currentQuestion.options.map((option) => (
            <label key={option} style={{display: "block", margin: "10px 0"}}>
              <input
                type="radio"
                name={currentQuestion.id}
                value={option}
                checked={answers[currentQuestion.id] === option}
                onChange={(e) => handleAnswerChange(e.target.value)}
              />
              <span style={{marginLeft: "10px"}}>{option}</span>
            </label>
          ))}
        </div>
        
        <div style={{marginTop: "20px"}}>
          {currentStep > 0 && (
            <button onClick={handleBack} style={{marginRight: "10px"}}>
              Back
            </button>
          )}
          
          <button onClick={handleNext}>
            {currentStep === questions.length - 1 ? "Finish" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
}