import { useEffect, useRef, useState } from 'react'
import type { MouseEvent, ReactNode } from 'react'

type Ingredient = [string, number, string]
type Step = [string, string, number]
type Kit = { name: string; type: string; diet: string[]; price: number; time: number; note: string; allergens: string[]; ingredients: Ingredient[]; steps: Step[] }
const kits: Kit[] = [
  { name: 'Shahi Khoya Gulab Jamun Kit', type: 'Mithai', diet: ['Pure Veg', 'Jain', 'Swaminarayan'], price: 449, time: 35, note: 'Tender khoya dumplings soaked in fragrant saffron and cardamom syrup.', allergens: ['Milk', 'Wheat', 'Tree nuts'], ingredients: [['Khoya (mawa)', 200, 'g'], ['Plain flour (maida)', 35, 'g'], ['Ghee', 200, 'ml'], ['Saffron sugar syrup', 300, 'ml'], ['Cardamom', 2, 'g'], ['Pistachios', 15, 'g'], ['Milk', 25, 'ml'], ['Baking powder', 1, 'g']], steps: [['Shape the jamuns', 'Mix the khoya, flour and baking powder. Add milk a little at a time to make a soft dough. Divide and roll into small balls without cracks.', 8], ['Fry until golden', 'Warm the ghee over medium-low heat. Fry in small batches, turning gently until evenly browned.', 12], ['Soak and serve', 'Warm the syrup with cardamom, then soak the jamuns in it. Finish with pistachios.', 15]] },
  { name: 'Surti Undhiyu Tasting Kit', type: 'Thali Mains', diet: ['Pure Veg'], price: 599, time: 50, note: 'A slow-cooked winter classic of seasonal vegetables, green masala and methi muthiya.', allergens: ['Wheat', 'Peanuts'], ingredients: [['Seasonal vegetables', 420, 'g'], ['Methi muthiya mix', 110, 'g'], ['Green masala', 60, 'g'], ['Peanut oil', 40, 'ml']], steps: [['Prepare the vegetables', 'Rinse and cut the vegetables, and toss them in the green masala.', 10], ['Shape the muthiya', 'Mix the muthiya dough, shape it into small dumplings and fry until golden.', 15], ['Simmer together', 'Layer the vegetables and simmer covered until tender. Fold in the muthiya near the end.', 25]] },
  { name: 'Kesar Pista Mohanthal Kit', type: 'Mithai', diet: ['Pure Veg', 'Jain', 'Swaminarayan'], price: 499, time: 40, note: 'A traditional grainy besan mithai rich with ghee, saffron, and pistachios.', allergens: ['Milk', 'Tree nuts'], ingredients: [['Coarse besan', 220, 'g'], ['Ghee', 110, 'ml'], ['Milk', 40, 'ml'], ['Saffron syrup', 130, 'ml'], ['Pistachios', 20, 'g']], steps: [['Prepare the besan', 'Rub a little ghee and milk into the besan until it resembles coarse crumbs.', 5], ['Roast slowly', 'Stir the besan in the remaining ghee over low heat until nutty and golden.', 20], ['Set and slice', 'Stir in the saffron syrup, pour into a greased tray and scatter pistachios. Cool until set before slicing.', 15]] },
  { name: 'Nylon Khaman Dhokla and Green Chutney Kit', type: 'Farsan', diet: ['Pure Veg', 'Jain', 'Swaminarayan'], price: 449, time: 25, note: 'Feather-light steamed khaman with a lively coriander chutney.', allergens: ['Mustard'], ingredients: [['Besan batter mix', 180, 'g'], ['Raising mix', 5, 'g'], ['Tempering oil', 20, 'ml'], ['Mustard seeds', 4, 'g'], ['Coriander chutney', 60, 'g']], steps: [['Whisk the batter', 'Whisk the besan mix with water. Stir in the raising mix just before steaming.', 5], ['Steam the khaman', 'Pour into a greased tray and steam until a skewer comes out clean.', 15], ['Temper and serve', 'Bloom the mustard seeds in oil, spoon over the sliced khaman and serve with chutney.', 5]] },
  { name: 'Kathiyawadi Sev Tameta Shaak and Bajra Rotla Kit', type: 'Thali Mains', diet: ['Pure Veg'], price: 549, time: 35, note: 'A spirited sweet-tangy tomato shaak with crisp sev and hand-patted millet rotla.', allergens: ['Peanuts'], ingredients: [['Tomatoes', 300, 'g'], ['Bajra flour', 180, 'g'], ['Sev', 70, 'g'], ['Shaak masala', 18, 'g'], ['Peanut oil', 25, 'ml']], steps: [['Start the shaak', 'Sauté the masala and chopped tomatoes in oil until the tomatoes soften.', 10], ['Pat and cook the rotla', 'Mix the bajra flour with warm water, pat into rounds and toast on a hot tawa.', 20], ['Finish with sev', 'Fold the sev into the hot shaak just before serving with the rotla.', 5]] },
  { name: 'Gujarati Dal Dhokli Family Kit', type: 'Thali Mains', diet: ['Pure Veg', 'Swaminarayan'], price: 479, time: 45, note: 'Comforting wheat dumplings simmered in sweet, sour and gently spiced dal.', allergens: ['Wheat', 'Peanuts', 'Mustard'], ingredients: [['Toor dal', 160, 'g'], ['Dhokli flour mix', 140, 'g'], ['Tamarind and jaggery blend', 40, 'g'], ['Peanuts', 25, 'g'], ['Tempering oil', 20, 'ml']], steps: [['Cook the dal', 'Rinse the dal and cook it in water until soft, then whisk smooth.', 20], ['Roll the dhokli', 'Knead the flour mix with water, roll thinly and cut into diamonds.', 10], ['Simmer and temper', 'Season the dal with the tamarind blend. Drop in the dhokli and simmer until tender, then temper and serve.', 15]] },
]

const layers = [
  ['The recipe card', 'A kitchen companion with clear, step-by-step instructions.'],
  ['Ghee & syrup pouches', 'Rich ghee and fragrant syrup, portioned for your recipe.'],
  ['Spice sachets', 'Whole spices and signature blends, packed to keep their aroma.'],
  ['Measured ingredients', 'Just what you need for the batch you’ve chosen.'],
]
const process = [['Choose a classic', 'Pick a favourite from our Gujarati kitchen and choose how many you’re cooking for.'], ['Unbox & cook', 'Open your measured ingredients and follow the recipe one step at a time.'], ['Share at the table', 'Serve it fresh, pass the plate around, and make the tradition your own.']]
const reviews = [['“The jamuns tasted like the ones my nani made. Having everything measured meant I could actually enjoy making them.”', 'Meera S.', 'Ahmedabad'], ['“Undhiyu always felt like a whole-day affair. This made it a lovely Sunday lunch project.”', 'Rupal P.', 'Surat'], ['“The mohanthal had that perfect grainy texture. The recipe card is a keeper.”', 'Anjali D.', 'Vadodara']]
const statuses = ['Confirmed', 'Ingredients Packed', 'Out for Delivery', 'Delivered']
const adminTabs = ['Overview', 'Store Settings', 'Kits', 'Inventory', 'Orders', 'Promo', 'Pincodes']
const slots = ['10 AM – 1 PM', '2 PM – 5 PM', '5 PM – 8 PM']
const stock = [18, 4, 16, 23, 3, 12]
const field = 'min-h-11 w-full border border-brass/50 bg-transparent px-3 text-sm'
const primary = 'inline-flex min-h-12 items-center justify-center gap-3 bg-gold px-6 py-3 font-semibold text-ink transition-colors hover:bg-[#dfa753]'
const outline = 'inline-flex min-h-11 items-center justify-center gap-2 border border-brass/45 px-4 py-2 font-medium transition-colors hover:bg-brass/10'
const wrap = 'mx-auto w-full max-w-[1296px] px-6 md:px-12'
const money = (amount: number) => `₹${amount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`
const photo = (id: number) => `/food/kit-${id}.webp`
const jamunPacking = 59
const jamunPrices = [[110, 75], [15, 8], [135, 90], [65, 40], [15, 8], [35, 20], [10, 6], [5, 3]]
const ingredientPrice = (index: number, size: number) => jamunPrices[index][0] + size * jamunPrices[index][1]
const priceFor = (id: number, size: number, skip: string[] = []) => {
  if (id !== 0) return kits[id].price + size * 250
  const selected = kits[id].ingredients.reduce((sum, [name], index) => sum + (skip.includes(name) ? 0 : ingredientPrice(index, size)), 0)
  return selected ? selected + jamunPacking : 0
}
const dates = () => Array.from({ length: 3 }, (_, i) => {
  const day = new Date()
  day.setDate(day.getDate() + i + 1)
  return day.toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' })
})

