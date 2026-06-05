"use client"

import { useState } from "react"
import { 
  Search, 
  Filter, 
  MoreHorizontal,
  Mail,
  Phone,
  MapPin,
  Eye,
  Edit,
  Trash2,
  ChevronLeft,
  ChevronRight,
  UserPlus,
  Users,
  UserCheck,
  TrendingUp
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const customers = [
  { 
    id: 1,
    name: "Aziza Karimova", 
    email: "aziza@mail.uz",
    phone: "+998 90 123 45 67",
    location: "Toshkent",
    orders: 12,
    spent: 4567,
    status: "active",
    joinDate: "2023-06-15",
    lastOrder: "2024-01-15"
  },
  { 
    id: 2,
    name: "Bobur Aliyev", 
    email: "bobur@mail.uz",
    phone: "+998 91 234 56 78",
    location: "Samarqand",
    orders: 8,
    spent: 2890,
    status: "active",
    joinDate: "2023-08-22",
    lastOrder: "2024-01-14"
  },
  { 
    id: 3,
    name: "Dilnoza Rahimova", 
    email: "dilnoza@mail.uz",
    phone: "+998 93 345 67 89",
    location: "Buxoro",
    orders: 5,
    spent: 1245,
    status: "active",
    joinDate: "2023-10-05",
    lastOrder: "2024-01-10"
  },
  { 
    id: 4,
    name: "Eldor Toshmatov", 
    email: "eldor@mail.uz",
    phone: "+998 94 456 78 90",
    location: "Farg'ona",
    orders: 15,
    spent: 6780,
    status: "vip",
    joinDate: "2023-03-18",
    lastOrder: "2024-01-12"
  },
  { 
    id: 5,
    name: "Feruza Saidova", 
    email: "feruza@mail.uz",
    phone: "+998 95 567 89 01",
    location: "Namangan",
    orders: 2,
    spent: 456,
    status: "inactive",
    joinDate: "2023-12-01",
    lastOrder: "2023-12-15"
  },
  { 
    id: 6,
    name: "Gulnora Mirova", 
    email: "gulnora@mail.uz",
    phone: "+998 90 678 90 12",
    location: "Andijon",
    orders: 9,
    spent: 3450,
    status: "active",
    joinDate: "2023-07-20",
    lastOrder: "2024-01-08"
  },
  { 
    id: 7,
    name: "Husan Kamolov", 
    email: "husan@mail.uz",
    phone: "+998 91 789 01 23",
    location: "Qarshi",
    orders: 20,
    spent: 8900,
    status: "vip",
    joinDate: "2023-02-10",
    lastOrder: "2024-01-14"
  },
  { 
    id: 8,
    name: "Iroda Nazarova", 
    email: "iroda@mail.uz",
    phone: "+998 93 890 12 34",
    location: "Urganch",
    orders: 4,
    spent: 890,
    status: "active",
    joinDate: "2023-11-15",
    lastOrder: "2024-01-05"
  },
]

const statuses = ["Barchasi", "Faol", "VIP", "Nofaol"]

const getStatusBadge = (status: string) => {
  switch (status) {
    case "active":
      return <Badge variant="success">Faol</Badge>
    case "vip":
      return <Badge className="bg-amber-500 text-white">VIP</Badge>
    case "inactive":
      return <Badge variant="secondary">Nofaol</Badge>
    default:
      return <Badge variant="secondary">{status}</Badge>
  }
}

export default function CustomersPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("Barchasi")
  const [selectedCustomer, setSelectedCustomer] = useState<typeof customers[0] | null>(null)
  const [showAddModal, setShowAddModal] = useState(false)

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         customer.phone.includes(searchQuery)
    const statusMap: Record<string, string> = { "Faol": "active", "VIP": "vip", "Nofaol": "inactive" }
    const matchesStatus = selectedStatus === "Barchasi" || customer.status === statusMap[selectedStatus]
    return matchesSearch && matchesStatus
  })

  const customerStats = {
    total: customers.length,
    active: customers.filter(c => c.status === "active").length,
    vip: customers.filter(c => c.status === "vip").length,
    newThisMonth: 3,
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Mijozlar</h1>
          <p className="text-muted-foreground">Mijozlar bazasini boshqaring va tahlil qiling</p>
        </div>
        <Button 
          onClick={() => setShowAddModal(true)}
          className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
        >
          <UserPlus className="w-4 h-4 mr-2" />
          Yangi mijoz
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Jami mijozlar</p>
              <p className="text-2xl font-bold text-foreground">{customerStats.total}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center">
              <UserCheck className="w-6 h-6 text-emerald-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Faol mijozlar</p>
              <p className="text-2xl font-bold text-foreground">{customerStats.active}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-amber-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">VIP mijozlar</p>
              <p className="text-2xl font-bold text-foreground">{customerStats.vip}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
              <UserPlus className="w-6 h-6 text-accent" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Bu oy yangi</p>
              <p className="text-2xl font-bold text-foreground">+{customerStats.newThisMonth}</p>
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
                placeholder="Ism, email yoki telefon bo'yicha qidirish..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex items-center gap-2">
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

      {/* Customers Table */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold">
            Mijozlar ro&apos;yxati
            <span className="ml-2 text-sm font-normal text-muted-foreground">
              ({filteredCustomers.length} ta topildi)
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="text-left py-3 px-6 text-xs font-medium text-muted-foreground uppercase tracking-wider">Mijoz</th>
                  <th className="text-left py-3 px-6 text-xs font-medium text-muted-foreground uppercase tracking-wider hidden md:table-cell">Joylashuv</th>
                  <th className="text-left py-3 px-6 text-xs font-medium text-muted-foreground uppercase tracking-wider hidden lg:table-cell">Buyurtmalar</th>
                  <th className="text-left py-3 px-6 text-xs font-medium text-muted-foreground uppercase tracking-wider">Xarajat</th>
                  <th className="text-left py-3 px-6 text-xs font-medium text-muted-foreground uppercase tracking-wider">Holat</th>
                  <th className="text-right py-3 px-6 text-xs font-medium text-muted-foreground uppercase tracking-wider">Amallar</th>
                </tr>
              </thead>
              <tbody>
                {filteredCustomers.map((customer) => (
                  <tr key={customer.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-10 h-10">
                          <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white text-sm">
                            {customer.name.split(" ").map(n => n[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-foreground">{customer.name}</p>
                          <p className="text-xs text-muted-foreground">{customer.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6 hidden md:table-cell">
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="w-3 h-3" />
                        {customer.location}
                      </div>
                    </td>
                    <td className="py-4 px-6 hidden lg:table-cell">
                      <span className="text-foreground">{customer.orders} ta</span>
                    </td>
                    <td className="py-4 px-6">
                      <span className="font-semibold text-foreground">${customer.spent.toLocaleString()}</span>
                    </td>
                    <td className="py-4 px-6">
                      {getStatusBadge(customer.status)}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center justify-end gap-1">
                        <button 
                          onClick={() => setSelectedCustomer(customer)}
                          className="p-2 hover:bg-muted rounded-lg transition-colors" 
                          title="Ko'rish"
                        >
                          <Eye className="w-4 h-4 text-muted-foreground" />
                        </button>
                        <button className="p-2 hover:bg-muted rounded-lg transition-colors" title="Tahrirlash">
                          <Edit className="w-4 h-4 text-muted-foreground" />
                        </button>
                        <button className="p-2 hover:bg-red-50 rounded-lg transition-colors" title="O'chirish">
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between p-4 border-t border-border">
            <p className="text-sm text-muted-foreground">
              1-{filteredCustomers.length} / {filteredCustomers.length} ta mijoz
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

      {/* Customer Detail Modal */}
      {selectedCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSelectedCustomer(null)} />
          <Card className="relative z-10 w-full max-w-lg mx-4">
            <CardHeader>
              <div className="flex items-center gap-4">
                <Avatar className="w-14 h-14">
                  <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white text-lg">
                    {selectedCustomer.name.split(" ").map(n => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle>{selectedCustomer.name}</CardTitle>
                  <div className="mt-1">{getStatusBadge(selectedCustomer.status)}</div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <Mail className="w-3 h-3" /> Email
                  </p>
                  <p className="text-sm font-medium text-foreground">{selectedCustomer.email}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <Phone className="w-3 h-3" /> Telefon
                  </p>
                  <p className="text-sm font-medium text-foreground">{selectedCustomer.phone}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> Joylashuv
                  </p>
                  <p className="text-sm font-medium text-foreground">{selectedCustomer.location}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">A&apos;zo bo&apos;lgan</p>
                  <p className="text-sm font-medium text-foreground">{selectedCustomer.joinDate}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 p-4 bg-muted/50 rounded-lg">
                <div className="text-center">
                  <p className="text-2xl font-bold text-foreground">{selectedCustomer.orders}</p>
                  <p className="text-xs text-muted-foreground">Buyurtmalar</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-foreground">${selectedCustomer.spent}</p>
                  <p className="text-xs text-muted-foreground">Jami xarajat</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-foreground">${Math.round(selectedCustomer.spent / selectedCustomer.orders)}</p>
                  <p className="text-xs text-muted-foreground">O&apos;rtacha</p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs text-muted-foreground">So&apos;nggi buyurtma</p>
                <p className="text-sm font-medium text-foreground">{selectedCustomer.lastOrder}</p>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <Button variant="outline" onClick={() => setSelectedCustomer(null)}>
                  Yopish
                </Button>
                <Button className="bg-gradient-to-r from-primary to-accent">
                  Xabar yuborish
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Add Customer Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowAddModal(false)} />
          <Card className="relative z-10 w-full max-w-lg mx-4">
            <CardHeader>
              <CardTitle>Yangi mijoz qo&apos;shish</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">To&apos;liq ism</label>
                <Input placeholder="Mijoz ismini kiriting" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email</label>
                  <Input type="email" placeholder="email@misol.uz" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Telefon</label>
                  <Input placeholder="+998 90 123 45 67" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Joylashuv</label>
                <Input placeholder="Shahar" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Izoh</label>
                <textarea 
                  className="w-full h-20 px-3 py-2 rounded-lg border border-input bg-background text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="Qo'shimcha ma'lumot..."
                />
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <Button variant="outline" onClick={() => setShowAddModal(false)}>
                  Bekor qilish
                </Button>
                <Button className="bg-gradient-to-r from-primary to-accent">
                  Saqlash
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
