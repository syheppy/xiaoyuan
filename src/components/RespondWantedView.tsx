import React, { useId, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Handshake,
  MessageCircle,
  TrendingDown,
} from 'lucide-react';
import {
  HOTLINK_IMAGES,
  ProductItem,
  WantedItem,
  evaluateOfferPrice,
} from '../data/marketplaceData';
import { CampusPinIcon } from './CampusIcons';
import { PriceInputBox } from './PriceInputBox';

export interface RespondWantedOffer {
  itemTitle: string;
  itemImage: string;
  itemCondition: string;
  price: number;
  location: string;
  time: string;
  note?: string;
}

interface RespondWantedViewProps {
  wantedItem: WantedItem;
  products: ProductItem[];
  campus: '清远校区' | '广州校区';
  onBack: () => void;
  onOpenChatWithBuyer: (
    wantedItem: WantedItem,
    offer?: RespondWantedOffer
  ) => void;
}

interface IdleCandidate {
  id: string;
  title: string;
  condition: string;
  price: number;
  image: string;
}

const EXTRA_CAMPUS_CANDIDATES: IdleCandidate[] = [
  {
    id: 'idle-cooker',
    title: '小熊宿舍分体电煮锅 450W',
    condition: '9成新',
    price: 30,
    image: HOTLINK_IMAGES.cookerMatched,
  },
  {
    id: 'idle-drawing',
    title: '大一工程制图丁字尺 + 圆规全套',
    condition: '95新',
    price: 28,
    image: HOTLINK_IMAGES.freshmanDrawer,
  },
  {
    id: 'idle-bike',
    title: '校内通勤代步单车（带密码车锁）',
    condition: '9成新',
    price: 70,
    image: HOTLINK_IMAGES.freshmanBike,
  },
];

const TIME_OPTIONS = [
  '今晚 19:30 - 20:30',
  '明天中午 12:30 - 13:30',
  '明天下午 17:30 - 18:30',
  '周末白天校内随时',
];

const CONDITION_OPTIONS = ['全新未拆', '95新', '9成新', '功能完好'];

