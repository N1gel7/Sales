import { StatsCards } from "@/components/admin/stats-cards"
import { SalesChart } from "@/components/admin/sales-chart"
import { EmployeeActivity } from "@/components/admin/employee-activity"
import { RecentSales } from "@/components/admin/recent-sales"
import { DashboardHeader } from "@/components/admin/dashboard-header"

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-6 space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-sm text-muted-foreground">Overview of your sales and team performance</p>
        </div>

        <StatsCards />

        <div className="grid grid-cols-1 lg:grid-cols-7 gap-4">
          <div className="lg:col-span-4">
            <SalesChart />
          </div>
          <div className="lg:col-span-3">
            <EmployeeActivity />
          </div>
        </div>

        <RecentSales />
      </main>
    </div>
  )
}
