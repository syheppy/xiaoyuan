import React from 'react';

interface NavIconProps {
  active?: boolean;
  className?: string;
}

/* ============================================================================
 * 1. 底部主导航栏图标 (BottomNavBar)
 * ============================================================================ */

/**
 * 底部导航 · 首页（柔和双色校园小筑）
 */
export const NavHomeIcon: React.FC<NavIconProps> = ({
  active = false,
  className = 'w-[22px] h-[22px]',
}) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={active ? 1.9 : 1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path
      d="M4 10.2L12 3.8l8 6.4V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8.8z"
      fill={active ? 'currentColor' : 'none'}
      fillOpacity={active ? 0.16 : 0}
    />
    <path d="M9.5 21v-5.5a2.5 2.5 0 0 1 5 0V21" />
  </svg>
);

/**
 * 底部导航 · 求购（心愿便签板，选中呈柔和双色填充）
 */
export const NavWantedIcon: React.FC<NavIconProps> = ({
  active = false,
  className = 'w-[22px] h-[22px]',
}) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={active ? 1.9 : 1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect
      x="5"
      y="4.5"
      width="14"
      height="16.5"
      rx="3"
      fill={active ? 'currentColor' : 'none'}
      fillOpacity={active ? 0.16 : 0}
    />
    <path d="M9.5 4.5v-.5a2.5 2.5 0 0 1 5 0v.5" />
    <path d="M9 11h6" />
    <path d="M9 15h4" />
    <circle
      cx="16.5"
      cy="16.5"
      r="1.2"
      fill={active ? 'currentColor' : 'none'}
    />
  </svg>
);

/**
 * 底部导航 · 消息（圆润双色聊天气泡）
 */
export const NavMessagesIcon: React.FC<NavIconProps> = ({
  active = false,
  className = 'w-[22px] h-[22px]',
}) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={active ? 1.9 : 1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path
      d="M4.5 11.8c0-4 3.4-7.3 7.5-7.3s7.5 3.3 7.5 7.3-3.4 7.3-7.5 7.3c-1.1 0-2.2-.2-3.2-.7L4.8 20l1.1-3.3c-.9-1.4-1.4-3-1.4-4.9z"
      fill={active ? 'currentColor' : 'none'}
      fillOpacity={active ? 0.16 : 0}
    />
    <circle cx="9.2" cy="11.8" r="0.8" fill="currentColor" stroke="none" />
    <circle cx="12" cy="11.8" r="0.8" fill="currentColor" stroke="none" />
    <circle cx="14.8" cy="11.8" r="0.8" fill="currentColor" stroke="none" />
  </svg>
);

/**
 * 底部导航 · 我的（校园用户轮廓）
 */
export const NavProfileIcon: React.FC<NavIconProps> = ({
  active = false,
  className = 'w-[22px] h-[22px]',
}) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={active ? 1.9 : 1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle
      cx="12"
      cy="8"
      r="3.6"
      fill={active ? 'currentColor' : 'none'}
      fillOpacity={active ? 0.16 : 0}
    />
    <path
      d="M5.2 19.8c0-3.2 3-5.3 6.8-5.3s6.8 2.1 6.8 5.3a.9.9 0 0 1-.9.9H6.1a.9.9 0 0 1-.9-.9z"
      fill={active ? 'currentColor' : 'none'}
      fillOpacity={active ? 0.16 : 0}
    />
  </svg>
);

/* ============================================================================
 * 2. 首页 4 大校园专区定制微双色图标 (HomeView 金刚区)
 * ============================================================================ */

/**
 * 毕业清仓（打包纸箱 + 毕业学士帽）
 */
