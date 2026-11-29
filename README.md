# eunjida0512.github.io

Personal academic website of Eunji Jung. Plain HTML and CSS with no framework and no build step. It is served by GitHub Pages from the `main` branch.

## Files

```
index.html               the whole site (one page)
assets/css/style.css     all styles
assets/img/              web-sized images, og-image.png (link preview), favicon
assets/video/            compressed project video
assets/Eunji_Jung_CV.pdf public CV (no phone number or address)
.nojekyll                tells GitHub Pages to serve files as they are
robots.txt, sitemap.xml  for search engines
```

## Preview locally

```bash
cd ~/umich/website/site
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Update and publish

```bash
git add -A
git commit -m "Update site"
git push
```

GitHub Pages usually shows the change within a minute or two.

## Image and video guidelines

- Resize images with macOS `sips` before adding them, for example `sips -Z 1200 -s format jpeg -s formatOptions 75 input.jpg --out assets/img/name.jpg`
- Keep each image under about 300 KB and each video under about 3 MB
- Give every image a meaningful `alt` text

## Connecting a custom domain later

Example domain: `example.com`. Replace it with the domain you buy.

### 1. Tell GitHub about the domain

1. On GitHub, open the repository, then **Settings → Pages → Custom domain**.
2. Enter `example.com` (or `www.example.com`) and click **Save**.
   GitHub then adds a file named `CNAME` to the repository. It contains one line, the domain. You can also create it yourself:
   ```bash
   echo "example.com" > CNAME
   git add CNAME && git commit -m "Add custom domain" && git push
   ```
3. Pull the change if GitHub created it (`git pull`).

### 2. Set DNS records at the domain registrar

In the DNS settings of the registrar (Namecheap, Cloudflare, Google Domains, Gabia, etc.):

**Apex domain (`example.com`)**: add four `A` records with host `@`:

| Type | Host | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |

Optional IPv6 (`AAAA`, host `@`): `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`

**`www` subdomain**: add one `CNAME` record:

| Type | Host | Value |
|---|---|---|
| CNAME | www | eunjida0512.github.io |

Use both if you want `example.com` and `www.example.com` to work. GitHub redirects one to the other.

### 3. Finish

1. DNS changes can take from a few minutes up to 24 hours.
2. Back in **Settings → Pages**, wait for the DNS check to pass, then tick **Enforce HTTPS**.
3. Optional but recommended: verify the domain under your GitHub account (**Settings → Pages → Verified domains**) so nobody else can claim it.
4. Update the URLs in `index.html` (`canonical`, `og:url`, `og:image`, `twitter:image`, JSON-LD `url`), plus `robots.txt` and `sitemap.xml`, to the new domain.

The IP addresses above are GitHub's published values. Check https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site before setting them, in case they have changed.