function Icon({ name, size = 21 }: { name: string; size?: number }) {
  const paths: Record<string, ReactNode> = {
    bag: <><path d="M5 8h14l1.5 13h-17L5 8Z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/></>,
    arrow: <><path d="M3 12h17m-6-6 6 6-6 6"/></>,
    back: <path d="M21 12H4m6-6-6 6 6 6"/>,
    down: <path d="M12 4v16m-5-5 5 5 5-5"/>,
    clock: <><circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/></>,
    close: <path d="m6 6 12 12M6 18 18 6"/>,
    menu: <path d="M4 7h16M4 12h16M4 17h16"/>,
    leaf: <><path d="M5 18C2 7 13 4 20 4c0 8-4 17-12 15M4 21l10-10"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">{paths[name] || paths.arrow}</svg>
}

function Rosette({ size = 26 }: { size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.1">
    {Array.from({ length: 8 }, (_, i) => <path key={i} d="M20 16C15 10 17 6 20 3c3 3 5 7 0 13Z" transform={`rotate(${45 * i} 20 20)`}/>)}
    <circle cx="20" cy="20" r="2.1"/><circle cx="20" cy="20" r="19" strokeDasharray="1 3"/>
  </svg>
}

function Wordmark() {
  return <span className="inline-flex items-center gap-2.5 text-left"><span className="text-[#dca654]"><Rosette size={35}/></span><span className="leading-none"><span className="block font-display text-[27px] font-bold tracking-[.01em]">Jagannath Food</span><span className="mt-1 block text-[12px] font-medium uppercase tracking-[.19em] text-[#e2b779]">The recipe kit atelier</span></span></span>
}

function Ornament({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <div className={`flex items-center gap-3 text-sm font-semibold uppercase tracking-[.17em] ${light ? 'text-[#edbb75]' : 'text-[#79501f]'}`}><span className="h-px w-7 shrink-0 bg-current" /><span>{children}</span></div>
}

function Picture({ src, alt, className = '', eager = false }: { src: string; alt: string; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed ? <div role="img" aria-label={alt} className={`grid place-content-center justify-items-center gap-2 bg-cardamom px-4 text-center text-paper ${className}`}><Rosette/><span>{alt}</span></div> : <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} className={className}/>
}

function tilt(e: MouseEvent<HTMLElement>, degrees = 5) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--rx', `${-((e.clientY - r.top) / r.height - .5) * degrees}deg`)
  e.currentTarget.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - .5) * degrees}deg`)
}
function untilt(e: MouseEvent<HTMLElement>) {
  e.currentTarget.style.setProperty('--rx', '0deg')
  e.currentTarget.style.setProperty('--ry', '0deg')
}

function Hero() {
  return <section onMouseMove={(e) => tilt(e, 3)} onMouseLeave={untilt} className="relative isolate flex min-h-[680px] flex-col overflow-hidden bg-[#1b120e] text-paper md:min-h-[max(650px,calc(100svh-117px))]">
    <div className="absolute inset-x-0 bottom-0 h-[49%] overflow-hidden md:inset-y-0 md:right-0 md:left-auto md:h-full md:w-[85%]" aria-hidden="true">
      <div className="h-full w-full [transform:perspective(1000px)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] transition-transform duration-300 motion-reduce:transform-none">
        <Picture src="/food/hero.webp" alt="An open burgundy recipe box with brass bowls of saffron, cardamom, pistachio and khoya" eager className="h-full w-full object-cover object-[81%_57%] motion-safe:animate-[float-kit_9s_ease-in-out_infinite] md:object-[right_54%]"/>
      </div>
    </div>
    <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,#1b120e_0%,#1b120e_47%,#1b120e00_68%,#1b120e00_87%,#1b120e_100%)] md:bg-[linear-gradient(90deg,#1b120e_2%,#1b120e_19%,#1b120eea_33%,#1b120e3b_62%,transparent_78%)]"/>
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-4 top-4 bottom-4 border border-[#d9a85f]/25 md:inset-6">
      {['top-0 left-0 border-t border-l', 'top-0 right-0 border-t border-r', 'bottom-0 left-0 border-b border-l', 'bottom-0 right-0 border-b border-r'].map((corner) => <span key={corner} className={`absolute block h-4 w-4 border-[#d9a85f]/75 ${corner}`} />)}
    </div>
    <div className={`${wrap} relative flex grow items-start md:items-center`}>
      <div className="w-full px-3 pt-13 pb-[315px] motion-safe:animate-[enter_.65s_ease-out_both] md:max-w-[670px] md:px-0 md:py-28">
        <Ornament light>From the Gujarati kitchen</Ornament>
        <h1 className="mt-5 font-display text-[clamp(3.15rem,7.5vw,6.85rem)] leading-[.84] font-semibold tracking-[-.047em] md:mt-7">Cook the classics.<br/><em className="mt-2 block font-medium text-[#e9b463] md:mt-4">We measure<br className="hidden md:block"/> everything.</em></h1>
        <p className="mt-5 max-w-[365px] text-sm leading-6 text-[#f0e2d2] md:mt-7 md:text-base md:leading-7">Authentic Gujarati dishes and Indian mithai. Pre-portioned ingredients, timeless recipes, and the joy of making it yourself.</p>
        <a href="#kits" className={`${primary} mt-6 md:mt-8`}>Shop recipe kits <Icon name="arrow" size={18}/></a>
      </div>
    </div>
    <div className="absolute right-9 bottom-8 left-9 flex items-center justify-between gap-4 text-[#f0cb91] md:right-12 md:bottom-10 md:left-12">
      <a href="#unbox" className="flex min-h-11 items-center gap-2 text-[12px] font-semibold uppercase tracking-[.17em]"><Icon name="down" size={16}/> Discover</a>
      <span className="flex items-center gap-2 text-right text-[12px] font-semibold uppercase tracking-[.15em]"><span className="hidden h-px w-8 bg-current sm:block"/> The heritage collection <span className="hidden sm:inline">/ 01</span></span>
    </div>
  </section>
}

const clamp = (value: number) => Math.min(1, Math.max(0, value))
const ease = (value: number) => { const t = clamp(value); return t * t * (3 - 2 * t) }
const unboxStages = [
  ['Lift the lid', 'Scroll to open the box and reveal what’s packed inside.'],
  ...layers,
]
const unboxStops = [0, .36, .58, .79, 1]
const unpacking = [
  { from: [186, 193, .38], to: [59, 28, .46], start: .21, end: .36 },
  { from: [270, 208, .27], to: [382, 94, .31], start: .38, end: .58 },
  { from: [161, 230, .29], to: [27, 212, .33], start: .59, end: .79 },
]

function UnboxingScene({ progress }: { progress: number }) {
  // The lid projects from the two back corners of the photographed tray.
  const angle = ease(progress / .25) * Math.PI * .56
  const lidX = -69 * Math.cos(angle)
  const lidY = 172 * Math.cos(angle) - 113 * Math.sin(angle)
  const inside = 340 * lidY - 78 * lidX < 0
  const trayTravel = ease((progress - .81) / .19)
  const trayOpacity = ease((progress - .10) / .06)
  return <div role="img" aria-label="A burgundy kit with a hinged lid, recipe card, gold pouches, spice sachets, and a measured ingredient tray" className="relative aspect-[560/536]">
  <svg viewBox="0 0 560 536" aria-hidden="true" className="block w-full">
    <defs>
      <radialGradient id="kit-halo"><stop stopColor="#fff9ec"/><stop offset="1" stopColor="#eee0cc"/></radialGradient>
      <radialGradient id="kit-shadow"><stop stopColor="#3b2117" stopOpacity=".54"/><stop offset="1" stopColor="#3b2117" stopOpacity="0"/></radialGradient>
      <linearGradient id="kit-lid" x2="1" y2="1"><stop stopColor="#7b3c37"/><stop offset=".49" stopColor="#572524"/><stop offset="1" stopColor="#3b1619"/></linearGradient>
      <linearGradient id="kit-lining" x2="1" y2="1"><stop stopColor="#6e3932"/><stop offset="1" stopColor="#341518"/></linearGradient>
      <linearGradient id="kit-front" x2="1" y2=".5"><stop stopColor="#7b4740"/><stop offset="1" stopColor="#4e2223"/></linearGradient>
      <g id="kit-seal" fill="none" stroke="currentColor" strokeWidth="1.4">
        {Array.from({ length: 8 }, (_, i) => <path key={i} d="M0-5C-8-12-5-18 0-22c5 4 8 10 0 17Z" transform={`rotate(${i * 45})`}/>)}
        <circle r="3"/><circle r="26" strokeDasharray="1 3"/>
      </g>
    </defs>
    <rect width="560" height="536" fill="url(#kit-halo)"/>
    <g fill="none" stroke="#a9792f" strokeOpacity=".25"><path d="M98 398V199C98 101 179 57 280 28c101 29 182 73 182 171v199"/><path d="M112 398V202c0-91 74-129 168-159 94 30 168 68 168 159v196"/><path d="M42 425h476M42 437h476" strokeDasharray="2 6"/></g>
    <ellipse cx={259 + 14 * trayTravel} cy={398 + 8 * trayTravel} rx="225" ry="57" fill="url(#kit-shadow)" transform="rotate(12 260 398)"/>
    <path d="M134 175 474 253 413 425 65 346Z" fill="#44201e" stroke="#8d5c50" strokeWidth="2"/>
    <path d="m65 346 348 79v89L71 426Z" fill="url(#kit-front)" stroke="#592a26"/><path d="m413 425 61-172v84l-61 177Z" fill="#4a2524" stroke="#592a26"/>
    <path d="m73 353 334 76" stroke="#ad7861" strokeOpacity=".65"/>
    <use href="#kit-seal" color="#c99c60" transform="translate(237 416) rotate(13) scale(.5)"/>
    <g transform={`matrix(${340 / 360} ${78 / 360} ${lidX / 184} ${lidY / 184} 134 175)`}>
      <rect x="-2" y="-2" width="364" height="187" rx="2" fill="#321819" stroke="#9b6251" strokeWidth="2"/>
      <rect x="1" width="358" height="184" rx="2" fill={inside ? 'url(#kit-lining)' : 'url(#kit-lid)'}/>
      <g transform={inside ? 'translate(0 184) scale(1 -1)' : undefined} color={inside ? '#c49664' : '#e1b776'}>
        <path d="M13 13H347V171H13ZM19 19H341V165H19Z" fill="none" stroke="currentColor" strokeWidth=".8" opacity=".85"/>
        {[['28', '27'], ['332', '27'], ['28', '157'], ['332', '157']].map(([x, y]) => <use key={`${x}-${y}`} href="#kit-seal" transform={`translate(${x} ${y}) scale(.22)`}/>)}
        <use href="#kit-seal" transform="translate(180 68)"/>
        <text x="180" y="115" fill="currentColor" textAnchor="middle" fontSize="29" fontWeight="700" fontFamily="Cormorant Garamond, Georgia, serif">Jagannath Food</text>
        <text x="180" y="137" fill="currentColor" textAnchor="middle" fontSize="9" letterSpacing="3" fontFamily="Inter, sans-serif">{inside ? 'MADE FOR YOUR KITCHEN' : 'THE GUJARATI RECIPE KIT'}</text>
      </g>
    </g>
  </svg>
    <div aria-hidden="true" className="pointer-events-none absolute" style={{ left: `${(40 + 12 * trayTravel) / 5.6}%`, top: `${(128 - 6 * trayTravel) / 5.36}%`, width: '85.714%', opacity: trayOpacity }}>
      <Picture src="/food/unbox-3.webp" alt="Measured ingredients" className="aspect-square w-full"/>
    </div>
    {unpacking.map(({ from, to, start, end }, i) => {
      const travel = ease((progress - start) / (end - start))
      const [x, y, scale] = from.map((value, index) => value + (to[index] - value) * travel)
      return <div key={i} aria-hidden="true" className="pointer-events-none absolute drop-shadow-[2px_6px_5px_#4b2d1e55]" style={{ opacity: ease((progress - start) / .05), left: `${x / 5.6}%`, top: `${y / 5.36}%`, width: `${512 * scale / 5.6}%` }}>
        <Picture src={`/food/unbox-${i}.webp`} alt={layers[i][0]} className="aspect-square w-full"/>
      </div>
    })}
  </div>
}

function Unbox() {
  const section = useRef<HTMLElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)
  const [reduced, setReduced] = useState(false)
  const step = unboxStops.reduce((active, mark, index) => progress >= mark - .06 ? index : active, 0)
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    const update = () => {
      if (preference.matches || !section.current || !panel.current) return
      const rect = section.current.getBoundingClientRect()
      const distance = section.current.offsetHeight - panel.current.offsetHeight
      setProgress(clamp((84 - rect.top) / Math.max(1, distance)))
    }
    const schedule = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update) }
    const syncPreference = () => { setReduced(preference.matches); if (preference.matches) setProgress(1); else schedule() }
    syncPreference()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    preference.addEventListener('change', syncPreference)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule); preference.removeEventListener('change', syncPreference) }
  }, [])
  const goTo = (index: number) => {
    if (reduced) { setProgress(unboxStops[index]); return }
    if (!section.current || !panel.current) return
    const start = window.scrollY + section.current.getBoundingClientRect().top - 84
    const distance = section.current.offsetHeight - panel.current.offsetHeight
    window.scrollTo({ top: Math.ceil(start + distance * unboxStops[index]), behavior: 'smooth' })
  }
  return <section id="unbox" ref={section} aria-labelledby="unbox-title">
    <div ref={panel} className={`${wrap} top-[84px] grid items-center gap-x-12 gap-y-4 py-5 motion-safe:sticky sm:py-7 lg:grid-cols-[1.12fr_.88fr] lg:gap-x-16 lg:py-8`}>
      <div className="lg:col-start-2 lg:row-start-1 lg:self-end">
        <Ornament>Thoughtfully portioned</Ornament>
        <h2 id="unbox-title" className="mt-1 font-display text-[clamp(2.9rem,6vw,5rem)] leading-[.88] font-semibold tracking-[-.035em]">Unbox the Kit</h2>
        <p className="mt-3 hidden max-w-sm leading-6 text-muted lg:block">From the first lift of the lid to the last little sachet, see how your Gujarati recipe kit is packed.</p>
      </div>
      <div className="relative mx-auto w-full max-w-[min(100%,52svh)] overflow-hidden border border-brass/50 bg-[#eee0cc] lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:max-w-[min(100%,67svh)]">
        <div className="pointer-events-none absolute inset-2 border border-brass/35" aria-hidden="true"/>
        <div className="relative flex items-center justify-between border-b border-brass/30 px-4 pt-3 pb-2 text-[#79501f]"><span className="text-xs font-semibold tracking-[.13em] uppercase">The unboxing</span><Rosette size={23}/></div>
        <UnboxingScene progress={progress}/>
        <div className="relative flex items-center justify-between gap-3 border-t border-brass/35 px-4 py-2.5 text-[#79501f]"><span className="text-xs font-semibold uppercase tracking-[.1em]">Shahi Khoya Gulab Jamun</span><span className="shrink-0 text-xs font-semibold tabular-nums">0{step + 1} / 05</span></div>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-brass" style={{ transform: `scaleX(${progress})` }}/>
      </div>
      <div className="lg:col-start-2 lg:row-start-2 lg:self-start">
        <div className="min-h-[84px] border-t border-brass/40 pt-2 lg:min-h-[105px] lg:pt-4">
          <h3 className="font-display text-[28px] leading-none font-bold lg:text-4xl">{unboxStages[step][0]}</h3>
          <p className="mt-1 max-w-sm leading-5 text-muted lg:mt-2 lg:leading-6">{reduced && step === 0 ? 'Choose a numbered step to see what’s packed inside.' : unboxStages[step][1]}</p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Unboxing steps">
          {unboxStages.map(([title], index) => <button key={title} aria-label={`Step ${index + 1}: ${title}`} aria-current={step === index ? 'step' : undefined} onClick={() => goTo(index)} className={`grid size-11 place-items-center border font-semibold tabular-nums ${step === index ? 'border-cardamom bg-cardamom text-paper' : 'border-brass/50 text-[#79501f] hover:bg-brass/10'}`}>0{index + 1}</button>)}
          <button className="min-h-11 px-2 font-semibold text-[#79501f] underline underline-offset-4" onClick={() => goTo(0)}>Replay</button>
        </div>
        <a href="#kit/0" className="inline-flex min-h-11 items-center gap-2 font-semibold text-[#79501f] hover:underline">Customize this kit <Icon name="arrow" size={17}/></a>
      </div>
    </div>
    <div className="h-[clamp(390px,72svh,610px)] motion-reduce:hidden" aria-hidden="true"/>
  </section>
}

