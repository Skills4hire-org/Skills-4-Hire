import { Link } from 'react-router-dom'
import Container from '@/components/global/Container'
import HeaderWithBackNavigation from '@/components/header/HeaderWithBackNavigation'
import { Input } from '@/components/ui/input'
import { Search } from 'lucide-react'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { vocationalCategories, digitalCategories } from '@/data/staticServices'
import type { ServiceCategory } from '@/data/staticServices'
import ServiceCategoryCard from '@/components/services/ServiceCategoryCard'

// ─── Category Card ─────────────────────────────────────────────────────────────

// ─── Grid ──────────────────────────────────────────────────────────────────────

function CategoryGrid({ categories }: { categories: ServiceCategory[] }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-2 md:gap-4">
      {categories.map((cat: ServiceCategory) => (
        <ServiceCategoryCard key={cat.id} {...cat} variant="tile" />
      ))}
    </div>
  )
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function AvailableServices() {
  return (
    <div className="space-y-0 md:space-y-2 lg:ml-17 md:ml-17">
      <HeaderWithBackNavigation title="Available services" />
      <Container>
        <div className="space-y-4 md:space-y-6">
          <Link to="/customer/services/search">
            <div className="relative w-full mx-auto">
              <Input
                type="text"
                className="pl-3 pr-10 rounded-md border h-8 md:h-9 text-sm md:text-base"
                placeholder="Search for services"
                readOnly
              />
              <button
                type="button"
                className="absolute top-1/2 -translate-y-1/2 h-full right-0 w-8 bg-primary text-white rounded-r-md flex items-center justify-center"
              >
                <Search className="w-4.5 h-4.5" />
              </button>
            </div>
          </Link>

          <Tabs defaultValue="vocational">
            <div className="flex justify-center md:justify-start">
              <TabsList className="w-full max-w-md h-11">
                <TabsTrigger value="vocational" className="text-xs md:text-sm w-1/2">
                  Vocational & On-Site
                </TabsTrigger>
                <TabsTrigger value="digital" className="text-xs md:text-sm w-1/2">
                  Digital Skills
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="vocational" className="mt-4 md:mt-6">
              <CategoryGrid categories={vocationalCategories} />
            </TabsContent>

            <TabsContent value="digital" className="mt-4 md:mt-6">
              <CategoryGrid categories={digitalCategories} />
            </TabsContent>
          </Tabs>
        </div>
      </Container>
    </div>
  )
}
