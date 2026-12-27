'use client'

import Image from 'next/image'
import Link from 'next/link'
import { home, portfolio, config } from '@/content'
import { portfolioImagePath, assetPath } from '@/utils/basePath'
import EditableText from '@/components/ui/EditableText'
import ProgressTracker from '@/components/ui/ProgressTracker'
import InstagramSection from '@/components/ui/InstagramSection'

export default function HomePage() {
  const homepageFilenames = [
    'P1020609.JPG',
    'P1020654.JPG',
    '278be70b-84b1-4307-a134-b0346450db53.jpg',
    'IMG_3811.jpg',
    'P1000184.JPG',
    'P1000172.JPG',
  ]

  const homepageItems = homepageFilenames
    .map((filename) => portfolio.items.find((item) => item.filename === filename))
    .filter((item): item is (typeof portfolio.items)[number] => Boolean(item))

  const previewItems = homepageItems

  return (
    <>
      <section className="bg-walnut text-cream pt-28 pb-16 md:pt-32 md:pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <EditableText file="config" path="siteName" as="p" className="font-display text-xl md:text-2xl mb-3 tracking-wide text-accent-light uppercase">{config.siteName}</EditableText>
            <h1 className="font-display text-4xl md:text-6xl mb-4">Handcrafted Custom Woodwork</h1>
            <p className="text-lg text-cream/80">Choose your project below to request a custom quote.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            {[
              { title: 'Basketball Courts', href: '/basketball-courts/', image: assetPath('/photos/infinitehitting.jpeg'), alt: 'Handcrafted custom basketball court', description: 'Handcrafted replicas of your favorite courts.', button: 'Request a Court' },
              { title: 'Football Fields', href: '/football-fields/', image: assetPath('/photos/clemson.jpeg'), alt: 'Custom Clemson football field replica', description: 'Bring your favorite football field to life.', button: 'Request a Field' },
              { title: 'Baseball Fields', href: '/baseball-fields/', image: null, alt: 'Baseball diamond illustration', description: 'Handcrafted replicas of your favorite baseball fields.', button: 'Request a Field' },
              { title: 'Other Custom Projects', href: '/order/', image: portfolioImagePath('P1020654.JPG'), alt: 'Custom handcrafted wooden sign', description: 'Custom signs, portraits, and other woodworking projects.', button: 'Request a Project' },
            ].map((item) => (
              <Link key={item.href} href={item.href} className="group flex flex-col overflow-hidden rounded-xl bg-warm-white text-walnut shadow-xl">
                <div className="aspect-[4/3] overflow-hidden bg-border">
                  {item.image ? (
                    <img src={item.image} alt={item.alt} className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105" />
                  ) : (
                    <div role="img" aria-label={item.alt} className="w-full h-full flex items-center justify-center bg-[#d3d8c4]">
                      <div className="relative w-[46%] aspect-square rotate-45 rounded-sm border-[3px] border-cream bg-[#a67d59] shadow-md">
                        <div className="absolute inset-[15%] bg-[#667c53] border-2 border-cream/80" />
                        {['top-0 left-0', 'top-0 right-0', 'bottom-0 left-0', 'bottom-0 right-0'].map((position) => (
                          <span key={position} className={`absolute ${position} w-[10%] aspect-square bg-warm-white border border-walnut/20`} />
                        ))}
                        <span className="absolute inset-[43%] rounded-full bg-[#a67d59] border border-cream/80" />
                      </div>
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col items-center text-center p-6">
                  <h2 className="font-display text-2xl md:text-3xl mb-3">{item.title}</h2>
                  <p className="text-muted mb-6">{item.description}</p>
                  <span className="mt-auto bg-walnut group-hover:bg-oak text-cream px-6 py-3 rounded font-medium transition-colors">{item.button}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20 bg-cream">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <EditableText file="home" path="storyHighlight.heading" as="h2" className="font-display text-3xl md:text-4xl text-walnut mb-6">{home.storyHighlight.heading}</EditableText>
          <EditableText file="home" path="storyHighlight.text" as="p" className="text-muted text-lg leading-relaxed mb-8" multiline>{home.storyHighlight.text}</EditableText>
          {home.progressTracker.enabled && <ProgressTracker label={home.progressTracker.label} percentage={home.progressTracker.percentage} />}
        </div>
      </section>
      <section className="py-20 bg-warm-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <EditableText file="home" path="portfolioPreview.heading" as="h2" className="font-display text-3xl md:text-4xl text-walnut mb-3">{home.portfolioPreview.heading}</EditableText>
            <EditableText file="home" path="portfolioPreview.subheading" as="p" className="text-muted text-lg">{home.portfolioPreview.subheading}</EditableText>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {previewItems.map((item, i) => (
              <Link key={i} href="/portfolio/" className="group relative aspect-square overflow-hidden rounded-lg bg-border">
                <Image src={portfolioImagePath(item.filename)} alt={item.alt} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"><div className="absolute bottom-4 left-4 right-4"><p className="text-white font-medium">{item.title}</p></div></div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10"><Link href="/portfolio/" className="text-walnut hover:text-oak font-medium border-b-2 border-walnut/30 hover:border-walnut transition-colors pb-1">View All Projects &rarr;</Link></div>
        </div>
      </section>
      <InstagramSection />
      <section className="py-20 bg-walnut text-cream">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <EditableText file="home" path="ctaSection.heading" as="h2" className="font-display text-3xl md:text-5xl mb-8">{home.ctaSection.heading}</EditableText>
          <Link href="/order/" className="inline-block bg-accent hover:bg-accent-light text-white px-10 py-4 rounded text-lg font-medium transition-colors"><EditableText file="home" path="ctaSection.buttonText">{home.ctaSection.buttonText}</EditableText></Link>
        </div>
      </section>
    </>
  )
}
