import React, { useId, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronRight,
} from 'lucide-react';
import { WantedItem, buildWantedItem } from '../data/marketplaceData';
import { CampusPinIcon } from './CampusIcons';
import { PriceInputBox } from './PriceInputBox';

interface PostWantedViewProps {
  campus: '清远校区' | '广州校区';
  onBack: () => void;
  onPostSuccess: (newWanted: WantedItem) => void;
}

const WANTED_CATEGORIES: {
  value: WantedItem['category'];
  hint: string;
}[] = [
  { value: '宿舍生活好物', hint: '小家电、收纳架、台灯与日用器物' },
  { value: '建筑与工程绘图', hint: '丁字尺、比例尺、图板与测量仪具' },
  { value: '教材与考证', hint: '专业课本、专升本资料与历年真题' },
  { value: '数码配件', hint: '平板、耳机、键盘鼠标与充电外设' },
];

const DEPT_OPTIONS = [
  '建工系·大一',
  '市政工程·大二',
  '工程造价·大一',
  '机电工程·大二',
  '建筑设计·大三',
];

const WANTED_EXAMPLES: {
  title: string;
  category: WantedItem['category'];
  budgetMin: string;
  budgetMax: string;
  locationSuffix: string;
  desc: string;
}[] = [
  {
    title: '急收一套大一工程制图丁字尺+圆规套装',
    category: '建筑与工程绘图',
    budgetMin: '20',
    budgetMax: '35',
    locationSuffix: '桂香园宿舍',
    desc: '下周制图课急用，刻度清晰无缺角即可，宿舍区或教学楼下随时可自提。',
  },
  {
    title: '收一个500W内宿舍可用小电煮锅',
    category: '宿舍生活好物',
    budgetMin: '20',
    budgetMax: '35',
    locationSuffix: '榕香园/一食堂',
    desc: '平时宿舍煮面用，不跳闸、内胆无涂层脱落即可，支持当面通电验收。',
  },
  {
    title: '收全套二建建筑实务教材与划线笔记',
    category: '教材与考证',
    budgetMin: '15',
    budgetMax: '30',
    locationSuffix: '图文信息中心',
    desc: '备考急用，无严重缺页即可，图文信息中心大堂当面自提。',
  },
  {
    title: '收一副自习用头戴式无线降噪耳机',
    category: '数码配件',
    budgetMin: '120',
    budgetMax: '260',
    locationSuffix: '图文信息中心',
    desc: '图书馆看网课使用，降噪与续航正常即可，支持校内当面试听。',
  },
];

