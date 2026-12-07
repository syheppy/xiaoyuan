import React, { useEffect, useMemo, useState } from 'react';
import {
  Armchair,
  ArrowLeft,
  BatteryCharging,
  Bike,
  BookOpen,
  Camera,
  CheckCircle2,
  Fan,
  Gift,
  GraduationCap,
  Handshake,
  Headphones,
  HeartHandshake,
  Leaf,
  MessageCircle,
  MoreHorizontal,
  Mouse,
  NotebookPen,
  Package,
  PencilRuler,
  PenTool,
  Usb,
  Zap,
} from 'lucide-react';
import { ProductItem } from '../data/marketplaceData';
import {
  CampusPinIcon,
  HeartFavoriteIcon,
  ShareArrowIcon,
  VerifiedShieldIcon,
} from './CampusIcons';

interface ItemDetailViewProps {
  product: ProductItem;
  onBack: () => void;
  onToggleFavorite: (productId: string) => void;
  onOpenChat: (product: ProductItem, startMeetup?: boolean) => void;
}

interface GallerySlide {
  src: string;
  label: string;
  imgClassName: string;
}

function getHighlightTheme(iconName: string): string {
  switch (iconName) {
    case 'location_on':
      return 'bg-[#FFF2EE] text-[#E0634B]';
    case 'verified':
    case 'bolt':
    case 'eco':
    case 'volunteer_activism':
      return 'bg-[#ECF8F3] text-[#0F8B6D]';
    case 'battery_charging_full':
    case 'headphones':
    case 'mouse':
    case 'usb':
    case 'menu_book':
    case 'edit_note':
      return 'bg-[#EFF6FF] text-[#2563EB]';
    case 'stylus_note':
    case 'redeem':
    case 'photo_camera':
    case 'school':
    case 'architecture':
    case 'inventory_2':
    case 'chair':
    case 'mode_fan':
    case 'pedal_bike':
      return 'bg-[#FFF7ED] text-[#D97706]';
    default:
      return 'bg-[#FFF2EE] text-[#E0634B]';
  }
}

function renderHighlightIcon(iconName: string) {
  const props = {
    className: 'w-[17px] h-[17px]',
    strokeWidth: 1.85,
    'aria-hidden': true as const,
  };
  switch (iconName) {
    case 'verified':
      return <VerifiedShieldIcon className="w-[17px] h-[17px]" />;
    case 'location_on':
      return <CampusPinIcon duotone className="w-[17px] h-[17px]" />;
    case 'architecture':
      return <PencilRuler {...props} />;
    case 'battery_charging_full':
      return <BatteryCharging {...props} />;
    case 'bolt':
      return <Zap {...props} />;
    case 'chair':
      return <Armchair {...props} />;
    case 'eco':
      return <Leaf {...props} />;
    case 'edit_note':
      return <NotebookPen {...props} />;
    case 'headphones':
      return <Headphones {...props} />;
    case 'inventory_2':
      return <Package {...props} />;
    case 'menu_book':
      return <BookOpen {...props} />;
    case 'mode_fan':
      return <Fan {...props} />;
    case 'mouse':
      return <Mouse {...props} />;
    case 'pedal_bike':
      return <Bike {...props} />;
    case 'photo_camera':
      return <Camera {...props} />;
    case 'redeem':
      return <Gift {...props} />;
    case 'school':
      return <GraduationCap {...props} />;
    case 'stylus_note':
      return <PenTool {...props} />;
    case 'usb':
      return <Usb {...props} />;
    case 'volunteer_activism':
      return <HeartHandshake {...props} />;
    default:
      return <CheckCircle2 {...props} />;
  }
}

