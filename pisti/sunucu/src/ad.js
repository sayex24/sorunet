/* Tanımadığı rakibe gösterilecek takma ad. Uygunsuz, iletişim bilgisi içeren ya da hiç değiştirilmemiş ad için null döner;
telefon o zaman lig adını gösterir ("Çırak 181"). Liste kısa tutuldu: gerçek isimleri (Nazik, Sikora, Epic) engellememeli. */
const CEV={ı:'i',ş:'s',ç:'c',ğ:'g',ö:'o',ü:'u',0:'o',1:'i',3:'e',4:'a',5:'s',7:'t','@':'a',$:'s','!':'i'},
sade=s=>s.replace(/İ/g,'i').replace(/I/g,'i').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[ı013457@$!]/g,c=>CEV[c]),
tek=s=>s.replace(/(.)\1+/g,'$1'),
/* adın içinde geçmesi yeter (çift harfler teke indirilmiş halde aranır) */
IC=/orospu|orosbu|oruspu|orspu|siktir|siker|sikim|sikik|sikis|sikey|siktim|sikdim|sokuk|sokayim|amcik|amcuk|aminak|aminas|aminiz|aminog|yarak|yarag|tasak|tasag|pezevenk|pezeveng|kahpe|kaltak|gavat|ibne|ipne|serefsiz|haysiyetsiz|gotveren|gotlek|gotos|pustluk|surtuk|dalyarak|yavsak|kancik|fahise|bosal|mastur|gerizekali|fuck|fuk(?:er|of|you)|phuck|motherf|bitch|biatch|cunt|pusy|penis|vagina|porn|hitler|whore|fagot|ashole|arsehole|bulshit|dickhead|blowjob|handjob|dildo|bastard|wanker|retard|jerkof|cumshot|slut|twat|bolocks/,
/* ancak ayrı sözcükse: gerçek adların içinde geçebilir */
SOZ=/^(?:sik|siki|sikko|siko|sikici|amk|amq|aq|mk|mq|amina|oc|pic|pici|got|gotu|gotun|am|ami|pust|sakso|dol|sg|shit|shity|dick|cock|cocks|cum|tits|tit|boob|bobs|boobs|ass|asses|fag|fuk|fck|fuc|wtf|stfu|hoe|niger|nigers|niga|nigas|nazi|rape|rapist|sex|seks|sexy|seksi|anal|anus|milf|xxx|kkk|pkk|ypg|feto|isid|isis|deas|admin|moderator|destek|support|google)$/,
ILETISIM=/\d[\d\s.\-]{5,}\d|@|www|http|\.(?:com|net|org|tr|me|gg|io|ly)\b/i;
/* küfür (Türkçe/İngilizce), hakaret, yetkili taklidi ya da iletişim bilgisi: bu ad kaydedilmez */
export function yasak(ad){const a=String(ad||'').trim();if(ILETISIM.test(a))return true;const b=sade(a),s=b.split(/[^a-z]+/).filter(Boolean),t=s.join('');
 /* Amina gerçek bir ad; ı ile yazılanı küfür */
 const S=x=>x=='amina'?/amına|AMINA/.test(a):SOZ.test(x);
 return IC.test(tek(t))||s.length>1&&s.every(x=>x.length==1)&&(S(t)||S(tek(t)))||s.some(x=>S(x)||x.length>3&&S(tek(x)))}
/* tanımadığı rakibe gösterilecek ad; yoksa null */
export default function gorunurAd(ad){const a=String(ad||'').trim();return a.length<2||!/\p{L}/u.test(a)||/^(oyuncu|player)$/i.test(a)||yasak(a)?null:a}
