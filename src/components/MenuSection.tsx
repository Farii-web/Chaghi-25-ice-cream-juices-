import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Minus,
  Pencil,
  Phone,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  Users,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CATEGORY_LABEL_MAP,
  ConcreteMenuCategory,
  CustomMenuItem,
  MENU_CATEGORIES,
  MenuCategory,
  OFFICIAL_MENU_ITEMS,
  OfficialMenuItem,
  PARLOR_INFO,
} from '../data/parlorData';
import { MenuItemModal } from './MenuItemModal';
import { WhatsAppIcon } from './WhatsAppIcon';

const STORAGE_KEY = 'chaghi25_custom_items_v3';

type SizeKey = 'small' | 'medium' | 'large';

interface SelectedOrderItem {
  key: string;
  name: string;
  urduName?: string;
  sizeLabel?: string;
  unitPrice: number;
  qty: number;
  imageUrl?: string;
}

const SIZE_OPTIONS: { key: SizeKey; short: string; label: string; urdu: string }[] = [
  { key: 'small', short: 'S', label: 'Small', urdu: 'چھوٹا' },
  { key: 'medium', short: 'M', label: 'Medium', urdu: 'درمیانہ' },
  { key: 'large', short: 'L', label: 'Large', urdu: 'بڑا' },
];

const FILTER_TABS: { id: MenuCategory; label: string }[] = [
  { id: MenuCategory.ALL, label: 'All Items' },
  ...MENU_CATEGORIES.map((c) => ({
    id: c.id as MenuCategory,
    label: c.shortLabel,
  })),
];

