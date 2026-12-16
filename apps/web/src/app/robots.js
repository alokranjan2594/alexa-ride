export default function robots() {
  const base=process.env.NEXT_PUBLIC_SITE_URL||"https://www.alexaride.in";
  return {rules:{userAgent:"*",allow:"/",disallow:["/api/","/admin/"]},sitemap:`${base}/sitemap.xml`};
}