export const ZoneGraduationIcon: React.FC<{ className?: string }> = ({
  className = 'w-7 h-7',
}) => (
  <svg
    className={className}
    viewBox="0 0 28 28"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect
      x="5.5"
      y="12.5"
      width="17"
      height="11"
      rx="2.6"
      fill="#F59E0B"
      fillOpacity="0.18"
      stroke="#D97706"
      strokeWidth="1.75"
    />
    <path d="M11.5 12.5v3.5h5v-3.5" stroke="#D97706" strokeWidth="1.6" />
    <path
      d="M14 3.5l7.5 3.3-7.5 3.3-7.5-3.3L14 3.5z"
      fill="#F59E0B"
      fillOpacity="0.28"
      stroke="#B45309"
      strokeWidth="1.65"
    />
    <path d="M21.5 6.8v3.6" stroke="#B45309" strokeWidth="1.6" />
  </svg>
);

/**
 * 新生专区（温暖宿舍小台灯 + 微光）
 */
export const ZoneFreshmanIcon: React.FC<{ className?: string }> = ({
  className = 'w-7 h-7',
}) => (
  <svg
    className={className}
    viewBox="0 0 28 28"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path
      d="M9.5 6.5h9l2 6.8H7.5l2-6.8z"
      fill="#E97865"
      fillOpacity="0.22"
      stroke="#D9533D"
      strokeWidth="1.75"
    />
    <path d="M14 13.3v7.2" stroke="#D9533D" strokeWidth="1.75" />
    <path
      d="M9.5 22.5a4.5 2 0 0 1 9 0H9.5z"
      fill="#E97865"
      fillOpacity="0.28"
      stroke="#D9533D"
      strokeWidth="1.7"
    />
    <path d="M11 16.2l-.7 1.3" stroke="#E0634B" strokeWidth="1.5" />
    <path d="M17 16.2l.7 1.3" stroke="#E0634B" strokeWidth="1.5" />
    <circle cx="22.5" cy="6.5" r="1.1" fill="#E97865" />
  </svg>
);

/**
 * 教材课件（带重点划线与书签的课本）
 */
export const ZoneTextbookIcon: React.FC<{ className?: string }> = ({
  className = 'w-7 h-7',
}) => (
  <svg
    className={className}
    viewBox="0 0 28 28"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect
      x="6"
      y="4.5"
      width="16"
      height="18.5"
      rx="2.6"
      fill="#3B82F6"
      fillOpacity="0.16"
      stroke="#2563EB"
      strokeWidth="1.75"
    />
    <path d="M10 4.5v18.5" stroke="#2563EB" strokeWidth="1.6" />
    <path
      d="M15.5 4.5v6.2l1.8-1.3 1.8 1.3V4.5"
      fill="#3B82F6"
      fillOpacity="0.35"
      stroke="#1D4ED8"
      strokeWidth="1.5"
    />
    <path d="M13 14.5h5.5" stroke="#2563EB" strokeWidth="1.7" />
    <path d="M13 18h4" stroke="#60A5FA" strokeWidth="1.9" />
  </svg>
);

/**
 * 免费互助（校内流转小礼盒 + 循环流转弧）
 */
export const ZoneFreebieIcon: React.FC<{ className?: string }> = ({
  className = 'w-7 h-7',
}) => (
  <svg
    className={className}
    viewBox="0 0 28 28"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect
      x="8.2"
      y="11"
      width="11.6"
      height="10.2"
      rx="2.2"
      fill="#10B981"
      fillOpacity="0.18"
      stroke="#059669"
      strokeWidth="1.75"
    />
    <path d="M14 11v10.2" stroke="#059669" strokeWidth="1.6" />
    <path d="M8.2 15h11.6" stroke="#059669" strokeWidth="1.5" />
    <path
      d="M14 11C12.3 8.1 9.7 8.8 10.6 10.5C11.1 11.1 12.6 11 14 11Z"
      fill="#10B981"
      fillOpacity="0.25"
      stroke="#059669"
      strokeWidth="1.5"
    />
    <path
      d="M14 11C15.7 8.1 18.3 8.8 17.4 10.5C16.9 11.1 15.4 11 14 11Z"
      fill="#10B981"
      fillOpacity="0.25"
      stroke="#059669"
      strokeWidth="1.5"
    />
    <path d="M5 17.5a10.5 10.5 0 0 1 2.2-10.3" stroke="#10B981" strokeWidth="1.6" />
    <path d="M4.8 7.2h2.4v2.4" stroke="#10B981" strokeWidth="1.6" />
    <path d="M23 10.5a10.5 10.5 0 0 1-2.2 10.3" stroke="#10B981" strokeWidth="1.6" />
    <path d="M23.2 20.8h-2.4v-2.4" stroke="#10B981" strokeWidth="1.6" />
  </svg>
);

