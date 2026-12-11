const HTML = "<!doctype html>\n<html lang=\"id\"><head><meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<meta name=\"robots\" content=\"noindex,nofollow\">\n<title>NAFA Content Studio</title>\n<style>\n:root{--bg:#f3f5f4;--ink:#13211f;--mut:#5d6b68;--line:#d5dcd9;--card:#fff;--acc:#0f6b5f;--acc2:#e8f3f0;--warn:#b42318}\n@media(prefers-color-scheme:dark){:root{--bg:#0f1716;--ink:#e8efed;--mut:#93a39f;--line:#263533;--card:#16211f;--acc:#3fbfa8;--acc2:#12302b;--warn:#f97066}}\n*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 \"Plus Jakarta Sans\",system-ui,sans-serif}\nmain{max-width:640px;margin:0 auto;padding:20px 16px 80px}\nh1{font-size:1.5rem;margin:0 0 2px;letter-spacing:-.02em}h2{font-size:1rem;margin:0 0 10px}\n.sub{color:var(--mut);margin:0 0 18px;font-size:.9rem}\n.card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px;margin-bottom:14px}\nlabel{display:block;font-size:.85rem;color:var(--mut);margin:12px 0 6px}\ninput,textarea,select{width:100%;font:inherit;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:10px 12px}\ntextarea{min-height:84px;resize:vertical}\n:focus-visible{outline:2px solid var(--acc);outline-offset:2px}\n.chips{display:flex;flex-wrap:wrap;gap:8px}\n.chip{border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:999px;padding:7px 13px;font:inherit;font-size:.88rem;cursor:pointer}\n.chip[aria-pressed=true]{background:var(--acc);border-color:var(--acc);color:#fff}\n.btn{width:100%;margin-top:16px;border:0;border-radius:12px;background:var(--acc);color:#fff;font:inherit;font-weight:700;padding:13px;cursor:pointer}\n.btn:disabled{opacity:.6}\n.ghost{background:var(--acc2);color:var(--acc);margin-top:8px}\n.idea{display:block;width:100%;text-align:left;background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:12px;margin-bottom:10px;color:var(--ink);font:inherit;cursor:pointer}\n.idea:hover{border-color:var(--acc)}.idea b{display:block}.idea span{color:var(--mut);font-size:.88rem}\n.blk{border-top:1px solid var(--line);padding-top:12px;margin-top:12px}\n.blk:first-child{border:0;padding:0;margin:0}\n.bh{display:flex;justify-content:space-between;align-items:center;font-size:.85rem;color:var(--mut);margin-bottom:4px}\n.cp{border:1px solid var(--line);background:none;color:var(--acc);border-radius:8px;padding:3px 10px;font:inherit;font-size:.8rem;cursor:pointer}\n.txt{white-space:pre-wrap}\n.err{color:var(--warn);margin-top:10px;font-size:.9rem}\n.vb{margin-top:14px}.vb video{width:100%;max-height:70vh;border-radius:12px;background:#000;margin-top:10px}.note{font-size:.85rem;color:var(--mut);margin-top:8px}\n.scene{background:var(--bg);border-radius:10px;padding:10px;margin-top:8px;font-size:.92rem}\n</style></head><body><main>\n<h1>NAFA Content Studio</h1>\n<p class=\"sub\">Generator konten Facebook Rifkey Anhar, sesuai niche NAFA Tech.</p>\n\n<section class=\"card\">\n<h2>1. Atur konten</h2>\n<label for=\"code\">Kode akses</label>\n<input id=\"code\" type=\"password\" autocomplete=\"off\" placeholder=\"Kode akses dari Anda\">\n<label for=\"wm\">Teks watermark video</label>\n<input id=\"wm\" maxlength=\"40\" placeholder=\"FB Rifkey Anhar\">\n<label>Niche</label><div class=\"chips\" id=\"niches\"></div>\n<label for=\"idea\">Ide singkat (boleh kosong, AI cari sendiri)</label>\n<textarea id=\"idea\" maxlength=\"400\" placeholder=\"Contoh: resto sering salah catat pesanan saat ramai\"></textarea>\n<label for=\"fmt\">Format</label>\n<select id=\"fmt\"><option value=\"post\">Postingan teks</option><option value=\"foto\">Foto + caption</option><option value=\"reels\">Reels (skrip per adegan)</option></select>\n<button class=\"btn\" id=\"go\">Buat 3 ide</button>\n<div class=\"err\" id=\"err\" role=\"alert\"></div>\n</section>\n\n<section class=\"card\" id=\"ideasCard\" hidden><h2>2. Pilih satu ide</h2><div id=\"ideas\"></div></section>\n<section class=\"card\" id=\"outCard\" hidden><h2>3. Hasil</h2><div id=\"out\"></div><button class=\"btn ghost\" id=\"all\">Salin semua</button>\n<div class=\"vb\"><button class=\"btn\" id=\"mkv\" hidden>Buat video</button><div class=\"note\" id=\"vst\"></div><div id=\"vout\"></div></div></section>\n</main>\n<script>\nvar NICHES=[[\"resto-qr\",\"Menu resto QR\"],[\"web-app\",\"Web app UMKM\"],[\"website\",\"Website & toko online\"],[\"tips\",\"Tips digital UMKM\"],[\"cerita\",\"Cerita di balik layar\"]];\nvar niche=\"resto-qr\",lastText=\"\",$=function(s){return document.querySelector(s)};\n$(\"#code\").value=localStorage.getItem(\"nct-code\")||\"\";$(\"#wm\").value=localStorage.getItem(\"nct-wm\")||\"FB Rifkey Anhar\";\nNICHES.forEach(function(n){var b=document.createElement(\"button\");b.className=\"chip\";b.textContent=n[1];b.setAttribute(\"aria-pressed\",n[0]===niche);\nb.onclick=function(){niche=n[0];document.querySelectorAll(\".chip\").forEach(function(c){c.setAttribute(\"aria-pressed\",\"false\")});b.setAttribute(\"aria-pressed\",\"true\")};$(\"#niches\").appendChild(b)});\nfunction api(body){body.code=$(\"#code\").value.trim();body.niche=niche;body.format=$(\"#fmt\").value;localStorage.setItem(\"nct-code\",body.code);\nreturn fetch(\"/api/generate\",{method:\"POST\",headers:{\"Content-Type\":\"application/json\"},body:JSON.stringify(body)}).then(function(r){return r.json().then(function(d){if(!r.ok)throw new Error(d.error||\"Gagal\");return d})})}\nfunction busy(b,on,t){b.disabled=on;if(t)b.textContent=t}\n$(\"#go\").onclick=function(){var b=$(\"#go\");$(\"#err\").textContent=\"\";busy(b,true,\"Membuat ide...\");\napi({mode:\"ideas\",idea:$(\"#idea\").value}).then(function(d){var box=$(\"#ideas\");box.textContent=\"\";\nd.ideas.forEach(function(i){var a=document.createElement(\"button\");a.className=\"idea\";var t=document.createElement(\"b\");t.textContent=i.title;var s=document.createElement(\"span\");s.textContent=i.hook;a.append(t,s);a.onclick=function(){pick(i,a)};box.appendChild(a)});\n$(\"#ideasCard\").hidden=false;$(\"#ideasCard\").scrollIntoView({behavior:\"smooth\"})}).catch(function(e){$(\"#err\").textContent=e.message}).finally(function(){busy(b,false,\"Buat 3 ide\")})};\nfunction pick(i,btn){$(\"#err\").textContent=\"\";btn.querySelector(\"span\").textContent=\"Menyusun konten...\";\napi({mode:\"post\",idea:$(\"#idea\").value,pick:i}).then(render).catch(function(e){$(\"#err\").textContent=e.message;window.scrollTo(0,0)}).finally(function(){btn.querySelector(\"span\").textContent=i.hook})}\nfunction blk(label,text){var d=document.createElement(\"div\");d.className=\"blk\";var h=document.createElement(\"div\");h.className=\"bh\";var l=document.createElement(\"span\");l.textContent=label;var c=document.createElement(\"button\");c.className=\"cp\";c.textContent=\"Salin\";\nc.onclick=function(){navigator.clipboard.writeText(text).then(function(){c.textContent=\"Tersalin\";setTimeout(function(){c.textContent=\"Salin\"},1200)})};h.append(l,c);var p=document.createElement(\"div\");p.className=\"txt\";p.textContent=text;d.append(h,p);return d}\nfunction render(d){lastData=d;$(\"#mkv\").hidden=!(d.scenes&&d.scenes.length);$(\"#vout\").textContent=\"\";$(\"#vst\").textContent=\"\";var o=$(\"#out\");o.textContent=\"\";var all=[];\nfunction add(l,t){if(!t)return;o.appendChild(blk(l,t));all.push(l+\":\\n\"+t)}\nadd(\"Caption Facebook\",d.caption);add(\"Hashtag\",(d.hashtags||[]).join(\" \"));add(\"Teks gambar / thumbnail\",d.thumbnail_text);add(\"Prompt gambar\",d.image_prompt);\nif(d.scenes&&d.scenes.length){var s=d.scenes.map(function(x,n){return \"Adegan \"+(n+1)+\"\\nVisual: \"+x.visual+\"\\nVoice over: \"+x.voiceover}).join(\"\\n\\n\");\nvar w=blk(\"Skrip Reels (\"+(d.duration||\"\")+\")\",s);o.appendChild(w);all.push(\"Skrip Reels:\\n\"+s)}\nadd(\"Komentar pertama (pancing interaksi)\",d.first_comment);lastText=all.join(\"\\n\\n\");$(\"#outCard\").hidden=false;$(\"#outCard\").scrollIntoView({behavior:\"smooth\"})}\n$(\"#all\").onclick=function(){navigator.clipboard.writeText(lastText);$(\"#all\").textContent=\"Tersalin\";setTimeout(function(){$(\"#all\").textContent=\"Salin semua\"},1200)};\n\nvar lastData=null;\nfunction post(p,b){b.code=$(\"#code\").value.trim();return fetch(p,{method:\"POST\",headers:{\"Content-Type\":\"application/json\"},body:JSON.stringify(b)}).then(function(r){return r.json().then(function(d){if(!r.ok)throw new Error(d.error||\"Gagal\");return d})})}\nfunction loadImg(b64){return new Promise(function(ok,no){var m=new Image();m.onload=function(){ok(m)};m.onerror=function(){no(new Error(\"Gambar rusak\"))};m.src=\"data:image/jpeg;base64,\"+b64})}\nfunction pcmBuf(ctx,b64,rate){var s=atob(b64),n=s.length>>1,buf=ctx.createBuffer(1,n,rate),ch=buf.getChannelData(0);for(var i=0;i<n;i++){var v=s.charCodeAt(2*i)|(s.charCodeAt(2*i+1)<<8);if(v>32767)v-=65536;ch[i]=v/32768}return buf}\nfunction wrap(c,text,max){var w=text.split(\" \"),L=[],l=\"\";w.forEach(function(x){var t=l?l+\" \"+x:x;if(c.measureText(t).width>max&&l){L.push(l);l=x}else l=t});if(l)L.push(l);return L}\nfunction words(s){return s.trim().split(/\\s+/).filter(Boolean)}\n$(\"#mkv\").onclick=async function(){\nvar d=lastData,sc=d.scenes,st=$(\"#vst\"),btn=$(\"#mkv\");btn.disabled=true;$(\"#vout\").textContent=\"\";\ntry{\nif(!window.MediaRecorder)throw new Error(\"Browser ini belum mendukung perekaman video. Pakai Chrome.\");\nvar imgs=[];\nfor(var i=0;i<sc.length;i++){st.textContent=\"Membuat gambar \"+(i+1)+\" dari \"+sc.length+\"...\";var r=await post(\"/api/image\",{prompt:sc[i].visual});imgs.push(await loadImg(r.image))}\nvar AC=window.AudioContext||window.webkitAudioContext,ctx=new AC(),audio=null;\nst.textContent=\"Membuat suara...\";\ntry{var t=await post(\"/api/tts\",{text:sc.map(function(s){return s.voiceover}).join(\" \")});audio=pcmBuf(ctx,t.pcm,t.rate)}catch(e){st.textContent=\"Suara gagal (\"+e.message+\"). Video dibuat tanpa suara, tambahkan musik di Facebook.\"}\nvar wc=sc.map(function(s){return Math.max(1,words(s.voiceover).length)}),WT=wc.reduce(function(a,b){return a+b},0);\nvar D=audio?audio.duration+0.4:Math.max(15,WT*0.42),END=2.5,TOTAL=D+END,starts=[],durs=[],acc=0;\nwc.forEach(function(n){var x=D*n/WT;starts.push(acc);durs.push(x);acc+=x});\nvar W=720,H=1280,cv=document.createElement(\"canvas\");cv.width=W;cv.height=H;var c=cv.getContext(\"2d\");\nvar dest=ctx.createMediaStreamDestination(),stream=cv.captureStream(30);\nif(audio)dest.stream.getAudioTracks().forEach(function(k){stream.addTrack(k)});\nvar mime=[\"video/mp4;codecs=avc1.42E01E,mp4a.40.2\",\"video/mp4\",\"video/webm;codecs=vp9,opus\",\"video/webm;codecs=vp8,opus\",\"video/webm\"].filter(function(m){return MediaRecorder.isTypeSupported(m)})[0];\nvar rec=new MediaRecorder(stream,mime?{mimeType:mime,videoBitsPerSecond:3000000}:{}),parts=[];\nrec.ondataavailable=function(e){if(e.data.size)parts.push(e.data)};\nvar done=new Promise(function(ok){rec.onstop=ok});\nfunction frame0(t){\nif(t>=D){c.fillStyle=\"#0f6b5f\";c.fillRect(0,0,W,H);c.fillStyle=\"#fff\";c.textAlign=\"center\";\nc.font=\"bold 76px sans-serif\";c.fillText(\"NAFA Tech\",W/2,500);c.font=\"40px sans-serif\";c.fillText(\"Menu resto scan QR\",W/2,580);\nc.font=\"bold 38px sans-serif\";c.fillText(\"Chat WhatsApp\",W/2,720);c.fillText(\"0852-9007-8889\",W/2,775);c.font=\"34px sans-serif\";c.fillText(\"nafatech.web.id\",W/2,860);return}\nvar i=0;while(i<sc.length-1&&t>=starts[i]+durs[i])i++;\nvar im=imgs[i],p=Math.min(1,(t-starts[i])/durs[i]);\nvar s=H/im.height;c.filter=\"blur(28px)\";c.drawImage(im,(W-im.width*s)/2,0,im.width*s,H);c.filter=\"none\";\nc.fillStyle=\"rgba(0,0,0,.35)\";c.fillRect(0,0,W,H);\nvar y0=(H-W)/2-90,z=1+0.08*p;c.save();c.beginPath();c.rect(0,y0,W,W);c.clip();c.drawImage(im,(W-W*z)/2,y0+(W-W*z)/2,W*z,W*z);c.restore();\nvar ws=words(sc[i].voiceover),k=5,ch=[];for(var a=0;a<ws.length;a+=k)ch.push(ws.slice(a,a+k).join(\" \"));\nvar cur=ch[Math.min(ch.length-1,Math.floor(p*ch.length))]||\"\";\nc.font=\"bold 44px sans-serif\";c.textAlign=\"center\";var L=wrap(c,cur,W-100),bh=L.length*58+30,by=y0+W+70;\nc.fillStyle=\"rgba(0,0,0,.6)\";c.fillRect(40,by,W-80,bh);c.fillStyle=\"#fff\";L.forEach(function(x,n){c.fillText(x,W/2,by+58+n*58-8)});\nc.font=\"bold 30px sans-serif\";c.textAlign=\"left\";c.fillStyle=\"#fff\";c.fillText(\"NAFA Tech\",36,70)}\nvar WM=($(\"#wm\").value.trim()||\"FB Rifkey Anhar\").slice(0,40);localStorage.setItem(\"nct-wm\",WM);\nfunction frame(t){frame0(t);c.save();c.textAlign=\"center\";c.font=\"bold 64px sans-serif\";c.translate(W/2,H/2);c.rotate(-0.5);c.fillStyle=\"rgba(255,255,255,.16)\";c.fillText(WM,0,0);c.restore();\nc.save();c.textAlign=\"right\";c.font=\"bold 34px sans-serif\";c.lineWidth=5;c.strokeStyle=\"rgba(0,0,0,.45)\";c.fillStyle=\"rgba(255,255,255,.8)\";var wx=W-30,wy=(H-W)/2-90+W-26;c.strokeText(WM,wx,wy);c.fillText(WM,wx,wy);\nc.font=\"bold 26px sans-serif\";c.fillStyle=\"rgba(255,255,255,.55)\";c.strokeText(WM,W-30,H-40);c.fillText(WM,W-30,H-40);c.restore()}\ntry{if(navigator.wakeLock)navigator.wakeLock.request(\"screen\")}catch(e){}\nawait ctx.resume();st.textContent=\"Merekam video \"+Math.round(TOTAL)+\" detik. Jangan tutup layar atau pindah aplikasi.\";\nvar t0=performance.now();frame(0);rec.start(500);\nif(audio){var src=ctx.createBufferSource();src.buffer=audio;src.connect(dest);src.start()}\nawait new Promise(function(ok){(function loop(){var t=(performance.now()-t0)/1000;frame(t);if(t>=TOTAL)ok();else requestAnimationFrame(loop)})()});\nrec.stop();await done;\nvar blob=new Blob(parts,{type:(rec.mimeType||\"video/webm\").split(\";\")[0]}),url=URL.createObjectURL(blob),ext=blob.type.indexOf(\"mp4\")>-1?\"mp4\":\"webm\",name=\"nafa-reel.\"+ext;\nvar v=document.createElement(\"video\");v.src=url;v.controls=true;v.playsInline=true;\nvar dl=document.createElement(\"a\");dl.href=url;dl.download=name;dl.className=\"btn ghost\";dl.style.cssText=\"display:block;text-align:center;text-decoration:none\";dl.textContent=\"Unduh video (\"+ext+\")\";\nvar out=$(\"#vout\");out.append(v,dl);\nvar f=new File([blob],name,{type:blob.type});\nif(navigator.canShare&&navigator.canShare({files:[f]})){var sh=document.createElement(\"button\");sh.className=\"btn\";sh.textContent=\"Bagikan ke Facebook\";sh.onclick=function(){navigator.share({files:[f],text:d.caption||\"\"}).catch(function(){})};out.appendChild(sh)}\nvar n=document.createElement(\"div\");n.className=\"note\";n.textContent=ext===\"webm\"?\"Format WebM. Jika Facebook menolak, buka di CapCut lalu ekspor MP4. \":\"\";n.textContent+=\"Konten buatan AI: aktifkan label 'Info AI' saat posting.\";out.appendChild(n);\nst.textContent=\"Video siap.\";ctx.close()\n}catch(e){st.textContent=\"Gagal: \"+e.message}finally{btn.disabled=false}};\n</script></body></html>\n";

