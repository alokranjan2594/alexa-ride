export default function sitemap() {
  const base=process.env.NEXT_PUBLIC_SITE_URL||"https://www.alexaride.in";
  return [{url:base,changeFrequency:"weekly",priority:1},...["manali","rishikesh","udaipur","pushkar"].map(city=>({url:`${base}/destinations/${city}`,changeFrequency:"weekly",priority:0.8}))];
}
