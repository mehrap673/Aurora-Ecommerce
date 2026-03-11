import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import CategorySection from '../components/CategorySection.jsx'
import BrandStorySection from '../components/BrandStorySection.jsx'
import AppExperienceSection from '../components/AppExperienceSection.jsx'
import FeaturedProducts from '../components/FeaturedProducts.jsx'
import FeaturesShowcase from '../components/FeaturesShowcase.jsx'
import HeroSection from '../components/HeroSection.jsx'
import Newsletter from '../components/Newsletter.jsx'
import ProductHighlightSection from '../components/ProductHighlightSection.jsx'
import ProductCard from '../components/ProductCard.jsx'
import PromoBanner from '../components/PromoBanner.jsx'
import SectionProductRail from '../components/SectionProductRail.jsx'
import SocialProofSection from '../components/SocialProofSection.jsx'
import Testimonials from '../components/Testimonials.jsx'
import TrustBadges from '../components/TrustBadges.jsx'
import { products } from '../data/products.js'
import { Suspense, lazy, useMemo } from 'react'

const FlashSaleSection = lazy(() => import('../components/FlashSaleSection.jsx'))
const CategorySlider = lazy(() => import('../components/CategorySlider.jsx'))
const ProductComparison = lazy(() => import('../components/ProductComparison.jsx'))
const WhyChooseUs = lazy(() => import('../components/WhyChooseUs.jsx'))
const DeliveryHighlights = lazy(() => import('../components/DeliveryHighlights.jsx'))
const InstagramGallery = lazy(() => import('../components/InstagramGallery.jsx'))

const page = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 10 },
}

export default function Home() {
  const trending = products.slice(1, 5)
  const bestSellers = useMemo(
    () => products.slice().sort((a, b) => (b.reviews ?? 0) - (a.reviews ?? 0)).slice(0, 4),
    [],
  )
  const newArrivals = useMemo(() => products.slice().reverse().slice(0, 4), [])
  const limitedEdition = useMemo(
    () => products.filter((p) => (p.tags ?? []).includes('premium')).slice(0, 4),
    [],
  )

  return (
    <motion.div variants={page} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.35 }}>
      <HeroSection />
      <FeaturedProducts />
      <CategorySection />
      <Suspense fallback={null}>
        <CategorySlider />
      </Suspense>
      <BrandStorySection />
      <Suspense fallback={null}>
        <FlashSaleSection />
      </Suspense>
      <ProductHighlightSection />
      <SectionProductRail
        label="BEST SELLERS"
        title="The icons of the lineup."
        subtitle="Popular picks with premium finish and high satisfaction."
        products={bestSellers}
      />
      <FeaturesShowcase />
      <AppExperienceSection />
      <PromoBanner />
      <TrustBadges />

      <section className="container-pad mt-10 sm:mt-14">
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="text-xs tracking-[0.2em] text-white/55">TRENDING</div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              The pieces everyone’s talking about.
            </h2>
          </div>
          <Link to="/products" className="btn-ghost hidden px-4 py-2 sm:inline-flex">
            Shop all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {trending.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <Suspense fallback={null}>
        <ProductComparison />
      </Suspense>
      <SectionProductRail
        label="NEW ARRIVALS"
        title="Fresh drops, refined."
        subtitle="New pieces designed with calm motion and premium presence."
        products={newArrivals}
      />
      <SectionProductRail
        label="LIMITED EDITION"
        title="Small run. Big presence."
        subtitle="Curated pieces that won’t stay in stock for long."
        products={limitedEdition}
      />
      <Suspense fallback={null}>
        <WhyChooseUs />
      </Suspense>
      <Testimonials />
      <SocialProofSection />
      <Suspense fallback={null}>
        <DeliveryHighlights />
      </Suspense>
      <Suspense fallback={null}>
        <InstagramGallery />
      </Suspense>
      <Newsletter />
      <div className="h-10 sm:h-14" />
    </motion.div>
  )
}