const BIZ = "NAFA Tech (nafatech.web.id), Digital Solution dari Semarang, melayani seluruh Indonesia 100% online. Produk utama: sistem menu resto scan barcode (QR) - pelanggan scan QR di meja, pesan dari HP tanpa install aplikasi, pesanan masuk real-time ke kasir/dapur, QR unik per meja, geofencing untuk take away, ubah menu & harga sendiri lewat panel admin. Paket Fitur Khusus mulai Rp1,499 juta (30 meja, 30 menu), Fitur Komplit Rp6,749 juta (100 meja, bonus website & iklan Facebook). Termasuk domain & maintenance 1 tahun, dipandu lewat video call WhatsApp, ada demo gratis. Layanan lain: absensi digital sekolah/instansi, web app laundry, website, toko online, website donasi. WhatsApp: 0852-9007-8889.";

const NICHES = {
  "resto-qr": "Menu resto scan barcode (QR) untuk resto, kafe, warung makan",
  "web-app": "Web app untuk UMKM: laundry, absensi digital, donasi, kasir",
  "website": "Website dan toko online untuk usaha kecil",
  "tips": "Tips digital praktis untuk pemilik UMKM (efisiensi, pelayanan, promosi)",
  "cerita": "Cerita di balik layar membangun sistem untuk UMKM dari Semarang"
};

