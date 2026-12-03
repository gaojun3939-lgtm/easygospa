// 邀请页：/r/<码> 邀请客人、/join/<码> 邀请技师（不带语言前缀的网址）
export const isInvitePath = (pathname = '') => /^\/(r|join)\/[^/]+$/.test(String(pathname))
