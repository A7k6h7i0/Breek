"use client";

import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  Bell,
  CalendarDays,
  ChevronDown,
  Eye,
  Flame,
  Heart,
  Menu,
  MessageCircle,
  Moon,
  Search,
  Send,
  Sparkles,
  Star,
  X,
  Zap
} from "lucide-react";
import { useMemo, useState } from "react";

type Post = {
  title: string;
  excerpt: string;
  category: string;
  author: string;
  image: string;
  date: string;
  views: string;
  comments: number;
  tall?: boolean;
  dark?: boolean;
};

const categories = ["All", "Solar System", "Universe", "Astronomy", "Space Travel", "Galaxy"];

const posts: Post[] = [
  {
    title: "Mars is the fourth planet from the Sun",
    excerpt: "A clean article card with strong contrast, a short intro, and quick social counters for magazine browsing.",
    category: "Solar System",
    author: "Steve Kotchen",
    image:
      "https://images.unsplash.com/photo-1614728263952-84ea256f9679?auto=format&fit=crop&w=900&q=80",
    date: "June 5, 2026",
    views: "47.6k",
    comments: 2,
    dark: true
  },
  {
    title: "The spectacle before us was indeed sublime",
    excerpt: "Soft color, generous spacing, and compact metadata make every story feel like a premium theme demo.",
    category: "Universe",
    author: "Jonathan Doe",
    image:
      "https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?auto=format&fit=crop&w=900&q=80",
    date: "June 6, 2026",
    views: "10.7k",
    comments: 1,
    tall: true
  },
  {
    title: "A meteor shower was observed during last night",
    excerpt: "Dark cards add rhythm to the masonry grid while keeping calls to action easy to scan.",
    category: "Astronomy",
    author: "Steve Kotchen",
    image:
      "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=900&q=80",
    date: "June 7, 2026",
    views: "18.4k",
    comments: 0,
    dark: true,
    tall: true
  },
  {
    title: "How we choose to use the Moon",
    excerpt: "Balanced cards, readable excerpts, and animated hover states help a marketplace buyer understand the theme fast.",
    category: "Universe",
    author: "Jonathan Doe",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
    date: "June 8, 2026",
    views: "98.1k",
    comments: 0
  },
  {
    title: "What moon craters can tell us about Earth",
    excerpt: "A lively demo card tuned for WordPress and HTML theme previews.",
    category: "Space Travel",
    author: "Marta Lewis",
    image:
      "https://images.unsplash.com/photo-1454789548928-9efd52dc4031?auto=format&fit=crop&w=900&q=80",
    date: "June 9, 2026",
    views: "5.5k",
    comments: 0
  },
  {
    title: "Scientists found water on Mars surface",
    excerpt: "Every card uses resilient working imagery and local layout rules, so the preview does not depend on a vendor CDN.",
    category: "Solar System",
    author: "Steve Kotchen",
    image:
      "https://images.unsplash.com/photo-1543722530-d2c3201371e7?auto=format&fit=crop&w=900&q=80",
    date: "June 10, 2026",
    views: "51.8k",
    comments: 0,
    tall: true
  },
  {
    title: "Bringing samples back is a considerable challenge",
    excerpt: "Compact dark post cards create the same high-energy editorial rhythm as a premium masonry theme.",
    category: "Astronomy",
    author: "Nina Rose",
    image:
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=900&q=80",
    date: "June 11, 2026",
    views: "22.9k",
    comments: 4,
    dark: true
  },
  {
    title: "A visual guide to nearby galaxies",
    excerpt: "Category filters, search, and subtle motion make the demo feel alive on desktop and mobile.",
    category: "Galaxy",
    author: "Ava Patel",
    image:
      "https://images.unsplash.com/photo-1465101162946-4377e57745c3?auto=format&fit=crop&w=900&q=80",
    date: "June 12, 2026",
    views: "31.2k",
    comments: 7
  }
];

const demos = [
  "Minimal Style",
  "Carousel Style",
  "Classic Blog",
  "Creative Grid",
  "Sidebar News",
  "Shop Preview"
];

const tagColors: Record<string, string> = {
  "Solar System": "from-[#ff7771] to-[#ffb45f]",
  Universe: "from-[#d66bff] to-[#7f8cff]",
  Astronomy: "from-[#5575ff] to-[#56c6ff]",
  "Space Travel": "from-[#15d98e] to-[#2ed1ff]",
  Galaxy: "from-[#6e5bff] to-[#ff5cab]"
};