const FORMATS = {
  post: "Postingan teks saja (tanpa scenes, tanpa image_prompt).",
  foto: "Foto + caption: sertakan thumbnail_text (teks singkat di gambar) dan image_prompt (prompt gambar realistis, tanpa teks panjang di gambar).",
  reels: "Reels 20-40 detik: sertakan duration dan scenes (4-6 adegan). Tiap adegan: 'visual' = prompt gambar BAHASA INGGRIS, fotorealistis, adegan konkret (suasana resto/kafe, pemilik usaha dari jauh atau dari belakang, HP, meja, makanan), tanpa teks, tanpa logo, tanpa close-up wajah; 'voiceover' = narasi Indonesia 1-2 kalimat pendek yang nyambung antar adegan. Plus caption pendek."
};

function sysPrompt() {
  return "Kamu penulis konten untuk profil Facebook pribadi Rifkey Anhar, pemilik " + BIZ + "\n\n" +
  "Aturan gaya: sudut pandang orang pertama ('saya'), bahasa Indonesia santai dan jujur, paragraf pendek, maksimal 2 emoji. Jangan terlalu jualan: beri nilai dulu (masalah nyata pemilik usaha, tips, cerita), baru ajakan halus di akhir (contoh: komen 'DEMO' atau chat WhatsApp). Jangan janji omzet pasti naik, jangan klaim berlebihan, jangan pakai kata-kata clickbait atau spam agar aman dari filter Facebook. Hanya sebut harga/fitur yang ada di data bisnis. Hashtag 3-5 saja. Jawab HANYA dengan JSON valid tanpa teks lain.";
}

