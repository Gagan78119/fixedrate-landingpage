import { motion } from 'framer-motion'
import { ArrowRight, Clapperboard, FolderOpen, Play, Sparkles, Star, Zap } from 'lucide-react'
import { cn } from '../lib/cn'
import heroCinema from '../assets/hero-cinema.jpg'
import image1 from '../assets/image1.jpg'
import image3 from '../assets/image3.jpg'

const WHATSAPP_URL = 'https://wa.me/917901394765'

function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.497.1-.198.05-.371-.025-.52-.074-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  )
}

const stats = [
  { icon: FolderOpen, value: '48+', label: 'Projects Shipped' },
  { icon: Zap, value: '< 2 hrs', label: 'Avg. Reply Time' },
  { icon: Star, value: '98%', label: 'Client Satisfaction' },
]

const easeOut = [0.16, 1, 0.3, 1] as const

function WhatsAppCta({ className }: { className?: string }) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'group inline-flex items-center justify-center gap-2.5 rounded-full bg-accent hover:bg-accent-dark px-7 py-3.5',
        'font-display text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-white',
        'transition-colors duration-150',
        'active:scale-[0.98]',
        className,
      )}
    >
      <span>Enquire on WhatsApp</span>
      <WhatsAppIcon size={17} />
      <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" />
    </a>
  )
}

function HeroVisual() {
  return (
    <motion.div
      className="relative mx-auto w-full max-w-[22rem] lg:max-w-[26rem]"
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.3, ease: easeOut }}
    >
      {/* Warm arch backdrop */}
      <div className="absolute -inset-x-6 -top-8 bottom-6 -z-10 overflow-hidden rounded-[3rem]">
        <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-gradient-to-br from-gold/40 via-copper/30 to-transparent blur-2xl" />
        <div className="absolute bottom-0 left-0 h-56 w-56 rounded-full bg-gradient-to-tr from-gold/30 to-transparent blur-2xl" />
      </div>

      {/* Sparkle accents */}
      <Sparkles size={22} className="absolute -top-3 right-10 z-10 text-gold" fill="currentColor" />

      {/* Main video player card */}
      <div className="relative overflow-hidden rounded-[1.75rem] border border-black/[0.06] bg-white shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_2px_4px_rgba(60,40,10,0.06),0_24px_48px_rgba(60,40,10,0.14)]">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img src={heroCinema} alt="Film production clapperboard on set" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />
          {/* Play button */}
          <div className="absolute inset-0 grid place-items-center">
            <div className="grid h-14 w-14 place-items-center rounded-full bg-white/95 shadow-[0_8px_24px_rgba(0,0,0,0.25)] transition-transform duration-200 hover:scale-105">
              <Play size={20} className="ml-0.5 text-neutral-900" fill="currentColor" />
            </div>
          </div>
          {/* Time badge */}
          <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 font-mono text-[0.625rem] font-medium tracking-wider text-white backdrop-blur-sm">
            <Play size={9} fill="currentColor" /> 0:16
          </span>
        </div>
        {/* Player timeline */}
        <div className="flex items-center gap-3 px-4 py-3">
          <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-neutral-200 shadow-[inset_0_1px_2px_rgba(0,0,0,0.1)]">
            <div className="h-full w-[62%] rounded-full bg-gradient-to-r from-gold to-copper" />
            <div className="absolute left-[62%] top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-copper shadow" />
          </div>
          <span className="font-mono text-[0.625rem] font-medium tracking-wider text-neutral-500">HD</span>
        </div>
      </div>

      {/* Floating chip: production */}
      <motion.div
        className="absolute -left-3 top-8 flex items-center gap-2 rounded-2xl border border-black/[0.06] bg-white/95 px-3 py-2 shadow-[0_12px_28px_rgba(60,40,10,0.14)] backdrop-blur-sm sm:-left-6"
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-gold to-copper text-white">
          <Clapperboard size={15} />
        </span>
        <span className="font-mono text-[0.625rem] font-semibold tracking-[0.08em] text-neutral-800">CINEMATIC<br />GRADE</span>
      </motion.div>

      {/* Floating chip: live */}
      <motion.div
        className="absolute -right-2 bottom-16 flex items-center gap-2 rounded-full border border-black/[0.06] bg-white/95 py-1.5 pl-2.5 pr-3.5 shadow-[0_12px_28px_rgba(60,40,10,0.14)] backdrop-blur-sm sm:-right-4"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
        </span>
        <span className="font-mono text-[0.625rem] font-semibold tracking-[0.06em] text-neutral-800">1.2K ONLINE NOW</span>
      </motion.div>

      {/* Small stacked stills */}
      <div className="absolute -bottom-5 -left-2 hidden gap-2 sm:flex">
        <img src={image1} alt="" className="h-16 w-14 rotate-[-5deg] rounded-xl border-2 border-white object-cover shadow-lg" />
        <img src={image3} alt="" className="mt-2 h-16 w-14 rotate-[4deg] rounded-xl border-2 border-white object-cover shadow-lg" />
      </div>
    </motion.div>
  )
}

