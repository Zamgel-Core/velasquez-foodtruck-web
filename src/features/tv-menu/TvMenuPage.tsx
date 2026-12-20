// 📍 Ruta: src/features/tv-menu/TvMenuPage.tsx

import React from "react";
import "./tv-menu-chalkboard.css";
import "./tv-menu-seasons.css";
import { readTvIntensity, readTvTheme } from "./tv-themes";
import { SeasonEdge, SeasonIcon } from "./TvSeasonalDecor";
import { AnimatePresence, motion } from "motion/react";
import { Clock, Flame, QrCode, Sparkles, Wifi, Truck } from "lucide-react";

import { categories } from "../../data/menu";
import { getProducts } from "../../services/products.service";
import { supabase } from "../../lib/supabase";

import type { Product } from "../../types/product.types";

type TvItem = {
  id: string;
  name: string;
  desc: string;
  price: string;
  image: string;
  category: string;
};

const CATEGORY_EN: Record<string, string> = {
  Tacos: "Tacos",
  Tortas: "Tortas",
  Burritos: "Burritos",
  Quesadillas: "Quesadillas",
  Antojitos: "Mexican Favorites",
  Especialidades: "Mexican Favorites",
  Bebidas: "Drinks",
  "Hot Dogs": "Hot Dogs",
  Extras: "Extras",
};
const categoryLabel = (category: string) => CATEGORY_EN[category] || category;

const SLIDE_INTERVAL_MS = 8000;
const ZAMGEL_CORE_LOGO_SRC = "/images/zamgelcore-zc-logo.png";

function normalizeCategory(category: string) {
  return category === "Especialidades" ? "Antojitos" : category;
}

function productToTvItem(product: Product): TvItem {
  return {
    id: product.id,
    name: product.name_en?.trim() || product.name,
    desc: product.description_en?.trim() || "Freshly made to order",
    price: `$${Number(product.price).toFixed(2)}`,
    image: product.image_url || "/images/food-truck-hero.png",
    category: normalizeCategory(product.category || "Extras"),
  };
}

