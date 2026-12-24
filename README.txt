MOLDBURGER.COM — FULL WEBSITE BACKUP
Downloaded: 21 December 2026 (www.moldburger.com only, as confirmed)
Source: https://www.moldburger.com/

WHAT IS INSIDE
--------------
www.moldburger.com/          The complete website: 185 HTML pages, images,
                             CSS, JS, fonts, sitemap.xml, sitemap.html,
                             sitemap-image.xml, rss.xml, robots.txt
style.trade-cloud.com.cn/    Template CSS/JS/fonts/images the site loads
                             from this external host. Included so the copy
                             keeps its exact design even if that host dies.
i.trade-cloud.com.cn/        Product/news images the site loads from this
                             external image host. Included for the same reason.
README.txt                   This file
VERIFICATION.txt             Checks performed, with counts
MANIFEST.txt                 Every file with size and SHA-256 checksum

Totals: 695 website files, 44.3 MB uncompressed
(185 HTML, 357 WebP + 61 PNG + 8 JPG + 7 SVG + 2 GIF + 1 ICO images,
26 CSS, 15 JS, 29 font files, 3 XML, 1 TXT)

HOW TO VIEW OFFLINE
-------------------
Unzip, then open:  www.moldburger.com/index.html
Keep the three folders side by side exactly as unzipped — pages link to the
style/i folders with relative paths, so everything (design, images, menus,
sliders) works offline with no internet.

HOW TO REHOST ON A NEW SERVER
----------------------------
1. Upload the CONTENTS of www.moldburger.com/ into the new web root
   (so index.html sits at the root).
2. Upload the style.trade-cloud.com.cn/ and i.trade-cloud.com.cn/ folders
   themselves into the same web root.
3. Done — no database, no build step. Any static hosting / Apache / Nginx /
   IIS static site works. This exact layout was tested locally: homepage,
   a news article and a product page loaded with 0 broken local references.

WHAT CANNOT BE COPIED AS STATIC FILES (backend features of the old server)
--------------------------------------------------------------------------
These were dynamic programs on the old ASP.NET server, not files, so no
website download can include them. The pages/forms themselves are copied
exactly; only these live actions need a replacement on the new server:
- Send Inquiry form submit  -> POST /AjaxData.ashx (inquiry emails)
- Inquiry captcha image     -> /VerifyCodeImg.aspx
- Page view counters        -> /Handlers/GetView.ashx, /Handlers/AddView.ashx
- Visitor counter script    -> //www.moldburger.com/IPCount/stat.aspx?ID=7354
- Product search form       -> posts to products.html (page copied; live
                               search filtering was server-side)
thank.html (the page shown after a successful inquiry) IS included.

EXTERNAL LINKS LEFT AS-IS (same as live site)
---------------------------------------------
- Language menu: 49 language subdomains (es./fr./de./... moldburger.com)
  were NOT downloaded (www only, as confirmed); those menu links still
  point to the live subdomains.
- WhatsApp chat links (api.whatsapp.com), QQ chat (wpa.qq.com),
  Google Analytics (googletagmanager.com, ID G-R3EKCYCP6D).
- One image is already broken on the LIVE site and returns 404 there:
  style.trade-cloud.com.cn/Template/200/default/css/img/search_btn_mobile.png
  It is missing here for the same reason — the copy matches the live site.

NOTES
-----
- Links inside pages were converted to relative paths so the copy works
  offline and on any new domain. Page content, design, images, CSS and JS
  are otherwise identical to the live site.
- Query-string asset names were cleaned for correct static hosting
  (e.g. book.js?v=0.04 -> js/book.js, iconfont.woff?t=... -> iconfont.woff)
  and every reference updated; verified after the change.
- SEO tags (og:url, og:image, canonical-style URLs) still contain
  https://www.moldburger.com/ addresses, exactly as on the live site.
