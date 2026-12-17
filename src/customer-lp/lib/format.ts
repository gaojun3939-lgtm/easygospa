// 钱和钟点的写法，服务器和浏览器共用
export const peso = (n: number) => `₱${n.toLocaleString('en-PH')}`

/** 0 → "midnight"，6 → "6 AM"，18 → "6 PM" */
export const hourLabel = (h: number) => (h === 0 ? 'midnight' : h === 12 ? 'noon' : h < 12 ? `${h} AM` : `${h - 12} PM`)
