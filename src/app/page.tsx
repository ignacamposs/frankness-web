'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  ShoppingBag,
  X,
  Plus,
  Minus,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  MapPin,
  Check,
  Truck,
  LayoutGrid,
  Columns2,
  Eye,
  Sparkles,
  Search,
  Ruler,
} from 'lucide-react';

type Category = 'Todos' | 'Abrigos' | 'Pantalones' | 'Remeras' | 'Accesorios';
type SortOption = 'featured' | 'price-asc' | 'price-desc';

interface SizeMeasurement {
  size: string;
  colA: string; // Ancho pecho / Cintura / Contorno
  colB: string; // Largo total / Ajuste
  colC?: string; // Manga / Botamanga
}

interface Product {
  id: string;
  code: string;
  name: string;
  category: Exclude<Category, 'Todos'>;
  price: number;
  originalPrice?: number;
  badge?: string;
  imagePrimary: string;
  imageSecondary: string;
  sizes: string[];
  fabricSpec: string;
  fitSpec: string;
  description: string;
  sizeChartHeaders: [string, string, string?];
  sizeChart: SizeMeasurement[];
}

interface CartItem {
  key: string;
  product: Product;
  size: string;
  quantity: number;
}

const WHATSAPP_NUMBER = '5491100000000'; // Reemplazar por WhatsApp real de Frankness
const DEV_PORTFOLIO_URL = 'https://portfolio-igna-campos.vercel.app/'; // Reemplazar por tu portfolio o Instagram
const FREE_SHIPPING_THRESHOLD = 180000;
const TRANSFER_DISCOUNT = 0.1;
const INSTALLMENTS = 6;

const PRODUCTS: Product[] = [
  {
    id: 'campera-aero-shell-indigo',
    code: 'FNK-01',
    name: 'Campera Aero Shell - Indigo',
    category: 'Abrigos',
    price: 138800,
    badge: 'NEW DROP',
    sizes: ['S', 'M', 'L', 'XL'],
    fabricSpec: 'Nylon Técnico Ripstop • Repelente al agua',
    fitSpec: 'Boxy Cropped Fit',
    description:
      'Campera rompevientos liviana con cierres termosellados, ajuste en cintura y bordado tonal en pecho.',
    imagePrimary:
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=85',
    imageSecondary:
      'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=900&q=85',
    sizeChartHeaders: ['Ancho Pecho', 'Largo Total', 'Manga'],
    sizeChart: [
      { size: 'S', colA: '60 cm', colB: '65 cm', colC: '61 cm' },
      { size: 'M', colA: '62 cm', colB: '67 cm', colC: '62 cm' },
      { size: 'L', colA: '64 cm', colB: '69 cm', colC: '63 cm' },
      { size: 'XL', colA: '66 cm', colB: '71 cm', colC: '64 cm' },
    ],
  },
  {
    id: 'campera-hit-verde',
    code: 'FNK-02',
    name: 'Campera Hit - Verde',
    category: 'Abrigos',
    price: 119040,
    originalPrice: 148800,
    badge: '20% OFF',
    sizes: ['S', 'M', 'L', 'XL'],
    fabricSpec: 'Gabardina Pesada 380 GSM • 100% Algodón',
    fitSpec: 'Relaxed Workwear Fit',
    description:
      'Silueta workwear contemporánea con lavado enzimático suave, bolsillos plaqué y broches metálicos.',
    imagePrimary:
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=85',
    imageSecondary:
      'https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=900&q=85',
    sizeChartHeaders: ['Ancho Pecho', 'Largo Total', 'Manga'],
    sizeChart: [
      { size: 'S', colA: '61 cm', colB: '67 cm', colC: '60 cm' },
      { size: 'M', colA: '63 cm', colB: '69 cm', colC: '61 cm' },
      { size: 'L', colA: '65 cm', colB: '71 cm', colC: '62 cm' },
      { size: 'XL', colA: '67 cm', colB: '73 cm', colC: '63 cm' },
    ],
  },
  {
    id: 'wide-leg-pant-truffle',
    code: 'FNK-03',
    name: 'Wide Leg Pant F Embroidered - Truffle',
    category: 'Pantalones',
    price: 96640,
    originalPrice: 120800,
    badge: '20% OFF',
    sizes: ['XS', 'S', 'M', 'L'],
    fabricSpec: 'Bull Denim 14 oz • Teñido artesanal',
    fitSpec: 'Wide Leg Full Length',
    description:
      'Pantalón de pierna ancha con caída estructurada, monograma F bordado en bolsillo trasero y calce holgado.',
    imagePrimary:
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=900&q=85',
    imageSecondary:
      'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=900&q=85',
    sizeChartHeaders: ['Cintura (plana)', 'Largo Total', 'Botamanga'],
    sizeChart: [
      { size: 'XS', colA: '38 cm', colB: '103 cm', colC: '27 cm' },
      { size: 'S', colA: '40 cm', colB: '105 cm', colC: '28 cm' },
      { size: 'M', colA: '42 cm', colB: '107 cm', colC: '29 cm' },
      { size: 'L', colA: '44 cm', colB: '109 cm', colC: '30 cm' },
    ],
  },
  {
    id: 'remera-icon-sade',
    code: 'FNK-04',
    name: 'Remera ICON - Sade',
    category: 'Remeras',
    price: 72800,
    badge: 'SERIE ICONS',
    sizes: ['S', 'M', 'L', 'XL'],
    fabricSpec: 'Jersey Peinado 260 GSM • Estampa Serigráfica',
    fitSpec: 'Oversized Drop Shoulder',
    description:
      'Edición cápsula ICONS homenaje a Sade. Algodón de alto gramaje con cuello ribb ancho y lavado vintage.',
    imagePrimary:
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=900&q=85',
    imageSecondary:
      'https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=900&q=85',
    sizeChartHeaders: ['Ancho Pecho', 'Largo Total', 'Hombro caída'],
    sizeChart: [
      { size: 'S', colA: '57 cm', colB: '71 cm', colC: '22 cm' },
      { size: 'M', colA: '59 cm', colB: '73 cm', colC: '23 cm' },
      { size: 'L', colA: '61 cm', colB: '75 cm', colC: '24 cm' },
      { size: 'XL', colA: '63 cm', colB: '77 cm', colC: '25 cm' },
    ],
  },
  {
    id: 'frame-relaxed-pant',
    code: 'FNK-05',
    name: 'Frame Relaxed Pant - Jet Black',
    category: 'Pantalones',
    price: 90800,
    sizes: ['XS', 'S', 'M', 'L'],
    fabricSpec: 'Sarga Sastrera Técnica • 310 GSM',
    fitSpec: 'Relaxed Straight Fit',
    description:
      'El equilibrio exacto entre sastrería urbana y comodidad diaria. Pinzas frontales sutiles y caída limpia.',
    imagePrimary:
      'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=85',
    imageSecondary:
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=85',
    sizeChartHeaders: ['Cintura (plana)', 'Largo Total', 'Botamanga'],
    sizeChart: [
      { size: 'XS', colA: '38 cm', colB: '102 cm', colC: '24 cm' },
      { size: 'S', colA: '40 cm', colB: '104 cm', colC: '25 cm' },
      { size: 'M', colA: '42 cm', colB: '106 cm', colC: '26 cm' },
      { size: 'L', colA: '44 cm', colB: '108 cm', colC: '27 cm' },
    ],
  },
  {
    id: 'crewneck-jet-black',
    code: 'FNK-06',
    name: 'Crewneck Essential - Jet Black',
    category: 'Abrigos',
    price: 78800,
    sizes: ['S', 'M', 'L', 'XL'],
    fabricSpec: 'Frisa Invisible Pesada 460 GSM',
    fitSpec: 'Boxy Oversized Fit',
    description:
      'Buzo cuello redondo sin capucha de cuerpo estructurado. Puños de morley doble y logo minimalista.',
    imagePrimary:
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85',
    imageSecondary:
      'https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?auto=format&fit=crop&w=900&q=85',
    sizeChartHeaders: ['Ancho Pecho', 'Largo Total', 'Manga'],
    sizeChart: [
      { size: 'S', colA: '62 cm', colB: '66 cm', colC: '59 cm' },
      { size: 'M', colA: '64 cm', colB: '68 cm', colC: '60 cm' },
      { size: 'L', colA: '66 cm', colB: '70 cm', colC: '61 cm' },
      { size: 'XL', colA: '68 cm', colB: '72 cm', colC: '62 cm' },
    ],
  },
  {
    id: 'remera-crop-continued',
    code: 'FNK-07',
    name: 'Remera Crop Continued - Off White',
    category: 'Remeras',
    price: 56640,
    originalPrice: 70800,
    badge: '20% OFF',
    sizes: ['S', 'M', 'L', 'XL'],
    fabricSpec: 'Jersey 24/1 Peinado • 250 GSM',
    fitSpec: 'Cropped Boxy Fit',
    description:
      'Largo modular pensado para combinar con pantalones wide leg y tiro medio/alto.',
    imagePrimary:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85',
    imageSecondary:
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=900&q=85',
    sizeChartHeaders: ['Ancho Pecho', 'Largo Crop', 'Hombro caída'],
    sizeChart: [
      { size: 'S', colA: '57 cm', colB: '63 cm', colC: '21 cm' },
      { size: 'M', colA: '59 cm', colB: '65 cm', colC: '22 cm' },
      { size: 'L', colA: '61 cm', colB: '67 cm', colC: '23 cm' },
      { size: 'XL', colA: '63 cm', colB: '69 cm', colC: '24 cm' },
    ],
  },
  {
    id: 'gorra-frankness-negra',
    code: 'FNK-08',
    name: 'Gorra 6-Panel - Jet Black',
    category: 'Accesorios',
    price: 38800,
    sizes: ['Único'],
    fabricSpec: 'Twill de Algodón Cepillado • Hebilla metálica',
    fitSpec: 'Unstructured Dad Cap',
    description:
      'Visera curva preformada con bordado frontal en relieve y ajuste trasero regulable.',
    imagePrimary:
      'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=900&q=85',
    imageSecondary:
      'https://images.unsplash.com/photo-1575428652377-a2d80e2277fc?auto=format&fit=crop&w=900&q=85',
    sizeChartHeaders: ['Circunferencia', 'Visera'],
    sizeChart: [{ size: 'Único', colA: '54 - 61 cm (regulable)', colB: '7 cm' }],
  },
];

