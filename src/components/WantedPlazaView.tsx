import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  Inbox,
  MessageCircle,
  SquarePen,
} from 'lucide-react';
import {
  ScreenId,
  WantedItem,
  filterWantedItems,
} from '../data/marketplaceData';
import { CampusPinIcon, SearchGlassIcon } from './CampusIcons';

interface WantedPlazaViewProps {
  wantedItems: WantedItem[];
  campus: '清远校区' | '广州校区';
  respondedWantedIds?: string[];
  justPostedBanner?: string | null;
  onDismissBanner?: () => void;
  onToggleCampus: () => void;
  onRespondWanted: (item: WantedItem) => void;
  onOpenWantedChat?: (item: WantedItem) => void;
  onDeleteWanted?: (id: string) => void;
  onNavigate: (screen: ScreenId) => void;
  unreadTotal: number;
}

export const WantedPlazaView: React.FC<WantedPlazaViewProps> = ({
  wantedItems,
  campus,
  respondedWantedIds = [],
  justPostedBanner,
  onDismissBanner,
  onRespondWanted,
  onOpenWantedChat,
  onDeleteWanted,
  onNavigate,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [campusScope, setCampusScope] = useState<'current' | 'all'>('current');

  const sortWanted = (list: WantedItem[]) => {
    const campusKey = campus.replace('校区', '');
    return [...list].sort((a, b) => {
      const aMine =
        a.userName === '嚼不断的浓痰' || a.timeAgo === '刚刚' ? 2 : 0;
      const bMine =
        b.userName === '嚼不断的浓痰' || b.timeAgo === '刚刚' ? 2 : 0;
      if (aMine !== bMine) return bMine - aMine;
      const aMatch =
        a.campus.includes(campusKey) || a.location.includes(campusKey) ? 1 : 0;
      const bMatch =
        b.campus.includes(campusKey) || b.location.includes(campusKey) ? 1 : 0;
      return bMatch - aMatch;
    });
  };

  const currentCampusItems = sortWanted(
    filterWantedItems(wantedItems, searchQuery, 'all', campus)
  );
  const allCampusItems = sortWanted(
    filterWantedItems(wantedItems, searchQuery, 'all', 'all')
  );
  const filteredWanted =
    campusScope === 'current' ? currentCampusItems : allCampusItems;

  const handleOpenPostWanted = () => {
    setSearchQuery('');
    onNavigate('post-wanted');
  };

  return (
    <div className="w-full min-h-screen bg-[#F4F5F7] text-[#181A1F] font-sans flex flex-col relative antialiased pb-32">
      {/* 顶部吸顶区域：统一校区入口 + 搜索 + 校区范围切换栏 */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md px-5 pt-3 border-b border-black/[0.06]">
        {/* 页面标题与校区选择（与首页一致：点击进入校区选择二级页） */}
        <div className="h-10 flex items-center justify-between gap-3">
          <h1 className="text-[18px] font-bold text-[#181A1F] tracking-tight">
            求购广场
          </h1>
          <button
            type="button"
            onClick={() => onNavigate('campus')}
            aria-label={`切换所在校区，当前为${campus}`}
            className="flex items-center gap-1 py-1 pl-2 pr-1 rounded-full hover:bg-[#F4F5F7] active:scale-95 transition cursor-pointer group shrink-0"
          >
            <CampusPinIcon
              duotone
              className="w-[16px] h-[16px] text-[#E0634B] shrink-0"
            />
            <span className="text-[14px] font-semibold text-[#181A1F] whitespace-nowrap">
              {campus}
            </span>
            <ChevronDown
              aria-hidden="true"
              className="w-4 h-4 text-[#5E6470] group-hover:translate-y-0.5 transition-transform"
              strokeWidth={1.85}
            />
          </button>
        </div>

        {/* 搜索栏 */}
        <div className="mt-2.5">
          <div className="relative flex items-center h-9 w-full rounded-full bg-[#F2F3F5] px-3.5 transition-all focus-within:bg-white focus-within:ring-2 focus-within:ring-[#CC4730]/35">
            <SearchGlassIcon className="w-4 h-4 text-[#7C8391] mr-2 shrink-0" />
            <input
              aria-label="搜索求购需求"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索急需的制图仪、小电锅、教材…"
              className="w-full bg-transparent border-none p-0 text-[13px] text-[#181A1F] placeholder:text-[#8C93A0] focus:outline-none focus:ring-0"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-[11px] text-[#5E6470] hover:text-[#181A1F] px-1 shrink-0 cursor-pointer"
              >
                清除
              </button>
            )}
          </div>
        </div>

        {/* 校区范围切换栏（干净下划线分段，无小标签） */}
        <div className="flex items-center justify-between gap-4 mt-3">
          <div className="flex items-center gap-6" role="tablist" aria-label="求购校区范围">
            <button
              type="button"
              role="tab"
              aria-selected={campusScope === 'current'}
              onClick={() => setCampusScope('current')}
              className={`relative pb-2.5 text-[13px] transition-colors whitespace-nowrap cursor-pointer ${
                campusScope === 'current'
                  ? 'font-semibold text-[#181A1F]'
                  : 'font-normal text-[#7C8391] hover:text-[#181A1F]'
              }`}
            >
              <span>{campus}</span>
              <span
                className={`ml-1 text-[11px] tabular-nums ${
                  campusScope === 'current' ? 'text-[#CC4730]' : 'text-[#8C93A0]'
                }`}
              >
                {currentCampusItems.length}
              </span>
              {campusScope === 'current' && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-[2.5px] rounded-full bg-[#CC4730]" />
              )}
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={campusScope === 'all'}
              onClick={() => setCampusScope('all')}
              className={`relative pb-2.5 text-[13px] transition-colors whitespace-nowrap cursor-pointer ${
                campusScope === 'all'
                  ? 'font-semibold text-[#181A1F]'
                  : 'font-normal text-[#7C8391] hover:text-[#181A1F]'
              }`}
            >
              <span>全校求购</span>
              <span
                className={`ml-1 text-[11px] tabular-nums ${
                  campusScope === 'all' ? 'text-[#CC4730]' : 'text-[#8C93A0]'
                }`}
              >
                {allCampusItems.length}
              </span>
              {campusScope === 'all' && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-[2.5px] rounded-full bg-[#CC4730]" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* 发布成功反馈通知 */}
      {justPostedBanner && (
        <div
          role="status"
          aria-live="polite"
          className="mx-4 mt-3 px-3.5 py-2.5 rounded-2xl bg-emerald-50 border border-emerald-200/70 flex items-center justify-between gap-2"
        >
          <div className="flex items-center gap-2 min-w-0">
            <CheckCircle2
              aria-hidden="true"
              className="w-[17px] h-[17px] text-emerald-700 shrink-0"
              strokeWidth={2}
            />
            <p className="text-xs font-medium text-emerald-900 truncate">
              {justPostedBanner}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onDismissBanner?.()}
            className="text-[11px] text-emerald-800 font-semibold hover:underline shrink-0 cursor-pointer"
          >
            关闭
          </button>
        </div>
      )}

      {/* 主求购列表 */}
      <main className="px-4 pt-3.5 space-y-3 flex-1">
        {filteredWanted.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center space-y-2.5 border border-black/[0.06] shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
            <div className="w-12 h-12 mx-auto rounded-full bg-[#F4F5F7] flex items-center justify-center text-[#7C8391]">
              <Inbox className="w-6 h-6" strokeWidth={1.75} />
            </div>
            <p className="text-[14px] font-semibold text-[#181A1F]">
              {campusScope === 'current'
                ? `${campus}暂无匹配的求购需求`
                : '暂无匹配的求购需求'}
            </p>
            <p className="text-xs text-[#5E6470] max-w-xs mx-auto">
              你可以发布一条求购，或查看全校两校区的其他求购帖
            </p>
            <div className="pt-1 flex items-center justify-center gap-2.5">
              {campusScope === 'current' && allCampusItems.length > 0 && (
                <button
                  type="button"
                  onClick={() => setCampusScope('all')}
                  className="px-4 py-2 rounded-full bg-[#F4F5F7] text-[#181A1F] text-xs font-medium hover:bg-[#EAECEF] transition cursor-pointer"
                >
                  查看全校求购
                </button>
              )}
              <button
                type="button"
                onClick={handleOpenPostWanted}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#CC4730] text-white text-xs font-semibold hover:bg-[#B83B26] active:scale-95 transition-all cursor-pointer"
              >
                <SquarePen className="w-[14px] h-[14px]" strokeWidth={2} />
                <span>发布一条求购</span>
              </button>
            </div>
          </div>
        ) : (
          filteredWanted.map((item) => {
            const isMine =
              item.userName === '嚼不断的浓痰' || item.timeAgo === '刚刚';
            const hasResponded = respondedWantedIds.includes(item.id);

            const handleCardAction = () => {
              if (isMine) return;
              if (hasResponded && onOpenWantedChat) {
                onOpenWantedChat(item);
                return;
              }
              onRespondWanted(item);
            };

            return (
              <article
                key={item.id}
                role={!isMine ? 'button' : undefined}
                tabIndex={!isMine ? 0 : undefined}
                onClick={handleCardAction}
                onKeyDown={(e) => {
                  if (!isMine && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    handleCardAction();
                  }
                }}
                className={`bg-white rounded-2xl p-4 border transition-all ${
                  isMine
                    ? 'border-[#CC4730]/35 ring-1 ring-[#CC4730]/10 shadow-[0_4px_16px_rgba(204,71,48,0.08)]'
                    : 'border-black/[0.06] shadow-[0_2px_10px_rgba(15,23,42,0.03)] hover:shadow-md active:scale-[0.99] cursor-pointer'
                }`}
              >
                {/* 顶部：发布者信息与发布时间 */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      style={{
                        backgroundColor: item.avatarBg,
                        color: item.avatarText,
                      }}
                      className="w-8 h-8 rounded-full font-semibold text-xs flex items-center justify-center shrink-0"
                    >
                      {item.userSurname}
                    </div>
                    <div className="min-w-0 truncate">
                      <span className="text-[13px] font-semibold text-[#181A1F]">
                        {item.userName}
                      </span>
                      <span className="text-[11.5px] text-[#5E6470] ml-1.5">
                        · {item.userDept}
                      </span>
                    </div>
                  </div>
                  <span className="text-[11px] text-[#8C93A0] shrink-0 whitespace-nowrap">
                    {isMine ? '我的求购 · 刚刚' : item.timeAgo}
                  </span>
                </div>

                {/* 标题与预期预算 */}
                <div className="mt-2.5 flex items-baseline justify-between gap-3">
                  <h2 className="text-[15px] font-semibold text-[#181A1F] leading-snug line-clamp-2">
                    {item.title}
                  </h2>
                  <div className="shrink-0 text-right tabular-nums whitespace-nowrap">
                    <span className="text-[11px] text-[#5E6470] mr-1">预算</span>
                    <span className="text-[17px] font-bold text-[#CC4730]">
                      {item.budgetText}
                    </span>
                  </div>
                </div>

                {/* 详细描述 */}
                {item.description && (
                  <p className="text-[12.5px] text-[#5E6470] mt-1.5 leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                )}

                {/* 底部：自提位置与操作按钮 */}
                <div className="flex items-center justify-between pt-3 mt-3 border-t border-black/[0.06] gap-2">
                  <div className="flex items-center gap-1 text-[11.5px] text-[#5E6470] min-w-0">
                    <CampusPinIcon className="w-3.5 h-3.5 text-[#7C8391] shrink-0" />
                    <span className="truncate">{item.location}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {isMine ? (
                      <>
                        <span className="text-[11px] text-[#5E6470]">
                          等待校友响应
                        </span>
                        {onDeleteWanted && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onDeleteWanted(item.id);
                            }}
                            className="px-2.5 py-1 rounded-full bg-[#F4F5F7] text-[#5E6470] hover:text-[#CC4730] text-[11px] font-medium transition cursor-pointer"
                          >
                            撤回
                          </button>
                        )}
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCardAction();
                        }}
                        className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-[12px] font-semibold active:scale-95 transition-all whitespace-nowrap cursor-pointer ${
                          hasResponded
                            ? 'bg-emerald-50 text-[#047857] hover:bg-emerald-100'
                            : 'bg-[#FFF3F0] text-[#C43E27] hover:bg-[#CC4730] hover:text-white'
                        }`}
                      >
                        <MessageCircle className="w-3.5 h-3.5" strokeWidth={2} />
                        <span>{hasResponded ? '去沟通' : '我有闲置'}</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })
        )}
      </main>

      {/* 右下角悬浮发求购按钮 */}
      <aside className="fixed bottom-22 left-1/2 -translate-x-1/2 w-full max-w-[430px] px-4 pointer-events-none z-30 flex justify-end">
        <button
          type="button"
          onClick={handleOpenPostWanted}
          className="pointer-events-auto flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#181A1F] hover:bg-[#CC4730] text-white shadow-[0_6px_20px_rgba(15,23,42,0.22)] active:scale-95 transition-all cursor-pointer"
        >
          <SquarePen className="w-4 h-4" strokeWidth={2} />
          <span className="text-[12.5px] font-semibold whitespace-nowrap">
            发求购
          </span>
        </button>
      </aside>
    </div>
  );
};