function Card({ id, open }: { id: number; open: (id: number) => void }) {
  const kit = kits[id]
  return <article onMouseMove={(e) => tilt(e, 5)} onMouseLeave={untilt} className="group flex h-full flex-col border border-brass/35 bg-[#fbf8f1] p-4 [transform:perspective(1000px)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] transition-transform duration-250 motion-reduce:transform-none md:p-5">
    <button onClick={() => open(id)} aria-label={`View ${kit.name}`} className="relative block w-full overflow-hidden rounded-t-[50%_43%] border border-brass/60 bg-cardamom">
      <Picture src={photo(id)} alt={kit.name.replace(/ Kit$/, '')} className="aspect-[1.2] w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"/>
    </button>
    <div className="flex grow flex-col pt-4">
      <div className="flex items-center justify-between gap-2 text-[#79501f]"><span className="text-xs font-semibold tracking-[.13em] uppercase">{kit.type}</span><span className="inline-flex items-center gap-1 text-sm tabular-nums"><Icon name="clock" size={16}/>{kit.time} min</span></div>
      <h3 className="mt-2 font-display text-[32px] leading-[.98] font-bold">{kit.name}</h3>
      <div className="mt-3 mb-5 flex flex-wrap gap-1.5">{kit.diet.map(d => <span key={d} className="border border-cardamom/25 px-2 py-1 text-xs font-medium text-cardamom">{d}</span>)}</div>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-brass/30 pt-4"><p className="text-sm text-muted">{id === 0 ? 'Full kit' : 'from'} <strong className="text-lg text-ink tabular-nums">{money(priceFor(id, 0))}</strong></p><button onClick={() => open(id)} className={`${primary} min-h-11 px-4 py-2`}>View kit <Icon name="arrow" size={16}/></button></div>
    </div>
  </article>
}

