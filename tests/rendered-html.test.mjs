import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { runInNewContext } from "node:vm";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(new URL(pathname, "http://localhost/"), {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("renders indexable homepage metadata", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(
    html,
    /<title>Pengwei Zhang \(张鹏伟\) · Robot Learning &amp; Tactile Intelligence<\/title>/i,
  );
  assert.match(
    html,
    /<link rel="canonical" href="https:\/\/awilekong\.github\.io\/"\/>/i,
  );
  assert.match(html, /<meta name="google-site-verification" content="[^"]+"\/>/i);
  assert.match(html, /<script type="application\/ld\+json">/i);
  assert.match(html, /"@type":"Person"/i);
  assert.match(html, /"givenName":"Pengwei"/i);
  assert.match(html, /"familyName":"Zhang"/i);
  assert.match(html, /"@type":"ProfilePage"/i);
  assert.match(html, /"name":"Pengwei Zhang"/i);
  assert.match(html, /"alternateName":\["张鹏伟","Zhang Pengwei","Awilekong"\]/i);
  assert.match(html, /"alternateName":\["张鹏伟","Pengwei Zhang Academic Homepage","awilekong.github.io"\]/i);
  assert.match(html, /"@type":"ScholarlyArticle"/i);
  assert.match(html, /Vision-Tactile Multimodal Learning/i);
  assert.doesNotMatch(html, /Vision-Force Multimodal Learning/i);
  assert.match(html, /<html lang="en" data-theme="system"/i);
  assert.doesNotMatch(html, /noindex/i);
  assert.match(
    html,
    /href="https:\/\/awilekong\.github\.io\/favicon-portrait\.png"/i,
  );
  assert.match(html, /rel="image_src" href="https:\/\/awilekong\.github\.io\/profile-search\.jpg"/i);
  assert.match(html, /"@type":"ImageObject"/i);
  assert.match(html, /"primaryImageOfPage":\{"@id":"https:\/\/awilekong\.github\.io\/#profile-image"\}/i);
  assert.match(html, /Pengwei Zhang \(张鹏伟\) is a Ph\.D\. student/i);
  assert.match(
    html,
    /https:\/\/scholar\.google\.com\/citations\?user=Fb-JqDYAAAAJ&amp;hl=zh-CN/i,
  );
  assert.doesNotMatch(html, /rel="icon" href="[^"]*profile-search\.jpg"/i);
});

test("chooses the system appearance before paint, preserving only explicit theme choices", async () => {
  const html = await (await render()).text();
  const bootstrap = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)]
    .map((match) => match[1])
    .find((script) => script.includes('localStorage.getItem("pengwei-theme")'));
  assert.ok(bootstrap, "Theme bootstrap is included in the server-rendered page");

  for (const systemDark of [false, true]) {
    for (const saved of [null, "system", "invalid", "light", "dark"]) {
      const root = { dataset: { theme: "system" } };
      runInNewContext(bootstrap, {
        document: { documentElement: root },
        localStorage: { getItem: () => saved },
        matchMedia: () => ({ matches: systemDark }),
      });
      assert.equal(root.dataset.theme, saved === "light" || saved === "dark" ? saved : systemDark ? "dark" : "light");
    }

    const root = { dataset: { theme: "system" } };
    runInNewContext(bootstrap, {
      document: { documentElement: root },
      localStorage: { getItem: () => { throw new Error("Storage unavailable"); } },
      matchMedia: () => ({ matches: systemDark }),
    });
    assert.equal(root.dataset.theme, systemDark ? "dark" : "light");
  }
});