function userPrompt(b) {
  const niche = NICHES[b.niche] || NICHES["resto-qr"];
  const fmt = FORMATS[b.format] || FORMATS.post;
  const idea = (b.idea || "").slice(0, 400);
  if (b.mode === "ideas") {
    return "Niche: " + niche + "\nIde dari pemilik: " + (idea || "(kosong, cari sendiri yang paling relevan dan belum klise)") +
      '\nBuat 3 ide konten dengan sudut pandang berbeda. Format JSON: {"ideas":[{"title":"judul ide","hook":"kalimat pembuka yang menarik, maks 20 kata"}]}';
  }
  const p = b.pick || {};
  return "Niche: " + niche + "\nIde dari pemilik: " + (idea || "-") + "\nIde terpilih: " + String(p.title || "").slice(0, 200) + " | Hook: " + String(p.hook || "").slice(0, 300) +
    "\nFormat: " + fmt +
    '\nFormat JSON: {"caption":"...","hashtags":["#..."],"thumbnail_text":"","image_prompt":"","duration":"","scenes":[{"visual":"","voiceover":""}],"first_comment":"komentar pertama untuk memancing interaksi"}. Kosongkan field yang tidak dipakai format ini (string kosong atau array kosong).';
}

const json = (o, s) => new Response(JSON.stringify(o), { status: s || 200, headers: { "content-type": "application/json" } });

