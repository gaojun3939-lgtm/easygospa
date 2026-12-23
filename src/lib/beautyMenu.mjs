// 美容美甲、造型的在售项目和价钱（12-23 老板「你这个里面并没有增加我们的新项目啊。官网你要改成这样的入口才好看」）。
// 按摩六项照旧读下单那份价目（publicServiceMenu.mjs）；这 15 项只在 App 后台有，读 App 库里游客能看的那两张表（跟客人广告页 /book、easygospa.ph 同一处）。
// 价钱只认 App 后台，后台改价、上下架，官网跟着变；读不到就报错，页面沿用上一次的真价，不写死任何价钱。
const TENANT = 'brand-a';

async function rest(path) {
  const response = await fetch(`${process.env.APP_SUPABASE_URL}/rest/v1/${path}`, {
    headers: { apikey: process.env.APP_SUPABASE_PUBLISHABLE_KEY, Authorization: `Bearer ${process.env.APP_SUPABASE_PUBLISHABLE_KEY}` },
    next: { revalidate: 60 },
  });
  if (!response.ok) throw new Error(`App beauty menu unavailable: HTTP ${response.status}`);
  return response.json();
}

/** 回 { beauty: [...], styling: [...] }，每项的样子跟按摩项目一样（id、name、description、durationOptions）。没配 App 读取设置时两类都空，页面只显示按摩 */
export async function loadBeautyMenu() {
  if (!process.env.APP_SUPABASE_URL || !process.env.APP_SUPABASE_PUBLISHABLE_KEY) return { beauty: [], styling: [] };
  const [rows, prices] = await Promise.all([
    rest(`app_services?select=service_id,service_name,description,category,sort_order&tenant_id=eq.${TENANT}&order=sort_order`),
    rest(`app_service_prices?select=service_id,duration_minutes,price&tenant_id=eq.${TENANT}`),
  ]);
  const of = (category) => rows
    .filter((row) => String(row.category || '').trim().toLowerCase() === category)
    .map((row) => ({
      id: row.service_id,
      name: row.service_name,
      category,
      description: row.description || '',
      durationOptions: prices
        .filter((p) => p.service_id === row.service_id && Number(p.price) > 0)
        .map((p) => ({ durationMinutes: Number(p.duration_minutes), price: Number(p.price) }))
        .sort((a, b) => a.durationMinutes - b.durationMinutes),
    }))
    .filter((service) => service.durationOptions.length);
  return { beauty: of('beauty'), styling: of('styling') };
}