export default function TvMenuPage() {
  const [products, setProducts] = React.useState<Product[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [slide, setSlide] = React.useState({ category: 0, item: 0 });
  const { category: activeCategoryIndex, item: activeItemIndex } = slide;
  const [time, setTime] = React.useState(() => new Date());
  const groupedItemsRef = React.useRef<Record<string, TvItem[]>>({});
  const tvCategoriesRef = React.useRef<string[]>([]);

  const searchParams = new URLSearchParams(window.location.search);
  const chalkboard = searchParams.get("theme") !== "classic";
  const theme = readTvTheme(searchParams.get("theme"));
  const intensity = readTvIntensity(searchParams.get("intensity"));
  const season = theme !== "pizarra" ? theme : null;
  const recordingParam = searchParams.get("recording");
  const recordingMode = recordingParam === "1" || recordingParam === "true";

  const orderUrl = "https://www.velasquezfoodtruck.com";

  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=500x500&data=${encodeURIComponent(
    orderUrl,
  )}`;

  const loadProducts = React.useCallback(async () => {
    const data = await getProducts();
    setProducts(data);
    setLoading(false);
  }, []);

  React.useEffect(() => {
    loadProducts();

    const channel = supabase
      .channel("tv-menu-products")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "products",
        },
        () => {
          loadProducts();
        },
      )
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "categories",
        },
        () => {
          loadProducts();
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [loadProducts]);

  React.useEffect(() => {
    const interval = window.setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      window.clearInterval(interval);
    };
  }, []);

  const groupedItems = React.useMemo(() => {
    const grouped: Record<string, TvItem[]> = {};

    for (const category of categories) {
      grouped[category] = [];
    }

    for (const product of products) {
      const item = productToTvItem(product);

      if (!grouped[item.category]) {
        grouped[item.category] = [];
      }

      grouped[item.category].push(item);
    }

    return grouped;
  }, [products]);

  const tvCategories = React.useMemo(() => {
    const availableCategories = categories.filter(
      (category) => (groupedItems[category]?.length ?? 0) > 0,
    );

    return availableCategories.length > 0 ? availableCategories : categories;
  }, [groupedItems]);

  React.useEffect(() => {
    groupedItemsRef.current = groupedItems;
    tvCategoriesRef.current = tvCategories;

    if (activeCategoryIndex >= tvCategories.length) {
      setSlide({ category: 0, item: 0 });
    }
  }, [activeCategoryIndex, groupedItems, tvCategories]);

  const activeCategory =
    tvCategories[activeCategoryIndex] ?? tvCategories[0] ?? "Tacos";
  const activeItems = groupedItems[activeCategory] ?? [];
  const featuredItem = activeItems[activeItemIndex] ?? activeItems[0];

  const sideItems = activeItems
    .filter((item) => item.id !== featuredItem?.id)
    .slice(0, 4);

  React.useEffect(() => {
    const interval = window.setInterval(() => {
      setSlide((current) => {
        const currentCategories = tvCategoriesRef.current;
        if (currentCategories.length === 0 || current.category >= currentCategories.length) {
          return { category: 0, item: 0 };
        }

        const itemsInCategory = groupedItemsRef.current[currentCategories[current.category]] ?? [];
        if (current.item < itemsInCategory.length - 1) {
          return { category: current.category, item: current.item + 1 };
        }

        return { category: (current.category + 1) % currentCategories.length, item: 0 };
      });
    }, SLIDE_INTERVAL_MS);

    return () => {
      window.clearInterval(interval);
    };
  }, []);

  const formattedTime = time.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "America/Chicago",
  });

  return (
    <main
      data-tv-mode={recordingMode ? "recording" : "live"}
      data-tv-theme={chalkboard ? theme : "classic"}
      data-tv-intensity={intensity}
      className={`relative h-screen w-screen overflow-hidden bg-[#050505] text-white ${
        recordingMode ? "aspect-video" : ""
      } ${chalkboard ? "tv-chalkboard" : ""}`}
    >
      <div aria-hidden="true" className="tv-menu-glow absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(249,115,22,0.22),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(220,38,38,0.16),transparent_35%)]" />
      <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-red-500/15 blur-3xl" />
      <div className="absolute -right-20 bottom-10 h-80 w-80 rounded-full bg-red-600/10 blur-3xl" />

      {chalkboard && (
        <div className="tv-chalkboard-decor" aria-hidden="true">
          {["tl", "tr", "bl", "br"].map((corner) => (
            <img key={corner} className={`tv-chalk-corner tv-chalk-corner--${corner}`} src="/branding/velasquez-tv/esquina.svg" alt="" />
          ))}
          {season && <SeasonEdge theme={season} />}
          {!season && (
            <div className="tv-chalk-fire">
              {Array.from({ length: 7 }, (_, index) => (
                <img key={index} src="/branding/velasquez-tv/llamas.svg" alt="" />
              ))}
            </div>
          )}
        </div>
      )}
      <div className="tv-menu-layout relative z-10 flex h-screen flex-col overflow-hidden px-5 py-4">
        <header className="tv-menu-header flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-24 w-24 items-center justify-center rounded-3xl border border-red-500/30 bg-black/55 p-3 shadow-[0_0_40px_rgba(249,115,22,0.28)]">
              <img
                src="/images/velasquez-logo.png"
                alt="Velasquez Food Truck"
                className="h-full w-full object-contain"
              />
            </div>

            <div className="flex items-center gap-7">
              <div>
                <p className="flex items-center gap-2 text-sm font-black uppercase tracking-[0.35em] text-red-300">
                  <Sparkles className="h-3 w-3" />
                  Velasquez Food Truck
                </p>

                <h1 className="text-5xl font-black uppercase leading-none tracking-tight xl:text-6xl">
                  Digital Menu
                </h1>
              </div>

              {season && <SeasonIcon theme={season} className="tv-season-emblem" />}
              {chalkboard && !season && (
                <img className="tv-chalk-hat" src="/branding/velasquez-tv/sombrero.svg" alt="" aria-hidden="true" />
              )}
              <div className="tv-menu-tagline hidden h-16 w-px bg-white/10 xl:block" />

              <div className="tv-menu-tagline hidden xl:block">
                <p className="text-sm font-black uppercase tracking-[0.25em] text-white/60">
                  Made Fresh to Order
                </p>

                <p className="text-2xl font-black text-red-400">
                  Fresh • Hot • Authentic
                </p>
              </div>
            </div>
          </div>

          {chalkboard && (
            <div className="tv-chalk-truck-track" aria-hidden="true">
              <div className="tv-chalk-truck-ride">
                <svg className="tv-chalk-truck" viewBox={season === "christmas" ? "233 275 492 360" : "233 373 492 262"} aria-hidden="true" focusable="false">
                  <defs>
                    <clipPath id="tv-truck-from-velasquez-logo">
                      <path d="M238 448 L520 381 L635 416 L658 501 L720 537 L714 607 L667 607 C662 622 650 632 637 631 C623 631 611 621 608 606 L573 606 C571 619 557 632 543 631 C530 631 518 621 515 605 L456 605 C452 620 441 631 429 630 C415 629 405 620 403 606 L360 606 C355 622 345 630 331 630 C319 630 308 620 306 606 L264 607 L263 486 L239 477 Z" />
                    </clipPath>
                  </defs>
                  <image href="/images/velasquez-logo.png" width="1024" height="1024" clipPath="url(#tv-truck-from-velasquez-logo)" />
                  {season === "christmas" && (
                    <g transform="rotate(-10 510 387)">
                      <path d="M461 386c0-46 20-86 53-92 30-6 55 20 70 20l-19 29-30-19c-9 18-8 34-6 61Z" fill="#e04a4e" stroke="#9e2939" strokeWidth="5"/>
                      <rect x="448" y="375" width="100" height="29" rx="14" fill="#fff5dc" stroke="#d1b99f" strokeWidth="3"/>
                      <circle cx="574" cy="327" r="15" fill="#fff5dc" stroke="#d1b99f" strokeWidth="3"/>
                    </g>
                  )}
                </svg>
              </div>
            </div>
          )}
          {!recordingMode && (
            <div className="tv-menu-clock flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] px-5 py-3 backdrop-blur-md">
              <Clock className="h-5 w-5 text-red-300" />

              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.25em] text-white/45">
                  Houston, TX
                </p>

                <p className="text-3xl font-black">{formattedTime}</p>
              </div>
            </div>
          )}
        </header>

        <section className="grid flex-1 grid-cols-[1.45fr_0.55fr] gap-4 overflow-hidden py-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeCategory}-${featuredItem?.id ?? "empty"}`}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="tv-menu-hero relative overflow-hidden rounded-[1.5rem] border border-red-500/20 bg-black/55 shadow-[0_0_55px_rgba(249,115,22,0.15)]"
            >
              {featuredItem ? (
                <>
                  <motion.img
                    key={featuredItem.image}
                    initial={{ scale: 1 }}
                    animate={{ scale: 1.08 }}
                    transition={{ duration: 10, ease: "linear" }}
                    src={featuredItem.image}
                    alt={featuredItem.name}
                    className="absolute inset-0 h-full w-full object-cover"
                  />

                  <div className="tv-menu-overlay absolute inset-0 bg-gradient-to-r from-black/72 via-black/38 to-black/5" />

                  <div className="relative flex h-full flex-col justify-between p-6">
                    <div>
                      <div className="tv-menu-category inline-flex items-center gap-2 rounded-full border border-red-500/25 bg-red-600/20 px-4 py-2 text-sm font-black uppercase tracking-[0.18em] text-red-200">
                        <Flame className="h-4 w-4" />
                        {categoryLabel(activeCategory)}
                      </div>

                      <h2 className="mt-4 max-w-4xl text-5xl font-black uppercase leading-[0.9] tracking-tight xl:text-7xl">
                        {featuredItem.name}
                      </h2>

                      <p className="mt-4 max-w-2xl text-xl font-semibold leading-tight text-white/85 xl:text-2xl">
                        {featuredItem.desc}
                      </p>
                    </div>

                    <div className="flex items-end justify-between gap-5">
                      <div>
                        <p className="text-xs font-black uppercase tracking-[0.3em] text-white/50">
                          Price
                        </p>

                        <p className="tv-menu-price text-5xl font-black text-red-400 drop-shadow-[0_0_20px_rgba(249,115,22,0.45)] xl:text-7xl">
                          {featuredItem.price}
                        </p>
                      </div>

                      <div className="rounded-2xl border border-white/10 bg-white/[0.08] px-5 py-3 text-right backdrop-blur-md">
                        <p className="text-xs font-black uppercase tracking-[0.2em] text-white/55">
                          Item {activeItemIndex + 1} of {activeItems.length}
                        </p>

                        <p className="text-lg font-black text-white xl:text-2xl">
                          Fresh • Hot • Authentic
                        </p>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex h-full items-center justify-center text-3xl font-black text-white/50">
                  {loading ? "Loading menu..." : "Menu unavailable"}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <aside className="flex flex-col gap-3 overflow-hidden">
            <div className="tv-menu-qr rounded-[1.5rem] border border-white/10 bg-white/[0.05] p-3 backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <QrCode className="h-6 w-6 text-red-300" />

                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.25em] text-red-200">
                    Order from your phone
                  </p>

                  <h3 className="text-2xl font-black uppercase">Scan Here</h3>
                </div>
              </div>

              <div className="mx-auto mt-2 max-w-[235px] rounded-[1.25rem] bg-white p-2">
                <img
                  src={qrUrl}
                  alt="QR Ordering"
                  className="aspect-square w-full rounded-xl"
                />
              </div>

              <p className="mt-1 text-center text-base font-black">
                velasquezfoodtruck.com
              </p>
            </div>

            <div className="tv-menu-list min-h-0 overflow-hidden rounded-[1.5rem] border border-white/10 bg-black/40 p-3 backdrop-blur-xl">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-xl font-black uppercase">
                  More {categoryLabel(activeCategory)}
                </h3>

                <Wifi className="h-5 w-5 text-green-300" />
              </div>

              <div className="space-y-2">
                {sideItems.length > 0 ? (
                  sideItems.map((item) => (
                    <div
                      key={item.id}
                      className="grid grid-cols-[3.25rem_1fr_auto] items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] px-3 py-2"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-13 w-13 rounded-xl object-cover"
                      />

                      <div>
                        <p className="line-clamp-1 text-lg font-black uppercase">
                          {item.name}
                        </p>

                        <p className="line-clamp-2 text-xs font-medium text-white/60">
                          {item.desc}
                        </p>
                      </div>

                      <p className="tv-menu-price text-lg font-black text-red-300">
                        {item.price}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-lg text-white/50">
                    This category has one featured item.
                  </p>
                )}
              </div>
            </div>

            <div className="mt-auto grid grid-cols-[1fr_auto] items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2.5">
              <div className="flex items-center gap-3">
                <Truck className="h-5 w-5 text-red-400" />

                <p className="text-[10px] font-black uppercase tracking-[0.16em] text-white/50">
                  Updates automatically
                </p>

                <div className="h-2.5 w-2.5 rounded-full bg-green-400 shadow-[0_0_15px_rgba(74,222,128,0.8)]" />
              </div>

              <div className="tv-menu-credit flex items-center gap-2 border-l border-white/10 pl-3">
                <img
                  src={ZAMGEL_CORE_LOGO_SRC}
                  alt="Zamgel Core"
                  className="h-8 w-8 object-contain opacity-95"
                />

                <div>
                  <p className="text-[8px] font-black uppercase tracking-[0.22em] text-white/35">
                    Powered by
                  </p>

                  <p className="text-xs font-black tracking-wide text-white/80">
                    Zamgel Core
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </section>

        {!recordingMode && (
          <footer className="tv-menu-categories flex items-center gap-2 overflow-x-auto pt-2">
            {tvCategories.map((category, index) => (
              <button
                key={category}
                aria-current={activeCategory === category ? "true" : undefined}
                onClick={() => {
                  setSlide({ category: index, item: 0 });
                }}
                className={`whitespace-nowrap rounded-full border px-4 py-2 text-xs font-black uppercase tracking-[0.15em] transition-all duration-300 ${
                  activeCategory === category
                    ? "border-red-500 bg-red-600 text-white shadow-[0_0_20px_rgba(249,115,22,0.45)]"
                    : "border-white/10 bg-white/[0.04] text-white/55"
                }`}
              >
                {categoryLabel(category)}
              </button>
            ))}
          </footer>
        )}
      </div>
    </main>
  );
}
