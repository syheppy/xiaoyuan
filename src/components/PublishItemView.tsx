import React, { useId, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Camera,
  Check,
  CheckCircle2,
  ChevronRight,
  X,
} from 'lucide-react';
import {
  HOTLINK_IMAGES,
  ProductItem,
  validatePublishForm,
} from '../data/marketplaceData';
import { CampusPinIcon } from './CampusIcons';
import { PriceInputBox } from './PriceInputBox';

interface PublishItemViewProps {
  campus?: '清远校区' | '广州校区';
  onBack: () => void;
  onPublishSuccess: (newItem: ProductItem) => void;
}

const CONDITIONS = ['全新', '95新', '9成新', '8成以下'] as const;

const CATEGORY_OPTIONS: {
  label: string;
  value: ProductItem['category'];
}[] = [
  { label: '数码及键鼠配件', value: '数码数码' },
  { label: '图书教材与笔记', value: '图书课本' },
  { label: '宿舍百货与电器', value: '寝室百货' },
  { label: '工程制图器材', value: '寝室百货' },
];

const DELIVERY_OPTIONS: {
  id: 'pickup' | 'deliver';
  title: string;
  subtitle: string;
}[] = [
  { id: 'pickup', title: '校内当面自提', subtitle: '宿舍楼下或公共教学区验收' },
  { id: 'deliver', title: '同楼顺手带至寝室', subtitle: '仅限同校区相邻楼栋校友' },
];

