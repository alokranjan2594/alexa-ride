export function organizationSchema(url) {
  return {"@context":"https://schema.org","@type":"Organization","name":"Alexa Ride","url":url,"description":"A discovery and booking platform connecting travellers with local two-wheeler rental providers.","sameAs":[]};
}
export function websiteSchema(url) {
  return {"@context":"https://schema.org","@type":"WebSite","name":"Alexa Ride","url":url,"potentialAction":{"@type":"SearchAction","target":url+"/?destination={search_term_string}","query-input":"required name=search_term_string"}};
}
