import { useEffect, useRef, useState } from 'react'; import { AnimatePresence, motion } from 'framer-motion'; const EZ = [.22, 1, .36, 1], CT = { hidden: {}, show: { transition: { staggerChildren: .12 } } }, IT = { hidden: { y: 30, opacity: 0 }, show: { y: 0, opacity: 1, transition: { duration: .7, ease: EZ } } }; import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { addDoc, collection, doc, getDoc, onSnapshot, serverTimestamp } from 'firebase/firestore'; import { db, WA } from './firebase';
import { useStore, money, wlabel, line, delivery, orderMsg, waLink, DEF } from './store'; import { CATS, EMOJI } from './seed'; import { Card, Pic, Tilt } from './App';
const IMG = ['photo-1542838132-92c53300491e', 'photo-1578916171728-46686eac8d58', 'photo-1604719312566-8912e9227c6a'].map(i => `https://images.unsplash.com/${i}?auto=format&fit=crop&w=1800&q=80`);
const Grid = ({ list }) => <motion.div variants={CT} initial="hidden" whileInView="show" viewport={{ once: true, amount: .2 }} className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">{list.map(p => <motion.div key={p.id} variants={IT}><Card p={p} /></motion.div>)}</motion.div>;
const Empty = () => <p className="card text-center text-stone-500">No products yet. Add products from the admin panel.</p>;
const Title = ({ t, link }) => <div className="mb-6 flex items-end justify-between"><h2 className="text-3xl">{t}</h2>{link && <Link to={link} className="text-sm font-semibold text-brand">View all</Link>}</div>;
const CI = { Daalain: '/images/spoons.jpg', Masalay: '/images/spices-bowls.jpg', 'Dry Grocery': '/images/bag.jpg', 'Dry Fruits': '/images/burst.jpg' };
const POS = { Daalain: '0% 100%', Masalay: '45% 90%', 'Dry Grocery': '100% 100%', 'Dry Fruits': '85% 70%' }; const GR = { Daalain: 'from-amber-100 to-orange-200', Masalay: 'from-red-100 to-rose-200', 'Dry Grocery': 'from-lime-100 to-green-200', 'Dry Fruits': 'from-yellow-100 to-amber-300' };
const SL = [{ img: '/hero-spices.jpg', badge: 'PREMIUM GROCERY STORE', l: ['Pure Spices. Fresh Daals.', 'Premium Dry Fruits.'], sub: 'Quality groceries, delivered to your doorstep.', a: ['Shop Now →', '/shop'], b: ['Explore Categories', '/categories'], first: true },
{ img: '/hero-banner.jpg', badge: '100% PURE & HAND-CLEANED PANTRY', l: ['Taste the Purity', 'In Every Grain.'], sub: 'Unpolished grains, stone-ground spices, and handpicked nuts—hygienically packed and delivered fresh to your doorstep.', a: ['Shop Pantry Essentials →', '/shop'], wa: true }];
const HV = { hidden: {}, show: { transition: { staggerChildren: .14, delayChildren: .2 } } }, HI = { hidden: { y: 28, opacity: 0 }, show: { y: 0, opacity: 1, transition: { duration: .9, ease: EZ } } };
function Hero() {
    const { cfg } = useStore(); const [i, setI] = useState(0), [hv, setHv] = useState(false), [v, setV] = useState(true); const s = SL[i], go = d => setI(x => (x + d + SL.length) % SL.length);
    useEffect(() => { if (hv) return; const t = setTimeout(() => go(1), 6500); return () => clearTimeout(t) }, [i, hv]);
    const kb = { initial: { scale: 1 }, animate: { scale: 1.07 }, transition: { duration: 8, ease: 'linear' } };
    return <section onMouseEnter={() => setHv(true)} onMouseLeave={() => setHv(false)} className="group relative h-[92vh] min-h-[680px] overflow-hidden bg-[#050805] text-white">
        <AnimatePresence>
            <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.2, ease: 'easeInOut' }} className="absolute inset-0">
                {s.first ? <div className="absolute inset-y-0 right-0 w-full md:w-3/5" style={{ maskImage: 'linear-gradient(to right,transparent,#000 45%)', WebkitMaskImage: 'linear-gradient(to right,transparent,#000 45%)' }}><motion.img src={s.img} alt="" {...kb} className="h-full w-full object-cover object-center opacity-60 md:opacity-100" />{v && <video autoPlay muted loop playsInline onError={() => setV(false)} className="absolute inset-0 h-full w-full object-cover"><source src="/hero.mp4" type="video/mp4" onError={() => setV(false)} /></video>}</div>
                    : <><motion.img src={s.img} alt="" {...kb} className="absolute inset-0 h-full w-full object-cover object-[75%_center]" /><div className="absolute inset-0 bg-gradient-to-r from-[#071c11]/95 via-[#071c11]/75 to-[#071c11]/30 md:to-transparent" /></>}
                <motion.div variants={HV} initial="hidden" animate="show" className="wrap relative flex h-full flex-col justify-center py-24"><motion.span variants={HI} className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-[#eab308]/40 bg-[#eab308]/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#eab308]"><i className="fa-solid fa-star text-[10px]" />{s.badge}</motion.span>
                    <h1 className="max-w-2xl text-4xl leading-[1.12] !text-white sm:text-6xl">{s.l.map((l, k) => <motion.span key={k} variants={HI} className={'block ' + (k ? 'text-[#eab308]' : '')}>{l}</motion.span>)}</h1>
                    <motion.p variants={HI} className="mt-5 max-w-md text-base text-white/80 sm:text-lg">{s.sub}</motion.p>
                    <motion.div variants={HI} className="mt-8 flex flex-wrap gap-3"><Link to={s.a[1]} className="btn !bg-[#eab308] !px-7 !py-3.5 !text-[#0f3923] shadow-xl shadow-[#eab308]/30 hover:!bg-amber-400">{s.a[0]}</Link>
                        {s.b && <Link to={s.b[1]} className="btn !border !border-white/20 !bg-[#0f3923] !px-7 !py-3.5 !text-white hover:!bg-[#14522f]">{s.b[0]}</Link>}{s.wa && <a href={waLink(`Hello ${cfg.shopName || DEF.shopName}, I want to place an order`)} target="_blank" className="btn !border !border-white/30 !bg-white/10 !px-7 !py-3.5 !text-white backdrop-blur hover:!bg-white/20"><i className="fa-brands fa-whatsapp text-base" /> Order on WhatsApp</a>}</motion.div>
                    {s.first && <motion.div variants={HI} className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80">{['100% Pure', 'Fast Delivery', 'WhatsApp Orders'].map(t => <span key={t} className="inline-flex items-center gap-1.5"><i className="fa-solid fa-circle-check text-[#eab308]" /> {t}</span>)}</motion.div>}</motion.div></motion.div></AnimatePresence>
        {[[-1, 'left-3 md:left-5', '‹', 'Previous'], [1, 'right-3 md:right-5', '›', 'Next']].map(([d, pos, ic, l]) => <button key={l} onClick={() => go(d)} aria-label={l} className={'absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-2xl text-white ring-1 ring-white/25 backdrop-blur transition hover:bg-white/25 md:h-12 md:w-12 ' + pos}>{ic}</button>)}
    </section>
}
function Slider({ list }) {
    const r = useRef(); const go = d => r.current.scrollBy({ left: d * r.current.clientWidth * .8, behavior: 'smooth' });
    return <div className="relative min-w-0"><div ref={r} className="noscroll flex snap-x gap-4 overflow-x-auto pb-4">{list.map(p => <div key={p.id} className="w-56 shrink-0 snap-start sm:w-60"><Card p={p} /></div>)}</div>
        <button onClick={() => go(-1)} aria-label="Previous" className="absolute -left-3 top-1/3 h-11 w-11 rounded-full bg-white text-xl shadow-xl ring-1 ring-stone-200 hover:bg-brand hover:text-white">‹</button>
        <button onClick={() => go(1)} aria-label="Next" className="absolute -right-3 top-1/3 h-11 w-11 rounded-full bg-white text-xl shadow-xl ring-1 ring-stone-200 hover:bg-brand hover:text-white">›</button></div>
}
const FEAT = [
    ['fa-solid fa-leaf', 'Premium Spices', 'Natural & Fresh', '/categories?cat=Masalay'],
    ['fa-solid fa-bowl-food', 'Fresh Daal', 'Nutritious & Pure', '/categories?cat=Daalain'],
    ['fa-solid fa-gem', 'Premium Dry Fruits', 'Rich in Nutrition', '/dry-fruits'],
    ['fa-solid fa-wheat-awn', 'Quality Rice', 'Long-Grain & Fresh', '/shop']
];
const BANNERS = [
    { img: '/images/spices-bowls.jpg', pos: 'object-[center_82%]', tag: 'Up to 20% off', title: 'Pure Stone-Ground Masalay', cta: 'Shop All Masalay', to: '/categories?cat=Masalay' },
    { img: '/images/daalain-banner.jpg', pos: 'object-center', tag: 'Unpolished & Clean', title: 'Farm-Fresh Daily Daalain', cta: 'View All Daalain', to: '/categories?cat=Daalain' },
    { img: '/images/dryfruits-banner.jpg', pos: 'object-center', tag: 'Fresh Arrivals', title: 'Royal Handpicked Dry Fruits', cta: 'Explore Dry Fruits', to: '/dry-fruits' },
    { img: '/hero-banner.jpg', pos: 'object-[75%_center]', tag: 'Kitchen Essentials', title: 'Everyday Dry Grocery', cta: 'Shop Dry Grocery', to: '/categories?cat=' + encodeURIComponent('Dry Grocery') }
];
function PromoSlider() {
    const [i, setI] = useState(0), [hv, setHv] = useState(false), [md, setMd] = useState(() => typeof window !== 'undefined' && window.innerWidth >= 768);
    useEffect(() => { const f = () => setMd(window.innerWidth >= 768); addEventListener('resize', f); return () => removeEventListener('resize', f) }, []);
    const max = BANNERS.length - (md ? 2 : 1);
    useEffect(() => { if (i > max) setI(max) }, [max, i]);
    const go = d => setI(x => (x + d + max + 1) % (max + 1));
    useEffect(() => { if (hv) return; const t = setInterval(() => go(1), 4500); return () => clearInterval(t) }, [hv, max]);
    return <section className="mt-10 w-full px-3 sm:px-6 md:mt-20" onMouseEnter={() => setHv(true)} onMouseLeave={() => setHv(false)}>
        <div className="relative">
            <div className="-mx-2.5 overflow-hidden">
                <div className="flex transition-transform duration-700 ease-out" style={{ transform: `translateX(-${i * (md ? 50 : 100)}%)` }}>
                    {BANNERS.map(b => <div key={b.title} className="w-full shrink-0 px-2.5 md:w-1/2">
                        <Link to={b.to} className="group relative block h-72 overflow-hidden rounded-2xl shadow-lg ring-1 ring-stone-200/70 dark:ring-white/10 sm:h-80 lg:h-96">
                            <img src={b.img} alt={b.title} loading="lazy" className={'absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105 ' + b.pos} />
                            <div className="absolute inset-0 bg-gradient-to-r from-[#091c12]/85 via-[#091c12]/40 to-transparent" />
                            <div className="pointer-events-none absolute inset-3 rounded-xl border border-white/30 transition duration-300 group-hover:border-white/50" />
                            <div className="relative z-10 flex h-full max-w-[85%] flex-col justify-center p-7 sm:p-10">
                                <span className="font-serif text-base italic text-[#eab308] sm:text-xl">{b.tag}</span>
                                <h3 className="mt-1.5 font-serif text-2xl font-bold leading-snug !text-white sm:text-3xl">{b.title}</h3>
                                <span className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-xs font-semibold text-white shadow-md transition group-hover:bg-[#eab308] group-hover:text-[#0f3923] sm:text-sm">{b.cta} <i className="fa-solid fa-arrow-right text-[11px]" /></span>
                            </div>
                        </Link>
                    </div>)}
                </div>
            </div>
            <button onClick={() => go(-1)} aria-label="Previous slide" className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#091c12]/70 text-white shadow-lg ring-1 ring-white/25 backdrop-blur transition hover:bg-brand"><i className="fa-solid fa-chevron-left text-sm" /></button>
            <button onClick={() => go(1)} aria-label="Next slide" className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#091c12]/70 text-white shadow-lg ring-1 ring-white/25 backdrop-blur transition hover:bg-brand"><i className="fa-solid fa-chevron-right text-sm" /></button>
        </div>
        <div className="mt-4 flex justify-center gap-2">{Array.from({ length: max + 1 }).map((_, k) => <button key={k} onClick={() => setI(k)} aria-label={`Slide ${k + 1}`} className={'h-2 rounded-full transition-all ' + (i === k ? 'w-6 bg-brand' : 'w-2 bg-stone-300 hover:bg-stone-400 dark:bg-white/25')} />)}</div>
    </section>
}
function DealCard({ d }) {
    const { add, cfg } = useStore(), shop = cfg.shopName || DEF.shopName, pack = d.pack || 'Special Offer';
    return <Tilt cls="card group flex flex-col justify-between hover:shadow-2xl hover:shadow-[#eab308]/25 hover:ring-[#eab308]/60">
        <div>
            <div className="relative overflow-hidden rounded-xl">
                {d.image ? <img src={d.image} alt={d.title} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" /> : <div className="flex aspect-[4/3] w-full items-center justify-center bg-gradient-to-br from-brand-dark to-brand text-4xl text-gold"><i className="fa-solid fa-gift" /></div>}
                {d.badge && <span className="absolute left-2 top-2 rounded-full bg-gold px-3 py-1 text-xs font-bold text-white shadow">{d.badge}</span>}
            </div>
            <div className="mt-3 flex items-start justify-between gap-2"><h3 className="text-lg font-bold leading-snug">{d.title}</h3>{d.pack && <span className="shrink-0 rounded-full bg-brand-light px-2.5 py-0.5 text-[11px] font-semibold text-brand-dark">{d.pack}</span>}</div>
            {d.desc && <p className="mt-1.5 line-clamp-2 text-xs text-stone-500">{d.desc}</p>}
        </div>
        <div className="mt-4">
            <div className="flex items-baseline gap-2"><b className="text-xl text-brand-dark">{money(d.price)}</b>{d.oldPrice > d.price && <s className="text-xs text-stone-400">{money(d.oldPrice)}</s>}</div>
            <div className="mt-3 flex gap-2">
                <button onClick={() => add({ id: 'deal-' + d.id, name: d.title, images: d.image ? [d.image] : [], price: d.price }, 1000, 1, pack)} className="btn flex-1 !px-3 !py-2 text-xs">Add to Cart</button>
                <a target="_blank" rel="noopener noreferrer" href={waLink(`Hello ${shop}, I want to order deal: ${d.title} (${pack}) - ${money(d.price)}`)} aria-label="Order on WhatsApp" className="btn2 !px-3 !py-2 text-xs"><i className="fa-brands fa-whatsapp text-sm text-brand" /></a>
            </div>
        </div>
    </Tilt>
}
export function Home() {
    const { products, loading, cfg } = useStore(); const best = products.filter(p => p.featured).slice(0, 8), deals = products.filter(p => p.oldPrice > p.price), neu = products.slice(-4), off = deals.length ? deals : products.slice(0, 9), cDeals = (cfg.deals || []).filter(d => d.active !== false); const [em, setEm] = useState('');
    return <><Hero />
        <div className="wrap relative -mt-9 grid grid-cols-2 gap-3 md:grid-cols-4">{[['fa-solid fa-truck-fast', 'Fast delivery', 'Same-day in city'], ['fa-solid fa-leaf', '100% fresh', 'Sorted & cleaned'], ['fa-brands fa-whatsapp', 'WhatsApp orders', 'Quick & easy'], ['fa-solid fa-tags', 'Best prices', 'Direct from source']].map(([a, b, c]) => <Tilt key={b} cls="card flex items-center gap-3 shadow-xl"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-light text-xl text-brand-dark"><i className={a} /></span><div><b className="text-sm">{b}</b><p className="text-xs text-stone-500">{c}</p></div></Tilt>)}</div>
        <section className="wrap mt-10 md:mt-20"><Title t="Shop by Categories" link="/categories" /><motion.div variants={CT} initial="hidden" whileInView="show" viewport={{ once: true, amount: .2 }} className="grid grid-cols-2 gap-4 md:grid-cols-4">{cfg.categories.map(({ name: c, image }) => <motion.div key={c} variants={IT}><Link to={'/categories?cat=' + encodeURIComponent(c)}><Tilt cls="group relative h-64 overflow-hidden rounded-3xl shadow-lg"><div className="absolute inset-0 transition duration-700 group-hover:scale-110" style={{ backgroundImage: `url(${image || '/spices.jpg'})`, backgroundSize: image ? 'cover' : '280%', backgroundPosition: image ? 'center' : POS[c] }} /><div className="absolute inset-0 bg-gradient-to-t from-[#0f2f1a] via-[#0f2f1a]/55 to-transparent" /><div className="absolute bottom-0 p-5 text-white"><b className="font-serif text-2xl">{c}</b><p className="mt-1 text-xs font-medium text-gold">Shop now →</p></div></Tilt></Link></motion.div>)}</motion.div></section>
        <section className="wrap mt-10 md:mt-20"><Title t="Best Selling Products" link="/shop" />{loading ? <p>Loading…</p> : best.length ? <Grid list={best} /> : <Empty />}</section>
        <section className="wrap mt-10 md:mt-20"><div className="grid overflow-hidden rounded-3xl bg-gradient-to-br from-brand-dark to-[#0f2f1a] text-white md:grid-cols-2"><div className="h-64 bg-cover bg-center md:h-auto" style={{ backgroundImage: 'url(/spices.jpg)', backgroundPosition: 'center 85%' }} /><div className="p-8 md:p-12"><p className="text-xs font-semibold tracking-widest text-gold">WELCOME TO {(cfg.shopName || DEF.shopName).toUpperCase()}</p><h2 className="mt-2 text-3xl !text-white md:text-4xl">From Our Kitchen <span className="text-gold">To Yours</span></h2><p className="mt-4 text-white/75">We source the finest daalain, masalay and dry fruits, clean them carefully and pack them fresh – quality you can trust in every order.</p><div className="mt-8 grid grid-cols-3 gap-4">{[['40+', 'Products'], ['1000+', 'Happy Customers'], ['100%', 'Pure & Fresh']].map(([n, l]) => <div key={l}><b className="font-serif text-3xl text-gold">{n}</b><p className="text-xs text-white/70">{l}</p></div>)}</div><Link to="/about" className="btn !mt-8 !bg-gold">Learn More →</Link></div></div></section>
        <PromoSlider />
        <section className="wrap mt-10 md:mt-20"><div className="grid gap-6 lg:grid-cols-12"><Tilt cls="flex flex-col justify-between gap-6 overflow-hidden rounded-3xl bg-gradient-to-br from-brand to-brand-dark p-7 text-white shadow-2xl lg:col-span-3"><div className="flex items-center justify-between"><span className="rounded-full bg-gold px-3 py-1 text-xs font-bold">EXCLUSIVE</span><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-xl text-gold"><i className="fa-solid fa-gift" /></span></div><div><h2 className="text-3xl !text-white">Special Offers</h2><p className="mt-2 text-sm leading-6 text-white/80">Handpicked deals on daalain, masalay &amp; dry fruits. Limited stock!</p></div><p className="font-serif text-5xl text-gold">20% <span className="text-lg text-white">OFF</span></p><Link to="/deals" className="btn !bg-white !text-brand-dark">View all deals →</Link></Tilt>
            <div className="min-w-0 lg:col-span-9">{off.length ? <Slider list={off} /> : <Empty />}</div></div>
            {cDeals.length > 0 && <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{cDeals.slice(0, 3).map(d => <DealCard key={d.id} d={d} />)}</div>}</section>
        <section className="mt-10 w-full overflow-x-hidden bg-[#0d4825] text-white md:mt-20"><div className="flex w-full flex-col md:min-h-[380px] md:flex-row lg:h-[500px]">
            <div className="relative h-65 w-full shrink-0 overflow-hidden sm:h-64 md:h-full md:w-[50%]">
                <img src="/images/purequality.jpg" alt="Fresh basmati rice, pulses, and whole spices" loading="lazy" className="h-full w-full object-cover object-center" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0d4825] to-transparent md:hidden" />
                <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-28 bg-gradient-to-r from-transparent to-[#0d4825] md:block" /></div>
            <div className="flex min-w-0 flex-1 items-center justify-center bg-gradient-to-br from-[#0d4825] via-[#0a3c1f] to-[#062814] p-5 sm:p-6 md:w-[60%] lg:px-10 lg:py-6">
                <div className="mx-auto flex w-full max-w-xl flex-col items-center gap-3.5 text-center">
                    <div className="flex w-full items-center justify-center gap-3"><span className="h-px w-8 bg-[#f2c45a]/50 sm:w-14" /><span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#f2c45a]">Welcome to {cfg.shopName || DEF.shopName}</span><span className="h-px w-8 bg-[#f2c45a]/50 sm:w-14" /></div>
                    <div>
                        <h2 className="font-serif text-3xl font-bold leading-[1.08] !text-white sm:text-[36px]">Pure Quality,<span className="block text-[#f2c45a]">Packed with Care</span></h2>
                        <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-white/85 sm:text-sm">We source the finest ingredients for your health and happiness.</p>
                    </div>
                    <div className="grid w-full grid-cols-2 gap-2.5 text-left sm:gap-3">
                        {FEAT.map(([ic, t, d, to]) => <Link key={t} to={to} className="group flex min-w-0 items-center gap-2.5 rounded-xl border border-white/20 bg-white/[0.08] px-3 py-2.5 backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#f2c45a]/75 hover:bg-white/[0.14]">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#f2c45a]/65 bg-[#0a3c1f]/80 text-sm text-[#f2c45a] transition group-hover:bg-[#f2c45a] group-hover:text-[#0b331d]"><i className={ic} /></span>
                            <div className="min-w-0 flex-1"><b className="block truncate text-xs font-semibold text-white sm:text-[13px]">{t}</b><p className="truncate text-[10px] text-white/75 sm:text-[11px]">{d}</p></div>
                        </Link>)}
                    </div>
                    <Link to="/shop" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#f2c45a] via-[#f7d06b] to-[#eab308] px-8 py-2.5 font-serif text-sm font-bold text-[#0b331d] shadow-lg shadow-black/25 transition duration-200 hover:-translate-y-0.5 hover:brightness-105 sm:w-auto sm:min-w-[270px] sm:text-base">Shop All Essentials <i className="fa-solid fa-chevron-right text-xs" /></Link>
                </div>
            </div>
        </div></section>
        {neu.length > 0 && <section className="wrap mt-10 md:mt-20"><Title t="New Arrivals" link="/shop" /><Grid list={neu} /></section>}
        <section className="wrap mt-10 md:mt-20"><div className="offer-bg relative overflow-hidden rounded-3xl bg-cover bg-center p-10 text-white md:p-16" style={{ backgroundImage: 'url(/images/spices-bowls.jpg)' }}><div className="absolute inset-0 bg-gradient-to-r from-[#0b1f13] via-[#0b1f13]/80 to-transparent" /><div className="relative max-w-md"><span className="text-xs font-semibold tracking-widest text-gold">LIMITED TIME OFFER</span><h2 className="mt-2 text-4xl !text-white">Up to 20% off on Masalay</h2><Link to="/deals" className="btn !mt-5 !bg-gold">Grab the deal →</Link></div></div></section>
        <section className="wrap mt-10 md:mt-20"><Title t="How to Order" /><div className="grid gap-4 space-y-5 md:grid-cols-4 md:space-y-0">{[['fa-solid fa-bag-shopping', 'Choose products', 'Browse categories and pick what you need.'], ['fa-solid fa-scale-balanced', 'Select weight', '250g, 500g or 1kg – add to cart.'], ['fa-solid fa-clipboard-list', 'Place order', 'Enter address; order goes to us on WhatsApp.'], ['fa-solid fa-truck-fast', 'Get it delivered', 'We confirm and deliver to your door.']].map(([e, t, d], k) => <Tilt key={t} cls="card relative !pt-8 text-center shadow-md"><span className="absolute -top-4 left-1/2 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-gold text-sm font-bold text-white">{k + 1}</span><span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-light text-3xl text-brand-dark"><i className={e} /></span><h3 className="mt-3 text-lg">{t}</h3><p className="mt-1 text-sm text-stone-500">{d}</p></Tilt>)}</div></section>
        <section className="mt-10 bg-brand-light py-10 md:mt-20 md:py-16"><div className="wrap"><Title t="Why Choose Us" /><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[['fa-solid fa-leaf', 'Fresh & pure', 'Every item is sorted, cleaned and packed hygienically.'], ['fa-solid fa-gem', 'Premium quality', 'Only top-grade daalain, masalay and dry fruits.'], ['fa-solid fa-bolt', 'Fast delivery', 'Quick doorstep delivery across the city.'], ['fa-solid fa-handshake', 'Trusted service', 'Easy WhatsApp support and honest weights.']].map(([e, t, d]) => <Tilt key={t} cls="rounded-2xl bg-white p-6 shadow-lg"><span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-brand-dark text-2xl text-white"><i className={e} /></span><h3 className="mt-4 text-xl">{t}</h3><p className="mt-1 text-sm text-stone-600">{d}</p></Tilt>)}</div></div></section>
        <section className="wrap mt-10 md:mt-20"><div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-dark to-brand p-8 text-center text-white md:p-10"><h2 className="text-3xl !text-white">Join our newsletter</h2><p className="mt-2 text-white/80">Get offers and new arrivals on WhatsApp.</p>
            <form onSubmit={e => { e.preventDefault(); window.open(waLink('Please add me to offers list: ' + em)) }} className="mx-auto mt-6 flex max-w-md gap-2"><input required value={em} onChange={e => setEm(e.target.value)} placeholder="Your phone or email" className="inp" /><button className="btn !bg-gold">Subscribe</button></form></div></section></>
}
export function Shop({ title, cats, deals, fixed }) {
    const { products, loading, cfg } = useStore(); const [sp, setSp] = useSearchParams(); const [q, setQ] = useState(''); const cat = fixed || sp.get('cat') || '';
    let l = products.filter(p => (!cat || p.category === cat) && (!deals || p.oldPrice > p.price) && p.name.toLowerCase().includes(q.toLowerCase()));
    const dl = deals ? (cfg.deals || []).filter(d => d.active !== false && (!cat || d.category === cat) && (d.title + ' ' + (d.desc || '')).toLowerCase().includes(q.toLowerCase())) : [];
    return <div className="wrap py-10"><Title t={cat && !fixed ? cat : title} /><div className="mb-6 flex flex-wrap gap-2"><input value={q} onChange={e => setQ(e.target.value)} placeholder={deals ? 'Search deals & offers…' : 'Search products…'} className="inp !w-full sm:!w-64" />
        {!fixed && ['', ...cfg.categories.map(x => x.name)].map(c => <button key={c} onClick={() => setSp(c ? { cat: c } : {})} className={'btn ' + (cat === c ? '' : '!bg-white !text-stone-700 ring-1 ring-stone-300 hover:!bg-brand-light')}>{c || 'All'}</button>)}</div>
        {dl.length > 0 && <div className="mb-10"><h3 className="mb-4 text-xl">Special Deals &amp; Combos</h3><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{dl.map(d => <DealCard key={d.id} d={d} />)}</div></div>}
        {loading ? <p>Loading…</p> : l.length ? <>{dl.length > 0 && <h3 className="mb-4 text-xl">Discounted Products</h3>}<Grid list={l} /></> : (!dl.length && <Empty />)}</div>
}
export function Product() {
    const { id } = useParams(); const { products, add } = useStore(); const nav = useNavigate(); const p = products.find(x => x.id === id); const [w, setW] = useState(500), [q, setQ] = useState(1), [k, setK] = useState(0);
    useEffect(() => { setK(0); setQ(1); window.scrollTo(0, 0) }, [id]); if (!p) return <p className="wrap py-20">Loading…</p>; const imgs = p.images?.length ? p.images : [null];
    return <div className="wrap py-10"><div className="grid gap-10 md:grid-cols-2"><div><Pic p={p} src={imgs[k]} cls="aspect-square w-full rounded-2xl" /><div className="mt-3 flex gap-2">{imgs.map((s, i) => s && <button key={i} onClick={() => setK(i)} className={'overflow-hidden rounded-lg ring-2 ' + (i === k ? 'ring-brand' : 'ring-transparent')}><img src={s} className="h-16 w-16 object-cover" /></button>)}</div></div>
        <div><p className="text-sm text-brand">{p.category}</p><h1 className="mt-1 text-4xl">{p.name}</h1><p className="mt-3 text-3xl font-bold text-brand-dark">{money(p.price * w / 1000 * q)}{p.oldPrice > p.price && <s className="ml-3 text-lg font-normal text-stone-400">{money(p.oldPrice * w / 1000 * q)}</s>}</p>
            <p className={'mt-1 text-sm font-medium ' + (p.stock > 0 ? 'text-brand' : 'text-red-600')}>{p.stock > 0 ? `In stock (${p.stock} kg)` : 'Out of stock'}</p>
            <p className="mt-5 text-sm font-semibold">Select weight</p><div className="mt-2 flex gap-2">{[250, 500, 1000].map(x => <button key={x} onClick={() => setW(x)} className={'btn ' + (w === x ? '' : '!bg-white !text-stone-700 ring-1 ring-stone-300 hover:!bg-brand-light')}>{wlabel(x)}</button>)}</div>
            <p className="mt-5 text-sm font-semibold">Quantity</p><div className="mt-2 inline-flex items-center rounded-full ring-1 ring-stone-300"><button className="px-4 py-2 text-lg" onClick={() => setQ(Math.max(1, q - 1))}>−</button><b className="w-8 text-center">{q}</b><button className="px-4 py-2 text-lg" onClick={() => setQ(q + 1)}>+</button></div>
            <div className="mt-6 flex gap-3"><button disabled={p.stock <= 0} className="btn2 flex-1 !py-3" onClick={() => add(p, w, q)}>Add to Cart</button><button disabled={p.stock <= 0} className="btn flex-1 !py-3" onClick={() => { add(p, w, q); nav('/checkout') }}>Buy Now</button></div>
            <h3 className="mt-8 text-xl">Description</h3><p className="mt-2 text-stone-600">{p.desc}</p></div></div>
        <div className="mt-16"><Title t="Related Products" /><Grid list={products.filter(x => x.category === p.category && x.id !== p.id).slice(0, 4)} /></div></div>
}
export function Cart() {
    const { cart, upd, del, sub } = useStore(); const d = delivery(sub);
    if (!cart.length) return <div className="wrap py-24 text-center"><h2 className="text-3xl">Your cart is empty</h2><Link to="/shop" className="btn mt-6">Start shopping</Link></div>;
    return <div className="wrap grid gap-8 py-10 lg:grid-cols-3"><div className="space-y-3 lg:col-span-2"><h2 className="text-3xl">Shopping Cart</h2>{cart.map(i => <div key={i.id + i.w} className="card flex items-center gap-4"><Pic src={i.image} cat="" cls="h-20 w-20 rounded-xl !text-3xl" />
        <div className="flex-1"><b>{i.name}</b><p className="text-sm text-stone-500">{i.pack || wlabel(i.w)} • {money(i.price * i.w / 1000)} each</p><div className="mt-2 inline-flex items-center rounded-full ring-1 ring-stone-300"><button className="px-3" onClick={() => upd(i.id, i.w, i.q - 1)}>−</button><b className="w-6 text-center text-sm">{i.q}</b><button className="px-3" onClick={() => upd(i.id, i.w, i.q + 1)}>+</button></div></div>
        <div className="text-right"><b>{money(line(i))}</b><button onClick={() => del(i.id, i.w)} className="block text-xs text-red-600">Remove</button></div></div>)}</div>
        <aside className="card h-fit space-y-2"><h3 className="text-xl">Summary</h3><p className="flex justify-between">Subtotal<span>{money(sub)}</span></p><p className="flex justify-between">Delivery<span>{d ? money(d) : 'Free'}</span></p><p className="flex justify-between border-t pt-2 text-lg font-bold">Total<span>{money(sub + d)}</span></p><Link to="/checkout" className="btn w-full !py-3">Checkout</Link></aside></div>
}
export function Checkout() {
    const { cart, sub, clear } = useStore(); const nav = useNavigate(); const [f, setF] = useState({ name: '', phone: '', address: '', city: 'Gujranwala', payment: 'Cash on Delivery' }), [map, setMap] = useState(''), [b, setB] = useState(false); const d = delivery(sub); const s = k => e => setF({ ...f, [k]: e.target.value });
    if (!cart.length) return <div className="wrap py-24 text-center"><Link to="/shop" className="btn">Cart is empty – go shopping</Link></div>;
    const place = async e => {
        e.preventDefault(); setB(true); const o = { ...f, map, items: cart, subtotal: sub, delivery: d, total: sub + d, orderNo: 'FM' + Date.now().toString().slice(-6), status: 'Pending', paymentStatus: 'Unpaid', createdAt: serverTimestamp() };
        try { const r = await addDoc(collection(db, 'orders'), o); window.open(waLink(orderMsg(o)), '_blank'); clear(); nav('/order/' + r.id) } catch (x) { alert('Order failed: ' + x.message); setB(false) }
    };
    return <form onSubmit={place} className="wrap grid gap-8 py-10 lg:grid-cols-3"><div className="card space-y-4 lg:col-span-2"><h2 className="text-3xl">Checkout</h2>
        <input required placeholder="Full name" className="inp" value={f.name} onChange={s('name')} /><input required type="tel" placeholder="Phone number (03xx…)" className="inp" value={f.phone} onChange={s('phone')} />
        <textarea required placeholder="Complete delivery address" className="inp" rows={3} value={f.address} onChange={s('address')} /><input required placeholder="City" className="inp" value={f.city} onChange={s('city')} />
        <button type="button" className="btn2" onClick={() => navigator.geolocation?.getCurrentPosition(p => setMap(`https://maps.google.com/?q=${p.coords.latitude},${p.coords.longitude}`), () => alert('Location permission denied'))}><i className="fa-solid fa-location-dot text-brand" />{map ? 'Location added' : 'Share my location (optional)'}</button>
        <select className="inp" value={f.payment} onChange={s('payment')}><option>Cash on Delivery</option><option>Easypaisa</option><option>JazzCash</option><option>Bank Transfer</option></select></div>
        <aside className="card h-fit space-y-2"><h3 className="text-xl">Order Summary</h3>{cart.map(i => <p key={i.id + i.w} className="flex justify-between text-sm"><span>{i.name} {i.pack || wlabel(i.w)} ×{i.q}</span><span>{money(line(i))}</span></p>)}
            <p className="flex justify-between border-t pt-2">Delivery<span>{d ? money(d) : 'Free'}</span></p><p className="flex justify-between text-lg font-bold">Total<span>{money(sub + d)}</span></p><button disabled={b} className="btn w-full !py-3">{b ? 'Placing…' : 'Place Order'}</button></aside></form>
}
export function Order() {
    const { id } = useParams(); const [o, setO] = useState(); useEffect(() => onSnapshot(doc(db, 'orders', id), s => setO(s.data())), [id]); if (!o) return <p className="wrap py-20">Loading…</p>;
    const steps = ['Pending', 'Confirmed', 'Packed', 'Out for Delivery', 'Delivered'], at = steps.indexOf(o.status);
    return <div className="wrap max-w-2xl py-12"><div className="card space-y-3"><div className="text-center"><i className="fa-solid fa-circle-check text-5xl text-brand" /><h2 className="mt-2 text-3xl">Order placed!</h2><p className="text-stone-500">Order number <b>{o.orderNo}</b></p></div>
        <div className="flex justify-between text-center text-xs">{steps.map((t, i) => <div key={t} className="flex-1"><div className={'mx-auto mb-1 h-3 w-3 rounded-full ' + (i <= at ? 'bg-brand' : 'bg-stone-300')} />{t}</div>)}</div>
        {o.items.map(i => <p key={i.id + i.w} className="flex justify-between text-sm"><span>{i.name} {i.pack || wlabel(i.w)} ×{i.q}</span><span>{money(line(i))}</span></p>)}
        <p className="flex justify-between border-t pt-2 text-lg font-bold">Total<span>{money(o.total)}</span></p><p className="text-sm">Payment: {o.payment} – <b>{o.paymentStatus}</b></p><p className="text-sm">Status: <b>{o.status}</b></p>
        <a className="btn2 w-full" target="_blank" href={waLink(orderMsg(o))}>Send order on WhatsApp again</a><Link to="/shop" className="btn w-full">Continue shopping</Link></div></div>
}
export const About = () => {
    const { cfg } = useStore(), name = cfg.shopName || DEF.shopName; return <div><section className="bg-gradient-to-br from-[#0f3923] to-[#071c11] py-20 text-center text-white"><div className="wrap"><p className="text-xs font-semibold tracking-widest text-[#eab308]">ABOUT US</p><h1 className="mt-3 text-4xl !text-white md:text-5xl">Pure Quality, Packed With Care</h1><p className="mx-auto mt-4 max-w-2xl text-white/75">{name} is your trusted pantry partner in Gujranwala – daalain, masalay, dry grocery and premium dry fruits, delivered fresh.</p></div></section>
        <section className="wrap grid items-center gap-10 py-16 md:grid-cols-2"><img src="/bag.jpg" alt={`${name} quality`} className="h-[28rem] w-full rounded-3xl object-cover shadow-2xl" /><div><p className="text-xs font-semibold tracking-widest text-brand">OUR STORY</p><h2 className="mt-2 text-3xl md:text-4xl">Honest groceries for every kitchen</h2><p className="mt-4 leading-8 text-stone-600">We started with one simple idea: good food begins with good ingredients. We source daalain, masalay and dry fruits from trusted suppliers, sort and clean them by hand, and pack every order fresh.</p><p className="mt-3 leading-8 text-stone-600">No shortcuts, no fillers – just pure quality, fair weights and fast delivery to your doorstep.</p><div className="mt-6 grid grid-cols-3 gap-3 text-center">{[['38+', 'Products'], ['100%', 'Pure'], ['Same-day', 'Delivery']].map(([n, l]) => <div key={l} className="rounded-2xl bg-brand-light p-3"><b className="font-serif text-xl text-brand-dark">{n}</b><p className="text-xs text-stone-500">{l}</p></div>)}</div></div></section>
        <section className="wrap grid gap-4 pb-16 sm:grid-cols-3">{[['fa-solid fa-leaf', 'Fresh & Pure', 'Hand-cleaned and hygienically packed.'], ['fa-solid fa-scale-balanced', 'Honest Weights', 'Exactly what you order, every time.'], ['fa-solid fa-truck-fast', 'Doorstep Delivery', 'Quick delivery across the city.']].map(([e, t, d]) => <Tilt key={t} cls="card text-center shadow-md"><span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-light text-2xl text-brand-dark"><i className={e} /></span><h3 className="mt-3 text-xl">{t}</h3><p className="mt-1 text-sm text-stone-500">{d}</p></Tilt>)}</section>
        <section className="wrap pb-20"><div className="mb-6 text-center"><h2 className="text-3xl">Find Us</h2><p className="mt-1 flex items-center justify-center gap-1.5 text-stone-500"><i className="fa-solid fa-location-dot text-brand" /> Gujranwala, Punjab, Pakistan</p></div><div className="overflow-hidden rounded-3xl shadow-xl ring-1 ring-stone-200"><iframe title="Gujranwala map" src="https://www.google.com/maps?q=Gujranwala,Punjab,Pakistan&output=embed" className="h-[26rem] w-full border-0" loading="lazy" /></div></section></div>
};
export function Contact() {
    const { cfg } = useStore(); const NUM = (cfg.whatsapp || WA).replace(/\D/g, ''); const [f, setF] = useState({ name: '', phone: '', msg: '' }); const s = k => e => setF({ ...f, [k]: e.target.value });
    const em = cfg.showEmail !== false && (cfg.footerEmail || '').trim();
    const info = [['fa-brands fa-whatsapp', 'WhatsApp', '+' + NUM, 'https://wa.me/' + NUM], ...(em ? [['fa-solid fa-envelope', 'Email', em, 'mailto:' + em]] : []), ['fa-solid fa-location-dot', 'Location', 'Gujranwala, Punjab, Pakistan', ''], ['fa-regular fa-clock', 'Opening hours', 'Daily 9:00 am – 10:00 pm', '']];
    return <div className="wrap py-14"><div className="text-center"><h1 className="text-4xl md:text-5xl">Contact Us</h1><p className="mt-2 text-stone-500">We reply fast on WhatsApp – ask us anything.</p></div>
        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-5"><div className="flex flex-col justify-between gap-8 rounded-3xl bg-gradient-to-br from-brand-dark to-[#0f2f1a] p-8 text-white shadow-xl lg:col-span-2"><div><h2 className="text-2xl !text-white">Get in touch</h2><div className="mt-6 space-y-5">{info.map(([e, t, v, h]) => <div key={t} className="flex items-center gap-4"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-xl text-gold"><i className={e} /></span><div><p className="text-xs text-white/60">{t}</p>{h ? <a href={h} target="_blank" className="font-semibold hover:text-gold">{v}</a> : <p className="font-semibold">{v}</p>}</div></div>)}</div></div><a href={'https://wa.me/' + NUM} target="_blank" className="btn !bg-gold !py-3.5"><i className="fa-brands fa-whatsapp text-base" /> Chat on WhatsApp</a></div>
            <form className="card flex flex-col gap-4 !p-8 shadow-xl lg:col-span-3" onSubmit={e => { e.preventDefault(); window.open(waLink(`Name: ${f.name}\nPhone: ${f.phone}\n${f.msg}`)) }}><h2 className="text-2xl">Send us a message</h2><div className="grid gap-4 sm:grid-cols-2"><input required placeholder="Your name" className="inp !py-3.5" value={f.name} onChange={s('name')} /><input required placeholder="Phone number" className="inp !py-3.5" value={f.phone} onChange={s('phone')} /></div><textarea required placeholder="Write your message…" className="inp min-h-[12rem] flex-1" value={f.msg} onChange={s('msg')} /><button className="btn !py-3.5">Send on WhatsApp →</button></form></div></div>
}
