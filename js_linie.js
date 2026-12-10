const S=ms=>new Promise(r=>setTimeout(r,ms));
for(let i=0;i<20&&!document.querySelector('input[type=file]');i++)await S(500);
const r=await fetch('https://raw.githubusercontent.com/Marc1988-commits/nordgrimm-karte/yt-upload/linie.mp4');const b=await r.blob();
const f=new File([b],"Er hielt die Linie.mp4",{type:'video/mp4'});const dt=new DataTransfer();dt.items.add(f);const inp=document.querySelector('input[type=file]');inp.files=dt.files;inp.dispatchEvent(new Event('change',{bubbles:true}));
let d;for(let i=0;i<30;i++){await S(500);d=document.querySelector('ytcp-uploads-dialog');if(d&&d.querySelectorAll('#textbox').length>=2)break;}
await S(2000);
const tb=[...d.querySelectorAll('#textbox')];
async function setT(el,txt){el.focus();document.execCommand('selectAll',false,null);document.execCommand('insertText',false,txt);el.dispatchEvent(new Event('input',{bubbles:true}));await S(400);}
await setT(tb[0],"Er hielt die Linie | Nordgrimm Saga \u2013 Nordische Musik zum Lesen & f\u00fcr Rollenspiele");await setT(tb[1],"\u201eEr hielt die Linie\u201c \u2013 der Song zu Torbens Eiche aus der Nordgrimm-Saga.\n\nMach die Kerze an, schlag das Buch auf und lass dich auf die Insel Nordgrimm tragen: nordische Kl\u00e4nge f\u00fcr Lesestunden, Pen-&-Paper-Abende, Rollenspielrunden oder einfach zum Abtauchen. Alle St\u00fccke sind eigens f\u00fcr die Saga entstanden.\n\n\ud83d\uddfa\ufe0f Interaktive Karte: https://nordgrimmsaga.de\nTippe auf Torbens Eiche und h\u00f6r den Song dort, wo er spielt.\n\n\ud83d\udcd6 Die Nordgrimm-Saga\nBand 1: Der B\u00e4r von Nordgrimm (erh\u00e4ltlich)\nBand 2: Ylva \u2013 Die Schattenfl\u00fcsterin (erh\u00e4ltlich)\nBand 3: Die Letzte vom Ring (ab 8. Januar 2027)\nDanach erscheint jeden Monat ein neuer Band.\nhttps://www.amazon.de/dp/B0HPGRR3NC\n\n\ud83d\udcf1 Mehr aus Nordgrimm\nInstagram & TikTok: @nordgrimmsaga\n\n\ud83c\udfb5 Musik, Bild und Texte: Marc K\u00f6nig\n\n#nordgrimm #lesemusik #rollenspielmusik #nordicfolk #vikingmusic #fantasymusik #lesen");
d.querySelector('ytcp-video-metadata-playlists ytcp-dropdown-trigger, ytcp-video-metadata-playlists #basics')?.click();await S(1500);
const cb=[...document.querySelectorAll('ytcp-playlist-dialog ytcp-checkbox-lit')];if(cb[0]&&cb[0].getAttribute('aria-checked')!=='true')cb[0].click();await S(500);
[...document.querySelectorAll('ytcp-playlist-dialog ytcp-button')].find(b=>/Fertig/.test(b.innerText))?.click();await S(800);
d.querySelector('tp-yt-paper-radio-button[name="VIDEO_MADE_FOR_KIDS_NOT_MFK"]')?.click();await S(500);
const chk=[tb[0].innerText==="Er hielt die Linie | Nordgrimm Saga \u2013 Nordische Musik zum Lesen & f\u00fcr Rollenspiele", tb[1].innerText.length, d.querySelector('ytcp-video-metadata-playlists')?.innerText.trim(), d.querySelector('tp-yt-paper-radio-button[name="VIDEO_MADE_FOR_KIDS_NOT_MFK"]')?.hasAttribute('checked')];
let pub=false;
if(chk[0]&&chk[1]>700&&/Klänge zum Lesen/.test(chk[2]||'')&&chk[3]){for(let i=0;i<3;i++){d.querySelector('#next-button').click();await S(1200);}d.querySelector('tp-yt-paper-radio-button[name="PUBLIC"]').click();await S(800);pub=d.querySelector('tp-yt-paper-radio-button[name="PUBLIC"]').hasAttribute('checked');if(pub){d.querySelector('#done-button').click();await S(4000);}}
[chk,pub,document.querySelector('ytcp-video-share-dialog, ytcp-uploads-still-processing-dialog')?.innerText.slice(0,40)]
