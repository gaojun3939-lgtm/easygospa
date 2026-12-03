// 邀请页 8 个特色小框和活动条的小图标，照老板 2026-12-03 定稿图（邀请卡-照片版-定稿-1203）的画法，线宽 1.7
const PATHS = {
  person: <><circle cx="12" cy="8.5" r="3.7" /><path d="M5 19.5c.7-3.7 3.5-5.5 7-5.5s6.3 1.8 7 5.5" /></>,
  clock: <><circle cx="12" cy="12" r="8" /><path d="M12 7.5V12l3 2" /></>,
  pay: <><rect x="3.5" y="6" width="17" height="12" rx="2.5" /><path d="M3.5 10h17M7 14.5h4" /></>,
  home: <path d="M4 11.5 12 5l8 6.5M6 10.5V19h12v-8.5M10 19v-5h4v5" />,
  badge: <><circle cx="12" cy="9" r="5" /><path d="m9 13.5-1.5 7L12 18l4.5 2.5-1.5-7" /></>,
  id: <><rect x="3.5" y="5.5" width="17" height="13" rx="2.5" /><circle cx="9" cy="11" r="2" /><path d="M6 15.6c.6-1.4 1.7-2 3-2s2.4.6 3 2M15 10h3M15 13.5h2" /></>,
  star: <path d="m12 4 2.4 5 5.5.7-4 3.8 1 5.5-4.9-2.7L7.1 19l1-5.5-4-3.8 5.5-.7z" />,
  route: <><circle cx="6.5" cy="17.5" r="2" /><path d="M8.5 17.5H14a3 3 0 0 0 0-6h-3.5a2.75 2.75 0 0 1 0-5.5h3" /><path d="M17.5 3.5a2.6 2.6 0 0 1 2.6 2.6c0 1.9-2.6 4.4-2.6 4.4s-2.6-2.5-2.6-4.4a2.6 2.6 0 0 1 2.6-2.6z" /></>,
  pin: <><path d="M12 20.5s-6.5-5.8-6.5-10.7a6.5 6.5 0 0 1 13 0c0 4.9-6.5 10.7-6.5 10.7z" /><circle cx="12" cy="9.8" r="2.4" /></>,
  calendar: <><rect x="4" y="5.5" width="16" height="14.5" rx="2.5" /><path d="M4 10h16M8.5 3.5v3.5M15.5 3.5v3.5M9 14.8l2.2 2.2 3.9-4" /></>,
  moon: <path d="M19 14.5A7.5 7.5 0 1 1 10 5a6 6 0 0 0 9 9.5z" />,
  heart: <path d="M12 19s-7-4.3-7-9a3.8 3.8 0 0 1 7-2 3.8 3.8 0 0 1 7 2c0 4.7-7 9-7 9z" />,
  free: <><circle cx="12" cy="12" r="8" /><path d="m8.5 12.2 2.4 2.4 4.6-5" /></>,
  camera: <><rect x="3.5" y="7.5" width="17" height="11.5" rx="2.5" /><path d="M9 7.5 10.2 5h3.6L15 7.5" /><circle cx="12" cy="13" r="3" /></>,
  shield: <><path d="M12 4 5 6.5V12c0 4 3 6.8 7 8 4-1.2 7-4 7-8V6.5z" /><path d="M12 9v3.5M12 15.3v.1" /></>,
  gift: <><rect x="4" y="10" width="16" height="9.5" rx="1.5" /><path d="M3 7.5h18V10H3zM12 7.5v12M12 7.5S10.5 4 8.5 4.5 9 7.5 12 7.5zM12 7.5s1.5-3.5 3.5-3S15 7.5 12 7.5z" /></>,
};

export function InviteIcon({ name, size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#EBCB86" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none">
      {PATHS[name]}
    </svg>
  );
}
