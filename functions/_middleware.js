// Roll only edition labels with their reviewed surrounding text.
const editionLabels = [
  [" Fresh Ideas for ", " | Prompt Haven\">"],
  [" Fresh Ideas for ", " | Prompt Haven</"],
  [" Fresh Ideas for ", "\","],
  [" Fresh Ideas for ", "</a></h3><p class"],
  [" Fresh Ideas for ", "</a></h3><p><a cl"],
  [" Fresh Ideas for ", "</h1>"],
  [" Fresh Ideas for ", "</span></span></a"],
  [" Sweet Ideas for ", " | Prompt Haven\">"],
  [" Sweet Ideas for ", " | Prompt Haven</"],
  [" Sweet Ideas for ", "\","],
  [" Sweet Ideas for ", "</a></h3><p class"],
  [" Sweet Ideas for ", "</a></h3><p><a cl"],
  [" Sweet Ideas for ", "</h1>"],
  [" Sweet Ideas for ", "</span></span></a"],
  ["\"fine\">Copyright ", " Prompt Haven. Al"],
  ["0 Cute Ideas for ", " | Prompt Haven\">"],
  ["0 Cute Ideas for ", " | Prompt Haven</"],
  ["0 Cute Ideas for ", "\","],
  ["0 Cute Ideas for ", "</a></h3><p class"],
  ["0 Cute Ideas for ", "</h1>"],
  ["0 Cute Ideas for ", "</span></span></a"],
  ["0 Soft Ideas for ", " | Prompt Haven\">"],
  ["0 Soft Ideas for ", " | Prompt Haven</"],
  ["0 Soft Ideas for ", "\","],
  ["0 Soft Ideas for ", "</a></h3><p class"],
  ["0 Soft Ideas for ", "</a></h3><p><a cl"],
  ["0 Soft Ideas for ", "</h1>"],
  ["0 Warm Ideas for ", " | Prompt Haven\">"],
  ["0 Warm Ideas for ", " | Prompt Haven</"],
  ["0 Warm Ideas for ", "\","],
  ["0 Warm Ideas for ", "</a></h3><p class"],
  ["0 Warm Ideas for ", "</a></h3><p><a cl"],
  ["0 Warm Ideas for ", "</h1>"],
  ["0 Warm Ideas for ", "</span></span></a"],
  ["10 Fun Ideas for ", " | Prompt Haven\">"],
  ["10 Fun Ideas for ", " | Prompt Haven</"],
  ["10 Fun Ideas for ", "\","],
  ["10 Fun Ideas for ", "</a></h3><p class"],
  ["10 Fun Ideas for ", "</a></h3><p><a cl"],
  ["10 Fun Ideas for ", "</h1>"],
  ["10 Fun Ideas for ", "</span></span></a"],
  ["atGPT and Gemini ", " | Prompt Haven\">"],
  ["atGPT and Gemini ", " | Prompt Haven</"],
  ["atGPT and Gemini ", "\","],
  ["atGPT and Gemini ", "</a></h3><p class"],
  ["atGPT and Gemini ", "</a></h3><p><a cl"],
  ["atGPT and Gemini ", "</h1>"],
  ["en: 10 Ideas for ", " | Prompt Haven\">"],
  ["en: 10 Ideas for ", " | Prompt Haven</"],
  ["en: 10 Ideas for ", "\","],
  ["en: 10 Ideas for ", "</a></h3><p class"],
  ["en: 10 Ideas for ", "</a></h3><p><a cl"],
  ["en: 10 Ideas for ", "</h1>"],
  ["en: 10 Ideas for ", "</span></span></a"],
  ["mantic Ideas for ", " | Prompt Haven\">"],
  ["mantic Ideas for ", " | Prompt Haven</"],
  ["mantic Ideas for ", "\","],
  ["mantic Ideas for ", "</a></h3><p class"],
  ["mantic Ideas for ", "</a></h3><p><a cl"],
  ["mantic Ideas for ", "</h1>"],
  ["mantic Ideas for ", "</span></span></a"],
  ["mini and ChatGPT ", " | Prompt Haven\">"],
  ["mini and ChatGPT ", " | Prompt Haven</"],
  ["mini and ChatGPT ", "\","],
  ["mini and ChatGPT ", "</a></h3><p class"],
  ["mini and ChatGPT ", "</a></h3><p><a cl"],
  ["mini and ChatGPT ", "</h1>"],
  ["ts: 10 Ideas for ", " | Prompt Haven\">"],
  ["ts: 10 Ideas for ", " | Prompt Haven</"],
  ["ts: 10 Ideas for ", "\","],
  ["ts: 10 Ideas for ", "</a></h3><p class"],
  ["ts: 10 Ideas for ", "</a></h3><p><a cl"],
  ["ts: 10 Ideas for ", "</h1>"],
  ["ts: 10 Ideas for ", "</span></span></a"],
];

async function rollEdition(request, response) {
  const year = Math.max(2027, new Date().getUTCFullYear());
  if (year === 2027 || request.method !== "GET" || response.status !== 200 ||
      !/^text\/html(?:\s*;|$)/i.test(response.headers.get("content-type") || "")) return response;
  const path = new URL(request.url).pathname;
  if (/^\/api(?:\/|$)/i.test(path) || (/\.[^/]+$/.test(path) && !/\.html?$/i.test(path))) return response;
  const html = await response.text();
  const output = html.replace(/\b2027\b/g, (value, pos) =>
    editionLabels.some(([left, right]) => html.endsWith(left, pos) && html.startsWith(right, pos+4))
      ? String(year) : value);
  const headers = new Headers(response.headers);
  for (const key of ["content-length","content-encoding","etag","last-modified","content-md5"]) headers.delete(key);
  return new Response(output, {status: response.status, headers});
}

export async function onRequest({request, next}) {
  return rollEdition(request, await next());
}
