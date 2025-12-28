import Link from 'next/link'
import { ArrowRight, Check, Clock, FileText, Users, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { MOCK_SERVICES, SERVICE_CATEGORIES } from '@/data/mockServices'
import { formatCurrency } from '@/lib/utils'

export default function ServicesPage() {
    return (
        <div className="py-12">
            <div className="container mx-auto px-4">
                {/* Hero */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <Badge className="bg-brand-100 text-brand-700 mb-4">Our Services</Badge>
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-brand-500 mb-6">
                        Everything You Need to Thrive in France
                    </h1>
                    <p className="text-lg text-muted-foreground">
                        From essential admin tasks to premium concierge services, we've got you covered.
                        Choose individual services or save with a subscription package.
                    </p>
                </div>

                {/* Services by Category */}
                {SERVICE_CATEGORIES.map((category) => {
                    const categoryServices = MOCK_SERVICES.filter(s => s.category === category.id)
                    if (categoryServices.length === 0) return null

                    return (
                        <div key={category.id} className="mb-16">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-10 w-10 rounded-lg bg-brand-100 flex items-center justify-center">
                                    <FileText className="h-5 w-5 text-brand-500" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-display font-bold">{category.name}</h2>
                                    <p className="text-sm text-muted-foreground">{category.description}</p>
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {categoryServices.map((service) => (
                                    <Card key={service.id} className="hover:shadow-lg transition-shadow">
                                        <CardHeader>
                                            <div className="flex items-start justify-between">
                                                <CardTitle className="text-lg">{service.name}</CardTitle>
                                                {service.popular && (
                                                    <Badge className="bg-gold-100 text-gold-700">
                                                        <Star className="h-3 w-3 mr-1 fill-current" />
                                                        Popular
                                                    </Badge>
                                                )}
                                            </div>
                                            <CardDescription className="line-clamp-2">
                                                {service.description}
                                            </CardDescription>
                                        </CardHeader>
                                        <CardContent className="space-y-4">
                                            {/* Features */}
                                            <div className="space-y-2">
                                                {service.features.slice(0, 3).map((feature, index) => (
                                                    <div key={index} className="flex items-start gap-2 text-sm">
                                                        <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                                                        <span className="text-muted-foreground">{feature}</span>
                                                    </div>
                                                ))}
                                                {service.features.length > 3 && (
                                                    <p className="text-sm text-brand-500 font-medium">
                                                        +{service.features.length - 3} more
                                                    </p>
                                                )}
                                            </div>

                                            {/* Price & Duration */}
                                            <div className="flex items-center justify-between pt-4 border-t">
                                                <div>
                                                    <p className="text-2xl font-bold text-brand-500">
                                                        {formatCurrency(service.price)}
                                                    </p>
                                                    {service.estimatedDuration && (
                                                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                                            <Clock className="h-3 w-3" />
                                                            {service.estimatedDuration}
                                                        </div>
                                                    )}
                                                </div>
                                                <Link href={`/services/${service.slug}`}>
                                                    <Button size="sm">
                                                        Get Started
                                                        <ArrowRight className="h-4 w-4 ml-2" />
                                                    </Button>
                                                </Link>
                                            </div>

                                            {/* Included in tiers */}
                                            {service.includedInTiers.length > 0 && (
                                                <div className="text-xs text-muted-foreground">
                                                    Included in: {service.includedInTiers.map(t =>
                                                        t.charAt(0).toUpperCase() + t.slice(1)
                                                    ).join(', ')}
                                                </div>
                                            )}
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    )
                })}

                {/* CTA */}
                <Card className="bg-brand-500 text-white border-none mt-16">
                    <CardContent className="p-8 md:p-12 text-center">
                        <Users className="h-12 w-12 mx-auto mb-4 text-gold-400" />
                        <h3 className="text-2xl md:text-3xl font-display font-bold mb-4">
                            Get More with a Subscription
                        </h3>
                        <p className="text-beige-200 max-w-2xl mx-auto mb-6">
                            Save up to 50% on services and get access to exclusive benefits
                            with our subscription packages. From €20/month.
                        </p>
                        <Link href="/pricing">
                            <Button size="lg" className="bg-gold-500 hover:bg-gold-600 text-brand-900">
                                View Pricing
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </Link>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