export const RespondWantedView: React.FC<RespondWantedViewProps> = ({
  wantedItem,
  products,
  campus,
  onBack,
  onOpenChatWithBuyer,
}) => {
  const candidates = useMemo<IdleCandidate[]>(() => {
    const fromProducts: IdleCandidate[] = products.map((p) => ({
      id: p.id,
      title: p.title,
      condition: p.condition,
      price: p.price,
      image: p.image,
    }));

    const merged = [...fromProducts];
    for (const extra of EXTRA_CAMPUS_CANDIDATES) {
      if (!merged.some((m) => m.title === extra.title)) {
        merged.push(extra);
      }
    }

    const needText =
      `${wantedItem.title} ${wantedItem.shortNeed} ${wantedItem.category}`.toLowerCase();
    const score = (c: IdleCandidate) => {
      const t = c.title.toLowerCase();
      if (needText.includes('ipad') && t.includes('ipad')) return 10;
      if (needText.includes('锅') && t.includes('锅')) return 10;
      if (
        (needText.includes('制图') || needText.includes('尺')) &&
        (t.includes('制图') || t.includes('尺'))
      ) {
        return 10;
      }
      if (
        (needText.includes('车') || needText.includes('单车')) &&
        t.includes('车')
      ) {
        return 10;
      }
      if (needText.includes('书') && t.includes('书')) return 8;
      return 0;
    };

    return [...merged].sort((a, b) => score(b) - score(a));
  }, [products, wantedItem]);

  const locationOptions = useMemo(() => {
    const preferred = wantedItem.location?.trim();
    const base =
      campus === '广州校区'
        ? [
            '广州校区 · 丛云路教学楼架空层',
            '广州校区 · 学生公寓/一饭门口',
            '广州校区 · 实训楼大堂',
          ]
        : [
            '清远校区 · 桂园宿舍值班室旁',
            '清远校区 · 图文信息中心大堂',
            '清远校区 · 第一食堂西门口',
          ];
    if (preferred && !base.includes(preferred)) {
      return [preferred, ...base.slice(0, 2)];
    }
    return base;
  }, [campus, wantedItem.location]);

  const [mode, setMode] = useState<'existing' | 'new'>('existing');
  const [selectedCandidateId, setSelectedCandidateId] = useState<string>(
    () => candidates[0]?.id || 'idle-cooker'
  );
  const [showCandidateList, setShowCandidateList] = useState(false);

  const [quickNewTitle, setQuickNewTitle] = useState('');
  const [quickNewCondition, setQuickNewCondition] = useState('95新');
  const [quickNewImage, setQuickNewImage] = useState<string>(
    () => candidates[0]?.image || HOTLINK_IMAGES.cookerMatched
  );
  const [hasUploadedImage, setHasUploadedImage] = useState(false);

  const [offerPriceText, setOfferPriceText] = useState<string>(
    String(wantedItem.recommendedPrice || candidates[0]?.price || 30)
  );
  const [selectedLocation, setSelectedLocation] = useState<string>(
    () => locationOptions[0]
  );
  const [showLocationPicker, setShowLocationPicker] = useState(false);

  const [selectedTime, setSelectedTime] = useState<string>(TIME_OPTIONS[0]);
  const [showTimePicker, setShowTimePicker] = useState(false);

  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const quickTitleRef = useRef<HTMLInputElement | null>(null);
  const offerPriceInputRef = useRef<HTMLInputElement | null>(null);
  const customLocationRef = useRef<HTMLInputElement | null>(null);

  const locationPanelId = useId();
  const timePanelId = useId();

  const activeCandidate =
    candidates.find((c) => c.id === selectedCandidateId) || candidates[0];

  const numericOfferPrice =
    offerPriceText.trim() !== '' && !Number.isNaN(Number(offerPriceText))
      ? Math.max(0, Number(offerPriceText))
      : 0;

  const priceEval = evaluateOfferPrice(
    numericOfferPrice,
    wantedItem.budgetMin,
    wantedItem.budgetMax
  );

  const handleSelectCandidate = (item: IdleCandidate) => {
    setSelectedCandidateId(item.id);
    setShowCandidateList(false);
    setFormError('');
  };

  const handleUploadPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setQuickNewImage(URL.createObjectURL(file));
    setHasUploadedImage(true);
  };

  const handleSubmitOffer = () => {
    const chosenTitle =
      mode === 'existing' ? activeCandidate.title : quickNewTitle.trim();

    if (mode === 'new' && chosenTitle.length < 2) {
      setFormError('请先填写你要转出的闲置物品名称');
      quickTitleRef.current?.focus();
      return;
    }

    if (
      offerPriceText.trim() === '' ||
      Number.isNaN(Number(offerPriceText)) ||
      Number(offerPriceText) < 0
    ) {
      setFormError('请输入有效的意向出价金额');
      offerPriceInputRef.current?.focus();
      return;
    }

    const finalLocation = selectedLocation.trim();
    if (!finalLocation) {
      setFormError('请填写或选择校内面交地点');
      setShowLocationPicker(true);
      requestAnimationFrame(() => customLocationRef.current?.focus());
      return;
    }

    onOpenChatWithBuyer(wantedItem, {
      itemTitle: chosenTitle,
      itemImage: mode === 'existing' ? activeCandidate.image : quickNewImage,
      itemCondition:
        mode === 'existing' ? activeCandidate.condition : quickNewCondition,
      price: numericOfferPrice,
      location: finalLocation,
      time: selectedTime,
      note: message.trim() || undefined,
    });
  };

  const evalStyle =
    priceEval.status === 'bargain'
      ? {
          wrap: 'bg-emerald-50 border-emerald-200/75 text-[#047857]',
          icon: (
            <TrendingDown
              aria-hidden="true"
              className="w-4 h-4 shrink-0"
              strokeWidth={2}
            />
          ),
        }
      : priceEval.status === 'within'
      ? {
          wrap: 'bg-[#FFF3F0] border-[#F4C2B8] text-[#C43E27]',
          icon: (
            <CheckCircle2
              aria-hidden="true"
              className="w-4 h-4 shrink-0"
              strokeWidth={2}
            />
          ),
        }
      : {
          wrap: 'bg-amber-50 border-amber-200/80 text-[#B45309]',
          icon: (
            <AlertCircle
              aria-hidden="true"
              className="w-4 h-4 shrink-0"
              strokeWidth={2}
            />
          ),
        };

  return (
    <div className="bg-[#F4F5F7] text-[#181A1F] flex flex-col min-h-screen w-full relative antialiased">
      {/* 统一二级顶部导航栏 (h-12 px-3 grid) */}
      <header className="sticky top-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-b border-black/[0.06] pt-safe">
        <div className="h-12 px-3 grid grid-cols-[40px_1fr_40px] items-center">
          <button
            type="button"
            aria-label="返回"
            onClick={onBack}
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#181A1F] hover:bg-[#F4F5F7] active:scale-95 transition cursor-pointer"
          >
            <ArrowLeft className="w-[21px] h-[21px]" strokeWidth={1.85} />
          </button>
          <h1 className="text-[16px] font-semibold text-[#181A1F] text-center select-none">
            我有闲置
          </h1>
          <div className="w-10" />
        </div>
      </header>

      <main className="flex-1 px-4 pt-3.5 pb-32 space-y-3.5">
        {/* 【背景参考层】对方求购摘要条（柔和沉底，不与下方出价抢主次） */}
        <section
          aria-label="对方求购信息"
          className="rounded-2xl bg-[#EBEEF3] border border-black/[0.05] px-4 py-3 space-y-2"
        >
          <div className="flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                style={{
                  backgroundColor: wantedItem.avatarBg,
                  color: wantedItem.avatarText,
                }}
                className="w-8 h-8 rounded-full flex items-center justify-center font-semibold text-xs shrink-0"
              >
                {wantedItem.userSurname}
              </div>
              <div className="min-w-0">
                <p className="text-[13px] font-semibold text-[#181A1F] truncate">
                  {wantedItem.userName} · {wantedItem.userDept}
                </p>
                <p className="text-[11px] text-[#5E6470] truncate">
                  {wantedItem.campus}
                </p>
              </div>
            </div>
            <div className="text-right shrink-0 tabular-nums">
              <span className="text-[10.5px] text-[#5E6470] block">
                对方预算
              </span>
              <span className="text-[14px] font-bold text-[#181A1F]">
                {wantedItem.budgetText}
              </span>
            </div>
          </div>

          <p className="text-[13px] font-medium text-[#181A1F] leading-snug pt-1.5 border-t border-black/[0.06]">
            {wantedItem.title}
          </p>
          {wantedItem.description && (
            <p className="text-[11.5px] text-[#5E6470] leading-relaxed line-clamp-2">
              {wantedItem.description}
            </p>
          )}
        </section>

        {/* 【主视觉核心卡片】我要出的闲置 + 我的出价（最突出、最明亮的主卡片） */}
        <section className="bg-white rounded-2xl border border-black/[0.07] shadow-[0_4px_18px_rgba(15,23,42,0.05)] p-4 space-y-4">
          {/* 区块 A：我要转出的闲置 */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <span className="w-1 h-4 rounded-full bg-[#CC4730]" />
                <h2 className="text-[14px] font-bold text-[#181A1F]">
                  我要转出的闲置
                </h2>
              </div>
              <div className="flex items-center bg-[#F2F3F5] p-0.5 rounded-full">
                <button
                  type="button"
                  onClick={() => {
                    setMode('existing');
                    setFormError('');
                  }}
                  className={`px-3 py-1 rounded-full text-xs transition-all cursor-pointer ${
                    mode === 'existing'
                      ? 'bg-white text-[#181A1F] font-semibold shadow-2xs'
                      : 'text-[#5E6470] hover:text-[#181A1F]'
                  }`}
                >
                  从在售选
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('new');
                    setFormError('');
                  }}
                  className={`px-3 py-1 rounded-full text-xs transition-all cursor-pointer ${
                    mode === 'new'
                      ? 'bg-white text-[#181A1F] font-semibold shadow-2xs'
                      : 'text-[#5E6470] hover:text-[#181A1F]'
                  }`}
                >
                  新填物品
                </button>
              </div>
            </div>

            {mode === 'existing' ? (
              <div className="space-y-2.5">
                <div className="rounded-xl bg-[#F7F8FA] border border-black/[0.05] p-3 flex items-center gap-3">
                  <img
                    alt={activeCandidate.title}
                    src={activeCandidate.image}
                    referrerPolicy="no-referrer"
                    className="w-14 h-14 rounded-xl object-cover shrink-0 bg-[#EAECEF]"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[13.5px] font-semibold text-[#181A1F] truncate">
                      {activeCandidate.title}
                    </p>
                    <p className="text-xs text-[#5E6470] mt-1 tabular-nums">
                      {activeCandidate.condition} · 原标价 ¥{activeCandidate.price}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowCandidateList((v) => !v)}
                    className="px-2.5 py-1.5 rounded-lg bg-white border border-black/[0.09] text-xs font-medium text-[#181A1F] hover:border-[#CC4730]/40 hover:text-[#C43E27] shrink-0 flex items-center gap-0.5 cursor-pointer transition"
                  >
                    <span>{showCandidateList ? '收起' : '更换'}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-3.5 h-3.5 transition-transform ${
                        showCandidateList ? 'rotate-180' : ''
                      }`}
                      strokeWidth={1.85}
                    />
                  </button>
                </div>

                {showCandidateList && (
                  <div className="divide-y divide-black/[0.05] rounded-xl border border-black/[0.08] overflow-hidden">
                    {candidates.map((cand) => {
                      const selected = cand.id === activeCandidate.id;
                      return (
                        <button
                          key={cand.id}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => handleSelectCandidate(cand)}
                          className={`w-full px-3 py-2.5 flex items-center gap-3 text-left transition cursor-pointer ${
                            selected
                              ? 'bg-[#FFF5F2]'
                              : 'bg-white hover:bg-[#F7F8FA]'
                          }`}
                        >
                          <img
                            src={cand.image}
                            alt={cand.title}
                            referrerPolicy="no-referrer"
                            className="w-10 h-10 rounded-lg object-cover shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-medium text-[#181A1F] truncate">
                              {cand.title}
                            </p>
                            <p className="text-[11px] text-[#5E6470] mt-0.5 tabular-nums">
                              {cand.condition} · ¥{cand.price}
                            </p>
                          </div>
                          {selected && (
                            <Check
                              aria-hidden="true"
                              className="w-4 h-4 text-[#CC4730] shrink-0"
                              strokeWidth={2.2}
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-2.5">
                <div className="flex items-center gap-3">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleUploadPhoto}
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-16 h-16 rounded-xl border border-dashed border-black/20 bg-[#F7F8FA] overflow-hidden flex flex-col items-center justify-center text-[#5E6470] hover:border-[#CC4730] shrink-0 cursor-pointer transition"
                  >
                    {hasUploadedImage ? (
                      <img
                        src={quickNewImage}
                        alt="物品实拍图"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <>
                        <Camera className="w-5 h-5" strokeWidth={1.75} />
                        <span className="text-[10px] mt-1">传实拍</span>
                      </>
                    )}
                  </button>
                  <div className="flex-1 min-w-0 space-y-2">
                    <input
                      ref={quickTitleRef}
                      type="text"
                      value={quickNewTitle}
                      onChange={(e) => {
                        setQuickNewTitle(e.target.value);
                        setFormError('');
                      }}
                      placeholder={`填写物品名称，如：${wantedItem.shortNeed.replace('求购', '')}`}
                      className="w-full rounded-xl bg-[#F7F8FA] border border-black/[0.09] px-3 py-2 text-[14px] text-[#181A1F] placeholder:text-[#8C93A0] focus:outline-none focus:bg-white focus:border-[#CC4730] transition"
                    />
                    <div className="flex items-center justify-between text-xs px-1">
                      <span className="text-[#5E6470]">物品成色</span>
                      <select
                        aria-label="物品成色"
                        value={quickNewCondition}
                        onChange={(e) => setQuickNewCondition(e.target.value)}
                        className="bg-transparent text-[#181A1F] font-semibold focus:outline-none cursor-pointer"
                      >
                        {CONDITION_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="h-px bg-black/[0.06]" />

          {/* 区块 B：我的出价（全页唯一高饱和价格视觉锚点） */}
          <div className="space-y-3 pt-0.5">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <label
                  htmlFor="offer-price-input"
                  className="text-[14px] font-bold text-[#181A1F] block leading-tight"
                >
                  我的出价
                </label>
                <span className="text-[11.5px] text-[#5E6470] block mt-1 tabular-nums">
                  推荐区间 ¥{wantedItem.budgetMin}-{wantedItem.budgetMax}
                </span>
              </div>
              <PriceInputBox
                id="offer-price-input"
                name="offerPrice"
                inputRef={offerPriceInputRef}
                value={offerPriceText}
                onChange={(val) => {
                  setOfferPriceText(val);
                  if (formError) setFormError('');
                }}
                placeholder="0"
                min={0}
                step="0.5"
                inputMode="decimal"
                size="lg"
                tone="coral"
              />
            </div>

            <div
              className={`rounded-xl px-3 py-2 border text-xs font-medium flex items-center gap-2 ${evalStyle.wrap}`}
            >
              {evalStyle.icon}
              <span>{priceEval.message}</span>
            </div>

            {formError && (
              <p
                role="alert"
                className="text-xs font-medium text-[#C43E27] bg-[#FFF3F0] border border-[#F4C2B8] rounded-xl px-3 py-2 flex items-center gap-1.5"
              >
                <AlertCircle aria-hidden="true" className="w-4 h-4 shrink-0" />
                <span>{formError}</span>
              </p>
            )}
          </div>
        </section>

        {/* 【次要设置卡片】面交细节与留言（安静沉稳，不抢主卡片风头） */}
        <section className="bg-white rounded-2xl border border-black/[0.07] shadow-[0_2px_10px_rgba(15,23,42,0.02)] overflow-hidden divide-y divide-black/[0.06]">
          {/* 面交地点选择行 */}
          <div>
            <button
              type="button"
              aria-expanded={showLocationPicker}
              aria-controls={locationPanelId}
              onClick={() => {
                setShowLocationPicker((v) => !v);
                setShowTimePicker(false);
              }}
              className="w-full px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-[#F7F8FA] transition cursor-pointer text-left"
            >
              <div className="flex items-center gap-2.5 shrink-0">
                <CampusPinIcon className="w-4 h-4 text-[#5E6470] shrink-0" />
                <span className="text-[13.5px] font-medium text-[#181A1F]">
                  面交地点
                </span>
              </div>
              <div className="flex items-center gap-1 min-w-0">
                <span className="text-xs font-medium text-[#5E6470] truncate">
                  {selectedLocation.trim() || '点击输入自定义地点'}
                </span>
                <ChevronRight
                  aria-hidden="true"
                  className={`w-4 h-4 text-[#8C93A0] shrink-0 transition-transform ${
                    showLocationPicker ? 'rotate-90' : ''
                  }`}
                  strokeWidth={1.8}
                />
              </div>
            </button>
            {showLocationPicker && (
              <div
                id={locationPanelId}
                className="bg-[#F7F8FA] px-4 py-1.5 divide-y divide-black/[0.05] border-t border-black/[0.05]"
              >
                {locationOptions.map((loc) => {
                  const active = selectedLocation === loc;
                  return (
                    <button
                      key={loc}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setSelectedLocation(loc);
                        setFormError('');
                        setShowLocationPicker(false);
                      }}
                      className="w-full py-2.5 flex items-center justify-between text-xs text-left cursor-pointer"
                    >
                      <span
                        className={
                          active
                            ? 'text-[#C43E27] font-semibold'
                            : 'text-[#5E6470]'
                        }
                      >
                        {loc}
                      </span>
                      {active && (
                        <Check
                          aria-hidden="true"
                          className="w-3.5 h-3.5 text-[#CC4730] shrink-0"
                          strokeWidth={2.2}
                        />
                      )}
                    </button>
                  );
                })}
                <div className="py-2.5 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <label
                      htmlFor="respond-custom-location-input"
                      className={
                        !locationOptions.includes(selectedLocation)
                          ? 'text-[#C43E27] font-semibold'
                          : 'text-[#5E6470]'
                      }
                    >
                      自定义其他地点
                    </label>
                    {!locationOptions.includes(selectedLocation) &&
                      selectedLocation.trim() && (
                        <Check
                          aria-hidden="true"
                          className="w-3.5 h-3.5 text-[#CC4730] shrink-0"
                          strokeWidth={2.2}
                        />
                      )}
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      ref={customLocationRef}
                      id="respond-custom-location-input"
                      type="text"
                      value={
                        locationOptions.includes(selectedLocation)
                          ? ''
                          : selectedLocation
                      }
                      onChange={(e) => {
                        setSelectedLocation(e.target.value);
                        setFormError('');
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          if (
                            e.nativeEvent.isComposing ||
                            e.keyCode === 229
                          ) {
                            return;
                          }
                          e.preventDefault();
                          if (selectedLocation.trim()) {
                            setShowLocationPicker(false);
                          }
                        }
                      }}
                      maxLength={32}
                      placeholder={`如：${campus.slice(0, 2)}校区二饭西门`}
                      className="flex-1 min-w-0 h-9 px-3 rounded-xl bg-white border border-black/[0.12] text-sm text-[#181A1F] placeholder:text-[#8C93A0] focus:outline-none focus:border-[#CC4730]"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (!selectedLocation.trim()) {
                          setSelectedLocation(locationOptions[0]);
                        }
                        setFormError('');
                        setShowLocationPicker(false);
                      }}
                      className="h-9 px-3 rounded-xl bg-[#181A1F] text-white text-xs font-medium shrink-0 cursor-pointer active:scale-95 transition"
                    >
                      确定
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 方便时间选择行 */}
          <div>
            <button
              type="button"
              aria-expanded={showTimePicker}
              aria-controls={timePanelId}
              onClick={() => {
                setShowTimePicker((v) => !v);
                setShowLocationPicker(false);
              }}
              className="w-full px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-[#F7F8FA] transition cursor-pointer text-left"
            >
              <div className="flex items-center gap-2.5 shrink-0">
                <Clock
                  className="w-4 h-4 text-[#5E6470] shrink-0"
                  strokeWidth={1.85}
                />
                <span className="text-[13.5px] font-medium text-[#181A1F]">
                  方便时间
                </span>
              </div>
              <div className="flex items-center gap-1 min-w-0">
                <span className="text-xs font-medium text-[#5E6470] truncate">
                  {selectedTime}
                </span>
                <ChevronRight
                  aria-hidden="true"
                  className={`w-4 h-4 text-[#8C93A0] shrink-0 transition-transform ${
                    showTimePicker ? 'rotate-90' : ''
                  }`}
                  strokeWidth={1.8}
                />
              </div>
            </button>
            {showTimePicker && (
              <div
                id={timePanelId}
                className="bg-[#F7F8FA] px-4 py-1.5 divide-y divide-black/[0.05] border-t border-black/[0.05]"
              >
                {TIME_OPTIONS.map((tm) => {
                  const active = selectedTime === tm;
                  return (
                    <button
                      key={tm}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setSelectedTime(tm);
                        setShowTimePicker(false);
                      }}
                      className="w-full py-2.5 flex items-center justify-between text-xs text-left cursor-pointer"
                    >
                      <span
                        className={
                          active
                            ? 'text-[#C43E27] font-semibold'
                            : 'text-[#5E6470]'
                        }
                      >
                        {tm}
                      </span>
                      {active && (
                        <Check
                          aria-hidden="true"
                          className="w-3.5 h-3.5 text-[#CC4730] shrink-0"
                          strokeWidth={2.2}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* 补充说明 */}
          <div className="p-4 space-y-2">
            <div className="flex items-center justify-between">
              <label
                htmlFor="wanted-reply-note"
                className="text-[13.5px] font-medium text-[#181A1F]"
              >
                给对方留言
              </label>
              <span className="text-[11px] text-[#8C93A0] tabular-nums">
                {message.length}/100
              </span>
            </div>
            <textarea
              id="wanted-reply-note"
              rows={2}
              maxLength={100}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={`给${wantedItem.userName}留言说明成色、配件或验货方式（选填）`}
              className="w-full rounded-xl bg-[#F7F8FA] border border-black/[0.07] p-3 text-[13.5px] text-[#181A1F] placeholder:text-[#8C93A0] focus:outline-none focus:bg-white focus:border-[#CC4730] resize-none leading-relaxed transition"
            />
          </div>
        </section>
      </main>

      {/* 底部操作栏（严格对齐 430px 视口与清晰主次按钮） */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white/95 backdrop-blur-md border-t border-black/[0.06] px-4 py-3 z-30 flex items-center gap-3 pb-safe">
        <button
          type="button"
          onClick={() => onOpenChatWithBuyer(wantedItem)}
          className="h-11 px-4 rounded-full bg-[#F4F5F7] hover:bg-[#EAECEF] border border-black/[0.07] flex items-center justify-center gap-1.5 text-[#181A1F] text-sm font-medium shrink-0 active:scale-95 transition cursor-pointer whitespace-nowrap"
        >
          <MessageCircle
            aria-hidden="true"
            className="w-4 h-4 text-[#5E6470]"
            strokeWidth={1.85}
          />
          <span>先聊两句</span>
        </button>
        <button
          type="button"
          onClick={handleSubmitOffer}
          className="flex-1 h-11 rounded-full bg-[#CC4730] hover:bg-[#B83B26] text-white text-sm font-semibold flex items-center justify-center gap-1.5 shadow-[0_6px_18px_rgba(204,71,48,0.26)] active:scale-[0.98] transition cursor-pointer whitespace-nowrap"
        >
          <Handshake
            aria-hidden="true"
            className="w-[18px] h-[18px]"
            strokeWidth={1.9}
          />
          <span>确认响应并约定面交</span>
        </button>
      </div>
    </div>
  );
};
