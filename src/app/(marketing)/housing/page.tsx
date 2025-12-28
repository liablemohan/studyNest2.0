'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
    Search,
    MapPin,
    Home,
    Euro,
    Maximize2,
    Filter,
    Heart,
    CheckCircle,
    Building,
    Users,
    Building2
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger
} from '@/components/ui/sheet'
import { MOCK_HOUSING, HOUSING_CITIES, HOUSING_TYPES } from '@/data/mockHousing'
import { formatCurrency, formatDate } from '@/lib/utils'
import { cn } from '@/lib/utils'

const typeIconMap: Record<string, React.FC<{ className?: string }>> = {
    Square: Home,
    Building: Building,
    Users: Users,
    Building2: Building2,
}

export default function HousingPage() {
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedCity, setSelectedCity] = useState('all')
    const [selectedType, setSelectedType] = useState('all')
    const [priceRange, setPriceRange] = useState([0, 1500])
    const [furnished, setFurnished] = useState(false)
    const [petsAllowed, setPetsAllowed] = useState(false)

    const filteredHousing = MOCK_HOUSING.filter((property) => {
        const matchesSearch =
            property.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            property.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
            property.city.toLowerCase().includes(searchQuery.toLowerCase())

        const matchesCity = selectedCity === 'all' ||
            property.city.toLowerCase() === selectedCity

        const matchesType = selectedType === 'all' ||
            property.type === selectedType

        const matchesPrice =
            property.price >= priceRange[0] &&
            property.price <= priceRange[1]

        const matchesFurnished = !furnished || property.furnished
        const matchesPets = !petsAllowed || property.petsAllowed

        return matchesSearch && matchesCity && matchesType && matchesPrice &&
            matchesFurnished && matchesPets
    })

    const FilterPanel = () => (
        <div className="space-y-6">
            {/* City */}
            <div>
                <Label className="text-sm font-medium mb-2 block">City</Label>
                <Select value={selectedCity} onValueChange={setSelectedCity}>
                    <SelectTrigger>
                        <SelectValue placeholder="All cities" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Cities</SelectItem>
                        {HOUSING_CITIES.map((city) => (
                            <SelectItem key={city.value} value={city.value}>
                                {city.label} ({city.count})
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            {/* Type */}
            <div>
                <Label className="text-sm font-medium mb-2 block">Property Type</Label>
                <Select value={selectedType} onValueChange={setSelectedType}>
                    <SelectTrigger>
                        <SelectValue placeholder="All types" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Types</SelectItem>
                        {HOUSING_TYPES.map((type) => (
                            <SelectItem key={type.value} value={type.value}>
                                {type.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            {/* Price Range */}
            <div>
                <Label className="text-sm font-medium mb-2 block">
                    Price Range: €{priceRange[0]} - €{priceRange[1]}
                </Label>
                <Slider
                    value={priceRange}
                    min={0}
                    max={2000}
                    step={50}
                    onValueChange={setPriceRange}
                    className="mt-4"
                />
            </div>

            {/* Checkboxes */}
            <div className="space-y-3">
                <div className="flex items-center space-x-2">
                    <Checkbox
                        id="furnished"
                        checked={furnished}
                        onCheckedChange={(c) => setFurnished(c === true)}
                    />
                    <Label htmlFor="furnished" className="text-sm font-normal">
                        Furnished only
                    </Label>
                </div>
                <div className="flex items-center space-x-2">
                    <Checkbox
                        id="pets"
                        checked={petsAllowed}
                        onCheckedChange={(c) => setPetsAllowed(c === true)}
                    />
                    <Label htmlFor="pets" className="text-sm font-normal">
                        Pets allowed
                    </Label>
                </div>
            </div>

            {/* Reset */}
            <Button
                variant="outline"
                className="w-full"
                onClick={() => {
                    setSelectedCity('all')
                    setSelectedType('all')
                    setPriceRange([0, 1500])
                    setFurnished(false)
                    setPetsAllowed(false)
                }}
            >
                Reset Filters
            </Button>
        </div>
    )

    return (
        <div className="py-8">
            <div className="container mx-auto px-4">
                {/* Hero */}
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <Badge className="bg-brand-100 text-brand-700 mb-4">Housing</Badge>
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-brand-500 mb-6">
                        Find Your Perfect Home in France
                    </h1>
                    <p className="text-lg text-muted-foreground">
                        Browse verified housing options in major French cities.
                        All listings are vetted to ensure safety and quality.
                    </p>
                </div>

                {/* Search Bar */}
                <div className="max-w-3xl mx-auto mb-8">
                    <div className="flex gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <Input
                                placeholder="Search by location, address, or property name..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-12 h-12"
                            />
                        </div>
                        {/* Mobile Filter Button */}
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button variant="outline" size="icon" className="lg:hidden h-12 w-12">
                                    <Filter className="h-5 w-5" />
                                </Button>
                            </SheetTrigger>
                            <SheetContent>
                                <SheetHeader>
                                    <SheetTitle>Filters</SheetTitle>
                                </SheetHeader>
                                <div className="mt-6">
                                    <FilterPanel />
                                </div>
                            </SheetContent>
                        </Sheet>
                    </div>
                </div>

                <div className="flex gap-8">
                    {/* Desktop Sidebar Filters */}
                    <aside className="hidden lg:block w-64 shrink-0">
                        <Card>
                            <CardContent className="p-6">
                                <h3 className="font-semibold mb-4">Filters</h3>
                                <FilterPanel />
                            </CardContent>
                        </Card>
                    </aside>

                    {/* Results */}
                    <div className="flex-1">
                        <div className="flex items-center justify-between mb-6">
                            <p className="text-muted-foreground">
                                {filteredHousing.length} properties found
                            </p>
                            <Select defaultValue="relevance">
                                <SelectTrigger className="w-[180px]">
                                    <SelectValue placeholder="Sort by" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="relevance">Relevance</SelectItem>
                                    <SelectItem value="price-asc">Price: Low to High</SelectItem>
                                    <SelectItem value="price-desc">Price: High to Low</SelectItem>
                                    <SelectItem value="newest">Newest First</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Property Grid */}
                        <div className="grid md:grid-cols-2 gap-6">
                            {filteredHousing.map((property) => (
                                <HousingCard key={property.id} property={property} />
                            ))}
                        </div>

                        {filteredHousing.length === 0 && (
                            <div className="text-center py-16">
                                <Home className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                                <h3 className="text-xl font-semibold mb-2">No properties found</h3>
                                <p className="text-muted-foreground mb-4">
                                    Try adjusting your filters or search terms
                                </p>
                                <Button
                                    variant="outline"
                                    onClick={() => {
                                        setSearchQuery('')
                                        setSelectedCity('all')
                                        setSelectedType('all')
                                        setPriceRange([0, 1500])
                                        setFurnished(false)
                                        setPetsAllowed(false)
                                    }}
                                >
                                    Reset All Filters
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

function HousingCard({ property }: { property: typeof MOCK_HOUSING[0] }) {
    const TypeIcon = HOUSING_TYPES.find(t => t.value === property.type)?.icon
    const Icon = TypeIcon ? typeIconMap[TypeIcon] : Home

    return (
        <Card className="overflow-hidden hover:shadow-lg transition-shadow group">
            <div className="relative h-48">
                <Image
                    src={property.images[0]}
                    alt={property.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {property.verified && (
                    <Badge className="absolute top-3 left-3 bg-green-500 text-white">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Verified
                    </Badge>
                )}
                {property.status === 'reserved' && (
                    <Badge className="absolute top-3 right-3 bg-orange-500 text-white">
                        Reserved
                    </Badge>
                )}
                <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-3 right-3 bg-white/80 hover:bg-white"
                >
                    <Heart className="h-4 w-4" />
                </Button>
            </div>
            <CardContent className="p-4">
                <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-semibold line-clamp-1">{property.title}</h3>
                    <p className="text-lg font-bold text-brand-500 whitespace-nowrap">
                        €{property.price}
                        <span className="text-xs text-muted-foreground font-normal">/mo</span>
                    </p>
                </div>

                <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
                    <MapPin className="h-4 w-4" />
                    {property.address}, {property.city}
                </div>

                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                        <Icon className="h-4 w-4" />
                        {property.type.charAt(0).toUpperCase() + property.type.slice(1)}
                    </div>
                    <div className="flex items-center gap-1">
                        <Maximize2 className="h-4 w-4" />
                        {property.size}m²
                    </div>
                    <div className="flex items-center gap-1">
                        <Home className="h-4 w-4" />
                        {property.rooms} room{property.rooms > 1 ? 's' : ''}
                    </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t">
                    <p className="text-xs text-muted-foreground">
                        Available from {formatDate(property.availableFrom, 'MMM d')}
                    </p>
                    <Link href={`/housing/${property.id}`}>
                        <Button size="sm">View Details</Button>
                    </Link>
                </div>
            </CardContent>
        </Card>
    )
}
