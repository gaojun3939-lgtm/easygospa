// 官网的 qrcode 没装类型说明（别处都是 .js 在用），这一页只用到 toString 生成二维码 SVG
declare module 'qrcode' {
  const QRCode: { toString(text: string, options?: Record<string, unknown>): Promise<string> }
  export default QRCode
}