const BOXY_SIZE_GUIDE = [
  { size: 'XS', chest: '56 cm', length: '67 cm', sleeve: '58 cm' },
  { size: 'S', chest: '59 cm', length: '70 cm', sleeve: '60 cm' },
  { size: 'M', chest: '62 cm', length: '73 cm', sleeve: '62 cm' },
  { size: 'L', chest: '65 cm', length: '76 cm', sleeve: '64 cm' },
  { size: 'XL', chest: '68 cm', length: '79 cm', sleeve: '66 cm' },
] as const;

const HERO_SLIDES = [
  {
    tag: 'LOOK 01 — CAMPAÑA 2026',
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85',
    productIndex: 0,
  },
  {
    tag: 'LOOK 02 — SERIE ICONS',
    image:
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=85',
    productIndex: 3,
  },
  {
    tag: 'LOOK 03 — WORKWEAR & DENIM',
    image:
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=85',
    productIndex: 2,
  },
];

function formatARS(amount: number): string {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(amount);
}

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`}
    >
      {children}
    </div>
  );
}

function FranknessLogo({ inverted = false }: { inverted?: boolean }) {
  const [imgError, setImgError] = useState(false);

  if (!imgError) {
    return (
      <img
        src="/logo-frankness.webp"
        alt="Frankness World"
        onError={() => setImgError(true)}
        className={`w-auto object-contain transition-transform duration-300 hover:scale-105 ${
          inverted
            ? 'h-12 md:h-14 brightness-0 invert'
            : 'h-10 sm:h-11 md:h-12 mix-blend-multiply'
        }`}
      />
    );
  }

  return (
    <span className="font-[family-name:var(--font-syne)] text-xl md:text-2xl font-extrabold tracking-[0.16em] uppercase">
      FRANKNESS
    </span>
  );
}

export default function FranknessAwwwardsStore() {
  const [heroLoaded, setHeroLoaded] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [slideProgress, setSlideProgress] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  const [selectedCategory, setSelectedCategory] = useState<Category>('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'editorial'>('grid');

  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [sizeGuideProduct, setSizeGuideProduct] = useState<Product | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  useEffect(() => {
    const t = requestAnimationFrame(() => setHeroLoaded(true));
    return () => cancelAnimationFrame(t);
  }, []);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const duration = 5000;
    const step = 50;
    const interval = setInterval(() => {
      setSlideProgress((prev) => {
        if (prev + step >= duration) {
          setActiveSlide((s) => (s + 1) % HERO_SLIDES.length);
          return 0;
        }
        return prev + step;
      });
    }, step);
    return () => clearInterval(interval);
  }, [activeSlide]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (isSizeGuideOpen) {
        setIsSizeGuideOpen(false);
        return;
      }
      if (quickViewProduct) {
        setQuickViewProduct(null);
        return;
      }
      if (isCartOpen) {
        setIsCartOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSizeGuideOpen, quickViewProduct, isCartOpen]);

  useEffect(() => {
    const hasOverlay = isSizeGuideOpen || Boolean(quickViewProduct) || isCartOpen;
    if (!hasOverlay) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isSizeGuideOpen, quickViewProduct, isCartOpen]);

  const handleManualSlide = (dir: -1 | 1) => {
    setSlideProgress(0);
    setActiveSlide((prev) => (prev + dir + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const openSizeGuide = (product: Product | null = null) => {
    setSizeGuideProduct(product);
    setIsSizeGuideOpen(true);
  };

  const openProductQuickView = (product: Product, openChartDirectly = false) => {
    setQuickViewProduct(product);
    if (openChartDirectly) {
      openSizeGuide(product);
    }
  };

  const resetCatalogFilters = () => {
    setSearchQuery('');
    setSelectedCategory('Todos');
    setSortBy('featured');
  };

  const filteredProducts = useMemo(() => {
    const normalizedQuery = normalizeText(searchQuery.trim());
    const tokens = normalizedQuery ? normalizedQuery.split(/\s+/) : [];

    const list = PRODUCTS.filter((p) => {
      const matchesCat = selectedCategory === 'Todos' || p.category === selectedCategory;
      if (!matchesCat) return false;
      if (tokens.length === 0) return true;

      const haystack = normalizeText(
        `${p.name} ${p.code} ${p.category} ${p.badge ?? ''} ${p.fitSpec} ${p.fabricSpec} ${p.description}`
      );
      return tokens.every((token) => haystack.includes(token));
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  const getChosenSize = (product: Product): string => {
    return selectedSizes[product.id] || product.sizes[1] || product.sizes[0];
  };

  const handleSelectSize = (productId: string, size: string) => {
    setSelectedSizes((prev) => ({ ...prev, [productId]: size }));
  };

  const handleAddToCart = (product: Product, explicitSize?: string) => {
    const size = explicitSize || getChosenSize(product);
    const key = `${product.id}__${size}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { key, product, size, quantity: 1 }];
    });

    setJustAddedId(product.id);
    setTimeout(() => setJustAddedId(null), 1100);
    setQuickViewProduct(null);
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const totalItemsCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0),
    [cart]
  );

  const transferTotal = Math.round(subtotal * (1 - TRANSFER_DISCOUNT));
  const missingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeShippingProgress = Math.min(
    100,
    Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  const buildWhatsAppCheckoutUrl = () => {
    const lines = cart.map(
      (item) =>
        `• [${item.product.code}] ${item.product.name} — Talle ${item.size} (x${
          item.quantity
        }) = ${formatARS(item.product.price * item.quantity)}`
    );
    const message = [
      'Hola Frankness World! Quiero confirmar este pedido:',
      '',
      ...lines,
      '',
      `Total lista (hasta 6 cuotas s/int): ${formatARS(subtotal)}`,
      `Total Transferencia (10% OFF): ${formatARS(transferTotal)}`,
    ].join('\n');

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  const categories: Category[] = ['Todos', 'Abrigos', 'Pantalones', 'Remeras', 'Accesorios'];
  const currentHeroSlide = HERO_SLIDES[activeSlide];
  const currentHeroProduct = PRODUCTS[currentHeroSlide.productIndex];

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F3EF] text-[#111111] overflow-x-hidden">
      {/* Cinta Superior Cinética */}
      <div className="bg-[#111111] text-[#F4F3EF] border-b border-white/10 py-2 overflow-hidden">
        <div className="animate-marquee flex items-center gap-10 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.18em]">
          {[0, 1].map((loopIdx) => (
            <div key={loopIdx} className="flex items-center gap-10 shrink-0">
              <span>ENVÍO GRATIS SUPERANDO {formatARS(FREE_SHIPPING_THRESHOLD)}</span>
              <span className="text-[#002EE6] font-bold">✦</span>
              <span>6 CUOTAS SIN INTERÉS EN TODA LA TIENDA</span>
              <span className="text-[#002EE6] font-bold">✦</span>
              <span>10% OFF ABONANDO CON TRANSFERENCIA</span>
              <span className="text-[#002EE6] font-bold">✦</span>
              <span>SHOWROOM BUENOS AIRES (CON CITA PREVIA)</span>
              <span className="text-[#002EE6] font-bold">✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* Header Arquitectónico */}
      <header className="sticky top-0 z-30 bg-[#F4F3EF]/85 backdrop-blur-md border-b border-[#111111]/15">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-5 md:px-10 h-16 sm:h-20 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <a href="#" aria-label="Inicio Frankness">
              <FranknessLogo />
            </a>
            <span className="hidden lg:inline-block font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-neutral-500 border-l border-[#111111]/15 pl-4">
              EST. BUENOS AIRES — VOL. 06
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em]">
            <a
              href="#catalogo"
              className="relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#002EE6] hover:after:w-full after:transition-all after:duration-300"
            >
              [01] Colección
            </a>
            <a
              href="#icons-drop"
              className="relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#002EE6] hover:after:w-full after:transition-all after:duration-300"
            >
              [02] Serie ICONS
            </a>
            <a
              href="#showroom"
              className="relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#002EE6] hover:after:w-full after:transition-all after:duration-300"
            >
              [03] Showroom
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
                setTimeout(() => searchInputRef.current?.focus(), 350);
              }}
              aria-label="Ir al buscador"
              className="p-2.5 border border-[#111111]/20 hover:border-[#002EE6] hover:text-[#002EE6] transition cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="group flex items-center gap-2.5 sm:gap-3 bg-[#111111] text-[#F4F3EF] hover:bg-[#002EE6] px-3.5 sm:px-4 py-2.5 text-xs font-[family-name:var(--font-mono)] uppercase tracking-wider transition-colors duration-300 cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5" />
              <span className="hidden xs:inline sm:inline">Bolsa</span>
              <span className="bg-[#F4F3EF] text-[#111111] px-1.5 py-0.5 text-[10px] font-bold">
                {totalItemsCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* HERO EDITORIAL CON ENTRADA ENMASCARADA + LOOKBOOK SLIDER */}
      <section className="border-b border-[#111111]/15 relative">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-6 sm:p-10 md:p-16 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#111111]/15 relative">
            <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.18em] text-neutral-500">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#002EE6] animate-pulse" />
                ARCHIVE / DROP 2026
              </span>
              <span>34°36&apos;S 58°22&apos;W</span>
            </div>

            <div className="my-10 sm:my-12 md:my-20 space-y-6">
              <h1 className="font-[family-name:var(--font-syne)] text-5xl sm:text-7xl xl:text-[84px] font-extrabold uppercase leading-[0.92] tracking-tight">
                <span className="block overflow-hidden pb-1">
                  <span
                    className={`block transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      heroLoaded ? 'translate-y-0' : 'translate-y-full'
                    }`}
                  >
                    Siluetas
                  </span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <span
                    style={{ transitionDelay: '140ms' }}
                    className={`block italic font-semibold text-[#002EE6] transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      heroLoaded ? 'translate-y-0' : 'translate-y-full'
                    }`}
                  >
                    Honestas.
                  </span>
                </span>
              </h1>

              <p
                style={{ transitionDelay: '280ms' }}
                className={`text-sm sm:text-base text-neutral-700 max-w-md leading-relaxed transition-all duration-1000 ${
                  heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
              >
                Streetwear minimalista construido sobre textiles de alto gramaje, moldería
                relajada y detalles atemporales. Diseñado en Buenos Aires.
              </p>
            </div>

            <div
              style={{ transitionDelay: '380ms' }}
              className={`flex flex-wrap items-center justify-between gap-6 transition-all duration-1000 ${
                heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#catalogo"
                  className="group inline-flex items-center gap-3 bg-[#111111] text-[#F4F3EF] hover:bg-[#002EE6] px-6 sm:px-7 py-4 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.16em] transition-colors duration-300"
                >
                  Explorar Catálogo
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href="#icons-drop"
                  className="inline-flex items-center gap-2 border border-[#111111] hover:bg-[#111111] hover:text-[#F4F3EF] px-5 sm:px-6 py-4 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.16em] transition"
                >
                  Cápsula ICONS
                </a>
              </div>

              <div className="hidden sm:flex items-center justify-center relative w-20 h-20">
                <svg
                  viewBox="0 0 100 100"
                  className="w-full h-full animate-spin-slow text-[#111111]"
                >
                  <defs>
                    <path
                      id="circleStamp"
                      d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                    />
                  </defs>
                  <text className="text-[9.5px] font-[family-name:var(--font-mono)] uppercase tracking-[0.18em] fill-current">
                    <textPath href="#circleStamp">
                      FRANKNESS WORLD • BUENOS AIRES •
                    </textPath>
                  </text>
                </svg>
                <span className="absolute font-[family-name:var(--font-syne)] font-black text-sm text-[#002EE6]">
                  F
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[450px] sm:min-h-[480px] lg:min-h-[680px] bg-[#E5E3DC] overflow-hidden group">
            <div className="absolute top-4 left-4 right-4 z-20 flex gap-1.5">
              {HERO_SLIDES.map((_, idx) => {
                const widthPct =
                  idx < activeSlide
                    ? 100
                    : idx === activeSlide
                    ? Math.min(100, (slideProgress / 5000) * 100)
                    : 0;
                return (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Ver look ${idx + 1}`}
                    onClick={() => {
                      setActiveSlide(idx);
                      setSlideProgress(0);
                    }}
                    className="h-1 flex-1 bg-white/30 overflow-hidden cursor-pointer"
                  >
                    <div
                      className="h-full bg-white transition-all duration-75"
                      style={{ width: `${widthPct}%` }}
                    />
                  </button>
                );
              })}
            </div>

            {HERO_SLIDES.map((slide, idx) => (
              <div
                key={slide.tag}
                style={{
                  transform: `translateY(${Math.min(scrollY * 0.08, 45)}px) scale(${
                    idx === activeSlide ? 1.03 : 1.08
                  })`,
                }}
                className={`absolute inset-0 transition-all duration-1000 ease-out ${
                  idx === activeSlide ? 'opacity-100 z-0' : 'opacity-0 -z-10'
                }`}
              >
                <img
                  src={slide.image}
                  alt={slide.tag}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20 pointer-events-none" />

            <div className="absolute top-9 right-4 z-20 flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleManualSlide(-1)}
                aria-label="Anterior look"
                className="w-8 h-8 bg-black/40 hover:bg-[#002EE6] text-white backdrop-blur-xs flex items-center justify-center transition cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleManualSlide(1)}
                aria-label="Siguiente look"
                className="w-8 h-8 bg-black/40 hover:bg-[#002EE6] text-white backdrop-blur-xs flex items-center justify-center transition cursor-pointer"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => openProductQuickView(currentHeroProduct, false)}
              className="animate-float absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6 sm:right-auto sm:w-80 z-20 bg-[#F4F3EF]/95 backdrop-blur-md border border-[#111111]/20 p-4 text-left flex items-center justify-between gap-4 hover:bg-white transition cursor-pointer"
            >
              <div>
                <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-[#002EE6] font-semibold">
                  {currentHeroSlide.tag}
                </span>
                <p className="text-xs font-bold uppercase tracking-wide mt-0.5">
                  {currentHeroProduct.name}
                </p>
                <p className="font-[family-name:var(--font-mono)] text-xs text-neutral-700 font-semibold mt-1">
                  {formatARS(Math.round(currentHeroProduct.price * 0.9))} Transf.
                </p>
              </div>
              <span className="w-9 h-9 bg-[#111111] group-hover:bg-[#002EE6] text-white flex items-center justify-center shrink-0 transition-colors">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* CATEGORÍAS EN GRILLA DE 4 COLUMNAS */}
      <section className="border-b border-[#111111]/15">
        <div className="max-w-[1440px] mx-auto grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-[#111111]/15">
          {(
            [
              { num: '01', title: 'Abrigos', desc: 'Camperas Shell & Crewnecks 460g' },
              { num: '02', title: 'Pantalones', desc: 'Wide Leg & Relaxed Sastreros' },
              { num: '03', title: 'Remeras', desc: 'Serie ICONS, Boxy & Cropped' },
              { num: '04', title: 'Accesorios', desc: 'Gorras 6-Panel & Essentials' },
            ] as const
          ).map((cat) => (
            <button
              key={cat.title}
              type="button"
              onClick={() => {
                setSelectedCategory(cat.title);
                document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group p-5 sm:p-6 md:p-8 text-left hover:bg-[#111111] hover:text-[#F4F3EF] transition-colors duration-300 cursor-pointer"
            >
              <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-xs text-neutral-400 group-hover:text-[#002EE6]">
                <span>/{cat.num}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
              <h2 className="font-[family-name:var(--font-syne)] text-lg sm:text-xl md:text-2xl font-bold uppercase mt-5 sm:mt-6">
                {cat.title}
              </h2>
              <p className="text-[11px] sm:text-xs text-neutral-500 group-hover:text-neutral-300 mt-1">
                {cat.desc}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* CATÁLOGO PRINCIPAL CON BUSCADOR, ORDENAMIENTO Y GUÍA DE TALLES */}
      <main id="catalogo" className="max-w-[1440px] mx-auto w-full px-4 sm:px-5 md:px-10 py-14 md:py-24">
        <Reveal>
          <div className="space-y-6 pb-8 border-b border-[#111111]/15">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.2em] text-neutral-500">
                  E-COMMERCE / {filteredProducts.length}{' '}
                  {filteredProducts.length === 1 ? 'PRENDA' : 'PRENDAS'}
                </span>
                <h2 className="font-[family-name:var(--font-syne)] text-3xl md:text-5xl font-extrabold uppercase tracking-tight mt-2">
                  {selectedCategory === 'Todos' ? 'Colección Completa' : selectedCategory}
                </h2>
              </div>

              {/* Buscador + Orden + Switcher de Vista */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full lg:w-auto">
                {/* Input Buscador */}
                <div className="relative flex-1 sm:w-72">
                  <Search className="w-3.5 h-3.5 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar prenda, categoría, ICON o GSM..."
                    aria-label="Buscar prendas en el catálogo"
                    className="w-full h-10 pl-9 pr-8 bg-white/80 border border-[#111111]/20 focus:border-[#002EE6] focus:bg-white focus:outline-none font-[family-name:var(--font-mono)] text-xs placeholder:text-neutral-400 transition"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        searchInputRef.current?.focus();
                      }}
                      aria-label="Limpiar búsqueda"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-[#002EE6] transition-colors cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Ordenamiento */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  aria-label="Ordenar prendas"
                  className="h-10 px-3 bg-white/80 border border-[#111111]/20 focus:border-[#002EE6] focus:outline-none font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider cursor-pointer"
                >
                  <option value="featured">Orden: Destacados</option>
                  <option value="price-asc">Precio: Menor a Mayor</option>
                  <option value="price-desc">Precio: Mayor a Menor</option>
                </select>

                {/* Switcher Grilla vs Editorial */}
                <div className="hidden sm:flex items-center border border-[#111111]/20 p-0.5 bg-white/50 h-10">
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    title="Vista Grilla"
                    className={`px-2.5 h-full transition cursor-pointer ${
                      viewMode === 'grid'
                        ? 'bg-[#111111] text-white'
                        : 'text-neutral-500 hover:text-black'
                    }`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('editorial')}
                    title="Vista Editorial"
                    className={`px-2.5 h-full transition cursor-pointer ${
                      viewMode === 'editorial'
                        ? 'bg-[#111111] text-white'
                        : 'text-neutral-500 hover:text-black'
                    }`}
                  >
                    <Columns2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Píldoras de Categorías + Acceso directo a Guía de Talles */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-2 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider border transition cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-[#111111] text-[#F4F3EF] border-[#111111]'
                        : 'bg-transparent text-neutral-700 border-[#111111]/20 hover:border-[#002EE6]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => openSizeGuide()}
                className="inline-flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-neutral-600 hover:text-[#002EE6] transition cursor-pointer"
              >
                <Ruler className="w-3.5 h-3.5" /> Guía de talles (cm)
              </button>
            </div>
          </div>
        </Reveal>

        {/* Estado vacío si la búsqueda no arroja resultados */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 py-20 px-6 text-center space-y-4 border border-[#111111]/15 bg-white/40">
            <span className="inline-block font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.2em] text-[#002EE6]">
              RESULTADOS / 00
            </span>
            <p className="font-[family-name:var(--font-syne)] text-2xl sm:text-3xl font-bold uppercase">
              No encontramos prendas para esa búsqueda
            </p>
            <p className="text-xs text-neutral-600 font-[family-name:var(--font-mono)] max-w-md mx-auto">
              {searchQuery.trim()
                ? `Sin coincidencias para "${searchQuery.trim()}"${
                    selectedCategory !== 'Todos' ? ` en ${selectedCategory}` : ''
                  }. Probá con otro término (ej. ICON, Ripstop, 460 GSM) o restablecé los filtros.`
                : 'No hay prendas disponibles para la combinación actual de filtros.'}
            </p>
            <button
              type="button"
              onClick={resetCatalogFilters}
              className="inline-flex items-center gap-2 bg-[#111111] hover:bg-[#002EE6] text-[#F4F3EF] px-5 py-3 font-[family-name:var(--font-mono)] text-xs uppercase tracking-widest transition-colors cursor-pointer"
            >
              Restablecer filtros
            </button>
          </div>
        ) : (
          <div
            className={`mt-10 grid gap-x-6 gap-y-12 sm:gap-y-14 ${
              viewMode === 'grid'
                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {filteredProducts.map((product, index) => {
              const chosenSize = getChosenSize(product);
              const transferPrice = Math.round(product.price * (1 - TRANSFER_DISCOUNT));
              const installmentPrice = Math.round(product.price / INSTALLMENTS);
              const isAdded = justAddedId === product.id;
              const isFeaturedEditorial = viewMode === 'editorial' && index % 4 === 0;

              return (
                <Reveal
                  key={product.id}
                  delay={(index % 4) * 75}
                  className={isFeaturedEditorial ? 'md:col-span-2' : ''}
                >
                  <article className="group flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-neutral-500 mb-2">
                        <span>{product.code}</span>
                        <span>{product.fitSpec}</span>
                      </div>

                      <div
                        onClick={() => openProductQuickView(product, false)}
                        className={`relative bg-[#E8E6DF] overflow-hidden border border-[#111111]/10 cursor-pointer ${
                          isFeaturedEditorial ? 'aspect-[16/11]' : 'aspect-[3/4]'
                        }`}
                      >
                        <img
                          src={product.imagePrimary}
                          alt={product.name}
                          className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:opacity-0 group-hover:scale-105"
                        />
                        <img
                          src={product.imageSecondary}
                          alt={`${product.name} detalle`}
                          className="absolute inset-0 w-full h-full object-cover opacity-0 scale-105 transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-100"
                        />

                        {product.badge && (
                          <span className="absolute top-3 left-3 bg-[#111111] text-[#F4F3EF] font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1">
                            {product.badge}
                          </span>
                        )}

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            openProductQuickView(product, false);
                          }}
                          className="absolute bottom-3 right-3 bg-[#F4F3EF]/95 hover:bg-[#002EE6] hover:text-white text-[#111111] p-2.5 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 border border-[#111111]/15"
                          title="Ver ficha técnica"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="mt-4 space-y-1">
                        <h3
                          onClick={() => openProductQuickView(product, false)}
                          className="text-sm font-bold uppercase tracking-wide group-hover:text-[#002EE6] transition-colors cursor-pointer"
                        >
                          {product.name}
                        </h3>

                        <div className="flex items-baseline gap-2.5 pt-0.5">
                          {product.originalPrice && (
                            <span className="font-[family-name:var(--font-mono)] text-xs text-neutral-400 line-through">
                              {formatARS(product.originalPrice)}
                            </span>
                          )}
                          <span className="font-[family-name:var(--font-mono)] text-base font-bold">
                            {formatARS(product.price)}
                          </span>
                        </div>

                        <p className="font-[family-name:var(--font-mono)] text-xs text-[#002EE6] font-semibold">
                          {formatARS(transferPrice)} con Transferencia (10% OFF)
                        </p>
                        <p className="text-[11px] text-neutral-500">
                          {INSTALLMENTS} cuotas sin interés de {formatARS(installmentPrice)}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#111111]/10 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-1">
                          {product.sizes.map((size) => (
                            <button
                              key={size}
                              type="button"
                              onClick={() => handleSelectSize(product.id, size)}
                              className={`min-w-[34px] h-8 sm:h-7 px-2 font-[family-name:var(--font-mono)] text-[11px] border transition cursor-pointer ${
                                chosenSize === size
                                  ? 'bg-[#111111] text-[#F4F3EF] border-[#111111]'
                                  : 'bg-transparent text-neutral-600 border-[#111111]/20 hover:border-[#002EE6]'
                              }`}
                            >
                              {size}
                            </button>
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={() => openSizeGuide(product)}
                          className="inline-flex items-center gap-1 font-[family-name:var(--font-mono)] text-[10px] uppercase underline text-neutral-500 hover:text-[#002EE6] cursor-pointer"
                        >
                          <Ruler className="w-3 h-3" /> Talles
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAddToCart(product)}
                        className={`w-full py-3.5 sm:py-3 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                          isAdded
                            ? 'bg-[#002EE6] text-white'
                            : 'bg-[#111111] hover:bg-[#002EE6] text-[#F4F3EF]'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" /> Agregado a la bolsa
                          </>
                        ) : (
                          'Agregar al carrito'
                        )}
                      </button>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </main>

      {/* SEPARADOR CINÉTICO DOBLE */}
      <div className="border-y border-[#111111]/15 bg-white/60 py-6 overflow-hidden select-none space-y-2">
        <div className="animate-marquee-slow flex items-center gap-8 font-[family-name:var(--font-syne)] text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#111111]">
          {[0, 1].map((idx) => (
            <div key={idx} className="flex items-center gap-8 shrink-0">
              <span>FRANKNESS WORLD</span>
              <span className="text-[#002EE6]">—</span>
              <span>HEAVYWEIGHT COTTON</span>
              <span className="text-[#002EE6]">—</span>
              <span>RELAXED SILHOUETTES</span>
              <span className="text-[#002EE6]">—</span>
              <span>BUENOS AIRES ARCHIVE</span>
              <span className="text-[#002EE6]">—</span>
            </div>
          ))}
        </div>

        <div className="animate-marquee-reverse flex items-center gap-8 font-[family-name:var(--font-mono)] text-xs sm:text-sm uppercase tracking-[0.22em] text-neutral-500">
          {[0, 1].map((idx) => (
            <div key={idx} className="flex items-center gap-8 shrink-0">
              <span>DROP 06 DISPONIBLE ONLINE</span>
              <span className="text-[#002EE6]">✦</span>
              <span>SHOWROOM CON CITA PREVIA</span>
              <span className="text-[#002EE6]">✦</span>
              <span>20% OFF EN COMBOS SELECCIONADOS</span>
              <span className="text-[#002EE6]">✦</span>
              <span>ENVÍOS A TODO EL PAÍS</span>
              <span className="text-[#002EE6]">✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* SECCIÓN CÁPSULA ESPECIAL: SERIE ICONS */}
      <section
        id="icons-drop"
        className="bg-[#111111] text-[#F4F3EF] border-b border-white/10 py-20 px-4 sm:px-5 md:px-10"
      >
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[#4D73FF]">
              <Sparkles className="w-3.5 h-3.5" /> Cápsula Limitada • Frankness Archive
            </span>
            <h2 className="font-[family-name:var(--font-syne)] text-4xl sm:text-6xl font-extrabold uppercase leading-[0.95]">
              Serie ICONS <br />
              <span className="text-neutral-500">Sade • Bowie • Ali</span>
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 max-w-lg leading-relaxed">
              Gráfica de archivo estampada sobre nuestro jersey pesado de 260 GSM. Combiná 2
              remeras de la serie ICON y accedé automáticamente a un 20% OFF + envío sin cargo.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => handleAddToCart(PRODUCTS[3], 'L')}
                className="bg-[#F4F3EF] text-[#111111] hover:bg-[#002EE6] hover:text-white px-6 py-3.5 font-[family-name:var(--font-mono)] text-xs font-bold uppercase tracking-[0.15em] transition-colors duration-300 cursor-pointer"
              >
                Agregar Remera ICON Sade — {formatARS(PRODUCTS[3].price)}
              </button>
            </div>
          </Reveal>

          <Reveal delay={150} className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="aspect-[3/4] overflow-hidden border border-white/15">
              <img
                src="https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=85"
                alt="ICON Tee"
                className="w-full h-full object-cover hover:scale-105 transition duration-700"
              />
            </div>
            <div className="aspect-[3/4] overflow-hidden border border-white/15 translate-y-6">
              <img
                src="https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=800&q=85"
                alt="ICON Fit"
                className="w-full h-full object-cover hover:scale-105 transition duration-700"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* SHOWROOM CON CITA PREVIA */}
      <section id="showroom" className="max-w-[1440px] mx-auto w-full px-4 sm:px-5 md:px-10 py-16 md:py-20">
        <Reveal>
          <div className="border border-[#111111]/20 bg-white/60 p-7 sm:p-8 md:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.18em] text-[#002EE6] font-semibold">
                <MapPin className="w-3.5 h-3.5" /> Espacio Físico • Buenos Aires
              </span>
              <h2 className="font-[family-name:var(--font-syne)] text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase">
                Showroom (Con Cita Previa)
              </h2>
              <p className="text-sm text-neutral-700 leading-relaxed">
                Reservá tu horario privado para probarte los últimos drops, chequear los calces
                oversized y retirar pedidos sin costo de envío.
              </p>
            </div>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                'Hola Frankness! Quisiera coordinar una cita para visitar el Showroom.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-[#111111] text-[#F4F3EF] hover:bg-[#002EE6] px-8 py-4 font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.16em] transition-colors duration-300 shrink-0"
            >
              Coordinar Cita <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </Reveal>
      </section>

      {/* FOOTER CON CRÉDITO DE DESARROLLO */}
      <footer className="bg-[#111111] text-neutral-400 border-t border-white/10 py-12 px-4 sm:px-5 md:px-10 mt-auto">
        <div className="max-w-[1440px] mx-auto space-y-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 font-[family-name:var(--font-mono)] text-xs">
            <div className="flex items-center gap-4">
              <FranknessLogo inverted />
              <span className="text-neutral-500">© 2026</span>
            </div>
            <div className="flex flex-wrap items-center justify-center md:justify-end gap-4 sm:gap-6">
              <button
                type="button"
                onClick={() => openSizeGuide()}
                className="inline-flex items-center gap-1.5 text-[#F4F3EF] hover:text-[#4D73FF] underline underline-offset-4 decoration-white/30 hover:decoration-[#4D73FF] uppercase tracking-wider transition-colors cursor-pointer"
              >
                <Ruler className="w-3.5 h-3.5" />
                Guía de talles (cm)
              </button>
              <span className="text-center md:text-right">
                ENVÍOS A TODO EL PAÍS • 6 CUOTAS SIN INTERÉS • 10% OFF TRANSFERENCIA
              </span>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 font-[family-name:var(--font-mono)] text-[11px] text-neutral-500">
            <span>TODOS LOS DERECHOS RESERVADOS — FRANKNESS WORLD</span>
            <a
              href={DEV_PORTFOLIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F4F3EF] transition-colors"
            >
              Diseño &amp; Desarrollo web por <strong className="text-neutral-300">Ignacio Campos</strong>
            </a>
          </div>
        </div>
      </footer>

      {/* MODAL DE FICHA TÉCNICA + GUÍA DE TALLES EN CM */}
      <div
        onClick={() => setQuickViewProduct(null)}
        className={`fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 transition-opacity duration-300 ${
          quickViewProduct ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {quickViewProduct && (
          <div
            onClick={(e) => e.stopPropagation()}
            className={`bg-[#F4F3EF] text-[#111111] border border-[#111111] max-w-3xl w-full max-h-[92vh] overflow-y-auto grid grid-cols-1 md:grid-cols-2 shadow-2xl transition-all duration-300 ${
              quickViewProduct ? 'scale-100 translate-y-0' : 'scale-95 translate-y-4'
            }`}
          >
            <div className="aspect-[4/4] md:aspect-auto bg-[#E5E3DC] relative">
              <img
                src={quickViewProduct.imagePrimary}
                alt={quickViewProduct.name}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 bg-[#111111] text-white font-[family-name:var(--font-mono)] text-[10px] px-2.5 py-1">
                {quickViewProduct.code}
              </span>
            </div>

            <div className="p-5 sm:p-6 md:p-8 flex flex-col justify-between space-y-5">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-neutral-500">
                      {quickViewProduct.category}
                    </span>
                    <h3 className="font-[family-name:var(--font-syne)] text-xl sm:text-2xl font-extrabold uppercase mt-1">
                      {quickViewProduct.name}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setQuickViewProduct(null)}
                    className="p-1.5 border border-[#111111]/20 hover:bg-[#111111] hover:text-white transition cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-3 pb-3 border-b border-[#111111]/15">
                  <p className="font-[family-name:var(--font-mono)] text-xl font-bold">
                    {formatARS(quickViewProduct.price)}
                  </p>
                  <p className="font-[family-name:var(--font-mono)] text-xs text-[#002EE6] font-semibold mt-0.5">
                    {formatARS(Math.round(quickViewProduct.price * 0.9))} con Transferencia
                  </p>
                </div>

                <p className="text-xs text-neutral-700 leading-relaxed mt-3">
                  {quickViewProduct.description}
                </p>

                <div className="mt-3 bg-white/70 border border-[#111111]/10 p-3 space-y-1 font-[family-name:var(--font-mono)] text-[11px]">
                  <p>
                    <strong>TEXTIL:</strong> {quickViewProduct.fabricSpec}
                  </p>
                  <p>
                    <strong>CALCE:</strong> {quickViewProduct.fitSpec}
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {quickViewProduct.sizes.map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => handleSelectSize(quickViewProduct.id, size)}
                        className={`min-w-[38px] h-9 px-2.5 font-[family-name:var(--font-mono)] text-xs border transition cursor-pointer ${
                          getChosenSize(quickViewProduct) === size
                            ? 'bg-[#111111] text-white border-[#111111]'
                            : 'bg-white text-neutral-700 border-[#111111]/20 hover:border-[#002EE6]'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => openSizeGuide(quickViewProduct)}
                    className="inline-flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-neutral-600 hover:text-[#002EE6] underline underline-offset-4 decoration-[#111111]/30 hover:decoration-[#002EE6] transition-colors shrink-0 cursor-pointer"
                  >
                    <Ruler className="w-3.5 h-3.5" />
                    Guía de talles (cm)
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => handleAddToCart(quickViewProduct)}
                  className="w-full bg-[#111111] hover:bg-[#002EE6] text-[#F4F3EF] py-3.5 font-[family-name:var(--font-mono)] text-xs font-bold uppercase tracking-[0.15em] transition-colors duration-300 cursor-pointer"
                >
                  Agregar Talle {getChosenSize(quickViewProduct)} al Carrito
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* MODAL / DRAWER GUÍA DE TALLES EN CM (FICHA INDUSTRIAL) */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="size-guide-title"
        onClick={() => setIsSizeGuideOpen(false)}
        className={`fixed inset-0 z-[60] bg-black/65 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 transition-opacity duration-300 ${
          isSizeGuideOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className={`bg-[#F4F3EF] text-[#111111] border-t sm:border border-[#111111] w-full sm:max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl transition-all duration-300 ${
            isSizeGuideOpen ? 'translate-y-0 sm:scale-100' : 'translate-y-6 sm:translate-y-4 sm:scale-95'
          }`}
        >
          {/* Barra superior técnica */}
          <div className="px-5 py-4 sm:px-6 border-b border-[#111111]/15 bg-white/60 flex items-start justify-between gap-4 sticky top-0 z-10 backdrop-blur-md">
            <div>
              <span className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.18em] text-[#002EE6] font-semibold">
                <span className="w-1.5 h-1.5 bg-[#002EE6]" />
                SPEC_SHEET // 06 — TOLERANCIA +/- 1 CM
              </span>
              <h3
                id="size-guide-title"
                className="font-[family-name:var(--font-syne)] text-xl sm:text-2xl font-extrabold uppercase tracking-tight mt-1"
              >
                Guía de talles (cm)
              </h3>
              <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-neutral-500 mt-0.5">
                Moldería Boxy / Oversized Fit • XS a XL
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsSizeGuideOpen(false)}
              aria-label="Cerrar guía de talles"
              className="p-2 border border-[#111111]/20 hover:bg-[#111111] hover:text-[#F4F3EF] transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-5 sm:p-6 space-y-5">
            {/* Tabla industrial Boxy / Oversized Fit (XS a XL) */}
            <div className="border border-[#111111]/20 bg-white overflow-x-auto">
              <table className="w-full min-w-[420px] text-left font-[family-name:var(--font-mono)] text-xs">
                <thead>
                  <tr className="bg-[#111111] text-[#F4F3EF] text-[10px] uppercase tracking-[0.14em]">
                    <th className="py-3 px-3.5 border-r border-white/15">Talle</th>
                    <th className="py-3 px-3.5 border-r border-white/15">Ancho de pecho</th>
                    <th className="py-3 px-3.5 border-r border-white/15">Largo total</th>
                    <th className="py-3 px-3.5">Largo de manga</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#111111]/15 tabular-nums">
                  {BOXY_SIZE_GUIDE.map((row) => {
                    const isActiveSize =
                      sizeGuideProduct &&
                      sizeGuideProduct.category !== 'Pantalones' &&
                      sizeGuideProduct.category !== 'Accesorios' &&
                      getChosenSize(sizeGuideProduct) === row.size;

                    return (
                      <tr
                        key={row.size}
                        className={`transition-colors ${
                          isActiveSize
                            ? 'bg-[#002EE6]/10 text-[#002EE6] font-bold'
                            : 'hover:bg-[#F4F3EF]/70'
                        }`}
                      >
                        <td className="py-3 px-3.5 border-r border-[#111111]/15 font-bold">
                          {row.size}
                        </td>
                        <td className="py-3 px-3.5 border-r border-[#111111]/15">{row.chest}</td>
                        <td className="py-3 px-3.5 border-r border-[#111111]/15">{row.length}</td>
                        <td className="py-3 px-3.5">{row.sleeve}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Nota de referencia de calce */}
            <div className="border border-[#111111]/15 border-l-2 border-l-[#002EE6] bg-white/80 p-4 space-y-2.5">
              <p className="text-xs sm:text-sm font-medium text-[#111111] leading-relaxed">
                <strong className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[#002EE6] mr-1.5">
                  Referencia de calce:
                </strong>
                Corte boxy relajado: si preferís un calce más al cuerpo, elegí un talle menos.
              </p>
              <div className="pt-2 border-t border-[#111111]/10 grid grid-cols-1 sm:grid-cols-3 gap-2 font-[family-name:var(--font-mono)] text-[10px] text-neutral-600 uppercase tracking-wide">
                <span>01 / Pecho: axila a axila</span>
                <span>02 / Largo: cuello a ruedo</span>
                <span>03 / Manga: hombro a puño</span>
              </div>
            </div>

            {/* Ficha específica si se abrió desde pantalones o accesorios */}
            {sizeGuideProduct &&
              (sizeGuideProduct.category === 'Pantalones' ||
                sizeGuideProduct.category === 'Accesorios') && (
                <div className="space-y-2 pt-1">
                  <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-neutral-500">
                    <span>
                      Ficha específica // {sizeGuideProduct.code} — {sizeGuideProduct.name}
                    </span>
                  </div>
                  <div className="border border-[#111111]/20 bg-white overflow-x-auto">
                    <table className="w-full text-left font-[family-name:var(--font-mono)] text-xs">
                      <thead>
                        <tr className="bg-[#EAE8E1] text-[#111111] text-[10px] uppercase tracking-wider border-b border-[#111111]/15">
                          <th className="py-2.5 px-3 border-r border-[#111111]/15">Talle</th>
                          <th className="py-2.5 px-3 border-r border-[#111111]/15">
                            {sizeGuideProduct.sizeChartHeaders[0]}
                          </th>
                          <th className="py-2.5 px-3 border-r border-[#111111]/15">
                            {sizeGuideProduct.sizeChartHeaders[1]}
                          </th>
                          {sizeGuideProduct.sizeChartHeaders[2] && (
                            <th className="py-2.5 px-3">
                              {sizeGuideProduct.sizeChartHeaders[2]}
                            </th>
                          )}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#111111]/10 tabular-nums">
                        {sizeGuideProduct.sizeChart.map((row) => (
                          <tr key={row.size}>
                            <td className="py-2.5 px-3 border-r border-[#111111]/10 font-bold">
                              {row.size}
                            </td>
                            <td className="py-2.5 px-3 border-r border-[#111111]/10">
                              {row.colA}
                            </td>
                            <td className="py-2.5 px-3 border-r border-[#111111]/10">
                              {row.colB}
                            </td>
                            {sizeGuideProduct.sizeChartHeaders[2] && (
                              <td className="py-2.5 px-3">{row.colC}</td>
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

            <div className="flex items-center justify-between pt-2 border-t border-[#111111]/15">
              <span className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-neutral-500">
                Prenda medida apoyada en plano
              </span>
              <button
                type="button"
                onClick={() => setIsSizeGuideOpen(false)}
                className="bg-[#111111] hover:bg-[#002EE6] text-[#F4F3EF] px-5 py-2.5 font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* CARRITO LATERAL */}
      <div
        onClick={() => setIsCartOpen(false)}
        className={`fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs transition-opacity duration-300 ${
          isCartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className={`w-full max-w-md bg-[#F4F3EF] text-[#111111] border-l border-[#111111] h-full flex flex-col justify-between shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isCartOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="p-5 border-b border-[#111111]/15 flex items-center justify-between">
            <span className="font-[family-name:var(--font-mono)] text-xs font-bold uppercase tracking-[0.16em]">
              Tu Bolsa ({totalItemsCount})
            </span>
            <button
              type="button"
              onClick={() => setIsCartOpen(false)}
              className="p-1.5 hover:bg-[#111111] hover:text-white transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-white/70 px-5 py-3 border-b border-[#111111]/15 space-y-1.5">
            <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-[11px]">
              <Truck className="w-3.5 h-3.5 shrink-0 text-[#002EE6]" />
              {missingForFreeShipping === 0 ? (
                <span className="text-[#002EE6] font-bold">ENVÍO GRATIS DESBLOQUEADO</span>
              ) : (
                <span>
                  Sumá <strong>{formatARS(missingForFreeShipping)}</strong> para ENVÍO GRATIS
                </span>
              )}
            </div>
            <div className="w-full h-1 bg-neutral-300">
              <div
                className="h-full bg-[#002EE6] transition-all duration-500"
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-neutral-500 space-y-2">
                <p className="font-[family-name:var(--font-syne)] text-lg font-bold uppercase text-[#111111]">
                  Bolsa vacía
                </p>
                <p className="text-xs">Seleccioná un talle en el catálogo para comenzar.</p>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.key}
                  className="flex gap-3.5 border-b border-[#111111]/10 pb-4"
                >
                  <img
                    src={item.product.imagePrimary}
                    alt={item.product.name}
                    className="w-16 h-20 object-cover border border-[#111111]/15 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold uppercase truncate">{item.product.name}</p>
                    <p className="font-[family-name:var(--font-mono)] text-[11px] text-neutral-500 mt-0.5">
                      {item.product.code} • TALLE {item.size}
                    </p>
                    <p className="font-[family-name:var(--font-mono)] text-xs font-bold mt-1">
                      {formatARS(item.product.price * item.quantity)}
                    </p>

                    <div className="flex items-center gap-2 mt-2">
                      <button
                        type="button"
                        onClick={() => handleUpdateQuantity(item.key, -1)}
                        className="w-6 h-6 border border-[#111111]/30 flex items-center justify-center hover:bg-[#111111] hover:text-white transition cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-[family-name:var(--font-mono)] text-xs w-5 text-center">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleUpdateQuantity(item.key, 1)}
                        className="w-6 h-6 border border-[#111111]/30 flex items-center justify-center hover:bg-[#111111] hover:text-white transition cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {cart.length > 0 && (
            <div className="p-5 border-t border-[#111111]/15 bg-white space-y-3">
              <div className="flex justify-between font-[family-name:var(--font-mono)] text-xs text-neutral-600">
                <span>Subtotal ({INSTALLMENTS} cuotas s/int)</span>
                <span className="font-bold text-[#111111]">{formatARS(subtotal)}</span>
              </div>
              <div className="flex justify-between font-[family-name:var(--font-mono)] text-sm font-bold text-[#002EE6]">
                <span>Transferencia (10% OFF)</span>
                <span>{formatARS(transferTotal)}</span>
              </div>

              <a
                href={buildWhatsAppCheckoutUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center bg-[#111111] hover:bg-[#002EE6] text-[#F4F3EF] py-3.5 font-[family-name:var(--font-mono)] text-xs font-bold uppercase tracking-[0.15em] transition-colors duration-300"
              >
                Finalizar Pedido por WhatsApp
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}