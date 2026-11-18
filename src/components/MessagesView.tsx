import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { ConversationItem, ScreenId } from '../data/marketplaceData';
import {
  MarkAllReadIcon,
  MeetupClockIcon,
  OfficialAssistantBadgeIcon,
} from './CampusIcons';

interface MessagesViewProps {
  conversations: ConversationItem[];
  onSelectConversation: (conv: ConversationItem) => void;
  onClearUnread: () => void;
  onNavigate: (screen: ScreenId) => void;
}

export const MessagesView: React.FC<MessagesViewProps> = ({
  conversations,
  onSelectConversation,
  onClearUnread,
  onNavigate,
}) => {
  const [filterTab, setFilterTab] = useState<'all' | 'meetup' | 'system'>('all');
  const [showMeetupDetail, setShowMeetupDetail] = useState(false);

  const unreadTotal = conversations.reduce((sum, c) => sum + c.unreadCount, 0);

  const filteredList = conversations.filter((c) => {
    if (filterTab === 'meetup') {
      return c.statusType === 'negotiating' || c.statusType === 'waiting';
    }
    if (filterTab === 'system') {
      return c.statusType === 'official';
    }
    return true;
  });

  return (
    <div className="w-full min-h-screen bg-[#F8F9FA] text-[#1F2937] relative flex flex-col pb-28 antialiased">
      {/* 顶部极简导航与文本分段切换 */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md pt-3 px-5 border-b border-black/[0.04]">
        <div className="flex items-center justify-between h-10">
          <div className="flex items-baseline gap-2">
            <h1 className="text-[18px] font-bold text-gray-900 tracking-tight">
              消息
            </h1>
            {unreadTotal > 0 && (
              <span className="text-xs text-primary font-medium tabular-nums">
                {unreadTotal}条未读
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClearUnread}
            aria-label="全部标为已读"
            className="p-2 -mr-2 rounded-full text-secondary hover:bg-black/[0.04] hover:text-gray-900 transition active:scale-95 cursor-pointer"
            title="全部标为已读"
          >
            <MarkAllReadIcon className="w-5 h-5" />
          </button>
        </div>

        {/* 清爽无边框下划线筛选栏（去掉多余胶囊标签块） */}
        <div className="flex items-center gap-6 mt-2.5">
          {(
            [
              { id: 'all', label: '全部消息' },
              { id: 'meetup', label: '面交待约' },
              { id: 'system', label: '系统通知' },
            ] as const
          ).map((tab) => {
            const active = filterTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilterTab(tab.id)}
                className={`relative pb-2.5 text-[13px] transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'font-semibold text-gray-900'
                    : 'font-normal text-gray-400 hover:text-gray-700'
                }`}
              >
                {tab.label}
                {active && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-[2.5px] rounded-full bg-primary" />
                )}
              </button>
            );
          })}
        </div>
      </header>

      {/* 主体消息流 */}
      <main className="flex-1 px-4 pt-3.5 space-y-3">
        {/* 轻量今日面交提醒条（无红盒标签堆叠） */}
        <button
          type="button"
          onClick={() => {
            const chenConv = conversations.find((c) => c.id === 'conv-chen');
            if (chenConv) onSelectConversation(chenConv);
            else setShowMeetupDetail(true);
          }}
          className="w-full text-left bg-[#FFF8F6] rounded-2xl border border-rose-200/50 flex items-center justify-between px-3.5 py-3 hover:bg-[#FFF3EF] active:scale-[0.99] transition cursor-pointer"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-white border border-rose-100 flex items-center justify-center text-[#9C3D28] shrink-0">
              <MeetupClockIcon className="w-[19px] h-[19px]" />
            </div>
            <div className="min-w-0">
              <p className="text-[12.5px] font-semibold text-gray-900 truncate">
                今日 18:30 面交约定
              </p>
              <p className="text-[11.5px] text-gray-500 truncate mt-0.5">
                清远·桂园宿舍楼下 · 自用 iPad 9代
              </p>
            </div>
          </div>
          <div className="flex items-center gap-0.5 text-xs font-medium text-primary shrink-0 pl-2">
            <span>查看</span>
            <ChevronRight className="w-3.5 h-3.5" strokeWidth={2} />
          </div>
        </button>

        {/* 消息会话列表（干净2行排版 + 纯净缩略图，无杂乱小标签） */}
        <div className="bg-white rounded-2xl border border-black/[0.04] shadow-[0_2px_10px_rgba(0,0,0,0.02)] overflow-hidden divide-y divide-black/[0.04]">
          {filteredList.length === 0 ? (
            <div className="py-12 text-center text-xs text-gray-400">
              当前分类暂无消息
            </div>
          ) : (
            filteredList.map((conv) => (
              <button
                key={conv.id}
                type="button"
                onClick={() => onSelectConversation(conv)}
                className="w-full text-left flex items-center justify-between gap-3 px-4 py-3.5 hover:bg-gray-50/70 active:bg-gray-50 transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  {/* 头像与简约未读点 */}
                  <div className="relative shrink-0">
                    {conv.statusType === 'official' ? (
                      <div className="w-12 h-12 rounded-full bg-[#FFF4F1] border border-rose-200/60 flex items-center justify-center">
                        <OfficialAssistantBadgeIcon className="w-7 h-7" />
                      </div>
                    ) : (
                      <img
                        src={conv.avatar}
                        alt={conv.userName}
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 rounded-full object-cover border border-black/[0.05]"
                      />
                    )}
                    {conv.unreadCount > 0 &&
                      (conv.statusType === 'official' ? (
                        <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-[#E97865] rounded-full ring-2 ring-white" />
                      ) : (
                        <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 bg-[#E0634B] text-white text-[10px] font-bold rounded-full flex items-center justify-center ring-2 ring-white tabular-nums">
                          {conv.unreadCount}
                        </span>
                      ))}
                  </div>

                  {/* 中间：纯净两行文本（姓名+时间 / 最新一句话） */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <h3 className="text-[14.5px] font-semibold text-gray-900 truncate">
                          {conv.userName}
                        </h3>
                        {conv.statusType === 'official' && (
                          <span className="text-[10.5px] text-primary font-medium shrink-0">
                            · 官方
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-gray-400 shrink-0 whitespace-nowrap tabular-nums">
                        {conv.timeAgo}
                      </span>
                    </div>

                    <p
                      className={`text-[12.5px] mt-1 truncate ${
                        conv.unreadCount > 0
                          ? 'text-gray-700 font-medium'
                          : 'text-gray-400'
                      }`}
                    >
                      {conv.statusType === 'negotiating' && (
                        <span className="text-[#E0634B] mr-1">[面交协商]</span>
                      )}
                      {conv.lastMessage}
                    </p>
                  </div>
                </div>

                {/* 右侧：干净无压字遮挡的商品微缩图 */}
                {conv.productThumb && conv.statusType !== 'official' && (
                  <img
                    src={conv.productThumb}
                    alt={conv.productTitle || '关联商品'}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-xl object-cover shrink-0 border border-black/[0.05] group-hover:scale-105 transition-transform"
                  />
                )}
              </button>
            ))
          )}
        </div>

        {/* 底部安全保障轻提示 */}
        <p className="pt-4 pb-2 text-center text-[11px] text-gray-400">
          广东建设职业技术学院 · 校内当面验货流转
        </p>
      </main>

      {showMeetupDetail && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-5"
        >
          <div className="bg-white rounded-2xl p-5 max-w-sm w-full space-y-3">
            <h3 className="text-sm font-bold text-gray-900">今日面交约定详情</h3>
            <p className="text-xs text-gray-600">
              18:30 · 清远校区桂园宿舍楼下 · 自用iPad 9代 (¥1350)
            </p>
            <button
              type="button"
              onClick={() => setShowMeetupDetail(false)}
              className="w-full py-2.5 rounded-full bg-primary text-white text-xs font-semibold cursor-pointer"
            >
              知道了
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