/* ============================================================================
 * 3. 全站高频通用细线 SVG 微图标 (统一 1.75px 描边 + 圆角)
 * ============================================================================ */

/** 校区定位水滴（可选轻双色填充） */
export const CampusPinIcon: React.FC<{
  duotone?: boolean;
  className?: string;
}> = ({ duotone = false, className = 'w-4 h-4' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path
      d="M12 20.5s-6.2-5.4-6.2-10.3a6.2 6.2 0 1 1 12.4 0c0 4.9-6.2 10.3-6.2 10.3z"
      fill={duotone ? 'currentColor' : 'none'}
      fillOpacity={duotone ? 0.18 : 0}
    />
    <circle
      cx="12"
      cy="10"
      r="2.1"
      fill={duotone ? 'currentColor' : 'none'}
      fillOpacity={duotone ? 0.85 : 0}
    />
  </svg>
);

/** 建院学生实名认证盾牌徽章 */
export const VerifiedShieldIcon: React.FC<{
  duotone?: boolean;
  className?: string;
}> = ({ duotone = true, className = 'w-3.5 h-3.5' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path
      d="M12 3.2l7 2.7v5.2c0 4.6-2.9 8.2-7 9.6-4.1-1.4-7-5-7-9.6V5.9l7-2.7z"
      fill={duotone ? 'currentColor' : 'none'}
      fillOpacity={duotone ? 0.16 : 0}
    />
    <path d="M9.1 12.1l2.1 2.1 3.9-4.1" />
  </svg>
);

/** 通知铃铛 */
export const BellNotifyIcon: React.FC<{ className?: string }> = ({
  className = 'w-[21px] h-[21px]',
}) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M6.5 10.2a5.5 5.5 0 0 1 11 0c0 3.7 1.3 5.2 2 6.1a.6.6 0 0 1-.5.9H5a.6.6 0 0 1-.5-.9c.7-.9 2-2.4 2-6.1z" />
    <path d="M10.2 19.8a2 2 0 0 0 3.6 0" />
  </svg>
);

/** 搜索放大镜 */
export const SearchGlassIcon: React.FC<{ className?: string }> = ({
  className = 'w-[18px] h-[18px]',
}) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.85"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="10.8" cy="10.8" r="6.3" />
    <path d="M15.6 15.6L20 20" />
  </svg>
);

/* ============================================================================
 * 4. 消息页 & 官方小助手专属图标 (MessagesView + ChatDetailView)
 * ============================================================================ */

/** 一键标为已读（洁净双勾 + 微闪星点，替代原设置齿轮图标） */
export const MarkAllReadIcon: React.FC<{ className?: string }> = ({
  className = 'w-5 h-5',
}) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M3.5 13l3.9 3.9L16.5 7.6" />
    <path d="M9.8 16.9l1.8 1.8L20.8 9.2" stroke="#E0634B" />
    <circle cx="6.2" cy="6.2" r="1" fill="#E97865" stroke="none" />
  </svg>
);

/** 今日面交约定日程闹钟（MessagesView 与 ProfileView 共用同一款定制双色时钟） */
export const MeetupClockIcon: React.FC<{ className?: string }> = ({
  className = 'w-5 h-5',
}) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle
      cx="12"
      cy="12.8"
      r="7.8"
      fill="currentColor"
      fillOpacity="0.14"
    />
    <path d="M9.5 3.2h5" />
    <path d="M12 9.4v3.6l2.6 1.5" />
  </svg>
);

