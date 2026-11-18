import React, { useState } from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import { CampusPinIcon } from './CampusIcons';

interface CampusSelectViewProps {
  currentCampus: '清远校区' | '广州校区';
  onBack: () => void;
  onSelectCampus: (campus: '清远校区' | '广州校区') => void;
}

const CAMPUS_LIST: {
  id: '清远校区' | '广州校区';
  name: string;
  subtitle: string;
  address: string;
  pickupNote: string;
}[] = [
  {
    id: '清远校区',
    name: '清远校区',
    subtitle: '省职教城主校区',
    address: '清远市清城区环城东路北38号',
    pickupNote: '常设自提点：桂香园、榕香园宿舍区、图文信息中心、一食堂门口',
  },
  {
    id: '广州校区',
    name: '广州校区',
    subtitle: '白云丛云路校区',
    address: '广州市白云区丛云路306号',
    pickupNote: '常设自提点：丛云路教学楼架空层、学生公寓、实训楼大堂',
  },
];

export const CampusSelectView: React.FC<CampusSelectViewProps> = ({
  currentCampus,
  onBack,
  onSelectCampus,
}) => {
  const [selected, setSelected] = useState<'清远校区' | '广州校区'>(currentCampus);

  const handleConfirm = () => {
    onSelectCampus(selected);
    onBack();
  };

  return (
    <div className="w-full min-h-screen flex flex-col bg-[#F8F9FA] relative pb-28 antialiased">
      {/* 极简顶部导航 */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-black/[0.04]">
        <div className="h-12 px-3 grid grid-cols-[40px_1fr_40px] items-center">
          <button
            type="button"
            aria-label="返回"
            onClick={onBack}
            className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-container-low active:scale-95 transition cursor-pointer"
          >
            <ArrowLeft className="w-[21px] h-[21px]" strokeWidth={1.85} />
          </button>
          <h1 className="text-[16px] font-semibold text-on-surface text-center">
            切换所在校区
          </h1>
          <div className="w-10" />
        </div>
      </header>

      <main className="px-4 pt-5 space-y-3.5 flex-1">
        {CAMPUS_LIST.map((item) => {
          const isSelected = selected === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(item.id)}
              className={`w-full rounded-2xl p-5 text-left transition-all cursor-pointer border ${
                isSelected
                  ? 'bg-white border-primary ring-1 ring-primary/15 shadow-[0_6px_20px_rgba(233,120,101,0.08)]'
                  : 'bg-white border-black/[0.04] shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:border-black/[0.1]'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? 'bg-[#FFF2EF] text-primary'
                        : 'bg-[#F4F5F7] text-secondary'
                    }`}
                  >
                    <CampusPinIcon duotone={isSelected} className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-[16px] font-bold text-on-surface tracking-tight">
                      {item.name}
                    </h2>
                    <p className="text-xs text-secondary mt-0.5">
                      {item.subtitle} · {item.address}
                    </p>
                  </div>
                </div>

                {/* 右侧极简勾选圆点 */}
                <div
                  className={`w-5 h-5 rounded-full flex items-center justify-center border shrink-0 mt-1 transition-all ${
                    isSelected
                      ? 'bg-primary border-primary text-white'
                      : 'border-black/15 bg-white'
                  }`}
                >
                  {isSelected && <Check className="w-3 h-3" strokeWidth={2.6} />}
                </div>
              </div>

              <p className="mt-3.5 pt-3 border-t border-black/[0.04] text-xs text-secondary leading-relaxed">
                {item.pickupNote}
              </p>
            </button>
          );
        })}

        <p className="pt-2 px-2 text-center text-[11.5px] text-outline leading-relaxed">
          切换后首页好物、求购与校园面交点将优先展示所选校区内容
        </p>
      </main>

      {/* 底部确认按钮 */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white/95 backdrop-blur-md border-t border-black/[0.04] px-4 py-3 z-30 pb-safe">
        <button
          type="button"
          onClick={handleConfirm}
          className="w-full h-11 rounded-full bg-primary hover:opacity-95 text-white text-sm font-semibold shadow-[0_4px_14px_rgba(233,120,101,0.28)] active:scale-[0.98] transition cursor-pointer"
        >
          {selected === currentCampus
            ? `保持当前「${selected}」`
            : `确认切换至「${selected}」`}
        </button>
      </div>
    </div>
  );
};