export default function Home() {
  const [active, setActive] = useState("All");
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const { scrollYProgress } = useScroll();
  const headerY = useTransform(scrollYProgress, [0, 0.25], [0, -46]);

  const filteredPosts = useMemo(
    () => (active === "All" ? posts : posts.filter((post) => post.category === active)),
    [active]
  );

  return (
    <main className="min-h-screen overflow-hidden">
      <section className="noise relative px-4 pb-16 pt-4 text-white sm:px-6 lg:px-8">
        <motion.header
          style={{ y: headerY }}
          className="relative z-30 mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-[2rem] border glass-line bg-white/10 px-4 py-3 shadow-glow backdrop-blur-xl sm:px-6"
        >
          <a href="#" className="flex items-center gap-3" aria-label="Breek home">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-berry text-xl font-black shadow-lg shadow-pink-700/20">
              B
            </span>
            <span className="text-2xl font-black tracking-normal">reek</span>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-bold lg:flex">
            {["Home", "Header Styles", "Post Features", "#Tag", "Features", "Contact"].map((item) => (
              <a key={item} href={`#${item.toLowerCase().replace(/[# ]/g, "-")}`} className="flex items-center gap-1 opacity-90 transition hover:opacity-100">
                {item}
                {["Home", "Header Styles", "Features"].includes(item) ? <ChevronDown size={14} /> : null}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              className="grid h-11 w-11 place-items-center rounded-2xl bg-white/10 transition hover:bg-white/20"
              aria-label="Open search"
            >
              <Search size={19} />
            </button>
            <button
              onClick={() => setSubscribed(true)}
              className="hidden items-center gap-2 rounded-2xl bg-berry px-5 py-3 text-sm font-black shadow-lg shadow-pink-700/20 transition hover:-translate-y-0.5 hover:bg-[#ff337f] sm:flex"
            >
              Subscribe <Send size={15} />
            </button>
            <button
              onClick={() => setMenuOpen((value) => !value)}
              className="grid h-11 w-11 place-items-center rounded-2xl bg-white/10 lg:hidden"
              aria-label="Toggle navigation"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </motion.header>

        <AnimatePresence>
          {menuOpen ? (
            <motion.nav
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="relative z-20 mx-auto mt-3 grid max-w-7xl gap-2 rounded-3xl border glass-line bg-white/15 p-4 text-sm font-bold text-white backdrop-blur-xl lg:hidden"
            >
              {["Home", "Header Styles", "Post Features", "#Tag", "Features", "Contact"].map((item) => (
                <a key={item} href="#" className="rounded-2xl px-4 py-3 transition hover:bg-white/15">
                  {item}
                </a>
              ))}
              <button onClick={() => setSubscribed(true)} className="rounded-2xl bg-berry px-4 py-3 text-left font-black">
                Subscribe
              </button>
            </motion.nav>
          ) : null}
        </AnimatePresence>

        <div className="relative z-10 mx-auto grid max-w-7xl gap-8 pb-8 pt-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-end lg:pt-20">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border glass-line bg-white/14 px-4 py-2 text-sm font-black backdrop-blur"
            >
              <Sparkles size={17} /> Minimal masonry theme pack
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="max-w-3xl text-5xl font-black leading-[1.02] tracking-normal sm:text-6xl lg:text-7xl"
            >
              Select your home style and make every theme feel buyable.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16 }}
              className="mt-5 max-w-2xl text-lg font-semibold leading-8 text-white/82"
            >
              A responsive marketplace-ready preview with masonry posts, live filters, animated demos,
              sticky navigation, and conversion-focused theme sections.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <a href="#masonry" className="rounded-2xl bg-white px-5 py-3 text-sm font-black text-ink shadow-card transition hover:-translate-y-0.5">
                Explore Layouts
              </a>
              <a href="#demos" className="rounded-2xl border glass-line bg-white/12 px-5 py-3 text-sm font-black text-white backdrop-blur transition hover:bg-white/20">
                View Demos
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.12, type: "spring", stiffness: 120 }}
            className="relative min-h-[420px]"
          >
            <div className="absolute left-2 top-14 hidden h-[360px] w-[230px] rotate-[-8deg] rounded-[2rem] border glass-line bg-white/12 p-3 shadow-glow backdrop-blur-md sm:block">
              <MiniPreview compact />
            </div>
            <div className="relative ml-auto max-w-[560px] rounded-[2rem] border glass-line bg-white/15 p-4 shadow-glow backdrop-blur-xl">
              <div className="mb-4 flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#ff6b86]" />
                <span className="h-3 w-3 rounded-full bg-[#ffca6b]" />
                <span className="h-3 w-3 rounded-full bg-[#38e0aa]" />
              </div>
              <MiniPreview />
            </div>
          </motion.div>
        </div>
      </section>

      <section id="masonry" className="bg-[#f7f8ff] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="mb-2 text-sm font-black uppercase tracking-[0.18em] text-berry">Latest stories</p>
              <h2 className="text-3xl font-black tracking-normal text-ink sm:text-4xl">Masonry blog experience</h2>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActive(category)}
                  className={`whitespace-nowrap rounded-2xl px-4 py-3 text-sm font-black transition ${
                    active === category
                      ? "bg-ink text-white shadow-card"
                      : "bg-white text-slate-600 shadow-sm hover:-translate-y-0.5 hover:text-ink"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
            <motion.div layout className="masonry columns-1 sm:columns-2 xl:columns-3">
              <AnimatePresence mode="popLayout">
                {filteredPosts.map((post) => (
                  <PostCard key={post.title} post={post} />
                ))}
              </AnimatePresence>
            </motion.div>
            <aside className="space-y-5">
              <Widget title="Popular Posts" icon={<Flame size={18} />}>
                {posts.slice(0, 4).map((post) => (
                  <a key={post.title} href="#" className="flex gap-3 rounded-2xl p-2 transition hover:bg-slate-50">
                    <Image src={post.image} alt="" width={74} height={74} className="h-[74px] w-[74px] rounded-2xl object-cover" />
                    <span className="min-w-0">
                      <span className="line-clamp-2 text-sm font-black leading-5 text-ink">{post.title}</span>
                      <span className="mt-1 flex items-center gap-1 text-xs font-bold text-slate-400">
                        <Eye size={13} /> {post.views}
                      </span>
                    </span>
                  </a>
                ))}
              </Widget>
              <Widget title="Theme Stats" icon={<Zap size={18} />}>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    ["98", "Speed"],
                    ["7", "Homes"],
                    ["11", "Widgets"],
                    ["100%", "Responsive"]
                  ].map(([value, label]) => (
                    <div key={label} className="rounded-2xl bg-slate-50 p-4 text-center">
                      <div className="text-2xl font-black text-ink">{value}</div>
                      <div className="text-xs font-bold text-slate-400">{label}</div>
                    </div>
                  ))}
                </div>
              </Widget>
              <Widget title="Categories" icon={<Star size={18} />}>
                <div className="flex flex-wrap gap-2">
                  {categories.slice(1).map((category) => (
                    <button
                      key={category}
                      onClick={() => setActive(category)}
                      className={`rounded-full bg-gradient-to-r ${tagColors[category]} px-3 py-2 text-xs font-black text-white shadow-sm`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </Widget>
            </aside>
          </div>
        </div>
      </section>

      <section id="demos" className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-9 text-center">
            <p className="mb-2 text-sm font-black uppercase tracking-[0.18em] text-aqua">Home styles</p>
            <h2 className="text-3xl font-black tracking-normal text-ink sm:text-4xl">Built to sell WordPress and HTML themes</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {demos.map((demo, index) => (
              <motion.article
                key={demo}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -8 }}
                className="group overflow-hidden rounded-[1.75rem] border border-slate-100 bg-[#f8f9ff] shadow-card"
              >
                <div className="bg-gradient-to-br from-[#6749d8] via-[#00a9bd] to-[#32d1ae] p-5">
                  <MiniPreview compact />
                </div>
                <div className="flex items-center justify-between p-5">
                  <div>
                    <h3 className="text-lg font-black text-ink">{demo}</h3>
                    <p className="mt-1 text-sm font-semibold text-slate-500">Responsive animated preview</p>
                  </div>
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-berry text-white transition group-hover:scale-110">
                    <Eye size={18} />
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-ink px-4 py-10 text-white sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-berry text-lg font-black">B</span>
            <span className="font-black">Breek marketplace preview</span>
          </div>
          <p className="text-sm font-semibold text-white/60">Next.js, TypeScript, Tailwind CSS, Framer Motion</p>
        </div>
      </footer>

      <AnimatePresence>
        {searchOpen ? <SearchModal onClose={() => setSearchOpen(false)} /> : null}
        {subscribed ? <SubscribeModal onClose={() => setSubscribed(false)} /> : null}
      </AnimatePresence>
    </main>
  );
}

function PostCard({ post }: { post: Post }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      whileHover={{ y: -7 }}
      className={`masonry-item group overflow-hidden rounded-[1.65rem] shadow-card ${
        post.dark ? "bg-ink text-white" : "bg-white text-ink"
      }`}
    >
      <div className={`relative ${post.tall ? "h-72" : "h-56"} overflow-hidden`}>
        <Image src={post.image} alt={post.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition duration-700 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/58 via-black/10 to-transparent" />
        <span className={`absolute left-1/2 top-4 -translate-x-1/2 rounded-full bg-gradient-to-r ${tagColors[post.category]} px-4 py-2 text-xs font-black text-white shadow-lg`}>
          {post.category}
        </span>
      </div>
      <div className="p-6">
        <div className={`mb-4 flex items-center justify-center gap-2 text-xs font-bold ${post.dark ? "text-white/75" : "text-slate-400"}`}>
          <CalendarDays size={14} /> {post.date}
        </div>
        <h3 className="text-center text-xl font-black leading-7 tracking-normal">{post.title}</h3>
        <p className={`mt-3 text-center text-sm font-semibold leading-6 ${post.dark ? "text-white/68" : "text-slate-500"}`}>
          {post.excerpt}
        </p>
      </div>
      <div className={`flex items-center justify-between border-t px-5 py-4 ${post.dark ? "border-white/10" : "border-slate-100"}`}>
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-aqua to-violet text-xs font-black text-white">
            {post.author.charAt(0)}
          </span>
          <span className="text-xs font-black">{post.author}</span>
        </div>
        <div className={`flex items-center gap-3 text-xs font-bold ${post.dark ? "text-white/70" : "text-slate-400"}`}>
          <span className="flex items-center gap-1"><Eye size={14} /> {post.views}</span>
          <span className="flex items-center gap-1"><Heart size={14} /> 0</span>
          <span className="flex items-center gap-1"><MessageCircle size={14} /> {post.comments}</span>
        </div>
      </div>
    </motion.article>
  );
}

function MiniPreview({ compact = false }: { compact?: boolean }) {
  const previewPosts = posts.slice(0, compact ? 4 : 6);

  return (
    <div className={`grid ${compact ? "grid-cols-2 gap-2" : "grid-cols-3 gap-3"}`}>
      {previewPosts.map((post, index) => (
        <motion.div
          key={`${post.title}-${compact}`}
          animate={{ y: [0, index % 2 === 0 ? -5 : 5, 0] }}
          transition={{ duration: 4 + index * 0.3, repeat: Infinity, ease: "easeInOut" }}
          className={`overflow-hidden rounded-2xl bg-white shadow-lg ${index % 3 === 0 ? "row-span-2" : ""}`}
        >
          <div className={`${compact ? "h-16" : "h-24"} relative`}>
            <Image src={post.image} alt="" fill sizes="200px" className="object-cover" />
          </div>
          <div className={`${compact ? "p-2" : "p-3"}`}>
            <div className="mb-2 h-2 w-14 rounded-full bg-berry/65" />
            <div className="h-2 rounded-full bg-slate-200" />
            <div className="mt-1 h-2 w-2/3 rounded-full bg-slate-100" />
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function Widget({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="rounded-[1.65rem] bg-white p-5 shadow-card">
      <h3 className="mb-4 flex items-center gap-2 text-lg font-black text-ink">
        <span className="grid h-9 w-9 place-items-center rounded-2xl bg-berry/10 text-berry">{icon}</span>
        {title}
      </h3>
      {children}
    </section>
  );
}

function SearchModal({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 grid place-items-center bg-ink/80 p-4 backdrop-blur"
    >
      <motion.div initial={{ scale: 0.94, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.94, y: 20 }} className="w-full max-w-2xl rounded-[2rem] bg-white p-6 shadow-glow">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-2xl font-black text-ink">Search posts</h2>
          <button onClick={onClose} className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-100" aria-label="Close search">
            <X size={18} />
          </button>
        </div>
        <div className="flex items-center gap-3 rounded-2xl border border-slate-200 px-4 py-3">
          <Search className="text-slate-400" size={20} />
          <input autoFocus placeholder="Type a keyword..." className="w-full bg-transparent text-lg font-bold outline-none placeholder:text-slate-300" />
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {posts.slice(0, 4).map((post) => (
            <a key={post.title} href="#" className="rounded-2xl bg-slate-50 p-4 text-sm font-black text-ink transition hover:bg-slate-100">
              {post.title}
            </a>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

function SubscribeModal({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 grid place-items-center bg-ink/80 p-4 backdrop-blur"
    >
      <motion.div initial={{ scale: 0.94, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.94, y: 20 }} className="w-full max-w-md overflow-hidden rounded-[2rem] bg-white shadow-glow">
        <div className="bg-gradient-to-br from-[#6f4de8] via-[#00b8c4] to-[#31d5b4] p-8 text-center text-white">
          <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-3xl bg-white/20">
            <Bell size={28} />
          </div>
          <h2 className="text-3xl font-black">Join the launch list</h2>
          <p className="mt-2 text-sm font-semibold text-white/78">Get new demos, theme drops, and marketplace updates.</p>
        </div>
        <div className="p-6">
          <input placeholder="email@example.com" className="mb-3 w-full rounded-2xl border border-slate-200 px-4 py-3 font-bold outline-none focus:border-berry" />
          <button className="flex w-full items-center justify-center gap-2 rounded-2xl bg-berry px-4 py-3 font-black text-white">
            Subscribe <Moon size={17} />
          </button>
          <button onClick={onClose} className="mt-3 w-full rounded-2xl px-4 py-3 text-sm font-black text-slate-400">
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
