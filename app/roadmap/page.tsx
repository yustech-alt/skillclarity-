"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Roadmap3D } from "@/components/roadmap/Roadmap3D";

export default function RoadmapPage() {
  const router = useRouter();
  const [roadmap, setRoadmap] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mock roadmap data
  const mockRoadmap = [
    {
      id: 1,
      title: "Understand the role and its typical responsibilities",
      description: "Read through job descriptions and watch informational interviews.",
      status: "completed"
    },
    {
      id: 2,
      title: "Explore foundational concepts",
      description: "Learn basic inventory management principles.",
      status: "in_progress"
    },
    {
      id: 3,
      title: "Learn one or two essential beginner skills",
      description: "Practice using spreadsheet software for inventory tracking.",
      status: "not_started"
    }
  ];

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setRoadmap(mockRoadmap);
      setLoading(false);
    }, 1000);
  }, []);

  const updateStepStatus = (stepId, newStatus) => {
    setRoadmap(prev => prev.map(step => 
      step.id === stepId ? { ...step, status: newStatus } : step
    ));
  };

  if (loading) {
    return (
      <div className="wrap">
        <h1>Loading your roadmap...</h1>
      </div>
    );
  }

  return (
    <div className="wrap">
      <h1>Your Learning Roadmap</h1>
      
      <div style={{ marginBottom: "30px" }}>
        <Roadmap3D />
      </div>
      
      <div>
        {roadmap.map((step) => (
          <div key={step.id} style={{ border: "1px solid #ccc", padding: "16px", margin: "16px 0" }}>
            <h3>Step {step.id}: {step.title}</h3>
            <p>{step.description}</p>
            <p>Status: {step.status}</p>
            <button onClick={() => updateStepStatus(step.id, "completed")}>
              Mark Complete
            </button>
          </div>
        ))}
      </div>
      
      <button onClick={() => router.push("/dashboard")}>
        Back to Dashboard
      </button>
    </div>
  );
}