/** 建院流转小助手专属官方盾徽头像（MessagesView 列表与 ChatDetailView 聊天共用） */
export const OfficialAssistantBadgeIcon: React.FC<{ className?: string }> = ({
  className = 'w-6 h-6',
}) => (
  <svg
    className={className}
    viewBox="0 0 28 28"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path
      d="M14 3.5l8.4 3.3v5.9c0 5.3-3.4 9.5-8.4 11.3-5-1.8-8.4-6-8.4-11.3V6.8L14 3.5z"
      fill="#E97865"
      fillOpacity="0.18"
      stroke="#BA3824"
      strokeWidth="1.75"
    />
    {/* 屋檐/校门小折角 + 温馨气泡笑意 */}
    <path d="M10.2 12.2l3.8-2.6 3.8 2.6" stroke="#BA3824" strokeWidth="1.7" />
    <path d="M11.3 15.8a3.2 3.2 0 0 0 5.4 0" stroke="#E0634B" strokeWidth="1.7" />
    <circle cx="14" cy="13.2" r="0.9" fill="#BA3824" />
  </svg>
);

/* ============================================================================
 * 5. 「我的」页面 5 项功能入口双色轻徽标 (炭灰主线 + 一抹品牌点缀)
 * ============================================================================ */

/** 我的闲置（闲置纸箱 + 珊瑚红价签角标） */
export const ProfileIdleBoxIcon: React.FC<{ className?: string }> = ({
  className = 'w-5 h-5',
}) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect
      x="4.5"
      y="6.5"
      width="15"
      height="12.5"
      rx="2.6"
      stroke="#4D4542"
      strokeWidth="1.75"
    />
    <path d="M4.5 10.8h15" stroke="#4D4542" strokeWidth="1.6" />
    <path d="M10.2 6.5v4.3" stroke="#4D4542" strokeWidth="1.6" />
    <rect
      x="13.2"
      y="13.5"
      width="4"
      height="3.2"
      rx="0.9"
      fill="#E97865"
      fillOpacity="0.3"
      stroke="#E0634B"
      strokeWidth="1.5"
    />
  </svg>
);

/** 面交记录 / 约定（简约日程表 + 珊瑚红确认勾） */
export const ProfileMeetupIcon: React.FC<{ className?: string }> = ({
  className = 'w-5 h-5',
}) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect
      x="4.5"
      y="5.5"
      width="15"
      height="14"
      rx="2.6"
      stroke="#4D4542"
      strokeWidth="1.75"
    />
    <path d="M8.5 3.6v3.2" stroke="#4D4542" strokeWidth="1.7" />
    <path d="M15.5 3.6v3.2" stroke="#4D4542" strokeWidth="1.7" />
    <path d="M4.5 9.8h15" stroke="#4D4542" strokeWidth="1.5" />
    <path
      d="M9.3 14.5l1.9 1.9 3.6-3.7"
      stroke="#E0634B"
      strokeWidth="1.85"
    />
  </svg>
);

/** 校园身份认证（学生校园卡 + 翡翠绿认证圆点） */
export const ProfileCampusIdIcon: React.FC<{ className?: string }> = ({
  className = 'w-5 h-5',
}) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect
      x="3.8"
      y="5.8"
      width="16.4"
      height="12.4"
      rx="2.5"
      stroke="#4D4542"
      strokeWidth="1.75"
    />
    <circle cx="8.8" cy="10.8" r="1.6" stroke="#4D4542" strokeWidth="1.55" />
    <path d="M6.4 15.2c.5-1.2 1.4-1.8 2.4-1.8s1.9.6 2.4 1.8" stroke="#4D4542" strokeWidth="1.55" />
    <path d="M13.5 10.5h3.8" stroke="#4D4542" strokeWidth="1.55" />
    <path d="M13.5 13.8h2.6" stroke="#4D4542" strokeWidth="1.55" />
    <circle
      cx="17.8"
      cy="6.8"
      r="2.1"
      fill="#10B981"
      fillOpacity="0.22"
      stroke="#059669"
      strokeWidth="1.5"
    />
  </svg>
);

