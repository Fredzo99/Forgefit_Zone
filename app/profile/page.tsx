import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { User, Mail, Phone, MapPin, Calendar, Award, Target, TrendingUp } from "lucide-react"

export default function ProfilePage() {
  return (
    <div className="min-h-screen py-24">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16 space-y-4">
          <h1 className="font-[family-name:var(--font-orbitron)] text-4xl md:text-5xl font-bold">
            <span className="text-primary">Your</span> Profile
          </h1>
          <p className="text-muted-foreground text-lg">Track your fitness journey and manage your account</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Profile Info Card */}
          <Card className="lg:col-span-1 p-6 bg-card border-border">
            <div className="text-center space-y-4">
              <div className="w-32 h-32 mx-auto rounded-full bg-primary/20 flex items-center justify-center">
                <User className="h-16 w-16 text-primary" />
              </div>
              <div>
                <h2 className="font-[family-name:var(--font-orbitron)] text-2xl font-bold text-foreground">John Doe</h2>
                <p className="text-muted-foreground">Member since Jan 2024</p>
              </div>
              <div className="space-y-3 text-left">
                <div className="flex items-center gap-3 text-foreground">
                  <Mail className="h-5 w-5 text-primary" />
                  <span>john.doe@email.com</span>
                </div>
                <div className="flex items-center gap-3 text-foreground">
                  <Phone className="h-5 w-5 text-primary" />
                  <span>+237 6XX XXX XXX</span>
                </div>
                <div className="flex items-center gap-3 text-foreground">
                  <MapPin className="h-5 w-5 text-primary" />
                  <span>Bamenda, Cameroon</span>
                </div>
              </div>
              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Edit Profile</Button>
            </div>
          </Card>

          {/* Stats and Activity */}
          <div className="lg:col-span-2 space-y-6">
            {/* Stats Grid */}
            <div className="grid md:grid-cols-3 gap-4">
              <Card className="p-6 bg-card border-border hover:border-primary transition-all">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-primary/20">
                    <Target className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm">Goals Completed</p>
                    <p className="font-[family-name:var(--font-orbitron)] text-2xl font-bold text-foreground">24</p>
                  </div>
                </div>
              </Card>
              <Card className="p-6 bg-card border-border hover:border-primary transition-all">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-primary/20">
                    <Calendar className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm">Workout Days</p>
                    <p className="font-[family-name:var(--font-orbitron)] text-2xl font-bold text-foreground">156</p>
                  </div>
                </div>
              </Card>
              <Card className="p-6 bg-card border-border hover:border-primary transition-all">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-primary/20">
                    <TrendingUp className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm">Current Streak</p>
                    <p className="font-[family-name:var(--font-orbitron)] text-2xl font-bold text-foreground">12</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Achievements */}
            <Card className="p-6 bg-card border-border">
              <h3 className="font-[family-name:var(--font-orbitron)] text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                Recent Achievements
              </h3>
              <div className="space-y-3">
                {[
                  { title: "30-Day Streak", date: "Completed 2 days ago" },
                  { title: "First Gym Subscription", date: "Completed 1 week ago" },
                  { title: "10 Workouts Logged", date: "Completed 2 weeks ago" },
                ].map((achievement, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg bg-primary/5 border border-primary/20"
                  >
                    <div>
                      <p className="font-medium text-foreground">{achievement.title}</p>
                      <p className="text-sm text-muted-foreground">{achievement.date}</p>
                    </div>
                    <Award className="h-6 w-6 text-primary" />
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