test("bundles the intended academic typography", async () => {
  const [layout, styles, packageJson] = await Promise.all([
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(layout, /@fontsource-variable\/ibm-plex-sans/);
  assert.match(layout, /@fontsource-variable\/source-sans-3/);
  assert.match(styles, /"IBM Plex Sans Variable"/);
  assert.match(styles, /"Source Sans 3 Variable"/);
  assert.doesNotMatch(styles, /font-family:\s*Roboto/);
  assert.match(packageJson, /"@fontsource-variable\/ibm-plex-sans"/);
  assert.match(packageJson, /"@fontsource-variable\/source-sans-3"/);
});

test("renders the v1 layout with the selected enhancements", async () => {
  const [
    response,
    siteChrome,
    likeButton,
    shareButton,
    citationMenu,
    analytics,
    pageProgress,
    profilePhoto,
    revealOnScroll,
    abstractDisclosure,
    styles,
  ] = await Promise.all([
    render(),
    readFile(new URL("../app/SiteChrome.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/LikeButton.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/ShareButton.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/CitationMenu.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/Analytics.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/PageProgress.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/ProfilePhoto.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/RevealOnScroll.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/AbstractDisclosure.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);
  const html = await response.text();

  assert.match(html, /张鹏伟/);
  assert.match(html, />News<\/h2>/);
  assert.match(html, /dateTime="2026-09-10">Sep 2026<\/time>/);
  assert.match(html, />IEEE Spectrum<\/a>/);
  assert.match(html, /featured ResTacVLA in “Robots Are Learning to Feel,”/);
  assert.match(
    html,
    /IEEE Spectrum feature on ResTacVLA: Robots Are Learning to Feel/,
  );
  assert.match(html, /spectrum\.ieee\.org\/tactile-data-robots/);
  assert.match(html, /dateTime="2026-07">Jul 2026<\/time>/);
  assert.match(html, /dateTime="2026-07-29">Jul 2026<\/time>/);
  assert.match(html, />Beijing Zhongguancun Academy<\/a>/);
  assert.match(html, /spotlighted our ResTacVLA work in an official feature/);
  assert.match(
    html,
    /Zhongguancun Academy spotlight: ResTacVLA and More Reliable Vision–Tactile Embodied Intelligence/,
  );
  assert.match(html, /Q_Q9xwdPnEaffNV-SNBlyQ/);
  assert.match(html, /dateTime="2026-05">May 2026<\/time>/);
  assert.match(html, /dateTime="2026-06">Jun 2026<\/time>/);
  assert.match(html, /I am fortunate to be supervised by/);
  assert.match(html, /I am also a joint-training student/);
  assert.doesNotMatch(html, /<span>Robot Learning<\/span>/);
  assert.match(html, /vision-tactile multimodal learning/i);
  assert.doesNotMatch(html, /precision assembly, and embodied intelligence/i);
  assert.match(html, />Challenge</);
  assert.match(html, />Profile</);
  assert.match(html, /dateTime="2026">2026<\/time>/);
  assert.match(html, /dateTime="2024">2024<\/time>/);
  assert.doesNotMatch(html, /Leader/);
  assert.match(html, /class="recognition-title-link"/);
  assert.doesNotMatch(html, /Profile ↗|Read ↗/);
  assert.match(html, /Paper/);
  assert.match(html, /Project/);
  assert.match(html, /Code/);
  assert.match(html, /DOI/);
  assert.match(html, /BibTeX/);
  assert.match(html, />Abs</);
  assert.match(html, />Cite</);
  assert.match(html, /loading="lazy"/);
  assert.match(html, /restacvla-architecture\.webp/);
  assert.match(html, />First-author Papers<\/h3>/);
  assert.doesNotMatch(html, /Scholar Search/);
  assert.doesNotMatch(html, /class="profile-links"/);
  assert.match(html, /mailto:zhangpengwei2024@ia\.ac\.cn/);
  assert.match(html, /mailto:pweiii@163\.com/);
  assert.match(html, /pweiii@163\.com/);
  assert.match(siteChrome, /localStorage\.getItem\("pengwei-theme"\)/);
  assert.match(siteChrome, /localStorage\.setItem\("pengwei-theme"/);
  assert.match(siteChrome, /data-nav-section="news"/);
  assert.match(siteChrome, /data-nav-section="publications"/);
  assert.match(siteChrome, /pathname\.replace\(\/\\\/\+\$\/, ""\)/);
  assert.match(siteChrome, /normalizedPathname === "\/cv"/);
  assert.match(siteChrome, /setActiveSection/);
  assert.match(siteChrome, /is-condensed/);
  assert.match(siteChrome, /startViewTransition/);
  assert.match(siteChrome, /::view-transition-new\(root\)/);
  assert.match(siteChrome, /flushSync/);
  assert.match(siteChrome, /theme-transition-active/);
  assert.match(siteChrome, /revealAnimation\.finished/);
  assert.match(siteChrome, /easing:\s*"linear"/);
  assert.match(siteChrome, /HOME_SCROLL_KEY/);
  assert.match(siteChrome, /sessionStorage\.setItem\(HOME_RESTORE_KEY/);
  assert.match(siteChrome, /window\.scrollTo\(\{ top: savedPosition/);
  assert.match(html, /id="news"/);
  assert.match(html, /class="publication-image-link"/);
  assert.match(abstractDisclosure, /aria-expanded=\{isOpen\}/);
  assert.match(abstractDisclosure, /abstract-panel-inner/);
  assert.match(html, />Like</);
  assert.match(likeButton, /Liked/);
  assert.match(likeButton, /pengwei-homepage-liked/);
  assert.match(likeButton, /like-button-burst/);
  assert.match(likeButton, /INITIAL_LIKE_COUNT = 7/);
  assert.match(likeButton, /api\.counterapi\.dev/);
  assert.match(html, /Share Pengwei Zhang/);
  assert.match(html, /title="Google Scholar"/);
  assert.ok(
    html.indexOf('title="Google Scholar"') <
      html.indexOf('title="GitHub"'),
  );
  assert.ok(
    html.indexOf('title="Xiaohongshu"') <
      html.indexOf('title="Share homepage"'),
  );
  assert.match(shareButton, /navigator\.share/);
  assert.match(shareButton, /navigator\.clipboard\.writeText/);
  assert.match(shareButton, /QRCodeSVG/);
  assert.match(shareButton, /Pengwei-Zhang\.vcf/);
  assert.match(citationMenu, /Copy Citation/);
  assert.match(citationMenu, /Copy BibTeX/);
  assert.match(analytics, /navigator\.doNotTrack/);
  assert.match(analytics, /data-analytics-event/);
  assert.match(html, /class="reading-progress"/);
  assert.match(pageProgress, /Back to top/);
  assert.match(pageProgress, /window\.scrollTo/);
  assert.match(html, /Activate for a small surprise/);
  assert.match(profilePhoto, /Xiaoguo approves this research/);
  assert.doesNotMatch(profilePhoto, /profile-wink\.jpg/);
  assert.doesNotMatch(profilePhoto, /revealTouchWink/);
  assert.doesNotMatch(profilePhoto, /onPointerDown/);
  assert.doesNotMatch(styles, /profile-photo-wink/);
  assert.doesNotMatch(styles, /is-touch-winking/);
  assert.match(html, /data-reveal="up"/);
  assert.match(revealOnScroll, /IntersectionObserver/);
  assert.match(revealOnScroll, /prefers-reduced-motion/);
  assert.match(revealOnScroll, /dataset\.revealState = "visible"/);
  assert.doesNotMatch(revealOnScroll, /classList\.add\("is-revealed"\)/);
  assert.match(revealOnScroll, /rootMargin: "0px 0px -12px 0px"/);
  assert.match(styles, /content-reveal-up/);
  assert.match(styles, /translate:\s*0 18px/);
  assert.match(styles, /site-nav-indicator/);
  assert.match(styles, /site-nav\.is-condensed/);
  assert.match(styles, /publication-image-focus/);
  assert.match(styles, /grid-template-rows:\s*0fr/);
  assert.match(styles, /grid-template-rows:\s*1fr/);
  assert.match(styles, /::view-transition-new\(root\)/);
  assert.match(styles, /::view-transition-group\(root\)/);
  assert.match(styles, /animation-duration:\s*480ms/);
  assert.match(styles, /\.theme-transition-active \*/);
  assert.match(styles, /\.abstract-disclosure\s*\{\s*display:\s*contents/);
  assert.match(styles, /order:\s*100/);
});

test("renders the English academic CV with the homepage bibliography", async () => {
  const response = await render("/cv");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /Curriculum Vitae/);
  assert.match(html, /<title>Curriculum Vitae \| Pengwei Zhang<\/title>/i);
  assert.match(html, /property="og:title" content="Curriculum Vitae \| Pengwei Zhang"/i);
  assert.match(html, /name="twitter:title" content="Curriculum Vitae \| Pengwei Zhang"/i);
  assert.doesNotMatch(html, /og-v2\.jpg/i);
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  assert.ok(main);
  assert.doesNotMatch(main, /\p{Script=Han}/u);
  assert.match(main, /<h1>Curriculum Vitae—Pengwei Zhang<\/h1>/);
  assert.deepEqual([...main.matchAll(/<h2>([^<]+)<\/h2>/g)].map((match) => match[1]), [
    "Basic Information", "Research Interests", "Education &amp; Training", "Publications", "Research Projects",
    "Honors &amp; Awards", "Selected Media Coverage", "Peer Review", "University Service",
  ]);
  const review = main.match(/<section class="cv-section" id="peer-review">([\s\S]*?)<\/section>/)?.[1];
  assert.ok(review);
  assert.match(review, /Conference reviewer[\s\S]*\(IROS\)[\s\S]*\(ICRA\)/);
  assert.match(review, /Journal reviewer[\s\S]*IEEE Robotics and Automation Letters \(RA-L\)/);
  assert.doesNotMatch(main, /<(?:a|nav)\b/i);
  assert.doesNotMatch(html, /<nav\b/i);
  assert.match(main, /zhangpengwei2024@ia\.ac\.cn/);
  assert.match(html, /href="\/cv\/zh\/"/);
  assert.match(html, /href="\/downloads\/Pengwei-Zhang-CV\.pdf" download/);

  const home = await (await render()).text();
  const homeTitles = [...home.matchAll(/<h4>([^<]+)<\/h4>/g)].map((match) => match[1]);
  const cvTitles = [...main.matchAll(/class="cv-paper-title">([^<]+)<\/span>/g)]
    .map((match) => match[1]);
  assert.ok(homeTitles.length > 0);
  assert.deepEqual(cvTitles.sort(), homeTitles.sort());
  assert.equal((main.match(/<ol class="cv-papers">/g) ?? []).length, 3);
  assert.match(main, /<cite>IEEE Transactions on Intelligent Transportation Systems<\/cite>, <span class="cv-details">26\(11\): 21320–21334, 2025<\/span>/);
  assert.match(main, /<cite>5th International Conference on Intelligent Control, Measurement and Signal Processing \(ICMSP\)<\/cite>, <span class="cv-details">pp\. 1242–1246, 2023<\/span>/);
  assert.match(main, /<h3>Preprints &amp; Technical Reports<\/h3>/);
  assert.match(
    html,
    /<link rel="canonical" href="https:\/\/awilekong\.github\.io\/cv\/"\/>/i,
  );
});

test("the Chinese résumé starts locked with no personal content or static download", async () => {
  const response = await render("/cv/zh");
  assert.equal(response.status, 200);
  const html = await response.text();
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  assert.ok(main);
  assert.match(main, /type="password"/);
  assert.match(main, /查看简历/);
  assert.match(html, /noindex/);
  assert.match(html, /href="\/cv\/"/);
  assert.doesNotMatch(html, /<nav\b|resume-portrait|Zhang-Pengwei-Resume-ZH|下载 PDF|resume-contact|CET-6|教育经历|实习经历|荣誉奖项/);
  assert.doesNotMatch(main, /<a\b|<img\b/);
  const bundle = await readFile(new URL("../public/downloads/resume.bin", import.meta.url));
  assert.ok(bundle.length > 44);
  assert.ok(!bundle.includes("%PDF-") && !bundle.includes("data:image/"));
  for (const path of ["resume-portrait.jpg", "downloads/Zhang-Pengwei-Resume-ZH.pdf"]) {
    await assert.rejects(readFile(new URL("../public/" + path, import.meta.url)), { code: "ENOENT" });
  }
});

test("protected résumé decrypts only with the original password and intact data", async () => {
  const { seal, unseal } = await import("../app/cv/zh/lock.ts");
  const password = "sample-only";
  const bytes = await seal(password, "中文简历");
  assert.equal(await unseal(password, bytes), "中文简历");
  await assert.rejects(unseal("different", bytes));
  bytes[bytes.length - 1] ^= 1;
  await assert.rejects(unseal(password, bytes));
});

test("publishes crawler discovery files", async () => {
  const [robots, sitemap] = await Promise.all([
    readFile(new URL("../public/robots.txt", import.meta.url), "utf8"),
    readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8"),
  ]);

  assert.match(robots, /^User-agent: \*\r?\nAllow: \//);
  assert.match(
    robots,
    /Sitemap: https:\/\/awilekong\.github\.io\/sitemap\.xml/,
  );
  assert.match(sitemap, /<loc>https:\/\/awilekong\.github\.io\/<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/awilekong\.github\.io\/cv\/<\/loc>/);
  assert.doesNotMatch(sitemap, /\/cv\/zh\//);
  assert.match(sitemap, /<lastmod>2026-11-12<\/lastmod>/);
});
