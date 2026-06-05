"use client"

import { useState, useMemo, useCallback, memo } from "react"
import Image from "next/image"
import { 
  Plus, 
  Search, 
  Filter, 
  Edit,
  Trash2,
  Eye,
  Package,
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  Shirt,
  X,
  Check,
  AlertTriangle
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

interface Product {
  id: number
  name: string
  sku: string
  category: string
  season: string
  price: number
  stock: number
  status: string
  image: string
  description: string
}

const initialProducts: Product[] = [
  // Qishki kiyimlar
  { id: 1, name: "Qishki Kurtka", sku: "WNT-JKT-001", category: "Kiyimlar", season: "Qish", price: 189, stock: 45, status: "active", image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400&h=400&fit=crop", description: "Issiq qishki kurtka" },
  { id: 2, name: "Junli Sviter", sku: "WNT-SWT-002", category: "Kiyimlar", season: "Qish", price: 79, stock: 67, status: "active", image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=400&h=400&fit=crop", description: "Yumshoq junli sviter" },
  { id: 3, name: "Qishki Palto", sku: "WNT-COT-003", category: "Kiyimlar", season: "Qish", price: 249, stock: 23, status: "active", image: "https://images.unsplash.com/photo-1544923246-77307dd628b9?w=400&h=400&fit=crop", description: "Elegant qishki palto" },
  
  // Yozgi kiyimlar
  { id: 4, name: "Yozgi Futbolka", sku: "SMR-TSH-001", category: "Kiyimlar", season: "Yoz", price: 29, stock: 150, status: "active", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop", description: "Yengil paxta futbolka" },
  { id: 5, name: "Yozgi Ko'ylak", sku: "SMR-DRS-002", category: "Kiyimlar", season: "Yoz", price: 59, stock: 89, status: "active", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=400&fit=crop", description: "Chiroyli yozgi ko'ylak" },
  { id: 6, name: "Yozgi Shim", sku: "SMR-PNT-003", category: "Kiyimlar", season: "Yoz", price: 45, stock: 78, status: "active", image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400&h=400&fit=crop", description: "Yengil yozgi shim" },
  
  // Kuzgi kiyimlar
  { id: 7, name: "Kuzgi Kurtka", sku: "AUT-JKT-001", category: "Kiyimlar", season: "Kuz", price: 129, stock: 56, status: "active", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop", description: "O'rtacha issiqlikdagi kurtka" },
  { id: 8, name: "Kuzgi Kardigan", sku: "AUT-CRD-002", category: "Kiyimlar", season: "Kuz", price: 69, stock: 43, status: "active", image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=400&fit=crop", description: "Elegant kuzgi kardigan" },
  { id: 9, name: "Kuzgi Hoodie", sku: "AUT-HOD-003", category: "Kiyimlar", season: "Kuz", price: 55, stock: 92, status: "active", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop", description: "Qulay sport hoodie" },
  
  // Bahorgi kiyimlar
  { id: 10, name: "Bahorgi Kurtka", sku: "SPR-JKT-001", category: "Kiyimlar", season: "Bahor", price: 99, stock: 67, status: "active", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=400&fit=crop", description: "Yengil bahorgi kurtka" },
  { id: 11, name: "Bahorgi Bluzka", sku: "SPR-BLZ-002", category: "Kiyimlar", season: "Bahor", price: 49, stock: 84, status: "active", image: "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=400&h=400&fit=crop", description: "Nafis bahorgi bluzka" },
  { id: 12, name: "Bahorgi Ko'ylak", sku: "SPR-DRS-003", category: "Kiyimlar", season: "Bahor", price: 75, stock: 0, status: "out_of_stock", image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=400&fit=crop", description: "Gullangan bahorgi ko'ylak" },
  
  // Etiklar
  { id: 13, name: "Qishki Etik", sku: "SHO-BOT-001", category: "Oyoq kiyim", season: "Qish", price: 159, stock: 34, status: "active", image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=400&h=400&fit=crop", description: "Issiq qishki etik" },
  { id: 14, name: "Charm Etik", sku: "SHO-BOT-002", category: "Oyoq kiyim", season: "Kuz", price: 199, stock: 28, status: "active", image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=400&h=400&fit=crop", description: "Sifatli charm etik" },
  { id: 15, name: "Ayollar Etik", sku: "SHO-BOT-003", category: "Oyoq kiyim", season: "Qish", price: 179, stock: 41, status: "active", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=400&fit=crop", description: "Zamonaviy ayollar etigi" },
  
  // Tuflilar
  { id: 16, name: "Klassik Tufli", sku: "SHO-FRM-001", category: "Oyoq kiyim", season: "Bahor", price: 129, stock: 52, status: "active", image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=400&h=400&fit=crop", description: "Erkaklar klassik tuflisi" },
  { id: 17, name: "Ayollar Tufli", sku: "SHO-FRM-002", category: "Oyoq kiyim", season: "Yoz", price: 99, stock: 63, status: "active", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=400&fit=crop", description: "Elegant ayollar tuflisi" },
  { id: 18, name: "Oxford Tufli", sku: "SHO-FRM-003", category: "Oyoq kiyim", season: "Kuz", price: 149, stock: 8, status: "low_stock", image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=400&h=400&fit=crop", description: "Klassik Oxford tufli" },
  
  // Krossovkalar
  { id: 19, name: "Sport Krossovka", sku: "SHO-SNK-001", category: "Oyoq kiyim", season: "Yoz", price: 119, stock: 87, status: "active", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop", description: "Qulay sport krossovkasi" },
  { id: 20, name: "Nike Air Max", sku: "SHO-SNK-002", category: "Oyoq kiyim", season: "Bahor", price: 159, stock: 45, status: "active", image: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=400&h=400&fit=crop", description: "Nike Air Max krossovka" },
  { id: 21, name: "Adidas Ultraboost", sku: "SHO-SNK-003", category: "Oyoq kiyim", season: "Yoz", price: 179, stock: 0, status: "out_of_stock", image: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?w=400&h=400&fit=crop", description: "Adidas Ultraboost yugurish" },
  
  // Koftalar
  { id: 22, name: "Klassik Kofta", sku: "TOP-KFT-001", category: "Kiyimlar", season: "Kuz", price: 65, stock: 73, status: "active", image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=400&h=400&fit=crop", description: "Erkaklar klassik koftasi" },
  { id: 23, name: "Ayollar Kofta", sku: "TOP-KFT-002", category: "Kiyimlar", season: "Bahor", price: 55, stock: 91, status: "active", image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=400&fit=crop", description: "Nafis ayollar koftasi" },
  { id: 24, name: "Trikotaj Kofta", sku: "TOP-KFT-003", category: "Kiyimlar", season: "Qish", price: 85, stock: 38, status: "active", image: "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=400&h=400&fit=crop", description: "Issiq trikotaj kofta" },
  
  // Ko'ylaklar
  { id: 25, name: "Erkaklar Ko'ylagi", sku: "TOP-SHR-001", category: "Kiyimlar", season: "Bahor", price: 59, stock: 82, status: "active", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=400&fit=crop", description: "Klassik erkaklar ko'ylagi" },
  { id: 26, name: "Ayollar Bluzka", sku: "TOP-SHR-002", category: "Kiyimlar", season: "Yoz", price: 49, stock: 95, status: "active", image: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=400&h=400&fit=crop", description: "Elegant ayollar bluzka" },
  { id: 27, name: "Polo Ko'ylak", sku: "TOP-SHR-003", category: "Kiyimlar", season: "Yoz", price: 45, stock: 110, status: "active", image: "https://images.unsplash.com/photo-1625910513413-5fc420e8e51d?w=400&h=400&fit=crop", description: "Sport Polo ko'ylak" },
  
  // Futbolkalar
  { id: 28, name: "Grafik Futbolka", sku: "TOP-TSH-001", category: "Kiyimlar", season: "Yoz", price: 35, stock: 120, status: "active", image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=400&h=400&fit=crop", description: "Zamonaviy grafik futbolka" },
  { id: 29, name: "Oddiy Futbolka", sku: "TOP-TSH-002", category: "Kiyimlar", season: "Yoz", price: 25, stock: 200, status: "active", image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=400&h=400&fit=crop", description: "Paxta oddiy futbolka" },
  { id: 30, name: "Oversize Futbolka", sku: "TOP-TSH-003", category: "Kiyimlar", season: "Yoz", price: 39, stock: 85, status: "active", image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400&h=400&fit=crop", description: "Trendy oversize futbolka" },
]

const categories = ["Barchasi", "Kiyimlar", "Oyoq kiyim"]
const seasons = ["Barchasi", "Qish", "Yoz", "Kuz", "Bahor"]

// Memoized Badge components
const StatusBadge = memo(function StatusBadge({ status, stock }: { status: string; stock: number }) {
  if (status === "out_of_stock" || stock === 0) {
    return <Badge variant="destructive">Tugagan</Badge>
  }
  if (status === "low_stock" || stock < 10) {
    return <Badge className="bg-amber-500/10 text-amber-600 border-amber-200">Kam qoldi</Badge>
  }
  return <Badge className="bg-emerald-500/10 text-emerald-600 border-emerald-200">Mavjud</Badge>
})

const SeasonBadge = memo(function SeasonBadge({ season }: { season: string }) {
  const colors: Record<string, string> = {
    "Qish": "bg-blue-500/10 text-blue-600 border-blue-200",
    "Yoz": "bg-orange-500/10 text-orange-600 border-orange-200",
    "Kuz": "bg-amber-500/10 text-amber-600 border-amber-200",
    "Bahor": "bg-green-500/10 text-green-600 border-green-200"
  }
  return <Badge className={colors[season]}>{season}</Badge>
})

// Memoized Product Card
const ProductCard = memo(function ProductCard({ 
  product, 
  onView, 
  onEdit, 
  onDelete 
}: { 
  product: Product
  onView: () => void
  onEdit: () => void
  onDelete: () => void
}) {
  return (
    <Card className="border-0 shadow-md hover:shadow-xl transition-all duration-200 overflow-hidden group">
      <div className="relative aspect-square overflow-hidden bg-muted">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        <div className="absolute top-3 left-3">
          <SeasonBadge season={product.season} />
        </div>
        <div className="absolute top-3 right-3">
          <StatusBadge status={product.status} stock={product.stock} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-200">
          <div className="flex items-center gap-2">
            <button 
              onClick={(e) => { e.stopPropagation(); onView(); }}
              className="flex-1 py-2 bg-white/90 backdrop-blur-sm rounded-lg text-sm font-medium text-foreground hover:bg-white transition-colors active:scale-95"
            >
              <Eye className="w-4 h-4 inline mr-2" />
              {"Ko'rish"}
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); onEdit(); }}
              className="p-2 bg-white/90 backdrop-blur-sm rounded-lg hover:bg-white transition-colors active:scale-95"
            >
              <Edit className="w-4 h-4 text-foreground" />
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); onDelete(); }}
              className="p-2 bg-red-500/90 backdrop-blur-sm rounded-lg hover:bg-red-500 transition-colors active:scale-95"
            >
              <Trash2 className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      </div>
      <CardContent className="p-4">
        <div className="space-y-2">
          <h3 className="font-semibold text-foreground line-clamp-1">{product.name}</h3>
          <p className="text-xs text-muted-foreground font-mono">{product.sku}</p>
          <p className="text-sm text-muted-foreground line-clamp-1">{product.description}</p>
          <div className="flex items-center justify-between pt-2">
            <span className="text-lg font-bold text-primary">${product.price}</span>
            <span className="text-sm text-muted-foreground">Qoldiq: {product.stock}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
})

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>(initialProducts)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("Barchasi")
  const [selectedSeason, setSelectedSeason] = useState("Barchasi")
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 12

  // New product form state
  const [newProduct, setNewProduct] = useState({
    name: "",
    sku: "",
    category: "",
    season: "",
    price: "",
    stock: "",
    description: "",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop"
  })

  // Memoized filtered products
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           product.sku.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = selectedCategory === "Barchasi" || product.category === selectedCategory
      const matchesSeason = selectedSeason === "Barchasi" || product.season === selectedSeason
      return matchesSearch && matchesCategory && matchesSeason
    })
  }, [products, searchQuery, selectedCategory, selectedSeason])

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage
    return filteredProducts.slice(start, start + itemsPerPage)
  }, [filteredProducts, currentPage])

  // Stats
  const stats = useMemo(() => ({
    total: products.length,
    available: products.filter(p => p.stock > 10).length,
    clothes: products.filter(p => p.category === "Kiyimlar").length,
    shoes: products.filter(p => p.category === "Oyoq kiyim").length
  }), [products])

  // Handlers
  const handleAddProduct = useCallback(() => {
    if (!newProduct.name || !newProduct.category || !newProduct.season) return
    
    const product: Product = {
      id: Math.max(...products.map(p => p.id)) + 1,
      name: newProduct.name,
      sku: newProduct.sku || `SKU-${Date.now()}`,
      category: newProduct.category,
      season: newProduct.season,
      price: parseFloat(newProduct.price) || 0,
      stock: parseInt(newProduct.stock) || 0,
      status: parseInt(newProduct.stock) > 10 ? "active" : parseInt(newProduct.stock) > 0 ? "low_stock" : "out_of_stock",
      image: newProduct.image,
      description: newProduct.description
    }
    
    setProducts(prev => [product, ...prev])
    setShowAddModal(false)
    setNewProduct({
      name: "", sku: "", category: "", season: "", price: "", stock: "", description: "",
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop"
    })
  }, [newProduct, products])

  const handleEditProduct = useCallback(() => {
    if (!editingProduct) return
    
    setProducts(prev => prev.map(p => 
      p.id === editingProduct.id ? {
        ...editingProduct,
        status: editingProduct.stock > 10 ? "active" : editingProduct.stock > 0 ? "low_stock" : "out_of_stock"
      } : p
    ))
    setShowEditModal(false)
    setEditingProduct(null)
  }, [editingProduct])

  const handleDeleteProduct = useCallback(() => {
    if (!selectedProduct) return
    setProducts(prev => prev.filter(p => p.id !== selectedProduct.id))
    setShowDeleteModal(false)
    setSelectedProduct(null)
  }, [selectedProduct])

  const openEditModal = useCallback((product: Product) => {
    setEditingProduct({ ...product })
    setShowEditModal(true)
  }, [])

  const openDeleteModal = useCallback((product: Product) => {
    setSelectedProduct(product)
    setShowDeleteModal(true)
  }, [])

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Mahsulotlar</h1>
          <p className="text-muted-foreground">Barcha mahsulotlaringizni boshqaring</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-muted rounded-lg p-1">
            <button 
              onClick={() => setViewMode("grid")}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors active:scale-95 ${viewMode === "grid" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              Grid
            </button>
            <button 
              onClick={() => setViewMode("table")}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors active:scale-95 ${viewMode === "table" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              Jadval
            </button>
          </div>
          <Button 
            onClick={() => setShowAddModal(true)}
            className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-all active:scale-95"
          >
            <Plus className="w-4 h-4 mr-2" />
            Yangi mahsulot
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-0 shadow-md hover:shadow-lg transition-shadow">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
              <Package className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Jami mahsulotlar</p>
              <p className="text-2xl font-bold text-foreground">{stats.total}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md hover:shadow-lg transition-shadow">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 flex items-center justify-center">
              <ShoppingBag className="w-6 h-6 text-emerald-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Mavjud</p>
              <p className="text-2xl font-bold text-foreground">{stats.available}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md hover:shadow-lg transition-shadow">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-500/5 flex items-center justify-center">
              <Shirt className="w-6 h-6 text-amber-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Kiyimlar</p>
              <p className="text-2xl font-bold text-foreground">{stats.clothes}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md hover:shadow-lg transition-shadow">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500/20 to-violet-500/5 flex items-center justify-center">
              <Package className="w-6 h-6 text-violet-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Oyoq kiyim</p>
              <p className="text-2xl font-bold text-foreground">{stats.shoes}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="border-0 shadow-md">
        <CardContent className="p-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Mahsulot nomi yoki SKU bo'yicha qidirish..."
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                className="pl-10"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Filter className="w-4 h-4 text-muted-foreground shrink-0" />
              <span className="text-sm text-muted-foreground">Kategoriya:</span>
              {categories.map(category => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => { setSelectedCategory(category); setCurrentPage(1); }}
                  className={`transition-all active:scale-95 ${selectedCategory === category ? "bg-primary" : ""}`}
                >
                  {category}
                </Button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm text-muted-foreground">Mavsum:</span>
              {seasons.map(season => (
                <Button
                  key={season}
                  variant={selectedSeason === season ? "default" : "outline"}
                  size="sm"
                  onClick={() => { setSelectedSeason(season); setCurrentPage(1); }}
                  className={`transition-all active:scale-95 ${selectedSeason === season ? "bg-primary" : ""}`}
                >
                  {season}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Products Grid View */}
      {viewMode === "grid" ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {paginatedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onView={() => setSelectedProduct(product)}
              onEdit={() => openEditModal(product)}
              onDelete={() => openDeleteModal(product)}
            />
          ))}
        </div>
      ) : (
        /* Products Table View */
        <Card className="border-0 shadow-md">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold">
              {"Mahsulotlar ro'yxati"}
              <span className="ml-2 text-sm font-normal text-muted-foreground">
                ({filteredProducts.length} ta topildi)
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="text-left py-3 px-6 text-xs font-medium text-muted-foreground uppercase tracking-wider">Mahsulot</th>
                    <th className="text-left py-3 px-6 text-xs font-medium text-muted-foreground uppercase tracking-wider hidden md:table-cell">SKU</th>
                    <th className="text-left py-3 px-6 text-xs font-medium text-muted-foreground uppercase tracking-wider hidden lg:table-cell">Mavsum</th>
                    <th className="text-left py-3 px-6 text-xs font-medium text-muted-foreground uppercase tracking-wider">Narx</th>
                    <th className="text-left py-3 px-6 text-xs font-medium text-muted-foreground uppercase tracking-wider">Qoldiq</th>
                    <th className="text-left py-3 px-6 text-xs font-medium text-muted-foreground uppercase tracking-wider">Holat</th>
                    <th className="text-right py-3 px-6 text-xs font-medium text-muted-foreground uppercase tracking-wider">Amallar</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedProducts.map((product) => (
                    <tr key={product.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-14 h-14 rounded-lg overflow-hidden relative bg-muted flex-shrink-0">
                            <Image src={product.image} alt={product.name} fill sizes="56px" className="object-cover" loading="lazy" />
                          </div>
                          <div>
                            <span className="font-medium text-foreground block">{product.name}</span>
                            <span className="text-xs text-muted-foreground">{product.category}</span>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6 hidden md:table-cell">
                        <span className="text-sm text-muted-foreground font-mono">{product.sku}</span>
                      </td>
                      <td className="py-4 px-6 hidden lg:table-cell">
                        <SeasonBadge season={product.season} />
                      </td>
                      <td className="py-4 px-6">
                        <span className="font-semibold text-foreground">${product.price}</span>
                      </td>
                      <td className="py-4 px-6">
                        <span className="text-foreground">{product.stock}</span>
                      </td>
                      <td className="py-4 px-6">
                        <StatusBadge status={product.status} stock={product.stock} />
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center justify-end gap-1">
                          <button 
                            className="p-2 hover:bg-muted rounded-lg transition-colors active:scale-95" 
                            title="Ko'rish"
                            onClick={() => setSelectedProduct(product)}
                          >
                            <Eye className="w-4 h-4 text-muted-foreground" />
                          </button>
                          <button 
                            className="p-2 hover:bg-muted rounded-lg transition-colors active:scale-95" 
                            title="Tahrirlash"
                            onClick={() => openEditModal(product)}
                          >
                            <Edit className="w-4 h-4 text-muted-foreground" />
                          </button>
                          <button 
                            className="p-2 hover:bg-red-50 rounded-lg transition-colors active:scale-95" 
                            title="O'chirish"
                            onClick={() => openDeleteModal(product)}
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(p => p - 1)}
            className="active:scale-95"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
            <Button
              key={page}
              variant={currentPage === page ? "default" : "outline"}
              size="sm"
              onClick={() => setCurrentPage(page)}
              className={`active:scale-95 ${currentPage === page ? "bg-primary" : ""}`}
            >
              {page}
            </Button>
          ))}
          <Button 
            variant="outline" 
            size="sm" 
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(p => p + 1)}
            className="active:scale-95"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      )}

      {/* Product Detail Modal */}
      {selectedProduct && !showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedProduct(null)} />
          <Card className="relative z-10 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
            <button 
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 p-2 hover:bg-muted rounded-lg transition-colors z-10 active:scale-95"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="grid md:grid-cols-2 gap-0">
              <div className="relative aspect-square md:aspect-auto md:h-full min-h-[300px]">
                <Image src={selectedProduct.image} alt={selectedProduct.name} fill className="object-cover" />
              </div>
              <div className="p-6 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <SeasonBadge season={selectedProduct.season} />
                  <StatusBadge status={selectedProduct.status} stock={selectedProduct.stock} />
                  <Badge variant="secondary">{selectedProduct.category}</Badge>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-foreground">{selectedProduct.name}</h2>
                  <p className="text-sm text-muted-foreground font-mono mt-1">{selectedProduct.sku}</p>
                </div>
                <p className="text-muted-foreground">{selectedProduct.description}</p>
                <div className="flex items-center justify-between py-4 border-y border-border">
                  <div>
                    <p className="text-sm text-muted-foreground">Narxi</p>
                    <p className="text-3xl font-bold text-primary">${selectedProduct.price}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Qoldiq</p>
                    <p className="text-2xl font-bold text-foreground">{selectedProduct.stock} dona</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button 
                    className="flex-1 bg-gradient-to-r from-primary to-accent hover:opacity-90 active:scale-95"
                    onClick={() => { setSelectedProduct(null); openEditModal(selectedProduct); }}
                  >
                    <Edit className="w-4 h-4 mr-2" />
                    Tahrirlash
                  </Button>
                  <Button 
                    variant="outline" 
                    className="text-red-500 border-red-200 hover:bg-red-50 active:scale-95"
                    onClick={() => { setSelectedProduct(null); openDeleteModal(selectedProduct); }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowAddModal(false)} />
          <Card className="relative z-10 w-full max-w-lg mx-4 animate-in fade-in zoom-in-95 duration-200">
            <CardHeader>
              <CardTitle>{"Yangi mahsulot qo'shish"}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Mahsulot nomi *</label>
                <Input 
                  placeholder="Mahsulot nomini kiriting" 
                  value={newProduct.name}
                  onChange={(e) => setNewProduct(p => ({ ...p, name: e.target.value }))}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">SKU</label>
                  <Input 
                    placeholder="SKU kodi" 
                    value={newProduct.sku}
                    onChange={(e) => setNewProduct(p => ({ ...p, sku: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Kategoriya *</label>
                  <select 
                    className="w-full h-10 px-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    value={newProduct.category}
                    onChange={(e) => setNewProduct(p => ({ ...p, category: e.target.value }))}
                  >
                    <option value="">Tanlang</option>
                    <option value="Kiyimlar">Kiyimlar</option>
                    <option value="Oyoq kiyim">Oyoq kiyim</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Mavsum *</label>
                  <select 
                    className="w-full h-10 px-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    value={newProduct.season}
                    onChange={(e) => setNewProduct(p => ({ ...p, season: e.target.value }))}
                  >
                    <option value="">Tanlang</option>
                    <option value="Qish">Qish</option>
                    <option value="Yoz">Yoz</option>
                    <option value="Kuz">Kuz</option>
                    <option value="Bahor">Bahor</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Rasm URL</label>
                  <Input 
                    placeholder="https://..." 
                    value={newProduct.image}
                    onChange={(e) => setNewProduct(p => ({ ...p, image: e.target.value }))}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Narx ($)</label>
                  <Input 
                    type="number" 
                    placeholder="0.00" 
                    value={newProduct.price}
                    onChange={(e) => setNewProduct(p => ({ ...p, price: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Qoldiq</label>
                  <Input 
                    type="number" 
                    placeholder="0" 
                    value={newProduct.stock}
                    onChange={(e) => setNewProduct(p => ({ ...p, stock: e.target.value }))}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Tavsif</label>
                <textarea 
                  className="w-full h-24 px-3 py-2 rounded-lg border border-input bg-background text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="Mahsulot haqida qisqacha..."
                  value={newProduct.description}
                  onChange={(e) => setNewProduct(p => ({ ...p, description: e.target.value }))}
                />
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <Button variant="outline" onClick={() => setShowAddModal(false)} className="active:scale-95">
                  Bekor qilish
                </Button>
                <Button 
                  className="bg-gradient-to-r from-primary to-accent active:scale-95"
                  onClick={handleAddProduct}
                  disabled={!newProduct.name || !newProduct.category || !newProduct.season}
                >
                  <Check className="w-4 h-4 mr-2" />
                  Saqlash
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Edit Product Modal */}
      {showEditModal && editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowEditModal(false)} />
          <Card className="relative z-10 w-full max-w-lg mx-4 animate-in fade-in zoom-in-95 duration-200">
            <CardHeader>
              <CardTitle>Mahsulotni tahrirlash</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Mahsulot nomi</label>
                <Input 
                  value={editingProduct.name}
                  onChange={(e) => setEditingProduct(p => p ? { ...p, name: e.target.value } : null)}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">SKU</label>
                  <Input 
                    value={editingProduct.sku}
                    onChange={(e) => setEditingProduct(p => p ? { ...p, sku: e.target.value } : null)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Kategoriya</label>
                  <select 
                    className="w-full h-10 px-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    value={editingProduct.category}
                    onChange={(e) => setEditingProduct(p => p ? { ...p, category: e.target.value } : null)}
                  >
                    <option value="Kiyimlar">Kiyimlar</option>
                    <option value="Oyoq kiyim">Oyoq kiyim</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Mavsum</label>
                  <select 
                    className="w-full h-10 px-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    value={editingProduct.season}
                    onChange={(e) => setEditingProduct(p => p ? { ...p, season: e.target.value } : null)}
                  >
                    <option value="Qish">Qish</option>
                    <option value="Yoz">Yoz</option>
                    <option value="Kuz">Kuz</option>
                    <option value="Bahor">Bahor</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Rasm URL</label>
                  <Input 
                    value={editingProduct.image}
                    onChange={(e) => setEditingProduct(p => p ? { ...p, image: e.target.value } : null)}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Narx ($)</label>
                  <Input 
                    type="number" 
                    value={editingProduct.price}
                    onChange={(e) => setEditingProduct(p => p ? { ...p, price: parseFloat(e.target.value) || 0 } : null)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Qoldiq</label>
                  <Input 
                    type="number" 
                    value={editingProduct.stock}
                    onChange={(e) => setEditingProduct(p => p ? { ...p, stock: parseInt(e.target.value) || 0 } : null)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Tavsif</label>
                <textarea 
                  className="w-full h-24 px-3 py-2 rounded-lg border border-input bg-background text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
                  value={editingProduct.description}
                  onChange={(e) => setEditingProduct(p => p ? { ...p, description: e.target.value } : null)}
                />
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <Button variant="outline" onClick={() => setShowEditModal(false)} className="active:scale-95">
                  Bekor qilish
                </Button>
                <Button 
                  className="bg-gradient-to-r from-primary to-accent active:scale-95"
                  onClick={handleEditProduct}
                >
                  <Check className="w-4 h-4 mr-2" />
                  Saqlash
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowDeleteModal(false)} />
          <Card className="relative z-10 w-full max-w-md mx-4 animate-in fade-in zoom-in-95 duration-200">
            <CardContent className="p-6 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mx-auto">
                <AlertTriangle className="w-8 h-8 text-red-500" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">{"O'chirishni tasdiqlang"}</h3>
                <p className="text-muted-foreground mt-2">
                  <span className="font-semibold text-foreground">{selectedProduct.name}</span> {"mahsulotini o'chirmoqchimisiz? Bu amalni qaytarib bo'lmaydi."}
                </p>
              </div>
              <div className="flex gap-3 pt-2">
                <Button 
                  variant="outline" 
                  className="flex-1 active:scale-95"
                  onClick={() => setShowDeleteModal(false)}
                >
                  Bekor qilish
                </Button>
                <Button 
                  variant="destructive" 
                  className="flex-1 active:scale-95"
                  onClick={handleDeleteProduct}
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  {"O'chirish"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
