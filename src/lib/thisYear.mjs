// 页脚「© 年份」：按菲律宾时间算今年，不手写。带它的静态页每天最多重排一次（各页的 revalidate），跨年自己变。
export const thisYear = () => new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Manila', year: 'numeric' }).format(new Date())
