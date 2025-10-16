import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { MapPin } from "lucide-react"

const activities = [
  {
    id: 1,
    name: "Sarah Johnson",
    avatar: "/diverse-woman-portrait.png",
    initials: "SJ",
    action: "Completed client visit",
    location: "Downtown Office",
    time: "10 mins ago",
    status: "active",
  },
  {
    id: 2,
    name: "Mike Chen",
    avatar: "/man.jpg",
    initials: "MC",
    action: "Uploaded product photos",
    location: "Warehouse District",
    time: "25 mins ago",
    status: "active",
  },
  {
    id: 3,
    name: "Emily Davis",
    avatar: "/diverse-woman-portrait.png",
    initials: "ED",
    action: "Generated invoice",
    location: "Client Site A",
    time: "1 hour ago",
    status: "active",
  },
  {
    id: 4,
    name: "James Wilson",
    avatar: "/diverse-group-friends.png",
    initials: "JW",
    action: "Started delivery route",
    location: "North Zone",
    time: "2 hours ago",
    status: "active",
  },
]

export function EmployeeActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Employee Activity</CardTitle>
        <CardDescription>Real-time field employee updates</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start gap-4">
              <Avatar>
                <AvatarImage src={activity.avatar || "/placeholder.svg"} alt={activity.name} />
                <AvatarFallback>{activity.initials}</AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">{activity.name}</p>
                  <Badge variant="secondary" className="text-xs">
                    {activity.status}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{activity.action}</p>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="h-3 w-3" />
                  <span>{activity.location}</span>
                  <span>•</span>
                  <span>{activity.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