/** 安全面交公约与指南（防伪盾牌 + 翡翠绿守护勾） */
export const ProfileSafetyGuideIcon: React.FC<{ className?: string }> = ({
  className = 'w-5 h-5',
}) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path
      d="M12 3.6l6.8 2.6v5c0 4.5-2.8 8-6.8 9.3-4-1.3-6.8-4.8-6.8-9.3v-5L12 3.6z"
      fill="#10B981"
      fillOpacity="0.1"
      stroke="#4D4542"
      strokeWidth="1.75"
    />
    <path
      d="M9.3 12.1l1.9 1.9 3.7-3.8"
      stroke="#059669"
      strokeWidth="1.85"
    />
  </svg>
);

/** 联系建院流转小助手（小助手信使气泡 + 暖珊瑚沟通点） */
export const ProfileSupportIcon: React.FC<{ className?: string }> = ({
  className = 'w-5 h-5',
}) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path
      d="M5.5 11.2a6.5 6.5 0 0 1 13 0v3.2a2.2 2.2 0 0 1-2.2 2.2h-1.2"
      stroke="#4D4542"
      strokeWidth="1.75"
    />
    <rect
      x="4"
      y="10.5"
      width="3"
      height="5"
      rx="1.2"
      stroke="#4D4542"
      strokeWidth="1.65"
    />
    <rect
      x="17"
      y="10.5"
      width="3"
      height="5"
      rx="1.2"
      stroke="#4D4542"
      strokeWidth="1.65"
    />
    <path d="M10.5 19.2h3" stroke="#E0634B" strokeWidth="1.9" />
    <circle cx="12" cy="11.5" r="1.4" fill="#E97865" />
  </svg>
);

/* ============================================================================
 * 6. 商品详情页交互图标 (ItemDetailView 收藏爱心 / 分享)
 * ============================================================================ */