function Home({ open }: { open: (id: number) => void }) {
  const [type, setType] = useState('All kits')
  const [diet, setDiet] = useState('Any diet')
  const results = kits.map((kit, i) => ({ kit, i })).filter(({ kit }) => (type === 'All kits' || kit.type === type) && (diet === 'Any diet' || kit.diet.includes(diet)))
  return <>
    <Hero/><Unbox/>
    <section id="kits" className="border-y border-brass/30 bg-[#eee6da] py-16 md:py-23">
      <div className={wrap}>
        <div className="flex flex-col items-center text-center">
          <div className="mb-3 flex items-center gap-4 text-[#79501f]"><span className="h-px w-10 bg-brass/60"/><Rosette/><span className="h-px w-10 bg-brass/60"/></div>
          <p className="text-sm font-semibold uppercase tracking-[.17em] text-[#79501f]">The heritage collection</p>
          <h2 className="mt-2 font-display text-[3.45rem] leading-[.9] font-semibold tracking-[-.035em] md:text-7xl">Signature recipe kits</h2>
          <p className="mt-4 text-muted md:text-base">From sweet beginnings to a Gujarati supper.</p>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-x-7 gap-y-3">
          {[[['All kits', 'Mithai', 'Farsan', 'Thali Mains'], type, setType, 'Dish category'], [['Any diet', 'Pure Veg', 'Jain', 'Swaminarayan'], diet, setDiet, 'Diet preference']].map(([options, selected, change, label]) => <div role="group" aria-label={label as string} key={label as string} className="flex flex-wrap justify-center gap-1.5">{(options as string[]).map(option => <button key={option} aria-pressed={selected === option} onClick={() => (change as (value: string) => void)(option)} className={`${outline} px-3 ${selected === option ? 'border-cardamom bg-cardamom text-paper hover:bg-[#3e5744]' : ''}`}>{option}</button>)}</div>)}
        </div>
        <p className="mt-5 mb-3 text-sm text-muted" aria-live="polite">{results.length} {results.length === 1 ? 'recipe kit' : 'recipe kits'}</p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{results.map(({ i }) => <Card key={i} id={i} open={open}/>)}</div>
        {!results.length && <p className="border border-brass/40 p-7">No kits match these filters. Try another category or dietary preference.</p>}
      </div>
    </section>
    <section id="how" className={`${wrap} py-16 md:py-22`}>
      <Ornament>From box to table</Ornament><h2 className="mt-2 font-display text-6xl leading-none font-semibold md:text-7xl">How it works</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-3">{process.map(([title, text], i) => <article key={title} className="border-t border-brass pt-4"><span className="font-display text-3xl font-semibold text-[#79501f]">0{i + 1}</span><h3 className="mt-1 font-display text-3xl font-bold">{title}</h3><p className="mt-2 max-w-xs leading-6 text-muted">{text}</p></article>)}</div>
    </section>
    <section className="bg-cardamom py-16 text-paper md:py-20"><div className={wrap}><Ornament light>Notes from the table</Ornament><h2 className="mt-2 font-display text-6xl leading-none font-semibold md:text-7xl">Made in your kitchens</h2><p className="mt-3 text-sm text-[#efe0c8]">Sample customer reviews</p><div className="mt-8 grid gap-8 md:grid-cols-3">{reviews.map(([quote, name, city]) => <figure key={name} className="border-l border-[#d9a85f] pl-5"><blockquote className="font-display text-[27px] leading-[1.05] italic">{quote}</blockquote><figcaption className="mt-4 text-sm text-[#e9c38e]">{name} · {city}</figcaption></figure>)}</div></div></section>
  </>
}

function Recipe({ steps }: { steps: Step[] }) {
  const [current, setCurrent] = useState(0)
  const [ends, setEnds] = useState<Record<number, number>>({})
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    if (!Object.values(ends).some(end => end > now)) return
    const interval = window.setInterval(() => setNow(Date.now()), 250)
    return () => clearInterval(interval)
  }, [ends, now])
  return <div className="mt-6">
    <div className="mb-3 flex items-center justify-between gap-3"><span className="text-sm font-semibold text-[#79501f]">Step {current + 1} of {steps.length}</span><div className="flex gap-1.5">{steps.map((_, i) => <span key={i} aria-hidden="true" className={`h-1 w-7 ${i <= current ? 'bg-brass' : 'bg-brass/25'}`}/>)}</div></div>
    {steps.map(([title, text, min], i) => {
      const left = Math.max(0, Math.ceil(((ends[i] || 0) - now) / 1000))
      const countdown = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`
      return <div key={title} className="border-t border-brass/35">
        <button onClick={() => setCurrent(i)} aria-expanded={current === i} aria-controls={`recipe-step-${i}`} className="flex min-h-12 w-full items-center gap-4 py-2 text-left font-semibold"><span className="text-[#79501f] tabular-nums">0{i + 1}</span>{title}<span className="ml-auto text-muted tabular-nums">{left ? countdown : ends[i] ? 'Done' : `${min} min`}</span></button>
        <div id={`recipe-step-${i}`} hidden={current !== i} className="pb-4 pl-9 motion-safe:animate-[enter_.25s_ease-out_both]">
          <p className="mb-3 leading-6 text-muted">{text}</p>
          <div className="flex flex-wrap gap-2"><button className={outline} onClick={() => { const time = Date.now(); setNow(time); setEnds(prev => ({ ...prev, [i]: left ? 0 : time + min * 60_000 })) }}><Icon name="clock" size={17}/>{left ? `Reset timer (${countdown})` : `Start ${min} min timer`}</button>{i < steps.length - 1 && <button className={outline} onClick={() => setCurrent(i + 1)}>Next step <Icon name="arrow" size={16}/></button>}</div>
        </div>
      </div>
    })}
  </div>
}

type Delivery = { pin: string; day: string; slot: string }
type Line = { id: number; size: number; qty: number; skip: string[]; delivery: Delivery }
type Order = { number: string; placed: number; lines: Line[]; total: number; pay: string }
const lineKey = (line: Line) => JSON.stringify([line.id, line.size, line.skip, line.delivery])
const supported = (pin: string) => /^(38|39)\d{4}$/.test(pin)
const servingLabel = (id: number, size: number) => kits[id].type === 'Mithai' ? `${(size + 1) * 12} pieces` : `${(size + 1) * 2} servings`

function Detail({ id, add }: { id: number; add: (line: Line) => void }) {
  const kit = kits[id]
  const [size, setSize] = useState(0)
  const [skip, setSkip] = useState<string[]>([])
  const [pin, setPin] = useState('')
  const [tested, setTested] = useState('')
  const [day, setDay] = useState('')
  const [slot, setSlot] = useState('')
  const [message, setMessage] = useState('')
  const allDates = dates()
  const valid = tested === pin && supported(tested)
  const customizable = id === 0
  const kitTotal = priceFor(id, size, skip)
  const savings = priceFor(id, size) - kitTotal
  return <><main className={`${wrap} py-9 md:py-13`}>
    <a href="#kits" className={`${outline} mb-6`}><Icon name="back" size={17}/> Back to kits</a>
    <div className="grid items-start gap-8 md:grid-cols-[.95fr_1fr] md:gap-15">
      <div className="md:sticky md:top-27"><div className="overflow-hidden rounded-t-[50%_42%] border border-brass/65 bg-cardamom"><Picture key={id} src={photo(id)} alt={kit.name} eager className="aspect-[1.04] w-full object-cover"/></div></div>
      <div><Ornament>{kit.type} recipe kit</Ornament><h1 className="mt-3 font-display text-5xl leading-[.9] font-semibold md:text-7xl">{kit.name}</h1><p className="mt-4 text-base leading-7 text-muted">{kit.note}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2"><span className="inline-flex items-center gap-1"><Icon name="clock" size={17}/>{kit.time} min</span>{kit.diet.map(item => <span key={item} className="border border-cardamom/30 px-2 py-1 text-xs font-medium text-cardamom">{item}</span>)}</div>
        <fieldset className="mt-6"><legend className="mb-2 font-semibold">Choose your batch</legend><div className="flex flex-wrap gap-2">{[0, 1, 2].map(option => <button key={option} aria-pressed={size === option} className={`${outline} ${size === option ? 'bg-cardamom text-paper hover:bg-[#3e5744]' : ''}`} onClick={() => setSize(option)}>{servingLabel(id, option)}</button>)}</div></fieldset>
        <div className="mt-4 text-2xl font-semibold tabular-nums">{money(kitTotal)}</div>
        <section className="mt-8 border-t border-brass/40 pt-5">
          <h2 className="font-display text-4xl font-bold">{customizable ? 'Build your kit' : 'In the box'}</h2>
          <p className="mt-1 leading-6 text-muted">{customizable ? 'Already have maida, ghee or another ingredient? Mark it as a pantry item and its price comes off your kit. Uncheck it to add it back.' : 'Have something in your pantry? Tick it to leave it out of your kit. The kit price stays the same.'}</p>
          <div className="mt-4 flex flex-wrap items-center gap-2"><span className="font-semibold">Full recipe allergens:</span>{kit.allergens.map(item => <span key={item} className="border border-brass/40 px-2 py-1 text-xs font-semibold text-[#79501f]">{item}</span>)}</div>
          {customizable && <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-brass/35"><span className="text-sm font-semibold text-muted">Ingredients for {servingLabel(id, size)}</span><button className="min-h-11 px-1 font-semibold text-[#79501f] underline underline-offset-4 disabled:no-underline" disabled={!skip.length} onClick={() => setSkip([])}>Include all</button></div>}
          <ul className={customizable ? '' : 'mt-4'}>{kit.ingredients.map(([name, qty, unit], index) => {
            const own = skip.includes(name)
            return <li key={name} className="border-b border-brass/25"><label className={`flex min-h-12 cursor-pointer items-center gap-3 py-2 ${own ? 'bg-[#eee6da]' : ''}`}>
              <input type="checkbox" className="size-4 shrink-0 accent-cardamom" checked={own} onChange={() => setSkip(prev => prev.includes(name) ? prev.filter(x => x !== name) : [...prev, name])}/>
              <span className="min-w-0"><span className="sr-only">I already have </span><span className="block font-medium">{name}</span>{customizable && <span aria-hidden="true" className="block text-muted">{own ? 'Using my own' : 'I already have this'} · {qty * (size + 1)} {unit}</span>}</span>
              {customizable ? <span className="ml-auto shrink-0 text-right tabular-nums">{own ? <><del className="block text-muted">{money(ingredientPrice(index, size))}</del><strong>{money(0)}</strong></> : <strong>{money(ingredientPrice(index, size))}</strong>}</span> : <span className="ml-auto shrink-0 font-medium tabular-nums">{qty * (size + 1)} {unit}</span>}
            </label></li>
          })}</ul>
          {customizable && <div className="mt-4 border border-brass/40 bg-[#eee6da] p-4 tabular-nums" aria-live="polite">
            {kitTotal > 0 ? <><div className="flex justify-between gap-3"><span>Recipe card & packing</span><span>{money(jamunPacking)}</span></div>{savings > 0 && <div className="mt-1 flex justify-between gap-3 text-cardamom"><span>Saved using your pantry</span><span>{money(savings)}</span></div>}<div className="mt-2 flex justify-between gap-3 border-t border-brass/40 pt-2 font-semibold"><span>Kit subtotal</span><span>{money(kitTotal)}</span></div></> : <p>All ingredients are marked as pantry items. Include at least one to order this kit.</p>}
            <p className="mt-2 text-sm text-muted">Sample pricing. GST and delivery are shown in the cart.</p>
          </div>}
        </section>
        <section className="mt-8"><h2 className="font-display text-4xl font-bold">The recipe</h2><Recipe steps={kit.steps}/></section>
        <section id="delivery" className="mt-8 border-t border-brass/40 pt-5"><h2 className="font-display text-4xl font-bold">Plan your delivery</h2><p className="my-2 text-muted">Demo availability for Gujarat pincodes beginning with 38 or 39.</p><form className="mt-4 flex items-end gap-2" onSubmit={e => { e.preventDefault(); setTested(pin); setMessage('') }}><label className="min-w-0 grow font-medium">Pincode<input className={`${field} mt-1`} value={pin} onChange={e => { setPin(e.target.value.replace(/\D/g, '').slice(0, 6)); setTested(''); setDay(''); setSlot('') }} inputMode="numeric" pattern="[0-9]{6}" placeholder="e.g. 380001" required/></label><button type="submit" className={outline}>Check</button></form>
          {tested && <p role="status" className="mt-2 text-muted">{valid ? `Delivery available for ${tested}.` : `This demo does not deliver to ${tested}.`}</p>}
          {valid && <div className="mt-4 grid gap-3 sm:grid-cols-2"><label className="font-medium">Delivery date<select className={`${field} mt-1`} value={day} onChange={e => setDay(e.target.value)}><option value="">Choose a date</option>{allDates.map(item => <option key={item}>{item}</option>)}</select></label><label className="font-medium">Delivery slot<select className={`${field} mt-1`} value={slot} onChange={e => setSlot(e.target.value)}><option value="">Choose a slot</option>{slots.map(item => <option key={item}>{item}</option>)}</select></label></div>}
        </section>
      </div>
    </div>
  </main><div className="sticky bottom-0 z-20 border-t border-brass/50 bg-paper/95 shadow-[0_-8px_25px_#14131112] backdrop-blur"><div className={`${wrap} flex flex-wrap items-center justify-between gap-2 py-3`}><div><span className="block text-sm text-muted">{servingLabel(id, size)}</span><strong className="text-xl tabular-nums">{money(kitTotal)}</strong></div><button className={`${primary} disabled:bg-[#e1d4bf] disabled:text-muted`} disabled={!kitTotal} onClick={() => { if (!valid || !day || !slot) { setMessage('Check your pincode and choose a delivery date and slot.'); document.getElementById('delivery')?.scrollIntoView({ block: 'center', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); return }; setMessage(''); add({ id, size, qty: 1, skip: [...skip].sort(), delivery: { pin, day, slot } }) }}><Icon name="bag" size={19}/> Add to cart</button>{message && <p role="status" className="w-full text-[#79501f]">{message}</p>}</div></div></>
}

function Cart({ open, close, lines, revise, checkout }: { open: boolean; close: () => void; lines: Line[]; revise: (key: string, delta: number) => void; checkout: (total: number, pay: string) => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const [promo, setPromo] = useState('')
  const [applied, setApplied] = useState(false)
  const [promoMessage, setPromoMessage] = useState('')
  const [pay, setPay] = useState('UPI / cards / netbanking')
  useEffect(() => {
    const node = dialog.current
    if (!node) return
    if (open && !node.open) { node.showModal(); closeButton.current?.focus() }
    if (!open && node.open) node.close()
  }, [open])
  const subtotal = lines.reduce((sum, line) => sum + priceFor(line.id, line.size, line.skip) * line.qty, 0)
  const discount = applied ? Math.round(subtotal * .1) : 0
  const gst = Math.round((subtotal - discount) * .05 * 100) / 100
  const delivery = subtotal && subtotal < 999 ? 65 : 0
  const total = subtotal - discount + gst + delivery
  return <dialog ref={dialog} aria-labelledby="cart-title" onCancel={e => { e.preventDefault(); close() }} onClick={e => { if (e.target === e.currentTarget) close() }} className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-[480px] overflow-y-auto bg-paper text-ink motion-safe:open:animate-[slide-in_.28s_ease-out_both]">
    <div className="flex min-h-full flex-col px-5 py-5 sm:px-7">
      <div className="flex items-center justify-between border-b border-brass/40 pb-3"><h2 id="cart-title" className="font-display text-5xl font-semibold">Your cart</h2><button ref={closeButton} onClick={close} aria-label="Close cart" className="grid size-11 place-content-center"><Icon name="close"/></button></div>
      {lines.length === 0 ? <div className="py-10"><p>Your cart is empty.</p><a href="#kits" onClick={close} className={`${primary} mt-4`}>Browse recipe kits <Icon name="arrow" size={18}/></a></div> : <>
        <ul className="divide-y divide-brass/30">{lines.map(line => { const key = lineKey(line); return <li key={key} className="flex gap-3 py-4">
          <Picture src={photo(line.id)} alt={kits[line.id].name} className="size-[67px] shrink-0 rounded-t-[50%] object-cover"/>
          <div className="min-w-0 grow"><h3 className="font-display text-2xl leading-none font-bold">{kits[line.id].name}</h3><p className="mt-1 leading-5 text-muted">{servingLabel(line.id, line.size)} · {line.delivery.day} · {line.delivery.slot}</p>{line.skip.length > 0 && <p className="mt-1 text-muted">From your pantry: {line.skip.join(', ')}</p>}<div className="mt-2 flex flex-wrap items-center justify-between gap-2"><div className="inline-flex items-center border border-brass/35"><button className="size-11" onClick={() => revise(key, -1)} aria-label={`Decrease quantity of ${kits[line.id].name}`}>−</button><span className="min-w-6 text-center tabular-nums">{line.qty}</span><button className="size-11" onClick={() => revise(key, 1)} aria-label={`Increase quantity of ${kits[line.id].name}`}>+</button></div><strong className="tabular-nums">{money(priceFor(line.id, line.size, line.skip) * line.qty)}</strong></div></div>
        </li> })}</ul>
        <form className="mt-2 border-t border-brass/40 pt-4" onSubmit={e => { e.preventDefault(); const known = promo.trim().toUpperCase() === 'HERITAGE10'; setApplied(known); setPromoMessage(known ? '10% discount applied.' : 'Code not recognised. Try HERITAGE10.') }}><label className="font-semibold" htmlFor="promo">Promo code</label><div className="mt-1 flex gap-2"><input id="promo" value={promo} onChange={e => { setPromo(e.target.value); setApplied(false); setPromoMessage('') }} placeholder="HERITAGE10" className={field}/><button className={outline} type="submit">Apply</button></div>{promoMessage && <p role="status" className="mt-2 text-muted">{promoMessage}</p>}</form>
        <dl className="mt-5 space-y-2 tabular-nums">{[['Subtotal', subtotal], ...(applied ? [['Discount', -discount]] : []), ['GST (5%, demo)', gst], ['Delivery', delivery]].map(([name, value]) => <div key={name} className="flex justify-between gap-2"><dt>{name}</dt><dd>{money(Number(value))}</dd></div>)}<div className="flex justify-between gap-2 border-t border-brass/40 pt-3 text-lg font-semibold"><dt>Total</dt><dd>{money(total)}</dd></div></dl>
        <fieldset className="mt-5"><legend className="font-semibold">Payment preference</legend>{['UPI / cards / netbanking', 'Cash on delivery'].map(option => <label key={option} className="flex min-h-11 items-center gap-2"><input type="radio" name="payment" checked={pay === option} className="accent-cardamom" onChange={() => setPay(option)}/>{option}</label>)}</fieldset>
        <button className={`${primary} mt-3 w-full`} onClick={() => { checkout(total, pay); setPromo(''); setApplied(false); setPromoMessage('') }}>Place demo order <Icon name="arrow" size={17}/></button><p className="mt-2 text-center text-muted">No payment is collected. Orders last for this session.</p>
      </>}
    </div>
  </dialog>
}

function Tracking({ orders }: { orders: Order[] }) {
  const [query, setQuery] = useState(orders[0]?.number || 'JF-DEMO')
  const [searched, setSearched] = useState(orders[0]?.number || 'JF-DEMO')
  const [selected, setSelected] = useState(0)
  const order = orders.find(item => item.number === searched)
  const demo = searched === 'JF-DEMO'
  const ids = order ? [...new Set(order.lines.map(line => line.id))] : [0]
  const status = demo ? 1 : 0
  return <main className={`${wrap} min-h-[65vh] py-12 md:py-18`}><Ornament>From our kitchen to yours</Ornament><h1 className="mt-3 font-display text-6xl leading-none font-semibold md:text-7xl">Track your order</h1>
    <form className="mt-6 flex max-w-md gap-2" onSubmit={e => { e.preventDefault(); setSearched(query.trim().toUpperCase()); setSelected(0) }}><label className="min-w-0 grow font-medium">Order number<input required value={query} onChange={e => setQuery(e.target.value)} className={`${field} mt-1`}/></label><button className={`${primary} min-h-11 self-end`}>Track</button></form>
    <p className="mt-2 text-muted">Try JF-DEMO or use an order number from this session.</p>
    {!order && !demo ? <p className="mt-6 border border-brass/40 p-5" role="status">No order found for {searched}.</p> : <div className="mt-8 grid gap-8 md:grid-cols-2"><section className="border border-brass/35 p-5 md:p-7"><h2 className="font-display text-4xl font-bold">Order {searched}</h2><p className="mt-2 text-muted">{order ? `Placed ${new Date(order.placed).toLocaleDateString('en-IN')} · ${order.pay}` : 'Sample tracking timeline'}</p>{order && <div className="mt-3 space-y-1 text-muted">{order.lines.map(line => <p key={lineKey(line)}>{kits[line.id].name} · {line.delivery.day}, {line.delivery.slot} · {line.delivery.pin}</p>)}</div>}<ol className="mt-6 ml-3 border-l border-brass/55">{statuses.map((item, i) => <li key={item} aria-current={i === status ? 'step' : undefined} className="relative min-h-14 pl-7"><span className={`absolute -left-[10px] top-0 grid size-5 place-content-center rounded-full border border-brass ${i <= status ? 'bg-gold text-ink' : 'bg-paper'}`}>{i < status && <Icon name="check" size={13}/>}</span><strong>{item}</strong><p className="text-sm text-muted">{i < status ? 'Complete' : i === status ? 'Current status' : 'Pending'}</p></li>)}</ol></section>
    <section className="border border-brass/35 p-5 md:p-7"><h2 className="font-display text-4xl font-bold">Cook along</h2>{ids.length > 1 && <label className="mt-3 block font-medium">Recipe<select value={selected} onChange={e => setSelected(Number(e.target.value))} className={`${field} mt-1`}>{ids.map((id, index) => <option key={id} value={index}>{kits[id].name}</option>)}</select></label>}<p className="mt-2 text-muted">{kits[ids[selected]].name}</p><Recipe key={`${searched}-${selected}`} steps={kits[ids[selected]].steps}/></section></div>}
  </main>
}

function Admin({ orders }: { orders: Order[] }) {
  const [tab, setTab] = useState('Overview')
  const remaining = stock.map((count, id) => Math.max(0, count - orders.flatMap(order => order.lines).filter(line => line.id === id).reduce((sum, line) => sum + line.qty, 0)))
  const today = orders.filter(o => new Date(o.placed).toDateString() === new Date().toDateString())
  const kpis = [['Revenue', money(orders.reduce((sum, item) => sum + item.total, 0))], ['Orders today', today.length], ['Low stock', remaining.filter(v => v <= 5).length]]
  const rows: Record<string, [string, string][]> = {
    'Store Settings': [['Shop name', 'Jagannath Food'], ['Store location', 'Ahmedabad, Gujarat'], ['Currency', 'INR (₹)']],
    Kits: kits.map(kit => [kit.name, money(kit.price)]),
    Inventory: kits.map((kit, i) => [kit.name, `${remaining[i]} available${remaining[i] <= 5 ? ' · Low stock' : ''}`]),
    Orders: orders.map(order => [order.number, `${money(order.total)} · Confirmed`]),
    Promo: [['HERITAGE10', '10% off kit subtotal']],
    Pincodes: [['38xxxx', 'Demo service area'], ['39xxxx', 'Demo service area']],
  }
  return <main className={`${wrap} grid min-h-[65vh] items-start gap-6 py-10 md:grid-cols-[225px_1fr] md:py-15`}>
    <aside className="bg-cardamom p-4 text-paper"><p className="mb-3 px-3 font-display text-3xl font-semibold">Store admin</p><nav aria-label="Admin sections" className="flex flex-wrap gap-1 md:flex-col">{adminTabs.map(item => <button key={item} aria-pressed={tab === item} onClick={() => setTab(item)} className={`min-h-11 px-3 text-left ${tab === item ? 'bg-gold font-semibold text-ink' : 'hover:bg-white/10'}`}>{item}</button>)}</nav></aside>
    <div><Ornament>Local demo dashboard</Ornament><h1 className="mt-2 font-display text-6xl leading-none font-semibold">{tab}</h1>{tab === 'Overview' ? <div className="mt-6 grid gap-3 sm:grid-cols-3">{kpis.map(([label, value]) => <section key={label} className="border-t-2 border-brass bg-[#eee6da] p-4"><h2 className="font-semibold">{label}</h2><p className="mt-1 font-display text-4xl font-bold tabular-nums">{value}</p></section>)}</div> : <dl className="mt-6 border border-brass/35">{rows[tab].length ? rows[tab].map(([name, value]) => <div key={name} className="flex flex-wrap justify-between gap-x-4 gap-y-1 border-b border-brass/30 p-4 last:border-b-0"><dt className="font-medium">{name}</dt><dd className="text-muted tabular-nums">{value}</dd></div>) : <div className="p-4">No orders in this session yet.</div>}</dl>}<p className="mt-5 text-muted">Sample inventory and settings. Demo orders update the dashboard while this page stays open.</p></div>
  </main>
}

function Footer() {
  return <footer className="bg-ink py-10 text-paper md:py-13"><div className={`${wrap} grid gap-7 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]`}>
    <div><a className="inline-flex min-h-11 items-center" href="#home"><Wordmark/></a><p className="mt-4 max-w-xs text-sm leading-6 text-[#e7d5bf]">Gujarati classics, carefully measured for your kitchen.</p></div>
    <div><h2 className="font-display text-2xl font-bold">Visit & contact</h2><address className="mt-2 text-sm leading-6 not-italic text-[#e7d5bf]">Jagannath Food · Ahmedabad, Gujarat, India<br/>Street address, phone and GSTIN to be provided.</address></div>
    <nav aria-label="Footer" className="flex flex-wrap content-start gap-x-5"><a href="#kits" className="flex min-h-11 items-center hover:underline">Shop kits</a><a href="#track" className="flex min-h-11 items-center hover:underline">Track order</a><a href="#admin" className="flex min-h-11 items-center hover:underline">Store admin</a></nav>
    <div className="border-t border-brass/45 pt-4 text-[#e7d5bf] sm:col-span-2 lg:col-span-3">© {new Date().getFullYear()} Jagannath Food · Storefront prototype</div>
  </div></footer>
}

export default function App() {
  const [hash, setHash] = useState(() => window.location.hash.slice(1))
  const [cartShown, setCartShown] = useState(false)
  const [menu, setMenu] = useState(false)
  const [lines, setLines] = useState<Line[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [bounce, setBounce] = useState(0)
  const cartTrigger = useRef<HTMLElement | null>(null)
  const nav = useRef<HTMLButtonElement>(null)
  const count = lines.reduce((sum, line) => sum + line.qty, 0)
  const kitId = /^kit\/[0-5]$/.test(hash) ? Number(hash.split('/')[1]) : null
  const home = kitId === null && hash !== 'track' && hash !== 'admin'
  useEffect(() => {
    const change = () => { setHash(window.location.hash.slice(1)); setMenu(false) }
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (['kits', 'unbox', 'how'].includes(hash)) document.getElementById(hash)?.scrollIntoView({ block: 'start' })
      else window.scrollTo(0, 0)
    })
    return () => cancelAnimationFrame(frame)
  }, [hash])
  const showCart = () => { cartTrigger.current = document.activeElement as HTMLElement | null; setCartShown(true) }
  const closeCart = () => { setCartShown(false); requestAnimationFrame(() => cartTrigger.current?.focus()) }
  const openKit = (id: number) => { window.location.hash = `kit/${id}` }
  const add = (line: Line) => {
    const key = lineKey(line)
    setLines(prev => prev.some(item => lineKey(item) === key) ? prev.map(item => lineKey(item) === key ? { ...item, qty: item.qty + 1 } : item) : [...prev, line])
    setBounce(n => n + 1)
    showCart()
  }
  const checkout = (total: number, pay: string) => {
    const placed = Date.now()
    setOrders(prev => [{ number: `JF-${String(placed).slice(-8)}`, placed, total, pay, lines }, ...prev])
    setLines([])
    setCartShown(false)
    window.location.hash = 'track'
  }
  const links = [['Kits', 'kits'], ['How it works', 'how'], ['Track order', 'track']]
  return <>
    <div className="flex min-h-[34px] items-center justify-center gap-2 bg-cardamom px-3 py-1.5 text-center text-[12px] font-medium tracking-[.11em] text-paper"><span className="text-[#e5b875]" aria-hidden="true">✦</span> Vegetarian recipe kits, inspired by Gujarat <span className="text-[#e5b875]" aria-hidden="true">✦</span></div>
    <header className="sticky top-0 z-30 border-b border-[#d9a85f]/25 bg-[#1c1410]/95 text-paper backdrop-blur-md">
      <div className={`${wrap} relative flex min-h-[76px] items-center justify-between gap-3 md:min-h-[82px]`}>
        <a href="#home" className="flex min-h-11 items-center" onClick={() => setMenu(false)}><Wordmark/></a>
        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">{links.map(([text, target]) => <a key={target} href={`#${target}`} aria-current={hash === target ? 'page' : undefined} className="inline-flex min-h-11 items-center border-b border-transparent text-sm font-medium text-[#f3ebdd] hover:border-gold hover:text-[#e4b775]">{text}</a>)}</nav>
        <div className="flex shrink-0 items-center gap-1 md:gap-3">
          <button ref={nav} aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-expanded={menu} aria-controls="mobile-navigation" className="grid size-11 place-content-center md:hidden" onClick={() => setMenu(v => !v)}><Icon name={menu ? 'close' : 'menu'}/></button>
          <button aria-label={`Open cart, ${count} items`} onClick={showCart} className="relative flex min-h-11 min-w-11 items-center justify-center gap-2 border border-[#d9a85f]/45 px-2 text-[#f5e0c2] hover:bg-white/10 md:px-3"><Icon name="bag" size={20}/><span className="hidden md:inline">Cart</span><span key={bounce} className={`grid min-w-5 place-content-center rounded-full bg-gold px-1 text-xs font-bold text-ink tabular-nums ${bounce ? 'motion-safe:animate-[counter-pop_.42s_ease-out]' : ''}`}>{count}</span></button>
        </div>
      </div>
      <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!menu} onKeyDown={e => { if (e.key === 'Escape') { setMenu(false); nav.current?.focus() } }} className="border-t border-brass/40 px-6 pb-2 md:hidden">{links.map(([text, target]) => <a key={target} className="flex min-h-11 items-center border-b border-brass/30 last:border-0" href={`#${target}`} onClick={() => { setMenu(false); nav.current?.focus() }}>{text}</a>)}</nav>
    </header>
    {home ? <main><Home open={openKit}/></main> : kitId !== null ? <Detail key={kitId} id={kitId} add={add}/> : hash === 'track' ? <Tracking key={orders[0]?.number || 'sample'} orders={orders}/> : <Admin orders={orders}/>}
    <Footer/>
    <Cart open={cartShown} close={closeCart} lines={lines} revise={(key, delta) => setLines(prev => prev.map(line => lineKey(line) === key ? { ...line, qty: line.qty + delta } : line).filter(line => line.qty > 0))} checkout={checkout}/>
  </>
}
