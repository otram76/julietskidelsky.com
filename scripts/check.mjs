import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { newestArticles, articlePath } from './articles.mjs';
const root=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const out=path.join(root,'dist');
const articles=JSON.parse(await fs.readFile(path.join(root,'articles.json'),'utf8'));
const forms=JSON.parse(await fs.readFile(path.join(root,'forms.json'),'utf8'));
const routes=['/','/about/','/blog/','/contact/','/newsletter/','/privacy/',...articles.map(article=>`/blog/${article.slug}/`)];
let failures=[];
for(const route of [...routes,'/404.html']){
 const file=path.join(out,route.endsWith('.html')?route:route+'index.html');
 const html=await fs.readFile(file,'utf8');
 if((html.match(/<h1[ >]/g)||[]).length!==1)failures.push(route+': needs exactly one h1');
 if(!html.includes('content="noindex, nofollow, noarchive"'))failures.push(route+': missing noindex');
 if(!html.includes('lang="en-GB"'))failures.push(route+': missing language');
 for(const name of ['twitter:card','twitter:title','twitter:description','twitter:image','twitter:image:alt']){
  const tags=[...html.matchAll(new RegExp('<meta name="'+name+'" content="([^"]*)">','g'))];
  if(tags.length!==1||!tags[0][1])failures.push(route+': missing or duplicate '+name);
 }
 if(!html.includes('name="twitter:card" content="summary_large_image"'))failures.push(route+': missing large X card');
 const shareImage=html.match(/name="twitter:image" content="([^"]+)"/)?.[1];
 if(!shareImage||!/^https:\/\/(?:www\.)?julietskidelsky\.com\/assets\/.*\.(?:jpe?g|png|webp|gif)$/i.test(shareImage))failures.push(route+': X card needs an absolute supported image URL');
 for(const match of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)){
  const url=match[1];
  try{const stat=await fs.stat(path.join(out,url));if(stat.isDirectory())await fs.access(path.join(out,url,'index.html'));}
  catch{failures.push(route+': broken internal URL '+url);}
 }
 if(/notion-file-block|prod-files-secure|collection:\/\/|studiodesanna|GTM-|podcast/i.test(html))failures.push(route+': unintended reference');
 for(const match of html.matchAll(/<img\b[^>]*>/g)){if(!/alt="[^"]*"/.test(match[0]))failures.push(route+': image missing alt');}
}
const contact=await fs.readFile(path.join(out,'contact/index.html'),'utf8');
if(!contact.includes(forms.contact.embed)||!contact.includes('title="Contact Juliet"')||contact.includes('data-email-form'))failures.push('Contact must use the real Notion form');
const newsletter=await fs.readFile(path.join(out,'newsletter/index.html'),'utf8');
if(!forms.newsletter?.embed||!newsletter.includes(forms.newsletter.embed))failures.push('Newsletter must use the real Notion form');
for(const route of ['/','/blog/']){
 const html=await fs.readFile(path.join(out,route,'index.html'),'utf8');
 const expectedCount=route==='/'?Math.min(3,articles.length):articles.length;
 if((html.match(/<article class="article-card">/g)||[]).length!==expectedCount)failures.push(route+': missing article cards');
 const newest=newestArticles(articles,1)[0];
 const firstCard=html.match(/<article class="article-card">[\s\S]*?<\/article>/)?.[0]||'';
 if(!firstCard.includes(articlePath(newest)))failures.push(route+': newest article must appear first');
 if(!html.includes('Subscribe to my weekly newsletter'))failures.push(route+': newsletter box missing');
}
for(const article of articles){
 const html=await fs.readFile(path.join(out,'blog',article.slug,'index.html'),'utf8');
 if(article.placeholder){
  if(!html.includes('Placeholder article — sample content for this website preview.'))failures.push(article.slug+': sample label missing');
  if(!html.includes('It is not a published article by Juliet.'))failures.push(article.slug+': sample provenance missing');
 }else{
  if(/Placeholder article|Sample ·|not a published article/.test(html))failures.push(article.slug+': published article incorrectly labelled as a sample');
  if(!html.includes('By '+article.author)||!html.includes(article.image)||!html.includes(article.date))failures.push(article.slug+': author, image or publication date missing');
 }
}
const home=await fs.readFile(path.join(out,'index.html'),'utf8');
if(articles.filter(article=>article.placeholder).length!==3)failures.push('All three original placeholder articles must remain available');
if(home.includes('juliet-skidelsky-2696a7453'))failures.push('Known-wrong LinkedIn URL must not be published');
if(!home.includes('/assets/therapy-room.svg'))failures.push('Original room illustration missing');
if(!home.includes('social-bar')||!home.includes('https://x.com/julietskidelsky'))failures.push('Prominent social navigation missing');
const robots=await fs.readFile(path.join(out,'robots.txt'),'utf8');
if(!/User-agent: Twitterbot\nAllow: \//.test(robots))failures.push('X preview crawler exception missing');
if(!/User-agent: \*\nDisallow: \//.test(robots))failures.push('Other preview crawlers must remain blocked');
if(failures.length){console.error(failures.join('\n'));process.exitCode=1;}else console.log('Checked all routes, article cards and sample labels, real form embeds, original illustration, social navigation, internal assets, preview indexing, alt text and private-source exclusions.');