export const ItemDetailView: React.FC<ItemDetailViewProps> = ({
  product,
  onBack,
  onToggleFavorite,
  onOpenChat,
}) => {
  const [shareToast, setShareToast] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    setSlideIndex(0);
  }, [product.id]);

  const displayTitle = product.title;
  const displayPrice = product.price;
  const isFreebie = displayPrice === 0;
  const hasOriginalPrice =
    typeof product.originalPrice === 'number' &&
    product.originalPrice > displayPrice;

  const slides = useMemo<GallerySlide[]>(() => {
    const rawUrls = [
      ...(product.galleryImages || []),
      product.image,
      product.detailImage || '',
    ].filter(Boolean);
    const uniqueUrls = Array.from(new Set(rawUrls));

    if (uniqueUrls.length >= 2) {
      return uniqueUrls.map((src, idx) => ({
        src,
        label: `实拍图 ${idx + 1}`,
        imgClassName: 'object-cover object-center scale-100',
      }));
    }

    const baseSrc = uniqueUrls[0] || product.image;
    return [
      {
        src: baseSrc,
        label: '正面全貌',
        imgClassName: 'object-cover object-center scale-100',
      },
      {
        src: baseSrc,
        label: '主体细节',
        imgClassName: 'object-cover object-[50%_38%] scale-[1.24]',
      },
      {
        src: baseSrc,
        label: '成色近看',
        imgClassName: 'object-cover object-[38%_66%] scale-[1.28]',
      },
    ];
  }, [product.detailImage, product.galleryImages, product.image]);

  const safeIndex = slideIndex % slides.length;
  const activeSlide = slides[safeIndex];

  const handleNextSlide = () => {
    setSlideIndex((prev) => (prev + 1) % slides.length);
  };

  const handleShare = () => {
    setShareToast(true);
    setTimeout(() => setShareToast(false), 2000);
  };

  return (
    <div className="bg-white text-[#181A1F] antialiased min-h-screen pb-32 w-full relative">
      {/* 1. 统一二级导航栏 (h-12 px-3 grid) */}
      <header className="sticky top-0 z-40 bg-white/92 backdrop-blur-md border-b border-black/[0.04] pt-safe">
        <div className="h-12 px-3 grid grid-cols-[40px_1fr_40px] items-center">
          <button
            type="button"
            aria-label="返回"
            onClick={onBack}
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#181A1F] hover:bg-[#FFF5F2] hover:text-[#E0634B] transition-colors active:scale-95 cursor-pointer"
          >
            <ArrowLeft className="w-[21px] h-[21px]" strokeWidth={1.85} />
          </button>
          <h1 className="text-[15.5px] font-semibold text-[#181A1F] tracking-tight text-center select-none">
            商品详情
          </h1>
          <button
            type="button"
            aria-label="更多操作"
            onClick={handleShare}
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#181A1F] hover:bg-[#FFF5F2] hover:text-[#E0634B] transition-colors active:scale-95 cursor-pointer"
          >
            <MoreHorizontal className="w-[21px] h-[21px]" strokeWidth={1.85} />
          </button>
        </div>
      </header>

      {/* 主体内容区 */}
      <main className="px-4 pt-3.5">
        {/* 2. 圆角实拍大图（主色指示点呼应品牌调性） */}
        <section aria-label="商品实拍展示">
          <div className="relative w-full aspect-[4/3] rounded-[20px] overflow-hidden bg-[#F7F6F4] shadow-[0_6px_22px_rgba(24,26,31,0.07)]">
            <button
              type="button"
              aria-label={`点击切换下一张实拍图，当前 ${safeIndex + 1} / ${slides.length}（${activeSlide.label}）`}
              onClick={handleNextSlide}
              className="w-full h-full block cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E0634B]"
            >
              <img
                className={`w-full h-full transition-transform duration-300 ease-out ${activeSlide.imgClassName}`}
                alt={`${displayTitle} · ${activeSlide.label}`}
                src={activeSlide.src}
                referrerPolicy="no-referrer"
              />
            </button>
            <div className="pointer-events-none absolute right-3 bottom-3 px-2.5 py-0.5 rounded-full bg-black/45 backdrop-blur-md text-[11px] font-medium text-white/95 tabular-nums">
              {safeIndex + 1} / {slides.length}
            </div>
          </div>

          {slides.length > 1 && (
            <div className="mt-2.5 flex items-center justify-center gap-1.5">
              {slides.map((slide, idx) => (
                <button
                  key={`${slide.label}-${idx}`}
                  type="button"
                  aria-label={`切换到第 ${idx + 1} 张：${slide.label}`}
                  onClick={() => setSlideIndex(idx)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === safeIndex
                      ? 'w-4 bg-[#E0634B]'
                      : 'w-1.5 bg-[#E0634B]/22 hover:bg-[#E0634B]/45'
                  }`}
                />
              ))}
            </div>
          )}
        </section>

        {/* 3. 【第一层级】黄金视线区：暖珊瑚主价 + 清爽青绿成色 + 清晰地标 */}
        <section className="pt-4 pb-4">
          <div className="flex items-baseline justify-between gap-3">
            <div className="flex items-baseline flex-wrap tabular-nums">
              {isFreebie ? (
                <span className="text-[24px] font-bold text-[#0F8B6D] leading-none">
                  0 元免费送
                </span>
              ) : (
                <div className="flex items-baseline text-[#E0634B]">
                  <span className="text-[18px] font-bold mr-0.5">¥</span>
                  <span className="text-[32px] font-bold leading-none tracking-[-0.02em]">
                    {displayPrice}
                  </span>
                </div>
              )}
              {hasOriginalPrice && (
                <span className="text-[13px] text-[#98A0AD] line-through ml-2">
                  ¥{product.originalPrice}
                </span>
              )}
            </div>

            <span className="text-[12.5px] font-semibold text-[#0F8B6D] shrink-0">
              {product.condition} · 支持验货
            </span>
          </div>

          <h2 className="mt-2.5 text-[19px] font-bold text-[#181A1F] leading-[1.42] tracking-[-0.01em]">
            {displayTitle}
          </h2>

          <div className="mt-3 flex items-center justify-between gap-2 text-[12.5px]">
            <div className="flex items-center gap-1.5 min-w-0">
              <CampusPinIcon
                duotone
                className="w-4 h-4 text-[#E0634B] shrink-0"
              />
              <span className="truncate font-medium text-[#3F4550]">
                {product.location}
              </span>
            </div>
            <span className="shrink-0 text-[12px] text-[#98A0AD] tabular-nums">
              {product.timeAgo}发布
            </span>
          </div>
        </section>

        {/* 4. 【第二层级】温润微暖底卖家信任卡（柔和区隔正文，无杂乱小标签） */}
        <section className="rounded-2xl bg-[#FBF7F5] px-3.5 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <img
              className="w-10 h-10 rounded-full object-cover ring-2 ring-white shadow-xs shrink-0 bg-white"
              alt={product.sellerName}
              src={product.sellerAvatar}
              referrerPolicy="no-referrer"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-[14.5px] font-bold text-[#181A1F] truncate">
                  {product.sellerName}
                </span>
                <span className="inline-flex items-center gap-0.5 text-[11.5px] font-semibold text-[#0F8B6D] shrink-0">
                  <VerifiedShieldIcon className="w-3.5 h-3.5 text-[#0F8B6D] shrink-0" />
                  <span>{product.sellerTag}</span>
                </span>
              </div>
              <p className="text-[12px] text-[#6B6662] mt-0.5 truncate">
                {product.sellerRating}
              </p>
            </div>
          </div>
          <span className="text-[12px] font-medium text-[#D45B43] shrink-0 whitespace-nowrap">
            {product.campus}
          </span>
        </section>

        {/* 5. 【内容详情层】彩色语义图标亮点列表（与首页专区色系呼应，层次明快） */}
        <section className="pt-5 pb-2 space-y-4">
          <h3 className="text-[15px] font-bold text-[#181A1F]">
            成色与交接细节
          </h3>
          <div className="space-y-3.5">
            {product.highlights.map((hl, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${getHighlightTheme(
                    hl.icon
                  )}`}
                >
                  {renderHighlightIcon(hl.icon)}
                </div>
                <div className="min-w-0 flex-1 pt-0.5">
                  <p className="text-[14px] font-semibold text-[#181A1F] leading-snug">
                    {hl.label}
                  </p>
                  <p className="text-[13px] text-[#5E6470] leading-relaxed mt-0.5">
                    {hl.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. 【安心收尾层】无边框轻薄荷安全条（清爽收尾，不生硬） */}
        <div className="mt-5 rounded-xl bg-[#F2FAF7] px-3.5 py-2.5 flex items-center gap-2 text-[12px] text-[#0F6E56]">
          <VerifiedShieldIcon className="w-4 h-4 text-[#0F8B6D] shrink-0" />
          <span>校内公共区域当面验货付款，满意再结算，谨防私下转账</span>
        </div>
      </main>

      {/* Share Toast */}
      {shareToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-[#181A1F]/90 text-white px-4 py-2 rounded-full text-xs font-medium shadow-md whitespace-nowrap"
        >
          已复制建院内部分享口令，可发给室友或班级群
        </div>
      )}

      {/* 7. 底部悬浮玻璃胶囊栏（浅珊瑚次按钮 + 渐变珊瑚主按钮，色彩呼应） */}
      <aside
        aria-label="快捷操作栏"
        className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-50 px-3.5 pb-3.5 pb-safe pointer-events-none"
      >
        <div className="pointer-events-auto bg-white/94 backdrop-blur-xl border border-black/[0.06] rounded-[22px] shadow-[0_8px_28px_rgba(24,26,31,0.10)] px-3.5 py-2 flex items-center justify-between gap-2.5">
          {/* 左侧轻操作图标 */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              aria-pressed={Boolean(product.favorited)}
              onClick={() => onToggleFavorite(product.id)}
              className={`flex flex-col items-center justify-center transition-all min-w-[44px] min-h-[44px] rounded-xl cursor-pointer active:scale-95 group ${
                product.favorited
                  ? 'text-[#E0634B]'
                  : 'text-[#646A73] hover:text-[#E0634B]'
              }`}
            >
              <HeartFavoriteIcon
                filled={Boolean(product.favorited)}
                className="w-[21px] h-[21px] transition-transform group-active:scale-120"
              />
              <span className="text-[10px] mt-1 font-medium leading-none whitespace-nowrap">
                {product.favorited ? '已收藏' : '收藏'}
              </span>
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="flex flex-col items-center justify-center text-[#646A73] hover:text-[#181A1F] transition-all min-w-[44px] min-h-[44px] rounded-xl cursor-pointer active:scale-95 group"
            >
              <ShareArrowIcon className="w-[20px] h-[20px] transition-transform group-active:scale-115" />
              <span className="text-[10px] mt-1 font-medium leading-none whitespace-nowrap">
                分享
              </span>
            </button>
          </div>

          {/* 右侧主次行动按钮组 */}
          <div className="flex items-center gap-2 flex-1 justify-end min-w-0">
            <button
              type="button"
              onClick={() => onOpenChat(product, false)}
              className="h-10 px-4 rounded-full bg-[#FFF2EE] hover:bg-[#FFE6DF] text-[#D44E36] text-[13.5px] font-semibold transition-all active:scale-[0.98] flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer shrink-0"
            >
              <MessageCircle
                aria-hidden="true"
                className="w-4 h-4 text-[#E0634B]"
                strokeWidth={1.9}
              />
              <span>聊一聊</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenChat(product, true)}
              className="flex-1 max-w-[146px] h-10 px-4 rounded-full bg-gradient-to-r from-[#EB6E55] to-[#DD543C] hover:brightness-105 text-white text-[13.5px] font-semibold active:scale-[0.98] transition-all shadow-[0_4px_14px_rgba(224,99,75,0.30)] flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Handshake
                aria-hidden="true"
                className="w-[17px] h-[17px]"
                strokeWidth={1.9}
              />
              <span>约建院面交</span>
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
};
