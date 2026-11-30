# Desert EZ Key Locksmith: website

Static website for desertezkeylocksmith.com: 163 pages (home, 12 services, 11 cities, 132 city x service pages, blog, about, contact). No dependencies beyond Node.

```
npm run build     build into dist/
npm run dev       build and preview at http://localhost:4321
npm run images    re-make web images after adding a PNG to raw-photos/
```

## Before going live
1. Put your phone number and California locksmith license (LCO) number in `src/data/site.mjs`. The license is required on locksmith advertising in California.
2. Add your Google Business Profile link there too, so the reviews link shows.

## Add a blog post
Add an entry to `src/data/posts.mjs` with a future `date`. It goes live automatically that Monday.

## Publish (GitHub Pages, same as Desert Green Builders)
1. Push this folder to a new GitHub repository.
2. Settings -> Pages -> Source: **GitHub Actions**. Custom domain: `desertezkeylocksmith.com`.
3. At Namecheap, Domain -> Advanced DNS:

   | Type | Host | Value |
   |---|---|---|
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |
   | CNAME | www | YOUR-GITHUB-USERNAME.github.io |

4. When DNS has updated, tick **Enforce HTTPS**. Then submit `https://desertezkeylocksmith.com/sitemap.xml` in Google Search Console.
