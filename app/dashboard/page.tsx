"use client"

import { 
  DollarSign, 
  ShoppingCart, 
  Package, 
  Users, 
  TrendingUp, 
  TrendingDown,
  ArrowUpRight,
  MoreHorizontal
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

const stats = [
  {
    title: "Jami Daromad",
    value: "$45,231.89",
    change: "+20.1%",
    trend: "up",
    icon: DollarSign,
    color: "from-emerald-500 to-teal-500"
  },
  {
    title: "Buyurtmalar",
    value: "2,350",
    change: "+15.3%",
    trend: "up",
    icon: ShoppingCart,
    color: "from-primary to-blue-500"
  },
  {
    title: "Mahsulotlar",
    value: "1,247",
    change: "+8.2%",
    trend: "up",
    icon: Package,
    color: "from-accent to-pink-500"
  },
  {
    title: "Mijozlar",
    value: "12,543",
    change: "-2.4%",
    trend: "down",
    icon: Users,
    color: "from-amber-500 to-orange-500"
  }
]

const recentOrders = [
  { id: "#3210", customer: "Aziza Karimova", email: "aziza@mail.uz", product: "iPhone 15 Pro", amount: "$1,299", status: "Yetkazildi" },
  { id: "#3209", customer: "Bobur Aliyev", email: "bobur@mail.uz", product: "MacBook Air M3", amount: "$1,499", status: "Jarayonda" },
  { id: "#3208", customer: "Dilnoza Rahimova", email: "dilnoza@mail.uz", product: "AirPods Pro", amount: "$249", status: "Kutilmoqda" },
  { id: "#3207", customer: "Eldor Toshmatov", email: "eldor@mail.uz", product: "iPad Pro 12.9", amount: "$1,099", status: "Yetkazildi" },
  { id: "#3206", customer: "Feruza Saidova", email: "feruza@mail.uz", product: "Apple Watch Ultra", amount: "$799", status: "Bekor qilindi" },
]

const topProducts = [
  { name: "iPhone 15 Pro Max", sales: 1234, revenue: "$1,604,166", image: "IP" },
  { name: "MacBook Pro 14", sales: 856, revenue: "$1,712,000", image: "MB" },
  { name: "AirPods Pro 2", sales: 2341, revenue: "$584,009", image: "AP" },
  { name: "iPad Pro 12.9", sales: 567, revenue: "$623,133", image: "IP" },
]

const getStatusBadge = (status: string) => {
  switch (status) {
    case "Yetkazildi":
      return <Badge variant="success">{status}</Badge>
    case "Jarayonda":
      return <Badge variant="default">{status}</Badge>
    case "Kutilmoqda":
      return <Badge variant="warning">{status}</Badge>
    case "Bekor qilindi":
      return <Badge variant="destructive">{status}</Badge>
    default:
      return <Badge variant="secondary">{status}</Badge>
  }
}

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Bugungi statistika va umumiy ko&apos;rsatkichlar</p>
        </div>
        <Button className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity">
          Hisobot yuklash
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className={`flex items-center gap-1 text-sm font-medium ${
                  stat.trend === "up" ? "text-emerald-600" : "text-red-500"
                }`}>
                  {stat.trend === "up" ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  {stat.change}
                </div>
              </div>
              <div className="mt-4">
                <p className="text-sm text-muted-foreground">{stat.title}</p>
                <p className="text-2xl font-bold text-foreground mt-1">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts and Tables Row */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Orders */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between pb-4">
            <CardTitle className="text-lg font-semibold">So&apos;nggi Buyurtmalar</CardTitle>
            <Button variant="ghost" size="sm" className="text-primary">
              Barchasini ko&apos;rish
              <ArrowUpRight className="ml-1 w-4 h-4" />
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="text-left py-3 px-6 text-xs font-medium text-muted-foreground uppercase tracking-wider">Buyurtma</th>
                    <th className="text-left py-3 px-6 text-xs font-medium text-muted-foreground uppercase tracking-wider">Mijoz</th>
                    <th className="text-left py-3 px-6 text-xs font-medium text-muted-foreground uppercase tracking-wider hidden md:table-cell">Mahsulot</th>
                    <th className="text-left py-3 px-6 text-xs font-medium text-muted-foreground uppercase tracking-wider">Summa</th>
                    <th className="text-left py-3 px-6 text-xs font-medium text-muted-foreground uppercase tracking-wider">Holat</th>
                    <th className="text-right py-3 px-6 text-xs font-medium text-muted-foreground uppercase tracking-wider"></th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order, index) => (
                    <tr key={index} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                      <td className="py-4 px-6">
                        <span className="font-medium text-foreground">{order.id}</span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <Avatar className="w-8 h-8">
                            <AvatarFallback className="bg-primary/10 text-primary text-xs">
                              {order.customer.split(" ").map(n => n[0]).join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div className="hidden sm:block">
                            <p className="text-sm font-medium text-foreground">{order.customer}</p>
                            <p className="text-xs text-muted-foreground">{order.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6 hidden md:table-cell">
                        <span className="text-sm text-foreground">{order.product}</span>
                      </td>
                      <td className="py-4 px-6">
                        <span className="font-medium text-foreground">{order.amount}</span>
                      </td>
                      <td className="py-4 px-6">
                        {getStatusBadge(order.status)}
                      </td>
                      <td className="py-4 px-6 text-right">
                        <button className="p-1 hover:bg-muted rounded">
                          <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Top Products */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold">Top Mahsulotlar</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {topProducts.map((product, index) => (
              <div key={index} className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-primary font-bold text-sm">
                  {product.image}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{product.name}</p>
                  <p className="text-xs text-muted-foreground">{product.sales.toLocaleString()} ta sotildi</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-foreground">{product.revenue}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Activity Chart Placeholder */}
      <Card>
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold">Sotuvlar Statistikasi</CardTitle>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">Hafta</Button>
              <Button variant="ghost" size="sm">Oy</Button>
              <Button variant="ghost" size="sm">Yil</Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-end justify-between gap-2 pt-4">
            {["Du", "Se", "Ch", "Pa", "Ju", "Sh", "Ya"].map((day, i) => (
              <div key={day} className="flex flex-col items-center gap-2 flex-1">
                <div 
                  className="w-full bg-gradient-to-t from-primary to-primary/50 rounded-t-lg transition-all hover:from-accent hover:to-accent/50"
                  style={{ height: `${[60, 80, 45, 90, 75, 85, 50][i]}%` }}
                />
                <span className="text-xs text-muted-foreground">{day}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