export default function Hero() {
  return (
    <>
      <section className="relative overflow-hidden px-5 pb-24 pt-7 sm:px-8 lg:px-12 lg:pt-12">
        <div className="mx-auto w-full max-w-6xl">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
            {/* Copy column */}
            <div className="max-w-xl">
              <motion.span
                className="inline-flex items-center gap-2 rounded-full border border-black/[0.07] bg-white px-3.5 py-1.5 font-mono text-[0.625rem] font-semibold tracking-[0.12em] text-neutral-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_1px_3px_rgba(60,40,10,0.08)]"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                ACCEPTING NEW PROJECTS
              </motion.span>

              <motion.h1
                className="mt-5 font-display text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.03em] text-neutral-900 sm:text-6xl lg:text-[4.15rem]"
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.08, ease: easeOut }}
              >
                AI Cinematic Ads for{' '}
                <span className="relative inline-block whitespace-nowrap">
                  <span className="absolute inset-x-[-0.15em] inset-y-[0.05em] -rotate-1 rounded-[0.35em] bg-gradient-to-r from-gold/30 to-copper/25" />
                  <em className="relative font-serif italic tracking-[-0.01em] text-copper-dark">Ambitious</em>
                </span>{' '}
                Businesses
              </motion.h1>

              <motion.p
                className="mt-5 max-w-md text-[0.9375rem] leading-relaxed text-neutral-500"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.16, ease: easeOut }}
              >
                Premium AI cinematic ads, digital marketing, and social content
                that make ambitious businesses impossible to ignore.
              </motion.p>

              <motion.div
                className="mt-7 hidden lg:block"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.24, ease: easeOut }}
              >
                <WhatsAppCta />
              </motion.div>
            </div>

            {/* Visual column */}
            <HeroVisual />
          </div>

          {/* Trust bar */}
          <motion.div
            className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 rounded-3xl border border-black/[0.06] bg-white px-6 py-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_2px_4px_rgba(60,40,10,0.05),0_16px_36px_rgba(60,40,10,0.08)] lg:mt-16"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: easeOut }}
          >
            <p className="text-sm leading-snug text-neutral-500">
              Trusted by<br />
              <strong className="font-display text-base font-semibold text-neutral-900">Ambitious Brands</strong>
            </p>
            <div className="hidden h-9 w-px bg-neutral-200 sm:block" />
            <div className="flex">
              {['AK', 'RS', 'NT'].map((initials, i) => (
                <span
                  key={initials}
                  className={cn(
                    'grid h-9 w-9 place-items-center rounded-full border-2 border-white font-mono text-[0.625rem] font-semibold text-neutral-100',
                    i === 0 && 'bg-neutral-800',
                    i === 1 && '-ml-2.5 bg-neutral-500',
                    i === 2 && '-ml-2.5 bg-neutral-400',
                  )}
                >
                  {initials}
                </span>
              ))}
            </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3.5 py-1.5 font-mono text-[0.625rem] font-semibold tracking-[0.06em] text-accent-deep">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              1.2K ONLINE NOW
            </span>
          </motion.div>

          {/* Stats row */}
          <motion.div
            className="mt-8 grid grid-cols-3 gap-4 lg:mt-10"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.08, ease: easeOut }}
          >
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-center gap-3 sm:gap-4">
                <stat.icon size={26} strokeWidth={1.6} className="shrink-0 text-copper" />
                <div>
                  <p className="font-display text-lg font-semibold tracking-[-0.02em] text-neutral-900 sm:text-2xl">{stat.value}</p>
                  <p className="text-[0.6875rem] leading-tight text-neutral-500 sm:text-xs">{stat.label}</p>
                </div>
              </div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* Fixed thumb-zone CTA — mobile only */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-black/[0.07] bg-white/85 px-5 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] pt-3 backdrop-blur-lg lg:hidden">
        <WhatsAppCta className="w-full min-h-[3.25rem]" />
      </div>
    </>
  )
}