function loadCustomItems(): CustomMenuItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function MenuSection() {
  const [customItems, setCustomItems] = useState<CustomMenuItem[]>(loadCustomItems);
  const [activeCategory, setActiveCategory] = useState<MenuCategory>(MenuCategory.ALL);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSizes, setSelectedSizes] = useState<Record<string, SizeKey>>({});
  const [orderItems, setOrderItems] = useState<SelectedOrderItem[]>([]);
  const [orderDrawerOpen, setOrderDrawerOpen] = useState(false);
  const [copiedOrder, setCopiedOrder] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalCategory, setModalCategory] = useState<ConcreteMenuCategory>(
    MenuCategory.ICE_CREAM
  );
  const [editingItem, setEditingItem] = useState<CustomMenuItem | null>(null);
  const [selectedOfficialItem, setSelectedOfficialItem] =
    useState<OfficialMenuItem | null>(null);
  const [storageWarning, setStorageWarning] = useState('');
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const tabsScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customItems));
      setStorageWarning('');
    } catch {
      setStorageWarning(
        'Browser storage is full. Try removing a custom item or using a smaller photo.'
      );
    }
  }, [customItems]);

  useEffect(() => {
    if (!selectedOfficialItem && !orderDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedOfficialItem(null);
        setOrderDrawerOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [selectedOfficialItem, orderDrawerOpen]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleCategories = useMemo(() => {
    const pool =
      activeCategory === MenuCategory.ALL
        ? MENU_CATEGORIES
        : MENU_CATEGORIES.filter((c) => c.id === activeCategory);

    if (!normalizedQuery) return pool;

    return pool.filter((cat) => {
      const hasOfficial = OFFICIAL_MENU_ITEMS.some(
        (item) =>
          item.category === cat.id &&
          (item.name.toLowerCase().includes(normalizedQuery) ||
            item.urduName.includes(normalizedQuery) ||
            cat.label.toLowerCase().includes(normalizedQuery))
      );
      const hasCustom = customItems.some(
        (item) =>
          item.category === cat.id &&
          (item.name.toLowerCase().includes(normalizedQuery) ||
            (item.urduName?.includes(normalizedQuery) ?? false) ||
            item.description.toLowerCase().includes(normalizedQuery))
      );
      return hasOfficial || hasCustom;
    });
  }, [activeCategory, normalizedQuery, customItems]);

  const totalMatches = useMemo(() => {
    const officialCount = OFFICIAL_MENU_ITEMS.filter((item) => {
      const catOk =
        activeCategory === MenuCategory.ALL || item.category === activeCategory;
      if (!catOk) return false;
      if (!normalizedQuery) return true;
      return (
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.urduName.includes(normalizedQuery) ||
        CATEGORY_LABEL_MAP[item.category].toLowerCase().includes(normalizedQuery)
      );
    }).length;

    const customCount = customItems.filter((item) => {
      const catOk =
        activeCategory === MenuCategory.ALL || item.category === activeCategory;
      if (!catOk) return false;
      if (!normalizedQuery) return true;
      return (
        item.name.toLowerCase().includes(normalizedQuery) ||
        (item.urduName?.includes(normalizedQuery) ?? false) ||
        item.description.toLowerCase().includes(normalizedQuery)
      );
    }).length;

    return officialCount + customCount;
  }, [activeCategory, normalizedQuery, customItems]);

  const totalOrderQty = orderItems.reduce((sum, i) => sum + i.qty, 0);
  const totalOrderAmount = orderItems.reduce(
    (sum, i) => sum + i.unitPrice * i.qty,
    0
  );

  const getItemSize = (id: string): SizeKey => selectedSizes[id] ?? 'small';

  const getOrderKey = (item: OfficialMenuItem, sizeKey?: SizeKey) =>
    item.sizes ? `${item.id}_${sizeKey ?? 'small'}` : item.id;

  const getOrderQty = (key: string) =>
    orderItems.find((i) => i.key === key)?.qty ?? 0;

  const addOfficialToOrder = (item: OfficialMenuItem, sizeKey?: SizeKey) => {
    const effectiveSize = item.sizes ? sizeKey ?? getItemSize(item.id) : undefined;
    const unitPrice = item.sizes && effectiveSize
      ? item.sizes[effectiveSize]
      : item.price;

    if (unitPrice === undefined) return;

    const sizeMeta = effectiveSize
      ? SIZE_OPTIONS.find((s) => s.key === effectiveSize)
      : undefined;
    const key = getOrderKey(item, effectiveSize);

    setOrderItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i));
      }
      return [
        ...prev,
        {
          key,
          name: item.name,
          urduName: item.urduName,
          sizeLabel: sizeMeta ? `${sizeMeta.label} (${sizeMeta.urdu})` : undefined,
          unitPrice,
          qty: 1,
          imageUrl: item.imageUrl,
        },
      ];
    });
  };

  const updateOrderQty = (key: string, delta: number) => {
    setOrderItems((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const copyOrderSummary = async () => {
    const lines = [
      `Order List — ${PARLOR_INFO.name}`,
      ...orderItems.map(
        (i) =>
          `• ${i.qty}x ${i.name}${i.sizeLabel ? ` [${i.sizeLabel}]` : ''} — Rs. ${
            i.unitPrice * i.qty
          }`
      ),
      `Total: Rs. ${totalOrderAmount}`,
      `Phone: ${PARLOR_INFO.phoneDisplay}`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedOrder(true);
      window.setTimeout(() => setCopiedOrder(false), 2200);
    } catch {
      setCopiedOrder(false);
    }
  };

  const getOrderWhatsAppUrl = () => {
    const lines = [
      `Assalam-o-Alaikum! Order List — ${PARLOR_INFO.name}`,
      ...orderItems.map(
        (i) =>
          `• ${i.qty}x ${i.name}${i.sizeLabel ? ` [${i.sizeLabel}]` : ''} — Rs. ${
            i.unitPrice * i.qty
          }`
      ),
      `Total: Rs. ${totalOrderAmount}`,
    ];
    return `https://wa.me/${PARLOR_INFO.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  const scrollTabs = (direction: 'left' | 'right') => {
    if (!tabsScrollRef.current) return;
    tabsScrollRef.current.scrollBy({
      left: direction === 'left' ? -220 : 220,
      behavior: 'smooth',
    });
  };

  const openAddModal = (preferredCategory?: ConcreteMenuCategory) => {
    setEditingItem(null);
    if (preferredCategory) {
      setModalCategory(preferredCategory);
    } else if (activeCategory !== MenuCategory.ALL) {
      setModalCategory(activeCategory);
    } else {
      setModalCategory(MenuCategory.ICE_CREAM);
    }
    setModalOpen(true);
  };

  const openEditModal = (item: CustomMenuItem) => {
    setEditingItem(item);
    setModalCategory(item.category);
    setModalOpen(true);
  };

  const handleSaveItem = (
    payload: Omit<CustomMenuItem, 'id' | 'createdAt'>,
    existingId?: string
  ) => {
    if (existingId) {
      setCustomItems((prev) =>
        prev.map((item) =>
          item.id === existingId ? { ...item, ...payload } : item
        )
      );
    } else {
      const next: CustomMenuItem = {
        ...payload,
        id: `custom_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        createdAt: Date.now(),
      };
      setCustomItems((prev) => [next, ...prev]);
    }
  };

  const handleDeleteItem = (id: string) => {
    setCustomItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <section
      id="menu"
      className="relative overflow-hidden border-y border-hairline/80 bg-gradient-to-br from-[#F0E5D7] via-[#FAF6F0] to-[#E8D7C3] py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle warm cocoa and gold ambient light orbs behind frosted glass menu cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-20 h-96 w-96 rounded-full bg-[#9A5B2C]/14 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-[28%] h-[28rem] w-[28rem] rounded-full bg-[#E5B96F]/22 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/3 bottom-32 h-96 w-96 rounded-full bg-[#52392A]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 top-[62%] h-80 w-80 rounded-full bg-[#D8A657]/16 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-espresso-900/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-ink-muted">Official Parlor Menu</p>
            <h2
              className="mt-2 font-display font-bold tracking-tight text-espresso-900"
              style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.65rem)' }}
            >
              Ice cream, fresh juices &amp; milk shakes
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted">
              Browse all 76 items on large glass cards. Pick your size, add items to
              your order list, and call directly to confirm.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
            {totalOrderQty > 0 && (
              <button
                type="button"
                onClick={() => setOrderDrawerOpen(true)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/80 bg-white/75 px-5 py-2.5 text-sm font-semibold text-espresso-900 shadow-sm backdrop-blur-md transition-colors hover:bg-white whitespace-nowrap shrink-0 tabular-nums"
              >
                <ShoppingBag className="h-4 w-4 text-cobalt-700" aria-hidden="true" />
                Order ({totalOrderQty}) · Rs. {totalOrderAmount}
              </button>
            )}

            <button
              type="button"
              onClick={() => openAddModal()}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-espresso-900 px-5 py-2.5 text-sm font-semibold text-canvas shadow-sm transition-colors duration-150 hover:bg-espresso-700 whitespace-nowrap shrink-0"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add Custom Item
            </button>
          </div>
        </div>

        {/* Arrow-navigated frosted glass category filter bar */}
        <div
          id="menu-items-anchor"
          className="mt-8 scroll-mt-24 flex flex-col gap-4 rounded-2xl border border-white/80 bg-white/55 p-3 shadow-[0_8px_28px_rgba(29,21,16,0.06)] backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="flex min-w-0 flex-1 items-center gap-2">
            <button
              type="button"
              onClick={() => scrollTabs('left')}
              aria-label="Scroll categories left"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/85 bg-white/80 text-espresso-900 shadow-sm transition-colors hover:bg-white"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <div
              ref={tabsScrollRef}
              role="tablist"
              aria-label="Filter menu by category"
              className="no-scrollbar flex flex-1 items-center gap-2 overflow-x-auto scroll-smooth py-0.5"
            >
              {FILTER_TABS.map((tab) => {
                const isSelected = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`min-h-[40px] rounded-full px-5 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 sm:text-sm ${
                      isSelected
                        ? 'bg-espresso-900 text-canvas shadow-md'
                        : 'border border-white/80 bg-white/70 text-espresso-900 hover:bg-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => scrollTabs('right')}
              aria-label="Scroll categories right"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/85 bg-white/80 text-espresso-900 shadow-sm transition-colors hover:bg-white"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="relative w-full lg:w-64 lg:shrink-0">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search flavor or اردو..."
              aria-label="Search menu items"
              className="min-h-[40px] w-full rounded-full border border-white/85 bg-white/75 pl-10 pr-4 text-sm text-espresso-900 placeholder:text-ink-muted/70 focus:border-cobalt-600 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <p className="mt-4 text-xs font-medium text-ink-muted tabular-nums">
          Showing {totalMatches} {totalMatches === 1 ? 'item' : 'items'} · Rates in PKR (Rs.)
        </p>

        {storageWarning && (
          <div
            role="alert"
            className="mt-5 rounded-xl border border-amber-300 bg-amber-50/90 px-4 py-3 text-sm text-amber-950 backdrop-blur-md"
          >
            {storageWarning}
          </div>
        )}

        {/* Big Frosted Glass Product Cards grouped by Category */}
        {visibleCategories.length > 0 ? (
          <div className="mt-8 space-y-14">
            {visibleCategories.map((cat) => {
              const officialList = OFFICIAL_MENU_ITEMS.filter((item) => {
                if (item.category !== cat.id) return false;
                if (!normalizedQuery) return true;
                return (
                  item.name.toLowerCase().includes(normalizedQuery) ||
                  item.urduName.includes(normalizedQuery) ||
                  cat.label.toLowerCase().includes(normalizedQuery)
                );
              });

              const customList = customItems.filter((item) => {
                if (item.category !== cat.id) return false;
                if (!normalizedQuery) return true;
                return (
                  item.name.toLowerCase().includes(normalizedQuery) ||
                  (item.urduName?.includes(normalizedQuery) ?? false) ||
                  item.description.toLowerCase().includes(normalizedQuery)
                );
              });

              return (
                <div key={cat.id} className="space-y-6">
                  {/* Frosted Category Header Strip */}
                  <div className="flex flex-col justify-between gap-3 rounded-2xl border border-white/80 bg-white/55 px-5 py-4 shadow-[0_6px_24px_rgba(29,21,16,0.05)] backdrop-blur-xl sm:flex-row sm:items-center sm:px-6">
                    <div>
                      <div className="flex flex-wrap items-baseline gap-3">
                        <span className="font-display text-sm font-bold text-cobalt-700 tabular-nums">
                          {cat.index}.
                        </span>
                        <h3 className="font-display text-2xl font-bold tracking-tight text-espresso-900">
                          {cat.label}
                        </h3>
                        <span
                          dir="rtl"
                          className="font-urdu text-lg font-semibold text-espresso-700"
                        >
                          {cat.urduLabel}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-ink-muted">{cat.summary}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => openAddModal(cat.id)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 self-start rounded-full border border-white/90 bg-white/80 px-4 py-2 text-xs font-semibold text-espresso-900 shadow-sm transition-colors hover:bg-white whitespace-nowrap shrink-0 sm:self-center"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      Add to {cat.shortLabel}
                    </button>
                  </div>

                  {/* Large 3-column Frosted Glass Menu Cards Grid */}
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
                    {officialList.map((item) => {
                      const activeSize = getItemSize(item.id);
                      const displayedPrice = item.sizes
                        ? item.sizes[activeSize]
                        : item.price;
                      const orderKey = getOrderKey(
                        item,
                        item.sizes ? activeSize : undefined
                      );
                      const qtyInOrder = getOrderQty(orderKey);

                      return (
                        <article
                          key={item.id}
                          className="group flex flex-col overflow-hidden rounded-3xl border border-white/85 bg-white/65 shadow-[0_10px_32px_rgba(29,21,16,0.07)] backdrop-blur-xl transition-all duration-200 hover:-translate-y-1 hover:bg-white/80 hover:shadow-[0_18px_42px_rgba(29,21,16,0.12)]"
                        >
                          {/* Large Full-Bleed Top Image */}
                          <button
                            type="button"
                            onClick={() => setSelectedOfficialItem(item)}
                            className="relative aspect-[4/3] w-full overflow-hidden bg-surface-muted text-left focus-visible:outline-offset-[-2px]"
                          >
                            {!brokenImages[item.id] ? (
                              <img
                                src={item.imageUrl}
                                alt={item.name}
                                referrerPolicy="no-referrer"
                                onError={() =>
                                  setBrokenImages((prev) => ({
                                    ...prev,
                                    [item.id]: true,
                                  }))
                                }
                                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                              />
                            ) : (
                              <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-surface-muted to-canvas text-ink-muted">
                                <UtensilsCrossed className="h-8 w-8 opacity-60" aria-hidden="true" />
                                <span className="text-xs font-medium">{item.name}</span>
                              </div>
                            )}
                          </button>

                          {/* Card Body */}
                          <div className="flex flex-1 flex-col p-5">
                            <p className="text-xs font-medium text-ink-muted tabular-nums">
                              {cat.shortLabel} <span aria-hidden="true">·</span> No. {item.serial}
                              {item.flavorNote && (
                                <>
                                  <span aria-hidden="true"> · </span>
                                  <span className="font-semibold text-cobalt-700">
                                    {item.flavorNote}
                                  </span>
                                </>
                              )}
                            </p>

                            <button
                              type="button"
                              onClick={() => setSelectedOfficialItem(item)}
                              className="mt-1.5 flex items-baseline justify-between gap-2 text-left"
                            >
                              <h4 className="font-display text-xl font-bold text-espresso-900 transition-colors group-hover:text-cobalt-700">
                                {item.name}
                              </h4>
                              <span
                                dir="rtl"
                                className="font-urdu text-base font-semibold text-espresso-700 shrink-0"
                              >
                                {item.urduName}
                              </span>
                            </button>

                            {/* Interactive Size Buttons for Ice Cream & Sugar Free */}
                            {item.sizes ? (
                              <div
                                className="mt-4 flex flex-wrap items-center gap-2"
                                role="group"
                                aria-label={`Choose size for ${item.name}`}
                              >
                                {SIZE_OPTIONS.map((opt) => {
                                  const isPicked = activeSize === opt.key;
                                  return (
                                    <button
                                      key={opt.key}
                                      type="button"
                                      onClick={() =>
                                        setSelectedSizes((prev) => ({
                                          ...prev,
                                          [item.id]: opt.key,
                                        }))
                                      }
                                      className={`min-h-[34px] rounded-full px-3.5 py-1 text-xs font-semibold transition-colors ${
                                        isPicked
                                          ? 'bg-espresso-900 text-canvas shadow-sm'
                                          : 'border border-espresso-900/15 bg-white/75 text-espresso-900 hover:bg-white'
                                      }`}
                                    >
                                      {opt.label}
                                    </button>
                                  );
                                })}
                              </div>
                            ) : (
                              <p className="mt-3 text-xs text-ink-muted">
                                Freshly prepared at main counter &amp; Family Hall
                              </p>
                            )}

                            {/* Price & Add/Qty Row */}
                            <div className="mt-auto flex items-end justify-between gap-3 border-t border-espresso-900/10 pt-4">
                              <div>
                                <p className="text-[11px] font-medium text-ink-muted">
                                  {item.sizes
                                    ? `${SIZE_OPTIONS.find((s) => s.key === activeSize)?.label ?? 'Small'} size`
                                    : 'Parlor rate'}
                                </p>
                                <p className="font-display text-2xl font-bold text-espresso-900 tabular-nums leading-none mt-1">
                                  {displayedPrice !== undefined
                                    ? `Rs. ${displayedPrice}`
                                    : item.priceNote ?? 'Seasonal'}
                                </p>
                              </div>

                              {displayedPrice !== undefined ? (
                                qtyInOrder > 0 ? (
                                  <div className="inline-flex min-h-[40px] items-center gap-1 rounded-full bg-espresso-900 p-1 text-canvas shadow-sm">
                                    <button
                                      type="button"
                                      onClick={() => updateOrderQty(orderKey, -1)}
                                      aria-label={`Remove one ${item.name}`}
                                      className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-espresso-700 transition-colors"
                                    >
                                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                                    </button>
                                    <span className="min-w-[20px] text-center text-sm font-bold tabular-nums">
                                      {qtyInOrder}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => updateOrderQty(orderKey, 1)}
                                      aria-label={`Add one more ${item.name}`}
                                      className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-espresso-700 transition-colors"
                                    >
                                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => addOfficialToOrder(item)}
                                    className="inline-flex min-h-[40px] items-center justify-center rounded-full bg-espresso-900 px-6 py-2 text-sm font-semibold text-canvas shadow-sm transition-colors hover:bg-espresso-700"
                                  >
                                    Add
                                  </button>
                                )
                              ) : (
                                <a
                                  href={`tel:${PARLOR_INFO.phoneRaw}`}
                                  className="inline-flex min-h-[40px] items-center justify-center rounded-full border border-espresso-900/20 bg-white/80 px-4 py-2 text-xs font-semibold text-espresso-900 transition-colors hover:bg-white"
                                >
                                  Ask Rate
                                </a>
                              )}
                            </div>
                          </div>
                        </article>
                      );
                    })}

                    {/* Custom Added Items in Matching Large Glass Card Style */}
                    {customList.map((item) => (
                      <article
                        key={item.id}
                        className="flex flex-col overflow-hidden rounded-3xl border border-cobalt-600/30 bg-white/70 shadow-[0_10px_32px_rgba(29,21,16,0.07)] backdrop-blur-xl"
                      >
                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-muted">
                          {item.imageUrl ? (
                            <img
                              src={item.imageUrl}
                              alt={item.name}
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-ink-muted">
                              <UtensilsCrossed className="h-8 w-8 opacity-60" aria-hidden="true" />
                              <span className="text-xs font-medium">{item.name}</span>
                            </div>
                          )}
                        </div>

                        <div className="flex flex-1 flex-col p-5">
                          <p className="text-xs font-semibold text-cobalt-700">
                            Custom Item <span aria-hidden="true">·</span> {cat.shortLabel}
                          </p>
                          <div className="mt-1.5 flex items-baseline justify-between gap-2">
                            <h4 className="font-display text-xl font-bold text-espresso-900">
                              {item.name}
                            </h4>
                            {item.urduName && (
                              <span
                                dir="rtl"
                                className="font-urdu text-base font-semibold text-espresso-700"
                              >
                                {item.urduName}
                              </span>
                            )}
                          </div>
                          {item.description && (
                            <p className="mt-2 text-sm text-ink-muted">
                              {item.description}
                            </p>
                          )}

                          <div className="mt-auto flex items-center justify-between gap-3 border-t border-espresso-900/10 pt-4">
                            <span className="font-display text-2xl font-bold text-espresso-900 tabular-nums">
                              {item.price ? `Rs. ${item.price}` : '—'}
                            </span>
                            <div className="flex items-center gap-3 text-xs">
                              <button
                                type="button"
                                onClick={() => openEditModal(item)}
                                className="inline-flex items-center gap-1 font-semibold text-ink-muted hover:text-espresso-900"
                              >
                                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteItem(item.id)}
                                className="inline-flex items-center gap-1 font-semibold text-ink-muted hover:text-red-700"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                Remove
                              </button>
                            </div>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 rounded-3xl border border-white/80 bg-white/65 px-6 py-14 text-center shadow-sm backdrop-blur-xl">
            <p className="font-display text-xl font-bold text-espresso-900">
              No matching menu items found
            </p>
            <p className="mt-1.5 text-sm text-ink-muted">
              Try another search term or clear your filter to browse the complete menu.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory(MenuCategory.ALL);
              }}
              className="mt-5 inline-flex min-h-[42px] items-center rounded-full bg-espresso-900 px-5 py-2 text-xs font-semibold text-canvas hover:bg-espresso-700"
            >
              Show All Items
            </button>
          </div>
        )}

        <p className="mt-10 border-t border-espresso-900/10 pt-6 text-xs text-ink-muted">
          Latest parlor rates listed in PKR (Rs.). Seasonal flavors are subject to
          availability — call{' '}
          <a
            href={`tel:${PARLOR_INFO.phoneRaw}`}
            className="font-semibold text-espresso-900 tabular-nums hover:text-cobalt-700"
          >
            {PARLOR_INFO.phoneDisplay}
          </a>{' '}
          or message on{' '}
          <a
            href={PARLOR_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#1A9E4B] hover:text-[#147D3B]"
          >
            WhatsApp
          </a>{' '}
          for current availability or Family Hall seating.
        </p>
      </div>

      {/* Compact Floating Order Summary Trigger (only shown when user adds items) */}
      {totalOrderQty > 0 && !orderDrawerOpen && (
        <button
          type="button"
          onClick={() => setOrderDrawerOpen(true)}
          className="fixed bottom-5 left-5 z-40 inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-white/25 bg-espresso-900/95 px-5 py-3 text-sm font-semibold text-canvas shadow-2xl backdrop-blur-md transition-transform hover:scale-[1.03] hover:bg-espresso-700 tabular-nums"
        >
          <ShoppingBag className="h-4 w-4 text-gold-400" aria-hidden="true" />
          <span>
            {totalOrderQty} {totalOrderQty === 1 ? 'item' : 'items'}
          </span>
          <span aria-hidden="true" className="text-canvas/40">
            ·
          </span>
          <span className="text-gold-400">Rs. {totalOrderAmount}</span>
        </button>
      )}

      {/* Frosted Glass Order Summary Drawer */}
      {orderDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-espresso-950/55 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Order summary"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOrderDrawerOpen(false);
          }}
        >
          <div className="flex h-full w-full max-w-md flex-col border-l border-white/60 bg-white/85 shadow-2xl backdrop-blur-2xl">
            <div className="flex items-center justify-between border-b border-espresso-900/10 px-6 py-4">
              <div>
                <h4 className="font-display text-xl font-bold text-espresso-900">
                  Your Order List
                </h4>
                <p className="text-xs text-ink-muted tabular-nums">
                  {totalOrderQty} {totalOrderQty === 1 ? 'item' : 'items'} selected
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOrderDrawerOpen(false)}
                aria-label="Close order list"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-ink-muted hover:bg-white hover:text-espresso-900"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {orderItems.length > 0 ? (
                <ul className="divide-y divide-espresso-900/10">
                  {orderItems.map((item) => (
                    <li key={item.key} className="flex items-center gap-3 py-4">
                      {item.imageUrl && (
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="h-14 w-14 shrink-0 rounded-xl object-cover"
                        />
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-espresso-900">
                          {item.name}
                        </p>
                        {item.sizeLabel && (
                          <p className="text-xs text-ink-muted">{item.sizeLabel}</p>
                        )}
                        <p className="mt-0.5 text-xs font-semibold text-espresso-800 tabular-nums">
                          Rs. {item.unitPrice * item.qty}
                        </p>
                      </div>
                      <div className="inline-flex items-center gap-1 rounded-full border border-espresso-900/15 bg-white/80 p-1">
                        <button
                          type="button"
                          onClick={() => updateOrderQty(item.key, -1)}
                          aria-label={`Decrease quantity for ${item.name}`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-full hover:bg-surface-muted"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="min-w-[20px] text-center text-xs font-bold tabular-nums">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateOrderQty(item.key, 1)}
                          aria-label={`Increase quantity for ${item.name}`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-full hover:bg-surface-muted"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="py-12 text-center text-sm text-ink-muted">
                  No items selected yet.
                </p>
              )}
            </div>

            {orderItems.length > 0 && (
              <div className="border-t border-espresso-900/10 bg-white/75 p-6">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm font-medium text-ink-muted">
                    Estimated Total
                  </span>
                  <span className="font-display text-2xl font-bold text-espresso-900 tabular-nums">
                    Rs. {totalOrderAmount}
                  </span>
                </div>
                <p className="mt-1 text-xs text-ink-muted">
                  Call to confirm for takeaway or Separate Family Hall seating.
                </p>

                <div className="mt-4 flex flex-col gap-2.5">
                  <a
                    href={getOrderWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1EBE5D]"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Send Order on WhatsApp
                  </a>
                  <a
                    href={`tel:${PARLOR_INFO.phoneRaw}`}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-espresso-900 px-5 py-2.5 text-sm font-semibold text-canvas transition-colors hover:bg-espresso-700"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    Call {PARLOR_INFO.phoneDisplay}
                  </a>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={copyOrderSummary}
                      className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-espresso-900/15 bg-white px-4 py-2 text-xs font-semibold text-espresso-900 hover:bg-surface-muted"
                    >
                      {copiedOrder ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy List
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setOrderItems([])}
                      className="inline-flex min-h-[40px] items-center justify-center rounded-full border border-espresso-900/15 bg-white px-4 py-2 text-xs font-semibold text-red-700 hover:bg-red-50"
                    >
                      Clear List
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Frosted Glass Item Quick-View Detail Modal */}
      {selectedOfficialItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso-950/65 p-4 backdrop-blur-[3px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="item-detail-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedOfficialItem(null);
          }}
        >
          <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/80 bg-white/88 shadow-2xl backdrop-blur-2xl">
            <div className="relative aspect-[4/3] w-full bg-surface-muted">
              <img
                src={selectedOfficialItem.imageUrl}
                alt={selectedOfficialItem.name}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedOfficialItem(null)}
                aria-label="Close item details"
                className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-espresso-950/75 text-canvas transition-colors hover:bg-espresso-950"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6">
              <p className="text-xs font-medium text-ink-muted">
                {CATEGORY_LABEL_MAP[selectedOfficialItem.category]}
                <span aria-hidden="true"> · </span>
                No. {selectedOfficialItem.serial}
              </p>

              <div className="mt-1.5 flex items-baseline justify-between gap-3">
                <h4
                  id="item-detail-title"
                  className="font-display text-2xl font-bold text-espresso-900"
                >
                  {selectedOfficialItem.name}
                </h4>
                <span
                  dir="rtl"
                  className="font-urdu text-lg font-semibold text-espresso-700"
                >
                  {selectedOfficialItem.urduName}
                </span>
              </div>

              {selectedOfficialItem.sizes ? (
                <div className="mt-5 grid grid-cols-3 divide-x divide-espresso-900/10 rounded-2xl border border-white/85 bg-white/70 py-3.5 text-center backdrop-blur-md">
                  {SIZE_OPTIONS.map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() =>
                        setSelectedSizes((prev) => ({
                          ...prev,
                          [selectedOfficialItem.id]: opt.key,
                        }))
                      }
                      className={`px-2 py-1 transition-colors ${
                        getItemSize(selectedOfficialItem.id) === opt.key
                          ? 'text-cobalt-700'
                          : 'text-espresso-900'
                      }`}
                    >
                      <p className="text-xs text-ink-muted">
                        {opt.label} <span dir="rtl" className="font-urdu">{opt.urdu}</span>
                      </p>
                      <p className="mt-1 font-display text-lg font-bold tabular-nums">
                        Rs. {selectedOfficialItem.sizes![opt.key]}
                      </p>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="mt-5 flex items-center justify-between rounded-2xl border border-white/85 bg-white/70 px-4 py-3.5">
                  <span className="text-sm font-medium text-ink-muted">
                    Parlor Rate
                  </span>
                  <span className="font-display text-2xl font-bold text-espresso-900 tabular-nums">
                    {selectedOfficialItem.price !== undefined
                      ? `Rs. ${selectedOfficialItem.price}`
                      : selectedOfficialItem.priceNote ?? 'Seasonal'}
                  </span>
                </div>
              )}

              <p className="mt-4 flex items-center gap-2 text-xs text-ink-muted">
                <Users className="h-4 w-4 text-cobalt-700" aria-hidden="true" />
                Served at Main Counter &amp; Separate Family Hall
              </p>

              <div className="mt-5 flex items-center gap-3">
                {selectedOfficialItem.price !== undefined ||
                selectedOfficialItem.sizes ? (
                  <button
                    type="button"
                    onClick={() => {
                      addOfficialToOrder(selectedOfficialItem);
                      setSelectedOfficialItem(null);
                    }}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-espresso-900 px-4 py-2.5 text-sm font-semibold text-canvas transition-colors hover:bg-espresso-700"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    Add to Order List
                  </button>
                ) : (
                  <div className="flex flex-1 items-center gap-2">
                    <a
                      href={PARLOR_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-full bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1EBE5D]"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      WhatsApp
                    </a>
                    <a
                      href={`tel:${PARLOR_INFO.phoneRaw}`}
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-full bg-espresso-900 px-4 py-2.5 text-sm font-semibold text-canvas transition-colors hover:bg-espresso-700"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      Call
                    </a>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedOfficialItem(null)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-espresso-900/15 bg-white/80 px-5 py-2.5 text-sm font-semibold text-espresso-900 transition-colors hover:bg-white"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <MenuItemModal
        isOpen={modalOpen}
        initialCategory={modalCategory}
        editingItem={editingItem}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveItem}
      />
    </section>
  );
}
