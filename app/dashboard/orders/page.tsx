"use client"

import { useState } from "react"
import { 
  Search, 
  Filter, 
  Eye,
  Truck,
  Package,
  Clock,
  CheckCircle2,
  XCircle,
  ChevronLeft,
  ChevronRight,
  Download
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const orders = [
  { 
    id: "#ORD-3210", 
    customer: "Aziza Karimova", 
    email: "aziza@mail.uz",
    phone: "+998 90 123 45 67",
    date: "2024-01-15 14:32",
    items: 3,
    total: 2547,
    payment: "Karta",
    status: "delivered",
    address: "Toshkent sh., Chilonzor t., 15-uy, 42-xonadon"
  },
  { 
    id: "#ORD-3209", 
    customer: "Bobur Aliyev", 
    email: "bobur@mail.uz",
    phone: "+998 91 234 56 78",
    date: "2024-01-15 12:18",
    items: 1,
    total: 1499,
    payment: "Naqd",
    status: "processing",
    address: "Samarqand sh., Registon ko'chasi, 25"
  },
  { 
    id: "#ORD-3208", 
    customer: "Dilnoza Rahimova", 
    email: "dilnoza@mail.uz",
    phone: "+998 93 345 67 89",
    date: "2024-01-15 10:45",
    items: 2,
    total: 498,
    payment: "Karta",
    status: "pending",
    address: "Buxoro sh., Navoiy ko'chasi, 8"
  },
  { 
    id: "#ORD-3207", 
    customer: "Eldor Toshmatov", 
    email: "eldor@mail.uz",
    phone: "+998 94 456 78 90",
    date: "2024-01-14 18:22",
    items: 1,
    total: 1099,
    payment: "Karta",
    status: "delivered",
    address: "Farg'ona sh., Mustaqillik shoh ko'chasi, 156"
  },
  { 
    id: "#ORD-3206", 
    customer: "Feruza Saidova", 
    email: "feruza@mail.uz",
    phone: "+998 95 567 89 01",
    date: "2024-01-14 16:10",
    items: 4,
    total: 1946,
    payment: "Naqd",
    status: "cancelled",
    address: "Namangan sh., Bobur ko'chasi, 34"
  },
  { 
    id: "#ORD-3205", 
    customer: "Gulnora Mirova", 
    email: "gulnora@mail.uz",
    phone: "+998 90 678 90 12",
    date: "2024-01-14 14:55",
    items: 2,
    total: 798,
    payment: "Karta",
    status: "shipping",
    address: "Andijon sh., Oqtepa MFY, 67-uy"
  },
  { 
    id: "#ORD-3204", 
    customer: "Husan Kamolov", 
    email: "husan@mail.uz",
    phone: "+998 91 789 01 23",
    date: "2024-01-14 11:30",
    items: 1,
    total: 249,
    payment: "Karta",
    status: "delivered",
    address: "Qashqadaryo, Qarshi sh., Navoiy ko'chasi, 12"
  },
  { 
    id: "#ORD-3203", 
    customer: "Iroda Nazarova", 
    email: "iroda@mail.uz",
    phone: "+998 93 890 12 34",
    date: "2024-01-13 19:20",
    items: 5,
    total: 3247,
    payment: "Naqd",
    status: "processing",
    address: "Xorazm, Urganch sh., Al-Xorazmiy ko'chasi, 45"
  },
]

const statuses = ["Barchasi", "Kutilmoqda", "Jarayonda", "Yetkazilmoqda", "Yetkazildi", "Bekor qilindi"]

const getStatusInfo = (status: string) => {
  switch (status) {
    case "delivered":
      return { label: "Yetkazildi", badge: <Badge variant="success">Yetkazildi</Badge>, icon: CheckCircle2, color: "text-emerald-500" }
    case "processing":
      return { label: "Jarayonda", badge: <Badge variant="default">Jarayonda</Badge>, icon: Package, color: "text-primary" }
    case "pending":
      return { label: "Kutilmoqda", badge: <Badge variant="warning">Kutilmoqda</Badge>, icon: Clock, color: "text-amber-500" }
    case "shipping":
      return { label: "Yetkazilmoqda", badge: <Badge className="bg-blue-500 text-white">Yetkazilmoqda</Badge>, icon: Truck, color: "text-blue-500" }
    case "cancelled":
      return { label: "Bekor qilindi", badge: <Badge variant="destructive">Bekor qilindi</Badge>, icon: XCircle, color: "text-red-500" }
    default:
      return { label: status, badge: <Badge variant="secondary">{status}</Badge>, icon: Package, color: "text-muted-foreground" }
  }
}

export default function OrdersPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("Barchasi")
  const [selectedOrder, setSelectedOrder] = useState<typeof orders[0] | null>(null)

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.customer.toLowerCase().includes(searchQuery.toLowerCase())
    const statusInfo = getStatusInfo(order.status)
    const matchesStatus = selectedStatus === "Barchasi" || statusInfo.label === selectedStatus
    return matchesSearch && matchesStatus
  })

  const orderStats = {
    total: orders.length,
    pending: orders.filter(o => o.status === "pending").length,
    processing: orders.filter(o => o.status === "processing" || o.status === "shipping").length,
    delivered: orders.filter(o => o.status === "delivered").length,
    cancelled: orders.filter(o => o.status === "cancelled").length,
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Buyurtmalar</h1>
          <p className="text-muted-foreground">Barcha buyurtmalarni kuzating va boshqaring</p>
        </div>
        <Button variant="outline">
          <Download className="w-4 h-4 mr-2" />
          Eksport qilish
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Package className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Jami</p>
              <p className="text-xl font-bold text-foreground">{orderStats.total}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
              <Clock className="w-5 h-5 text-amber-500" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Kutilmoqda</p>
              <p className="text-xl font-bold text-foreground">{orderStats.pending}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
              <Truck className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Jarayonda</p>
              <p className="text-xl font-bold text-foreground">{orderStats.processing}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Yetkazildi</p>
              <p className="text-xl font-bold text-foreground">{orderStats.delivered}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center">
              <XCircle className="w-5 h-5 text-red-500" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Bekor qilindi</p>
              <p className="text-xl font-bold text-foreground">{orderStats.cancelled}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Buyurtma ID yoki mijoz nomi bo'yicha qidirish..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0">
              <Filter className="w-4 h-4 text-muted-foreground shrink-0" />
              {statuses.map(status => (
                <Button
                  key={status}
                  variant={selectedStatus === status ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedStatus(status)}
                  className={selectedStatus === status ? "bg-primary" : ""}
                >
                  {status}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Orders Table */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold">
            Buyurtmalar ro&apos;yxati
            <span className="ml-2 text-sm font-normal text-muted-foreground">
              ({filteredOrders.length} ta topildi)
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="text-left py-3 px-6 text-xs font-medium text-muted-foreground uppercase tracking-wider">Buyurtma</th>
                  <th className="text-left py-3 px-6 text-xs font-medium text-muted-foreground uppercase tracking-wider">Mijoz</th>
                  <th className="text-left py-3 px-6 text-xs font-medium text-muted-foreground uppercase tracking-wider hidden md:table-cell">Sana</th>
                  <th className="text-left py-3 px-6 text-xs font-medium text-muted-foreground uppercase tracking-wider hidden lg:table-cell">To&apos;lov</th>
                  <th className="text-left py-3 px-6 text-xs font-medium text-muted-foreground uppercase tracking-wider">Summa</th>
                  <th className="text-left py-3 px-6 text-xs font-medium text-muted-foreground uppercase tracking-wider">Holat</th>
                  <th className="text-right py-3 px-6 text-xs font-medium text-muted-foreground uppercase tracking-wider">Amallar</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => {
                  const statusInfo = getStatusInfo(order.status)
                  return (
                    <tr key={order.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                      <td className="py-4 px-6">
                        <div>
                          <span className="font-medium text-foreground">{order.id}</span>
                          <p className="text-xs text-muted-foreground">{order.items} ta mahsulot</p>
                        </div>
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
                            <p className="text-xs text-muted-foreground">{order.phone}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6 hidden md:table-cell">
                        <span className="text-sm text-muted-foreground">{order.date}</span>
                      </td>
                      <td className="py-4 px-6 hidden lg:table-cell">
                        <Badge variant="secondary">{order.payment}</Badge>
                      </td>
                      <td className="py-4 px-6">
                        <span className="font-semibold text-foreground">${order.total.toLocaleString()}</span>
                      </td>
                      <td className="py-4 px-6">
                        {statusInfo.badge}
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center justify-end gap-1">
                          <button 
                            onClick={() => setSelectedOrder(order)}
                            className="p-2 hover:bg-muted rounded-lg transition-colors" 
                            title="Batafsil"
                          >
                            <Eye className="w-4 h-4 text-muted-foreground" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between p-4 border-t border-border">
            <p className="text-sm text-muted-foreground">
              1-{filteredOrders.length} / {filteredOrders.length} ta buyurtma
            </p>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" disabled>
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm" className="bg-primary text-primary-foreground">1</Button>
              <Button variant="outline" size="sm">2</Button>
              <Button variant="outline" size="sm">
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSelectedOrder(null)} />
          <Card className="relative z-10 w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Buyurtma {selectedOrder.id}</CardTitle>
                {getStatusInfo(selectedOrder.status).badge}
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h3 className="font-medium text-foreground">Mijoz ma&apos;lumotlari</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Ism</p>
                    <p className="font-medium text-foreground">{selectedOrder.customer}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Telefon</p>
                    <p className="font-medium text-foreground">{selectedOrder.phone}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Email</p>
                    <p className="font-medium text-foreground">{selectedOrder.email}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">To&apos;lov usuli</p>
                    <p className="font-medium text-foreground">{selectedOrder.payment}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-medium text-foreground">Yetkazib berish manzili</h3>
                <p className="text-sm text-muted-foreground">{selectedOrder.address}</p>
              </div>

              <div className="space-y-4">
                <h3 className="font-medium text-foreground">Buyurtma tafsilotlari</h3>
                <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                  <div>
                    <p className="text-sm text-muted-foreground">Mahsulotlar soni</p>
                    <p className="text-lg font-bold text-foreground">{selectedOrder.items} ta</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Jami summa</p>
                    <p className="text-lg font-bold text-foreground">${selectedOrder.total.toLocaleString()}</p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <Button variant="outline" onClick={() => setSelectedOrder(null)}>
                  Yopish
                </Button>
                <Button className="bg-gradient-to-r from-primary to-accent">
                  Holatni o&apos;zgartirish
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