async function body(req, env) {
  let b;
  try { b = await req.json(); } catch (e) { return [null, json({ error: "Permintaan tidak valid" }, 400)]; }
  if (env.ACCESS_CODE && b.code !== env.ACCESS_CODE) return [null, json({ error: "Kode akses salah" }, 401)];
  return [b, null];
}

const REAL = "Photorealistic photograph, shot on a full-frame camera, 35mm lens, natural window light, candid documentary style, realistic textures, shallow depth of field, no text, no letters, no watermark, not an illustration. Scene: ";

async function img(req, env) {
  const [b, e] = await body(req, env); if (e) return e;
  if (!env.AI) return json({ error: "Binding AI belum aktif, cek wrangler.toml" }, 500);
  try {
    const out = await env.AI.run("@cf/black-forest-labs/flux-1-schnell", { prompt: REAL + String(b.prompt || "").slice(0, 600), steps: 6 });
    if (!out || !out.image) throw new Error("kosong");
    return json({ image: out.image });
  } catch (x) { return json({ error: "Gagal membuat gambar (kuota harian mungkin habis): " + String(x.message || x).slice(0, 120) }, 502); }
}

async function tts(req, env) {
  const [b, e] = await body(req, env); if (e) return e;
  if (!env.GEMINI_API_KEY) return json({ error: "GEMINI_API_KEY belum diatur" }, 500);
  const model = env.TTS_MODEL || "gemini-2.5-flash-preview-tts";
  const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent", {
    method: "POST",
    headers: { "content-type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
    body: JSON.stringify({
      contents: [{ parts: [{ text: "Ucapkan dalam bahasa Indonesia dengan nada ramah, santai, dan jelas: " + String(b.text || "").slice(0, 1200) }] }],
      generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: env.TTS_VOICE || "Kore" } } } }
    })
  });
  if (r.status === 429) return json({ error: "kuota suara Gemini habis" }, 429);
  if (!r.ok) return json({ error: "Gemini TTS error " + r.status }, 502);
  const d = await r.json();
  const p = ((((d.candidates || [])[0] || {}).content || {}).parts || [])[0] || {};
  const inl = p.inlineData || p.inline_data;
  if (!inl || !inl.data) return json({ error: "suara kosong" }, 502);
  return json({ pcm: inl.data, rate: 24000 });
}

