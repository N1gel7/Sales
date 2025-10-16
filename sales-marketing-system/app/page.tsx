import Link from "next/link"
import { Button } from "@/components/ui/button"
import { BarChart3, Users, Package, FileText, ClipboardList } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">SalesHub</h2>
            <nav className="hidden md:flex items-center gap-6 text-sm">
              <Link href="/admin" className="text-muted-foreground hover:text-foreground transition-colors">
                Dashboard
              </Link>
              <Link href="/products" className="text-muted-foreground hover:text-foreground transition-colors">
                Products
              </Link>
              <Link href="/tasks" className="text-muted-foreground hover:text-foreground transition-colors">
                Tasks
              </Link>
              <Link href="/invoices" className="text-muted-foreground hover:text-foreground transition-colors">
                Invoices
              </Link>
            </nav>
            <Button size="sm">Sign In</Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-balance">
              Sales & Marketing Team Management
            </h1>
            <p className="text-lg text-muted-foreground text-pretty max-w-2xl">
              Track field operations, manage products, assign tasks, and generate invoices all in one place
            </p>
            <div className="flex flex-wrap gap-3 pt-4">
              <Button asChild size="lg">
                <Link href="/admin">View Dashboard</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/field">Field Operations</Link>
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Link href="/admin" className="group">
              <div className="p-5 rounded-md border bg-card hover:border-primary transition-colors h-full">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-md bg-primary/10">
                    <BarChart3 className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">Dashboard & Analytics</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Monitor sales performance, track employee activities, and view real-time metrics
                    </p>
                  </div>
                </div>
              </div>
            </Link>

            <Link href="/field" className="group">
              <div className="p-5 rounded-md border bg-card hover:border-primary transition-colors h-full">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-md bg-primary/10">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">Field Operations</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Log client visits, capture location data, and upload photos from the field
                    </p>
                  </div>
                </div>
              </div>
            </Link>

            <Link href="/products" className="group">
              <div className="p-5 rounded-md border bg-card hover:border-primary transition-colors h-full">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-md bg-primary/10">
                    <Package className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">Product Management</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Organize products by category, manage inventory, and update pricing
                    </p>
                  </div>
                </div>
              </div>
            </Link>

            <Link href="/tasks" className="group">
              <div className="p-5 rounded-md border bg-card hover:border-primary transition-colors h-full">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-md bg-primary/10">
                    <ClipboardList className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">Task Assignment</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Assign work to team members, set priorities, and track completion status
                    </p>
                  </div>
                </div>
              </div>
            </Link>

            <Link href="/invoices" className="group">
              <div className="p-5 rounded-md border bg-card hover:border-primary transition-colors h-full">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-md bg-primary/10">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">Invoice Generation</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Create professional invoices, track payments, and send to clients
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