export const PublishItemView: React.FC<PublishItemViewProps> = ({
  campus = '清远校区',
  onBack,
  onPublishSuccess,
}) => {
  const locationOptions = useMemo(
    () =>
      campus === '广州校区'
        ? [
            '广州校区 · 丛云路教学楼',
            '广州校区 · 第一食堂门口',
            '清远校区 · 桂香园宿舍区',
            '清远校区 · 图文信息中心大堂',
          ]
        : [
            '清远校区 · 桂香园宿舍区',
            '清远校区 · 图文信息中心大堂',
            '广州校区 · 丛云路教学楼',
            '广州校区 · 第一食堂门口',
          ],
    [campus]
  );

  const defaultLoc = locationOptions[0];

  const [photos, setPhotos] = useState<string[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState<string>('');
  const [isFree, setIsFree] = useState(false);

  const [condition, setCondition] = useState<string>('95新');
  const [categoryIdx, setCategoryIdx] = useState(0);
  const [deliveryMode, setDeliveryMode] = useState<'pickup' | 'deliver'>(
    'pickup'
  );
  const [campusLocation, setCampusLocation] = useState<string>(defaultLoc);

  const [openPicker, setOpenPicker] = useState<
    null | 'condition' | 'category' | 'delivery' | 'location'
  >(null);

  const [agreed, setAgreed] = useState(true);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [showRulesModal, setShowRulesModal] = useState(false);
  const [errorField, setErrorField] = useState<
    null | 'title' | 'price' | 'location'
  >(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const titleInputRef = useRef<HTMLInputElement | null>(null);
  const priceInputRef = useRef<HTMLInputElement | null>(null);
  const customLocationRef = useRef<HTMLInputElement | null>(null);

  const conditionPanelId = useId();
  const categoryPanelId = useId();
  const deliveryPanelId = useId();
  const locationPanelId = useId();

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2200);
  };

  const handleToggleFree = () => {
    const next = !isFree;
    setIsFree(next);
    setPrice(next ? '0' : '');
    if (errorField === 'price') setErrorField(null);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const newUrls = Array.from(files)
      .slice(0, Math.max(0, 9 - photos.length))
      .map((file) => URL.createObjectURL(file));
    setPhotos((prev) => [...prev, ...newUrls]);
    e.target.value = '';
  };

  const handleRemovePhoto = (idx: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== idx));
  };

  const handlePublish = () => {
    const finalPrice = isFree ? '0' : price.trim();
    const check = validatePublishForm({
      title,
      price: finalPrice || '-1',
      agreed,
    });

    if (!agreed) {
      showToast(check.error || '请先同意自律公约');
      return;
    }

    if (title.trim().length < 2) {
      showToast('请输入至少 2 个字的物品标题');
      setErrorField('title');
      titleInputRef.current?.focus();
      return;
    }

    if (
      !isFree &&
      (!finalPrice || Number.isNaN(Number(finalPrice)) || Number(finalPrice) < 0)
    ) {
      showToast('请输入有效的转手价格');
      setErrorField('price');
      priceInputRef.current?.focus();
      return;
    }

    const finalLocation = campusLocation.trim();
    if (!finalLocation) {
      showToast('请填写或选择校内面交地点');
      setErrorField('location');
      setOpenPicker('location');
      requestAnimationFrame(() => customLocationRef.current?.focus());
      return;
    }

    setErrorField(null);
    const coverImage = photos[0] || HOTLINK_IMAGES.mouse1;
    const selectedCategory = CATEGORY_OPTIONS[categoryIdx];
    const inferredCampus = finalLocation.startsWith('广州')
      ? '广州校区'
      : finalLocation.startsWith('清远')
      ? '清远校区'
      : campus;

    const newItem: ProductItem = {
      id: `prod-${Date.now()}`,
      title: title.trim(),
      price: isFree ? 0 : Number(finalPrice) || 0,
      image: coverImage,
      detailImage: coverImage,
      galleryImages: photos.length > 1 ? photos : undefined,
      condition,
      campus: inferredCampus,
      location: finalLocation,
      timeAgo: '刚刚',
      category: isFree ? '免费互助' : selectedCategory.value,
      sellerName: '嚼不断的浓痰',
      sellerAvatar: HOTLINK_IMAGES.profileAvatar,
      sellerTag: '建院已认证',
      sellerRating: '信誉极好 · 历史全5星好评',
      highlights: [
        {
          icon: 'verified',
          label: `${condition} · 实名学籍发布`,
          desc:
            description.trim() ||
            '官方渠道自购，功能完好无暗病，支持当面试用验货',
        },
        {
          icon: 'location_on',
          label:
            deliveryMode === 'pickup' ? '校内当面自提' : '同楼顺手带至寝室',
          desc: `建议面交地点：${finalLocation}`,
        },
      ],
    };

    showToast('发布成功，正在前往广场查看');
    setTimeout(() => {
      onPublishSuccess(newItem);
    }, 650);
  };

  const togglePicker = (
    name: 'condition' | 'category' | 'delivery' | 'location'
  ) => {
    setOpenPicker((prev) => (prev === name ? null : name));
  };

  return (
    <div className="bg-[#F4F5F7] text-[#181A1F] flex flex-col min-h-screen w-full relative antialiased">
      {/* 统一二级顶部导航栏 (h-12 px-3 grid) */}
      <header className="sticky top-0 w-full z-40 bg-white/95 backdrop-blur-md border-b border-black/[0.06] pt-safe">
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
            发布闲置
          </h1>
          <div className="w-10" />
        </div>
      </header>

      <main className="flex-1 px-4 pt-3.5 pb-36 space-y-3.5">
        {/* 【主卡片一】物品标题、成色细节与实拍图 */}
        <section className="bg-white rounded-2xl border border-black/[0.07] shadow-[0_4px_18px_rgba(15,23,42,0.04)] p-4 space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span className="w-1 h-4 rounded-full bg-[#CC4730]" />
              <label
                htmlFor="itemTitle"
                className="text-[14px] font-bold text-[#181A1F]"
              >
                闲置物品信息 <span aria-hidden="true" className="text-[#CC4730]">*</span>
              </label>
            </div>
            <span className="text-[11px] text-[#8C93A0] tabular-nums">
              {title.length}/40
            </span>
          </div>

          <div
            className={`rounded-xl px-3.5 py-2.5 bg-[#F7F8FA] border transition-colors focus-within:bg-white ${
              errorField === 'title'
                ? 'border-[#CC4730] ring-1 ring-[#CC4730]/30'
                : 'border-black/[0.08] focus-within:border-[#CC4730]'
            }`}
          >
            <input
              ref={titleInputRef}
              id="itemTitle"
              type="text"
              maxLength={40}
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (errorField === 'title') setErrorField(null);
              }}
              placeholder="物品名称、品牌型号及核心亮点"
              className="w-full bg-transparent text-base font-semibold text-[#181A1F] placeholder:text-[#8C93A0] placeholder:font-normal focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="descInput"
                className="text-xs font-medium text-[#5E6470]"
              >
                详细说明（选填）
              </label>
              <span className="text-[11px] text-[#8C93A0] tabular-nums">
                {description.length}/300
              </span>
            </div>
            <textarea
              id="descInput"
              rows={3}
              maxLength={300}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="描述一下成色细节、入手渠道、随附配件与使用情况..."
              className="w-full rounded-xl bg-[#F7F8FA] border border-black/[0.07] px-3.5 py-2.5 text-[14px] text-[#181A1F] placeholder:text-[#8C93A0] focus:bg-white focus:border-[#CC4730] focus:outline-none resize-y min-h-[84px] leading-relaxed transition-colors"
            />
          </div>

          {/* 实拍照片上传网格 */}
          <div className="pt-0.5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#5E6470]">
                实拍照片（最多 9 张）
              </span>
              <span className="text-[11px] text-[#8C93A0] tabular-nums">
                {photos.length}/9
              </span>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={handleFileUpload}
            />
            <div className="grid grid-cols-3 gap-2.5">
              {photos.map((src, idx) => (
                <div
                  key={`${src}-${idx}`}
                  className="relative aspect-square rounded-xl overflow-hidden bg-[#F4F5F7] border border-black/[0.06]"
                >
                  <img
                    className="w-full h-full object-cover"
                    alt={`实物实拍图 ${idx + 1}`}
                    src={src}
                    referrerPolicy="no-referrer"
                  />
                  <button
                    type="button"
                    aria-label={`删除照片 ${idx + 1}`}
                    onClick={() => handleRemovePhoto(idx)}
                    className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-black/60 text-white flex items-center justify-center active:scale-90 transition cursor-pointer"
                  >
                    <X className="w-3 h-3" strokeWidth={2.2} />
                  </button>
                </div>
              ))}
              {photos.length < 9 && (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="aspect-square rounded-xl border border-dashed border-black/20 bg-[#F7F8FA] flex flex-col items-center justify-center text-[#5E6470] hover:border-[#CC4730] hover:text-[#C43E27] active:scale-95 transition cursor-pointer"
                >
                  <Camera className="w-5 h-5" strokeWidth={1.75} />
                  <span className="text-[11px] font-medium mt-1.5">
                    {photos.length === 0 ? '添加实拍图' : '继续添加'}
                  </span>
                </button>
              )}
            </div>
          </div>
        </section>

        {/* 【主卡片二】转手价格卡片（独立焦点卡 + 居中紧凑价格框） */}
        <section className="bg-white rounded-2xl border border-black/[0.07] shadow-[0_3px_14px_rgba(15,23,42,0.03)] overflow-hidden divide-y divide-black/[0.06]">
          <div className="px-4 py-3.5 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <label
                htmlFor="priceInput"
                className="text-[14px] font-bold text-[#181A1F] block"
              >
                转手价格
              </label>
              <span className="text-[11px] text-[#5E6470] block mt-0.5">
                {isFree
                  ? '已设为 0 元校内免费互助赠送'
                  : '校内当面验货付款，免快递费'}
              </span>
            </div>

            {isFree ? (
              <div className="inline-flex items-center justify-center h-11 min-w-[96px] px-3.5 rounded-xl bg-emerald-50 border border-emerald-200/80 text-[#047857] text-sm font-bold shrink-0">
                0 元互助
              </div>
            ) : (
              <PriceInputBox
                id="priceInput"
                name="itemPrice"
                inputRef={priceInputRef}
                value={price}
                onChange={(val) => {
                  setPrice(val);
                  if (errorField === 'price') setErrorField(null);
                  if (val !== '' && Number(val) === 0) {
                    setIsFree(true);
                  }
                }}
                placeholder="0"
                step="0.5"
                size="lg"
                tone="coral"
                hasError={errorField === 'price'}
              />
            )}
          </div>

          <div className="px-4 py-3 flex items-center justify-between gap-3">
            <div>
              <p className="text-[13.5px] font-medium text-[#181A1F]">
                免费赠送校友
              </p>
              <p className="text-[11px] text-[#5E6470] mt-0.5">
                开启后将进入「免费互助」专区优先展示
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={isFree}
              aria-label="免费赠送校友"
              onClick={handleToggleFree}
              className={`w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer shrink-0 ${
                isFree ? 'bg-[#047857]' : 'bg-black/15'
              }`}
            >
              <span
                className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                  isFree ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </section>

        {/* 【次卡片三】成色、分类与面交设置（低对比沉稳辅助列表） */}
        <section className="bg-white rounded-2xl border border-black/[0.07] shadow-[0_2px_10px_rgba(15,23,42,0.02)] overflow-hidden divide-y divide-black/[0.06]">
          {/* 物品成色 */}
          <div>
            <button
              type="button"
              aria-expanded={openPicker === 'condition'}
              aria-controls={conditionPanelId}
              onClick={() => togglePicker('condition')}
              className="w-full px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-[#F7F8FA] transition cursor-pointer text-left"
            >
              <span className="text-[13.5px] font-medium text-[#181A1F]">
                物品成色
              </span>
              <div className="flex items-center gap-1 text-xs">
                <span className="text-[#5E6470] font-medium">{condition}</span>
                <ChevronRight
                  aria-hidden="true"
                  className={`w-4 h-4 text-[#8C93A0] transition-transform ${
                    openPicker === 'condition' ? 'rotate-90' : ''
                  }`}
                  strokeWidth={1.8}
                />
              </div>
            </button>
            {openPicker === 'condition' && (
              <div
                id={conditionPanelId}
                className="bg-[#F7F8FA] px-4 py-1 divide-y divide-black/[0.05] border-t border-black/[0.05]"
              >
                {CONDITIONS.map((cond) => {
                  const active = condition === cond;
                  return (
                    <button
                      key={cond}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setCondition(cond);
                        setOpenPicker(null);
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
                        {cond}
                      </span>
                      {active && (
                        <Check
                          aria-hidden="true"
                          className="w-3.5 h-3.5 text-[#CC4730]"
                          strokeWidth={2.2}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* 物品分类 */}
          <div>
            <button
              type="button"
              aria-expanded={openPicker === 'category'}
              aria-controls={categoryPanelId}
              onClick={() => togglePicker('category')}
              className="w-full px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-[#F7F8FA] transition cursor-pointer text-left"
            >
              <span className="text-[13.5px] font-medium text-[#181A1F]">
                闲置分类
              </span>
              <div className="flex items-center gap-1 text-xs">
                <span className="text-[#5E6470] font-medium">
                  {CATEGORY_OPTIONS[categoryIdx].label}
                </span>
                <ChevronRight
                  aria-hidden="true"
                  className={`w-4 h-4 text-[#8C93A0] transition-transform ${
                    openPicker === 'category' ? 'rotate-90' : ''
                  }`}
                  strokeWidth={1.8}
                />
              </div>
            </button>
            {openPicker === 'category' && (
              <div
                id={categoryPanelId}
                className="bg-[#F7F8FA] px-4 py-1 divide-y divide-black/[0.05] border-t border-black/[0.05]"
              >
                {CATEGORY_OPTIONS.map((opt, idx) => {
                  const active = categoryIdx === idx;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setCategoryIdx(idx);
                        setOpenPicker(null);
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
                        {opt.label}
                      </span>
                      {active && (
                        <Check
                          aria-hidden="true"
                          className="w-3.5 h-3.5 text-[#CC4730]"
                          strokeWidth={2.2}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* 交接方式 */}
          <div>
            <button
              type="button"
              aria-expanded={openPicker === 'delivery'}
              aria-controls={deliveryPanelId}
              onClick={() => togglePicker('delivery')}
              className="w-full px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-[#F7F8FA] transition cursor-pointer text-left"
            >
              <span className="text-[13.5px] font-medium text-[#181A1F]">
                流转方式
              </span>
              <div className="flex items-center gap-1 text-xs">
                <span className="text-[#5E6470] font-medium">
                  {DELIVERY_OPTIONS.find((d) => d.id === deliveryMode)?.title}
                </span>
                <ChevronRight
                  aria-hidden="true"
                  className={`w-4 h-4 text-[#8C93A0] transition-transform ${
                    openPicker === 'delivery' ? 'rotate-90' : ''
                  }`}
                  strokeWidth={1.8}
                />
              </div>
            </button>
            {openPicker === 'delivery' && (
              <div
                id={deliveryPanelId}
                className="bg-[#F7F8FA] px-4 py-1 divide-y divide-black/[0.05] border-t border-black/[0.05]"
              >
                {DELIVERY_OPTIONS.map((opt) => {
                  const active = deliveryMode === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setDeliveryMode(opt.id);
                        setOpenPicker(null);
                      }}
                      className="w-full py-2.5 flex items-center justify-between text-left cursor-pointer"
                    >
                      <div>
                        <p
                          className={`text-xs ${
                            active
                              ? 'text-[#C43E27] font-semibold'
                              : 'text-[#181A1F]'
                          }`}
                        >
                          {opt.title}
                        </p>
                        <p className="text-[11px] text-[#5E6470] mt-0.5">
                          {opt.subtitle}
                        </p>
                      </div>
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

          {/* 校内自提地点 + 自定义输入 */}
          <div>
            <button
              type="button"
              aria-expanded={openPicker === 'location'}
              aria-controls={locationPanelId}
              onClick={() => togglePicker('location')}
              className="w-full px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-[#F7F8FA] transition cursor-pointer text-left"
            >
              <div className="flex items-center gap-2 shrink-0">
                <CampusPinIcon className="w-4 h-4 text-[#5E6470] shrink-0" />
                <span className="text-[13.5px] font-medium text-[#181A1F]">
                  面交地点
                </span>
              </div>
              <div className="flex items-center gap-1 min-w-0 text-xs">
                <span className="text-[#5E6470] font-medium truncate">
                  {campusLocation.trim() || '点击输入自定义地点'}
                </span>
                <ChevronRight
                  aria-hidden="true"
                  className={`w-4 h-4 text-[#8C93A0] shrink-0 transition-transform ${
                    openPicker === 'location' ? 'rotate-90' : ''
                  }`}
                  strokeWidth={1.8}
                />
              </div>
            </button>
            {openPicker === 'location' && (
              <div
                id={locationPanelId}
                className="bg-[#F7F8FA] px-4 py-1 divide-y divide-black/[0.05] border-t border-black/[0.05]"
              >
                {locationOptions.map((loc) => {
                  const active = campusLocation === loc;
                  return (
                    <button
                      key={loc}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setCampusLocation(loc);
                        setErrorField(null);
                        setOpenPicker(null);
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
                      htmlFor="publish-custom-location-input"
                      className={
                        !locationOptions.includes(campusLocation)
                          ? 'text-[#C43E27] font-semibold'
                          : 'text-[#5E6470]'
                      }
                    >
                      自定义其他地点
                    </label>
                    {!locationOptions.includes(campusLocation) &&
                      campusLocation.trim() && (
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
                      id="publish-custom-location-input"
                      type="text"
                      value={
                        locationOptions.includes(campusLocation)
                          ? ''
                          : campusLocation
                      }
                      onChange={(e) => {
                        setCampusLocation(e.target.value);
                        if (errorField === 'location') setErrorField(null);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          if (e.nativeEvent.isComposing || e.keyCode === 229) {
                            return;
                          }
                          e.preventDefault();
                          if (campusLocation.trim()) {
                            setOpenPicker(null);
                          }
                        }
                      }}
                      maxLength={32}
                      placeholder={`如：${campus.slice(0, 2)}校区二饭西门`}
                      className="flex-1 min-w-0 h-10 px-3 rounded-xl bg-white border border-black/[0.12] text-sm text-[#181A1F] placeholder:text-[#8C93A0] focus:outline-none focus:border-[#CC4730]"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (!campusLocation.trim()) {
                          setCampusLocation(defaultLoc);
                        }
                        setOpenPicker(null);
                      }}
                      className="h-10 px-3.5 rounded-xl bg-[#181A1F] text-white text-xs font-medium shrink-0 cursor-pointer active:scale-95 transition"
                    >
                      确定
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* 底部固定发布 Dock */}
      <aside className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-30 bg-white/95 backdrop-blur-md border-t border-black/[0.06] px-4 pt-2.5 pb-3 pb-safe">
        <div className="flex items-center justify-center gap-1.5 mb-2.5">
          <button
            type="button"
            role="checkbox"
            aria-checked={agreed}
            aria-label="同意广东建院闲置流转自律公约"
            onClick={() => setAgreed((prev) => !prev)}
            className={`w-4 h-4 rounded flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
              agreed
                ? 'bg-[#CC4730] text-white'
                : 'bg-black/10 text-transparent'
            }`}
          >
            <Check className="w-3 h-3" strokeWidth={2.8} />
          </button>
          <p className="text-[11px] text-[#5E6470]">
            已阅读并同意{' '}
            <button
              type="button"
              onClick={() => setShowRulesModal(true)}
              className="text-[#C43E27] font-medium hover:underline cursor-pointer"
            >
              《广东建院闲置流转自律公约》
            </button>
          </p>
        </div>
        <button
          type="button"
          onClick={handlePublish}
          className="w-full h-11 bg-[#CC4730] hover:bg-[#B83B26] text-white text-sm font-semibold rounded-full active:scale-[0.98] transition-all shadow-[0_6px_18px_rgba(204,71,48,0.26)] cursor-pointer"
        >
          发布到建院广场
        </button>
      </aside>

      {/* Toast */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-[#181A1F]/92 text-white px-4 py-2 rounded-full flex items-center gap-1.5 shadow-lg"
        >
          <CheckCircle2
            aria-hidden="true"
            className="w-4 h-4 text-emerald-400 shrink-0"
          />
          <span className="text-xs font-medium whitespace-nowrap">
            {toastMsg}
          </span>
        </div>
      )}

      {/* 公约细则 Modal */}
      {showRulesModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="广东建院闲置流转自律公约"
          onClick={() => setShowRulesModal(false)}
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-5"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl p-5 max-w-sm w-full space-y-3 shadow-xl"
          >
            <h3 className="text-base font-bold text-[#181A1F]">
              《广东建院闲置流转自律公约》
            </h3>
            <ul className="text-xs text-[#5E6470] space-y-2 leading-relaxed list-disc pl-4">
              <li>仅限广东建设职业技术学院在读认证同学发布真实自用闲置。</li>
              <li>如实描述成色、入手来源及瑕疵，上传真实实拍照片。</li>
              <li>优先选择清远/广州校区公共区域（食堂、图书馆、宿舍架空层）当面验货自提。</li>
            </ul>
            <button
              type="button"
              onClick={() => setShowRulesModal(false)}
              className="w-full py-2.5 rounded-full bg-[#CC4730] hover:bg-[#B83B26] text-white text-xs font-semibold cursor-pointer"
            >
              我知道了
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
