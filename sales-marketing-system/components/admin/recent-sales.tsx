import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { MapPin, Calendar } from "lucide-react"

const sales = [
  {
    id: 1,
    product: "Premium Widget Set",
    client: "Acme Corporation",
    salesperson: "Sarah Johnson",
    avatar: "/diverse-woman-portrait.png",
    initials: "SJ",
    amount: "$2,450",
    location: "Downtown Office",
    date: "Today, 10:30 AM",
    status: "completed",
  },
  {
    id: 2,
    product: "Enterprise Package",
    client: "TechStart Inc",
    salesperson: "Mike Chen",
    avatar: "/man.jpg",
    initials: "MC",
    amount: "$5,200",
    location: "Tech Park",
    date: "Today, 9:15 AM",
    status: "completed",
  },
  {
    id: 3,
    product: "Starter Bundle",
    client: "Local Shop",
    salesperson: "Emily Davis",
    avatar: "/diverse-woman-portrait.png",
    initials: "ED",
    amount: "$890",
    location: "Main Street",
    date: "Yesterday, 4:20 PM",
    status: "completed",
  },
  {
    id: 4,
    product: "Professional Suite",
    client: "Design Studio",
    salesperson: "James Wilson",
    avatar: "/diverse-group-friends.png",
    initials: "JW",
    amount: "$3,750",
    location: "Creative District",
    date: "Yesterday, 2:45 PM",
    status: "completed",
  },
]

export function RecentSales() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Sales</CardTitle>
        <CardDescription>Latest product sales and deliveries</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {sales.map((sale) => (
            <div
              key={sale.id}
              className="flex items-center gap-4 p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
            >
              <Avatar className="h-10 w-10">
                <AvatarImage src={sale.avatar || "/placeholder.svg"} alt={sale.salesperson} />
                <AvatarFallback>{sale.initials}</AvatarFallback>
              </Avatar>

              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">{sale.product}</p>
                  <p className="text-sm font-bold">{sale.amount}</p>
                </div>
                <p className="text-sm text-muted-foreground">{sale.client}</p>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {sale.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {sale.date}
                  </span>
                </div>
              </div>

              <Badge variant="secondary">{sale.status}</Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
