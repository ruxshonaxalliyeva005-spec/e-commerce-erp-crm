"use client"

import Link from "next/link"
import { 
  ShoppingBag, 
  BarChart3, 
  Users, 
  Package, 
  Zap, 
  Shield, 
  ArrowRight,
  Star,
  CheckCircle2,
  Menu,
  X
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useState } from "react"

const features = [
  {
    icon: Package,
    title: "Mahsulot Boshqaruvi",
    description: "Barcha mahsulotlaringizni bir joydan boshqaring. Inventar, narxlar va tavsiflarni oson yangilang."
  },
  {
    icon: BarChart3,
    title: "Real-time Analitika",
    description: "Sotuvlar, daromad va mijozlar xatti-harakatlarini real vaqtda kuzating."
  },
  {
    icon: Users,
    title: "Mijozlar Bazasi",
    description: "Mijozlaringiz haqida to'liq ma'lumot. Xarid tarixi va afzalliklarini bilib oling."
  },
  {
    icon: Zap,
    title: "Tezkor Buyurtmalar",
    description: "Buyurtmalarni qabul qilish, qayta ishlash va yetkazib berish jarayonini avtomatlashtiring."
  },
  {
    icon: Shield,
    title: "Xavfsiz To'lovlar",
    description: "Barcha to'lov tizimlari bilan integratsiya. Ma'lumotlaringiz xavfsiz."
  },
  {
    icon: Star,
    title: "Mijoz Baholari",
    description: "Mijoz sharhlarini to'plang va mahsulotlaringizni yaxshilang."
  }
]

const testimonials = [
  {
    name: "Aziza Karimova",
    role: "Fashion Boutique Egasi",
    content: "ShopFlow bizning onlayn do'konimizni boshqarishni juda osonlashtirdi. Endi buyurtmalarni kuzatish bir zumda!",
    avatar: "AK"
  },
  {
    name: "Bobur Aliyev",
    role: "Elektronika Do'koni",
    content: "Analitika funksiyasi ajoyib. Qaysi mahsulotlar yaxshi sotilayotganini darhol ko'raman.",
    avatar: "BA"
  },
  {
    name: "Dilnoza Rahimova",
    role: "Kosmetika Brendи",
    content: "Mijozlar bazasini boshqarish hech qachon bunday oson bo'lmagan. 5 yulduz!",
    avatar: "DR"
  }
]

const stats = [
  { value: "10K+", label: "Faol Do'konlar" },
  { value: "500K+", label: "Kunlik Buyurtmalar" },
  { value: "99.9%", label: "Uptime" },
  { value: "24/7", label: "Qo'llab-quvvatlash" }
]