async function gen(req, env) {
  const [b, e] = await body(req, env); if (e) return e;
  if (!env.GEMINI_API_KEY) return json({ error: "GEMINI_API_KEY belum diatur di Cloudflare" }, 500);
  if (b.mode !== "ideas" && b.mode !== "post") return json({ error: "Mode tidak dikenal" }, 400);

  const model = env.GEMINI_MODEL || "gemini-2.5-flash";
  const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent", {
    method: "POST",
    headers: { "content-type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: sysPrompt() }] },
      contents: [{ role: "user", parts: [{ text: userPrompt(b) }] }],
      generationConfig: { temperature: 0.9, responseMimeType: "application/json" }
    })
  });
  if (r.status === 429) return json({ error: "Kuota Gemini habis. Coba lagi nanti atau ganti API key." }, 429);
  if (!r.ok) return json({ error: "Gemini error " + r.status }, 502);
  const data = await r.json();
  let t = ((((data.candidates || [])[0] || {}).content || {}).parts || [])[0];
  t = (t && t.text || "").replace(/^```json|```$/g, "").trim();
  try { return json(JSON.parse(t)); } catch (e) { return json({ error: "Hasil AI tidak terbaca, coba lagi" }, 502); }
}

export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (req.method === "POST" && u.pathname === "/api/generate") return gen(req, env);
    if (req.method === "POST" && u.pathname === "/api/image") return img(req, env);
    if (req.method === "POST" && u.pathname === "/api/tts") return tts(req, env);
    if (u.pathname === "/" || u.pathname === "/index.html")
      return new Response(HTML, { headers: { "content-type": "text/html;charset=utf-8", "cache-control": "no-store" } });
    return new Response("Not found", { status: 404 });
  }
};
