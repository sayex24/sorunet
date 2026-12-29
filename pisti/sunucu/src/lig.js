import{DurableObject}from'cloudflare:workers';
/* Haftalık lig. Hafta pazartesi 00:00'da (Türkiye) başlar. Listede takma ad yok, yalnız lig adı ve numara görünür. */
export const GUN=864e5,gunNo=(t=Date.now())=>Math.floor((t+108e5)/GUN),haftaNo=()=>Math.floor((gunNo()+3)/7),gunSon=()=>(gunNo()+1)*GUN-108e5-Date.now(),haftaSon=()=>((haftaNo()+1)*7-3)*GUN-108e5-Date.now();
export const ODUL=s=>s==1?3000:s==2?2000:s==3?1500:s<=10?500:0,ENAZ=50;
export class Lig extends DurableObject{
 constructor(c,e){super(c,e);this.q=c.storage.sql;this.c=null;this.q.exec('CREATE TABLE IF NOT EXISTS l(h INTEGER,u TEXT,p INTEGER,av TEXT,lp INTEGER,no INTEGER,t INTEGER,PRIMARY KEY(h,u))');this.q.exec('CREATE INDEX IF NOT EXISTS lp_ ON l(h,p DESC,t)')}
 ekle(u,o){const h=haftaNo();this.q.exec('INSERT INTO l VALUES(?,?,?,?,?,?,?) ON CONFLICT(h,u) DO UPDATE SET p=p+excluded.p,av=excluded.av,lp=excluded.lp,no=excluded.no,t=excluded.t',h,u,o.p,o.av,o.lp,o.no,Date.now());if(Math.random()<.01)this.q.exec('DELETE FROM l WHERE h<?',h-3)}
 /* sıra: eşitlikte puana önce ulaşan üstte */
 yer(h,u){const r=this.q.exec('SELECT p,t FROM l WHERE h=? AND u=?',h,u).toArray()[0];if(!r)return null;return{p:r.p,s:1+this.q.exec('SELECT COUNT(*) n FROM l WHERE h=? AND (p>? OR (p=? AND t<?))',h,r.p,r.p,r.t).one().n}}
 bak(u){const h=haftaNo(),n=Date.now();if(!this.c||this.c.h!=h||n-this.c.n>8000)this.c={h,n,l:this.q.exec('SELECT u,p,av,lp,no FROM l WHERE h=? ORDER BY p DESC,t LIMIT 30',h).toArray()};return{kalan:haftaSon(),l:this.c.l.map(r=>({p:r.p,av:r.av,lp:r.lp,no:r.no,b:r.u===u?1:0})),ben:this.yer(h,u)}}
 sil(u){this.q.exec('DELETE FROM l WHERE u=?',u);this.c=null}
 dene(u){this.q.exec('UPDATE l SET h=h-1 WHERE u=?',u);this.c=null}}