export function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-foreground">Cloud ERP</span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <Link href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Imkoniyatlar
              </Link>
              <Link href="#testimonials" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Fikrlar
              </Link>
              <Link href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Narxlar
              </Link>
            </div>

            <div className="hidden md:flex items-center gap-3">
              <Link href="/login">
                <Button variant="ghost" size="sm">Kirish</Button>
              </Link>
              <Link href="/register">
                <Button size="sm" className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity">
                  Boshlash
                </Button>
              </Link>
            </div>

            <button 
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-background border-b border-border">
            <div className="px-4 py-4 space-y-3">
              <Link href="#features" className="block text-sm text-muted-foreground hover:text-foreground">
                Imkoniyatlar
              </Link>
              <Link href="#testimonials" className="block text-sm text-muted-foreground hover:text-foreground">
                Fikrlar
              </Link>
              <Link href="#pricing" className="block text-sm text-muted-foreground hover:text-foreground">
                Narxlar
              </Link>
              <div className="pt-3 flex flex-col gap-2">
                <Link href="/login">
                  <Button variant="outline" className="w-full">Kirish</Button>
                </Link>
                <Link href="/register">
                  <Button className="w-full bg-gradient-to-r from-primary to-accent">Boshlash</Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Zap className="w-4 h-4" />
              Yangi: AI yordamida avtomatik inventar boshqaruvi
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
              Zamonaviy{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Cloud ERP
              </span>{" "}
              platformasi
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              CRM, ERP va WMS tizimlarini bir joyda boshqaring. 
              Savdo, ombor va mijozlar bilan ishlashni avtomatlashtiring.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register">
                <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity text-base px-8">
                  Bepul boshlash
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-base px-8">
                  Demo ko&apos;rish
                </Button>
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="text-center p-6 rounded-2xl bg-card border border-border hover:shadow-lg transition-shadow"
              >
                <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="mt-2 text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              Kuchli imkoniyatlar
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Biznesingizni rivojlantirish uchun zarur bo&apos;lgan barcha vositalar
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="group hover:shadow-xl transition-all duration-300 border-border hover:border-primary/30 overflow-hidden"
              >
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              Mijozlar fikrlari
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Bizning platformadan foydalanayotgan tadbirkorlar nimalar deydi
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow border-border">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-foreground mb-6 leading-relaxed">&ldquo;{testimonial.content}&rdquo;</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-medium text-sm">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <div className="font-medium text-foreground">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              Oddiy va shaffof narxlar
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Har qanday hajmdagi biznes uchun mos tarif tanlang
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Starter Plan */}
            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="text-lg font-semibold text-foreground">Starter</div>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-foreground">$29</span>
                  <span className="text-muted-foreground">/oy</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">Kichik bizneslar uchun</p>
                <ul className="mt-6 space-y-3">
                  {["100 ta mahsulot", "1000 ta buyurtma/oy", "Asosiy analitika", "Email qo'llab-quvvatlash"].map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-foreground">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" className="w-full mt-6">Tanlash</Button>
              </CardContent>
            </Card>

            {/* Pro Plan */}
            <Card className="border-primary shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent" />
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="text-lg font-semibold text-foreground">Pro</div>
                  <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">
                    Mashhur
                  </span>
                </div>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-foreground">$79</span>
                  <span className="text-muted-foreground">/oy</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">O&apos;sib borayotgan bizneslar uchun</p>
                <ul className="mt-6 space-y-3">
                  {["Cheksiz mahsulotlar", "Cheksiz buyurtmalar", "Kengaytirilgan analitika", "24/7 qo'llab-quvvatlash", "API integratsiya"].map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-foreground">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button className="w-full mt-6 bg-gradient-to-r from-primary to-accent hover:opacity-90">
                  Tanlash
                </Button>
              </CardContent>
            </Card>

            {/* Enterprise Plan */}
            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="text-lg font-semibold text-foreground">Enterprise</div>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-foreground">$199</span>
                  <span className="text-muted-foreground">/oy</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">Katta kompaniyalar uchun</p>
                <ul className="mt-6 space-y-3">
                  {["Barcha Pro imkoniyatlari", "Shaxsiy menejer", "Custom integratsiyalar", "SLA kafolat", "On-premise variantlar"].map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-foreground">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" className="w-full mt-6">Bog&apos;lanish</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="p-10 rounded-3xl bg-card border border-border">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              Bugun boshlashga tayyormisiz?
            </h2>
    <div className="text-lg text-muted-foreground max-w-2xl mx-auto">
              CRM, ERP va WMS imkoniyatlarini 14 kun bepul sinab ko&apos;ring.
            </div>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto text-base px-8">
                  Bepul boshlash
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-base px-8">
                  Demo ko&apos;rish
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <ShoppingBag className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold text-foreground">Cloud ERP</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <Link href="#" className="hover:text-foreground transition-colors">Maxfiylik</Link>
              <Link href="#" className="hover:text-foreground transition-colors">Shartlar</Link>
              <Link href="#" className="hover:text-foreground transition-colors">Bog&apos;lanish</Link>
            </div>
            <div className="text-sm text-muted-foreground">
              2024 Cloud ERP. Barcha huquqlar himoyalangan.
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