/** 饱满圆润收藏爱心（收藏后饱满渐变粉红 + 角落微星芒） */
export const HeartFavoriteIcon: React.FC<{
  filled?: boolean;
  className?: string;
}> = ({ filled = false, className = 'w-[22px] h-[22px]' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={filled ? 1.6 : 1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path
      d="M12 20.1s-6.8-4.3-8.5-8.3C2.1 8.6 4.2 5.2 7.6 5.2c1.9 0 3.4 1 4.4 2.3 1-1.3 2.5-2.3 4.4-2.3 3.4 0 5.5 3.4 4.1 6.6-1.7 4-8.5 8.3-8.5 8.3z"
      fill={filled ? 'currentColor' : 'none'}
      fillOpacity={filled ? 0.92 : 0}
    />
    {filled && (
      <>
        <circle cx="19.8" cy="4.4" r="1" fill="currentColor" stroke="none" />
        <circle cx="21.4" cy="7.2" r="0.65" fill="currentColor" stroke="none" />
      </>
    )}
  </svg>
);

/** 极简分享图标 */
export const ShareArrowIcon: React.FC<{ className?: string }> = ({
  className = 'w-[21px] h-[21px]',
}) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 13.5v4.6A2.2 2.2 0 0 0 7.2 20.3h9.6a2.2 2.2 0 0 0 2.2-2.2v-4.6" />
    <path d="M12 3.8v10.8" />
    <path d="M8 7.8L12 3.8l4 4" />
  </svg>
);

/* ============================================================================
 * 7. 聊天面板 ➕ 里的 5 个定制工具卡片图标 (炭黑轮廓 + 一点点珊瑚红高光)
 * ============================================================================ */

/** 工具 1 · 相册 */
export const ChatToolAlbumIcon: React.FC<{ className?: string }> = ({
  className = 'w-[26px] h-[26px]',
}) => (
  <svg
    className={className}
    viewBox="0 0 28 28"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect
      x="4.5"
      y="5.5"
      width="19"
      height="17"
      rx="3.2"
      stroke="currentColor"
      strokeWidth="1.75"
    />
    <path
      d="M5.5 19.5l5.1-5.4 3.4 3.4 2.6-2.6 5.4 4.6"
      stroke="currentColor"
      strokeWidth="1.65"
    />
    <circle
      cx="17.8"
      cy="10.5"
      r="2"
      fill="#E97865"
      fillOpacity="0.3"
      stroke="#E0634B"
      strokeWidth="1.5"
    />
  </svg>
);

/** 工具 2 · 实拍成色 */
export const ChatToolCameraIcon: React.FC<{ className?: string }> = ({
  className = 'w-[26px] h-[26px]',
}) => (
  <svg
    className={className}
    viewBox="0 0 28 28"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path
      d="M5.2 9.2h3.4l1.4-2.5h8l1.4 2.5h3.4a2 2 0 0 1 2 2v8.8a2 2 0 0 1-2 2H5.2a2 2 0 0 1-2-2v-8.8a2 2 0 0 1 2-2z"
      stroke="currentColor"
      strokeWidth="1.75"
    />
    <circle
      cx="14"
      cy="15.2"
      r="3.8"
      fill="#E97865"
      fillOpacity="0.16"
      stroke="currentColor"
      strokeWidth="1.7"
    />
    <circle cx="19.8" cy="11.8" r="1" fill="#E0634B" />
  </svg>
);

/** 工具 3 · 约面交 */
export const ChatToolMeetupIcon: React.FC<{ className?: string }> = ({
  className = 'w-[26px] h-[26px]',
}) => (
  <svg
    className={className}
    viewBox="0 0 28 28"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path
      d="M14 4.5a5.2 5.2 0 0 1 5.2 5.2c0 3.8-5.2 9-5.2 9S8.8 13.5 8.8 9.7A5.2 5.2 0 0 1 14 4.5z"
      fill="#E97865"
      fillOpacity="0.22"
      stroke="#E0634B"
      strokeWidth="1.75"
    />
    <circle cx="14" cy="9.6" r="1.8" stroke="#E0634B" strokeWidth="1.6" />
    <path
      d="M6.2 19.8c1.9 1.7 4.7 2.7 7.8 2.7s5.9-1 7.8-2.7"
      stroke="currentColor"
      strokeWidth="1.75"
    />
  </svg>
);

/** 工具 4 · 验货支付 */
export const ChatToolPayIcon: React.FC<{ className?: string }> = ({
  className = 'w-[26px] h-[26px]',
}) => (
  <svg
    className={className}
    viewBox="0 0 28 28"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect
      x="4.5"
      y="6.5"
      width="19"
      height="15"
      rx="3"
      stroke="currentColor"
      strokeWidth="1.75"
    />
    <path d="M4.5 11h19" stroke="currentColor" strokeWidth="1.65" />
    <path
      d="M12.1 14l1.9 2.2L15.9 14"
      stroke="#E0634B"
      strokeWidth="1.6"
    />
    <path d="M14 16.2v3.1" stroke="#E0634B" strokeWidth="1.6" />
    <path d="M12 16.8h4" stroke="#E0634B" strokeWidth="1.5" />
    <path d="M12 18.6h4" stroke="#E0634B" strokeWidth="1.5" />
  </svg>
);

/** 工具 5 · 小刀出价 */
export const ChatToolBargainIcon: React.FC<{ className?: string }> = ({
  className = 'w-[26px] h-[26px]',
}) => (
  <svg
    className={className}
    viewBox="0 0 28 28"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path
      d="M5 7a2 2 0 0 1 2-2h6.8l9.2 9.2a1.7 1.7 0 0 1 0 2.4l-5.8 5.8a1.7 1.7 0 0 1-2.4 0L5.6 13.2A2 2 0 0 1 5 11.8V7z"
      fill="#E97865"
      fillOpacity="0.14"
      stroke="currentColor"
      strokeWidth="1.75"
    />
    <circle cx="9.6" cy="9.6" r="1.4" fill="#E0634B" />
    <path d="M14.2 14.2l3.4 3.4" stroke="#E0634B" strokeWidth="1.6" />
  </svg>
);
