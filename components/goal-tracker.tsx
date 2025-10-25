"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Plus, CheckCircle2, Circle } from "lucide-react"

const initialTasks = [
  { id: 1, title: "100 Squats", completed: true, progress: 100 },
  { id: 2, title: "50 Push-ups", completed: true, progress: 100 },
  { id: 3, title: "30 Min Cardio", completed: false, progress: 60 },
  { id: 4, title: "2L Water Intake", completed: false, progress: 75 },
  { id: 5, title: "Meal Prep Sunday", completed: false, progress: 0 },
  { id: 6, title: "8 Hours Sleep", completed: true, progress: 100 },
]

export function GoalTracker() {
  const [tasks, setTasks] = useState(initialTasks)

  const toggleTask = (id: number) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed, progress: !task.completed ? 100 : task.progress }
          : task,
      ),
    )
  }

  const completedCount = tasks.filter((t) => t.completed).length
  const totalProgress = Math.round((completedCount / tasks.length) * 100)

  return (
    <section className="py-24 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="font-[family-name:var(--font-orbitron)] text-4xl md:text-5xl font-bold">
              <span className="text-primary">Track</span> Your Progress
            </h2>
            <p className="text-muted-foreground text-lg">Daily habits and goals to keep you on track</p>
          </div>

          <Card className="p-8 bg-card border-border">
            {/* Overall Progress */}
            <div className="mb-8 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-[family-name:var(--font-orbitron)] text-2xl font-bold text-foreground">
                  Today's Goals
                </h3>
                <div className="text-right">
                  <div className="font-[family-name:var(--font-orbitron)] text-3xl font-bold text-primary">
                    {totalProgress}%
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {completedCount} of {tasks.length} completed
                  </div>
                </div>
              </div>
              <Progress value={totalProgress} className="h-3 bg-secondary" />
            </div>

            {/* Task List */}
            <div className="space-y-3">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className="group flex items-center gap-4 p-4 rounded-lg bg-background border border-border hover:border-primary transition-all"
                >
                  <button onClick={() => toggleTask(task.id)} className="flex-shrink-0">
                    {task.completed ? (
                      <CheckCircle2 className="h-6 w-6 text-green-500" />
                    ) : (
                      <Circle className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-colors" />
                    )}
                  </button>

                  <div className="flex-1 space-y-2">
                    <div
                      className={`font-medium ${task.completed ? "line-through text-muted-foreground" : "text-foreground"}`}
                    >
                      {task.title}
                    </div>
                    {!task.completed && task.progress > 0 && (
                      <div className="flex items-center gap-3">
                        <Progress value={task.progress} className="h-2 flex-1 bg-secondary" />
                        <span className="text-sm text-primary font-medium">{task.progress}%</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Add Task Button */}
            <Button className="w-full mt-6 bg-primary hover:bg-primary/90 text-primary-foreground">
              <Plus className="mr-2 h-5 w-5" />
              Add New Task
            </Button>
          </Card>
        </div>
      </div>
    </section>
  )
}