export const PostWantedView: React.FC<PostWantedViewProps> = ({
  campus,
  onBack,
  onPostSuccess,
}) => {
  const locationPresets =
    campus === '广州校区'
      ? [
          '广州校区 · 丛云路教学楼',
          '广州校区 · 学生公寓/一饭',
          '广州校区 · 实训楼大堂',
          '清远校区 · 桂香园宿舍',
        ]
      : [
          '清远校区 · 桂香园宿舍',
          '清远校区 · 榕香园/一食堂',
          '清远校区 · 图文信息中心',
          '广州校区 · 丛云路教学楼',
        ];

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] =
    useState<WantedItem['category']>('宿舍生活好物');
  const [budgetMin, setBudgetMin] = useState('20');
  const [budgetMax, setBudgetMax] = useState('35');
  const [location, setLocation] = useState(locationPresets[0]);
  const [userDept, setUserDept] = useState(DEPT_OPTIONS[0]);

  const [exampleIndex, setExampleIndex] = useState(0);
  const [openPicker, setOpenPicker] = useState<
    null | 'location' | 'category' | 'dept'
  >(null);

  const [errorMsg, setErrorMsg] = useState('');
  const [errorField, setErrorField] = useState<
    null | 'title' | 'budget' | 'location'
  >(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const headingId = useId();
  const titleErrorId = useId();
  const budgetErrorId = useId();
  const locationPanelId = useId();
  const categoryPanelId = useId();
  const deptPanelId = useId();

  const titleInputRef = useRef<HTMLInputElement | null>(null);
  const budgetMinRef = useRef<HTMLInputElement | null>(null);
  const customLocationRef = useRef<HTMLInputElement | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2000);
  };

  const togglePicker = (name: 'location' | 'category' | 'dept') => {
    setOpenPicker((prev) => (prev === name ? null : name));
  };

  const handleFillExample = () => {
    const sample = WANTED_EXAMPLES[exampleIndex % WANTED_EXAMPLES.length];
    setTitle(sample.title);
    setCategory(sample.category);
    setBudgetMin(sample.budgetMin);
    setBudgetMax(sample.budgetMax);
    setLocation(
      campus === '广州校区'
        ? locationPresets[exampleIndex % 3]
        : `${campus} · ${sample.locationSuffix}`
    );
    setDescription(sample.desc);
    setExampleIndex((prev) => prev + 1);
    setErrorMsg('');
    setErrorField(null);
    showToast('已填入参考示例，可按需微调');
  };

  const parsedMin = Number(budgetMin);
  const parsedMax = Number(budgetMax);
  const hasValidBudgetPreview =
    budgetMin.trim() !== '' &&
    budgetMax.trim() !== '' &&
    !Number.isNaN(parsedMin) &&
    !Number.isNaN(parsedMax) &&
    parsedMin >= 0 &&
    parsedMax > 0;
  const recommendedMid = hasValidBudgetPreview
    ? Math.round(
        (Math.min(parsedMin, parsedMax) + Math.max(parsedMin, parsedMax)) / 2
      )
    : null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedTitle = title.trim();
    if (trimmedTitle.length < 2) {
      setErrorMsg('请填写至少 2 个字的求购物品名称');
      setErrorField('title');
      titleInputRef.current?.focus();
      return;
    }

    const minNum = Number(budgetMin);
    const maxNum = Number(budgetMax);
    if (
      budgetMin.trim() === '' ||
      budgetMax.trim() === '' ||
      Number.isNaN(minNum) ||
      minNum < 0 ||
      Number.isNaN(maxNum) ||
      maxNum <= 0
    ) {
      setErrorMsg('请输入有效的心理预算范围（最高预算需大于 0）');
      setErrorField('budget');
      budgetMinRef.current?.focus();
      return;
    }

    const finalLocation = location.trim();
    if (!finalLocation) {
      setErrorMsg('请选择或输入校内自提地点');
      setErrorField('location');
      setOpenPicker('location');
      requestAnimationFrame(() => customLocationRef.current?.focus());
      return;
    }

    const result = buildWantedItem({
      title: trimmedTitle,
      category,
      budgetMin: minNum,
      budgetMax: maxNum,
      location: finalLocation,
      campus,
      userDept: userDept.trim() || DEPT_OPTIONS[0],
      description,
    });

    if (!result.valid || !result.item) {
      setErrorMsg(result.error || '请完善求购信息后再发布');
      setErrorField('title');
      titleInputRef.current?.focus();
      return;
    }

    setErrorMsg('');
    setErrorField(null);
    setIsSubmitting(true);
    showToast('发布成功，正在返回求购广场');
    setTimeout(() => {
      onPostSuccess(result.item!);
    }, 550);
  };

  return (
    <div className="bg-[#F4F5F7] text-[#181A1F] flex flex-col min-h-screen w-full relative antialiased">
      {/* 统一二级顶部导航栏 (h-12 px-3 grid) */}
      <header className="sticky top-0 w-full z-40 bg-white/95 backdrop-blur-md border-b border-black/[0.06] pt-safe">
        <div className="h-12 px-3 grid grid-cols-[40px_1fr_40px] items-center">
          <button
            type="button"
            aria-label="返回求购广场"
            onClick={onBack}
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#181A1F] hover:bg-[#F4F5F7] active:scale-95 transition cursor-pointer"
          >
            <ArrowLeft className="w-[21px] h-[21px]" strokeWidth={1.85} />
          </button>
          <h1
            id={headingId}
            className="text-[16px] font-semibold text-[#181A1F] text-center select-none"
          >
            发布求购
          </h1>
          <div className="w-10" />
        </div>
      </header>

      <main className="flex-1 px-4 pt-4 pb-36">
        <form
          id="post-wanted-form"
          aria-labelledby={headingId}
          onSubmit={handleSubmit}
          noValidate
          className="space-y-3.5"
        >
          {errorMsg && (
            <div
              role="alert"
              aria-live="polite"
              className="px-4 py-3 rounded-2xl bg-[#FFF3F0] border border-[#F4C2B8] text-xs text-[#C43E27] font-medium flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-1.5 min-w-0">
                <AlertCircle
                  aria-hidden="true"
                  className="w-4 h-4 text-[#CC4730] shrink-0"
                  strokeWidth={2}
                />
                <span>{errorMsg}</span>
              </div>
              <button
                type="button"
                onClick={handleFillExample}
                className="text-xs font-semibold text-[#C43E27] underline shrink-0 cursor-pointer"
              >
                填入示例
              </button>
            </div>
          )}

          {/* 【主卡片一】你想求购什么（最高视觉权重） */}
          <section className="bg-white rounded-2xl border border-black/[0.07] shadow-[0_4px_18px_rgba(15,23,42,0.04)] p-4 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <span className="w-1 h-4 rounded-full bg-[#CC4730]" />
                <label
                  htmlFor="wanted-title-input"
                  className="text-[14px] font-bold text-[#181A1F]"
                >
                  求购物品名称 <span aria-hidden="true" className="text-[#CC4730]">*</span>
                </label>
              </div>
              <button
                type="button"
                onClick={handleFillExample}
                className="px-2.5 py-1 rounded-lg bg-[#F4F5F7] hover:bg-[#EAECEF] text-[12px] font-medium text-[#5E6470] hover:text-[#181A1F] transition cursor-pointer"
              >
                填入示例
              </button>
            </div>

            <div className="space-y-1.5">
              <div
                className={`rounded-xl px-3.5 py-2.5 bg-[#F7F8FA] border transition-colors focus-within:bg-white ${
                  errorField === 'title'
                    ? 'border-[#CC4730] ring-1 ring-[#CC4730]/30'
                    : 'border-black/[0.08] focus-within:border-[#CC4730]'
                }`}
              >
                <input
                  ref={titleInputRef}
                  id="wanted-title-input"
                  name="wantedTitle"
                  type="text"
                  required
                  minLength={2}
                  maxLength={36}
                  enterKeyHint="next"
                  value={title}
                  aria-invalid={errorField === 'title'}
                  aria-describedby={errorField === 'title' ? titleErrorId : undefined}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    if (errorMsg) {
                      setErrorMsg('');
                      setErrorField(null);
                    }
                  }}
                  placeholder="例如：急收一套工程制图丁字尺与圆规"
                  className="w-full bg-transparent text-base font-semibold text-[#181A1F] placeholder:text-[#8C93A0] placeholder:font-normal focus:outline-none"
                />
              </div>
              {errorField === 'title' && (
                <p id={titleErrorId} className="text-[11px] text-[#C43E27] px-1">
                  请至少输入 2 个字描述你需要求购的物品
                </p>
              )}
            </div>

            <div className="space-y-1.5 pt-0.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="wanted-desc-input"
                  className="text-xs font-medium text-[#5E6470]"
                >
                  成色与交接要求（选填）
                </label>
                <span className="text-[11px] text-[#8C93A0] tabular-nums">
                  {description.length}/200
                </span>
              </div>
              <textarea
                id="wanted-desc-input"
                name="wantedDesc"
                rows={3}
                maxLength={200}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="写明成色底线、必备配件或方便下楼自提的时间..."
                className="w-full rounded-xl bg-[#F7F8FA] border border-black/[0.07] px-3.5 py-2.5 text-[14px] text-[#181A1F] placeholder:text-[#8C93A0] focus:bg-white focus:border-[#CC4730] focus:outline-none resize-y min-h-[84px] leading-relaxed transition-colors"
              />
            </div>
          </section>

          {/* 【主卡片二】心理预算区间（独立视觉焦点卡片，数字权重清晰） */}
          <section className="bg-white rounded-2xl border border-black/[0.07] shadow-[0_3px_14px_rgba(15,23,42,0.03)] p-4">
            <fieldset className="border-0 m-0 p-0 min-w-0">
              <legend className="sr-only">心理预算区间（元）</legend>
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="text-[14px] font-bold text-[#181A1F] block">
                    心理预算
                  </span>
                  <span className="text-xs text-[#5E6470] block mt-0.5 tabular-nums">
                    {recommendedMid !== null
                      ? `预估均价约 ¥${recommendedMid}`
                      : '填写可接受的收货价范围'}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0 tabular-nums">
                  <label htmlFor="wanted-budget-min" className="sr-only">
                    最低预算（元）
                  </label>
                  <PriceInputBox
                    id="wanted-budget-min"
                    name="budgetMin"
                    inputRef={budgetMinRef}
                    value={budgetMin}
                    onChange={(val) => {
                      setBudgetMin(val);
                      if (errorField === 'budget') {
                        setErrorMsg('');
                        setErrorField(null);
                      }
                    }}
                    placeholder="20"
                    min={0}
                    max={99999}
                    step="1"
                    inputMode="numeric"
                    enterKeyHint="next"
                    size="md"
                    tone="dark"
                    hasError={errorField === 'budget'}
                    ariaInvalid={errorField === 'budget'}
                    ariaDescribedBy={
                      errorField === 'budget' ? budgetErrorId : undefined
                    }
                  />
                  <span className="text-xs text-[#8C93A0] font-medium">—</span>
                  <label htmlFor="wanted-budget-max" className="sr-only">
                    最高预算（元）
                  </label>
                  <PriceInputBox
                    id="wanted-budget-max"
                    name="budgetMax"
                    value={budgetMax}
                    onChange={(val) => {
                      setBudgetMax(val);
                      if (errorField === 'budget') {
                        setErrorMsg('');
                        setErrorField(null);
                      }
                    }}
                    placeholder="35"
                    min={1}
                    max={99999}
                    step="1"
                    inputMode="numeric"
                    enterKeyHint="next"
                    size="md"
                    tone="dark"
                    hasError={errorField === 'budget'}
                    ariaInvalid={errorField === 'budget'}
                    ariaDescribedBy={
                      errorField === 'budget' ? budgetErrorId : undefined
                    }
                  />
                </div>
              </div>
              {errorField === 'budget' && (
                <p id={budgetErrorId} className="text-[11px] text-[#C43E27] mt-2">
                  请填写真实的心理预算数字，最高预算需大于 0
                </p>
              )}
            </fieldset>
          </section>

          {/* 【次卡片三】地点、分类与院系设置（低对比沉稳辅助信息） */}
          <section className="bg-white rounded-2xl border border-black/[0.07] shadow-[0_2px_10px_rgba(15,23,42,0.02)] overflow-hidden divide-y divide-black/[0.06]">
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
                    自提地点
                  </span>
                </div>
                <div className="flex items-center gap-1 min-w-0 text-xs">
                  <span className="text-[#5E6470] font-medium truncate">
                    {location.trim() || '点击输入自定义地点'}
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
                  {locationPresets.map((loc) => {
                    const active = location === loc;
                    return (
                      <button
                        key={loc}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setLocation(loc);
                          setOpenPicker(null);
                          if (errorField === 'location') {
                            setErrorMsg('');
                            setErrorField(null);
                          }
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
                        htmlFor="wanted-custom-location-input"
                        className={
                          !locationPresets.includes(location)
                            ? 'text-[#C43E27] font-semibold'
                            : 'text-[#5E6470]'
                        }
                      >
                        自定义其他地点
                      </label>
                      {!locationPresets.includes(location) &&
                        location.trim() && (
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
                        id="wanted-custom-location-input"
                        name="customLocation"
                        type="text"
                        value={
                          locationPresets.includes(location) ? '' : location
                        }
                        onChange={(e) => {
                          setLocation(e.target.value);
                          if (errorField === 'location') {
                            setErrorMsg('');
                            setErrorField(null);
                          }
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
                            if (location.trim()) {
                              setOpenPicker(null);
                            }
                          }
                        }}
                        maxLength={32}
                        enterKeyHint="done"
                        placeholder={`如：${campus.slice(0, 2)}校区二饭西门 / 3栋楼下`}
                        className="flex-1 min-w-0 h-10 px-3 rounded-xl bg-white border border-black/[0.12] text-sm text-[#181A1F] placeholder:text-[#8C93A0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CC4730]/60 focus:border-[#CC4730]"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (!location.trim()) {
                            setLocation(locationPresets[0]);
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

            {/* 求购分类 */}
            <div>
              <button
                type="button"
                aria-expanded={openPicker === 'category'}
                aria-controls={categoryPanelId}
                onClick={() => togglePicker('category')}
                className="w-full px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-[#F7F8FA] transition cursor-pointer text-left"
              >
                <span className="text-[13.5px] font-medium text-[#181A1F]">
                  求购分类
                </span>
                <div className="flex items-center gap-1 text-xs">
                  <span className="text-[#5E6470] font-medium">{category}</span>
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
                  {WANTED_CATEGORIES.map((opt) => {
                    const active = category === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setCategory(opt.value);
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
                            {opt.value}
                          </p>
                          <p className="text-[11px] text-[#5E6470] mt-0.5">
                            {opt.hint}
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

            {/* 院系年级身份 */}
            <div>
              <button
                type="button"
                aria-expanded={openPicker === 'dept'}
                aria-controls={deptPanelId}
                onClick={() => togglePicker('dept')}
                className="w-full px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-[#F7F8FA] transition cursor-pointer text-left"
              >
                <span className="text-[13.5px] font-medium text-[#181A1F]">
                  院系年级
                </span>
                <div className="flex items-center gap-1 min-w-0 text-xs">
                  <span className="text-[#5E6470] font-medium truncate">
                    {userDept.trim() || DEPT_OPTIONS[0]}
                  </span>
                  <ChevronRight
                    aria-hidden="true"
                    className={`w-4 h-4 text-[#8C93A0] shrink-0 transition-transform ${
                      openPicker === 'dept' ? 'rotate-90' : ''
                    }`}
                    strokeWidth={1.8}
                  />
                </div>
              </button>
              {openPicker === 'dept' && (
                <div
                  id={deptPanelId}
                  className="bg-[#F7F8FA] px-4 py-1 divide-y divide-black/[0.05] border-t border-black/[0.05]"
                >
                  {DEPT_OPTIONS.map((dept) => {
                    const active = userDept === dept;
                    return (
                      <button
                        key={dept}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setUserDept(dept);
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
                          {dept}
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
          </section>
        </form>
      </main>

      {/* 底部固定唯一主行动按钮 */}
      <aside className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-30 bg-white/95 backdrop-blur-md border-t border-black/[0.06] px-4 pt-2.5 pb-3 pb-safe">
        <p className="text-[11px] text-center text-[#5E6470] mb-2">
          将优先展示在「{campus} · 求购广场」，校友响应后可当面验货
        </p>
        <button
          type="submit"
          form="post-wanted-form"
          disabled={isSubmitting}
          className="w-full h-11 rounded-full bg-[#CC4730] hover:bg-[#B83B26] text-white text-sm font-semibold shadow-[0_6px_18px_rgba(204,71,48,0.26)] active:scale-[0.98] transition cursor-pointer disabled:opacity-70"
        >
          {isSubmitting ? '正在发布...' : '确认发布求购'}
        </button>
      </aside>

      {/* 轻量 Toast 提示 */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 bg-[#181A1F]/92 backdrop-blur-md text-white text-xs font-medium px-4 py-2.5 rounded-full shadow-lg flex items-center gap-1.5 whitespace-nowrap"
        >
          <CheckCircle2
            aria-hidden="true"
            className="w-4 h-4 text-emerald-400 shrink-0"
            strokeWidth={2}
          />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};
