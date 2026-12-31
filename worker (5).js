const HTML = "<!doctype html>\n<html lang=\"id\"><head><meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<meta name=\"robots\" content=\"noindex,nofollow\">\n<title>Content Studio</title>\n<style>\n:root{--bg:#f3f5f4;--ink:#13211f;--mut:#5d6b68;--line:#d5dcd9;--card:#fff;--acc:#0f6b5f;--acc2:#e8f3f0;--warn:#b42318}\n@media(prefers-color-scheme:dark){:root{--bg:#0f1716;--ink:#e8efed;--mut:#93a39f;--line:#263533;--card:#16211f;--acc:#3fbfa8;--acc2:#12302b;--warn:#f97066}}\n*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 \"Plus Jakarta Sans\",system-ui,sans-serif}\n.wrap{max-width:1080px;margin:0 auto;padding:22px 16px 90px}\nh1{font-size:1.55rem;margin:0 0 2px;letter-spacing:-.02em}h2{font-size:1rem;margin:0 0 12px}\n.sub{color:var(--mut);margin:0 0 20px;font-size:.92rem}\n.layout{display:grid;gap:16px}\n@media(min-width:900px){.layout{grid-template-columns:380px 1fr;align-items:start}.side{position:sticky;top:16px}h1{font-size:1.8rem}}\n.card{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:18px;margin-bottom:16px}\n.layout .card:last-child{margin-bottom:0}.side .card{margin:0}\nlabel{display:block;font-size:.84rem;font-weight:600;color:var(--mut);margin:14px 0 6px}\ninput,textarea,select{width:100%;font:inherit;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:10px 12px}\ntextarea{min-height:84px;resize:vertical}\n:focus-visible{outline:2px solid var(--acc);outline-offset:2px}\ndetails.adv{border:1px solid var(--line);border-radius:12px;padding:10px 12px;background:var(--bg)}\ndetails.adv summary{cursor:pointer;font-weight:600;font-size:.9rem}details.adv label:first-of-type{margin-top:10px}\ndetails.adv+details.adv{margin-top:10px}\n.niches{display:grid;grid-template-columns:1fr 1fr;gap:8px}\n.chip{display:flex;align-items:center;justify-content:center;min-height:42px;border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:12px;padding:6px 10px;font:inherit;font-size:.86rem;line-height:1.25;text-align:center;cursor:pointer}\n.chip[aria-pressed=true]{background:var(--acc);border-color:var(--acc);color:#fff;font-weight:600}\n.btn{width:100%;margin-top:16px;border:0;border-radius:12px;background:var(--acc);color:#fff;font:inherit;font-weight:700;padding:13px;cursor:pointer}\n.btn:disabled{opacity:.6}.ghost{background:var(--acc2);color:var(--acc);margin-top:10px}\n.idea{display:block;width:100%;text-align:left;background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:12px 14px;margin-bottom:10px;color:var(--ink);font:inherit;cursor:pointer}\n.idea:hover{border-color:var(--acc)}.idea b{display:block}.idea span{color:var(--mut);font-size:.88rem}\n.blk{border-top:1px solid var(--line);padding-top:12px;margin-top:12px}.blk:first-child{border:0;padding:0;margin:0}\n.bh{display:flex;justify-content:space-between;align-items:center;font-size:.84rem;font-weight:600;color:var(--mut);margin-bottom:4px}\n.cp{border:1px solid var(--line);background:none;color:var(--acc);border-radius:8px;padding:3px 10px;font:inherit;font-size:.8rem;cursor:pointer}\n.txt{white-space:pre-wrap}.err{color:var(--warn);margin-top:10px;font-size:.9rem}\n.empty{text-align:center;color:var(--mut);padding:44px 18px}.empty b{display:block;color:var(--ink);font-size:1.05rem;margin-bottom:4px}\n.vb{margin-top:18px;padding-top:6px;border-top:1px solid var(--line)}\n.vb video{width:100%;max-width:360px;display:block;margin:12px auto 0;max-height:70vh;border-radius:12px;background:#000}\n.row2{display:grid;grid-template-columns:1fr 1fr;gap:10px}\n.note{font-size:.85rem;color:var(--mut);margin-top:8px}\n.scene{background:var(--bg);border-radius:10px;padding:10px 12px;margin-top:8px;font-size:.92rem}\n.pw{position:relative}.pw input{padding-right:48px}\n.eye{position:absolute;right:4px;top:50%;transform:translateY(-50%);border:0;background:none;color:var(--mut);padding:10px;cursor:pointer;display:flex;border-radius:8px}.eye svg{width:22px;height:22px}\n@media(max-width:380px){.row2{grid-template-columns:1fr}}\ntextarea.line{width:100%;margin:4px 0 10px;min-height:0}select.who{width:auto;margin-top:8px}</style></head>\n<body><div class=\"wrap\">\n<header><h1>Content Studio</h1><p class=\"sub\">Generator ide, caption, dan video Reels untuk media sosial usaha Anda.</p></header>\n<div class=\"layout\">\n<aside class=\"side\"><section class=\"card\">\n<h2>1. Atur konten</h2>\n<details class=\"adv\" id=\"adv\"><summary>Watermark</summary>\n<label for=\"code\" hidden>Kode akses</label>\n<div class=\"pw\" style=\"display:none\"><input id=\"code\" type=\"password\" autocomplete=\"off\" placeholder=\"Kode akses dari Anda\"><button type=\"button\" class=\"eye\" id=\"eye\"></button></div>\n<label for=\"wm\">Teks watermark video</label>\n<input id=\"wm\" maxlength=\"40\" placeholder=\"Contoh: FB Nama Anda\">\n</details>\n<details class=\"adv\" id=\"aiset\"><summary>Pengaturan AI (kunci milik Anda)</summary>\n<label for=\"prov\">Penyedia AI</label>\n<select id=\"prov\"><option value=\"gemini\">Google Gemini</option><option value=\"openai\">OpenAI (ChatGPT)</option><option value=\"anthropic\">Anthropic (Claude)</option><option value=\"aria\">Aria Router</option><option value=\"openrouter\">OpenRouter (banyak model)</option><option value=\"groq\">Groq</option><option value=\"custom\">Lainnya (kompatibel OpenAI)</option></select>\n<div id=\"abaseWrap\" hidden><label for=\"abase\">Alamat API (Base URL)</label><input id=\"abase\" placeholder=\"https://.../v1\"></div>\n<label for=\"akey\">Kunci AI utama / gratis (caption, skrip, video reel)</label>\n<input id=\"akey\" type=\"password\" autocomplete=\"off\" placeholder=\"Tempel kunci API di sini\">\n<label for=\"amodel\">Model (boleh kosong untuk Gemini)</label>\n<input id=\"amodel\" list=\"amodels\" placeholder=\"Tekan Cek kunci dan model\">\n<datalist id=\"amodels\"></datalist>\n<button type=\"button\" class=\"btn ghost\" id=\"amcheck\">Cek kunci dan model</button>\n<div id=\"vkeyWrap\" hidden><label for=\"vkey\">Kunci Gemini khusus suara (boleh kosong)</label><input id=\"vkey\" type=\"password\" autocomplete=\"off\" placeholder=\"Agar video tetap bersuara\"></div>\n<label for=\"pkey\">Kunci Gemini berbayar (khusus video sinematik, boleh kosong)</label><input id=\"pkey\" type=\"password\" autocomplete=\"off\" placeholder=\"Hanya dipakai untuk video sinematik\">\n<div class=\"note\" id=\"ainfo\">Kunci hanya disimpan di browser ini dan dikirim ke penyedia AI pilihan Anda.</div>\n</details>\n<details class=\"adv\" id=\"brandset\"><summary>Profil usaha dan branding video</summary>\n<label for=\"brand\">Nama brand (pojok video dan kartu penutup)</label><input id=\"brand\" maxlength=\"40\">\n<label for=\"cl1\">Kartu penutup, baris 1</label><input id=\"cl1\" maxlength=\"50\" placeholder=\"Contoh: Jasa website UMKM\">\n<label for=\"cl2\">Baris 2</label><input id=\"cl2\" maxlength=\"40\" placeholder=\"Contoh: Chat WhatsApp 0812-xxxx-xxxx\">\n<label for=\"cl3\">Baris 3</label><input id=\"cl3\" maxlength=\"40\" placeholder=\"Contoh: namaweb.web.id\">\n<label for=\"bio\">Profil usaha dan penulis (dibaca AI)</label>\n<textarea id=\"bio\" maxlength=\"1500\" placeholder=\"Siapa Anda, usaha apa, layanan, harga, kontak. Makin jelas, makin tepat kontennya.\"></textarea>\n</details>\n<label>Niche</label><div class=\"niches\" id=\"niches\"></div>\n<input id=\"nicheku\" maxlength=\"150\" placeholder=\"Atau ketik niche sendiri, mis. bengkel motor\">\n<label for=\"media\">Foto atau klip sendiri (maks 14). Untuk Reels: pilih dulu, AI menulis skrip sesuai foto. Untuk Cerita realistis: pilih klip SETELAH skrip jadi, beri nama 1, 2, 3 sesuai adegan</label>\n<input id=\"media\" type=\"file\" accept=\"image/*,video/*\" multiple>\n<label for=\"gaya\">Gaya gambar AI (tidak berlaku untuk foto sendiri)</label>\n<select id=\"gaya\"><option value=\"foto\">Foto asli</option><option value=\"papercraft\">Papercraft</option><option value=\"kapur\">Papan tulis kapur</option><option value=\"stickman\">Stickman</option></select>\n<label for=\"idea\">Ide singkat (boleh kosong, AI cari sendiri)</label>\n<textarea id=\"idea\" maxlength=\"400\" placeholder=\"Contoh: resto sering salah catat pesanan saat ramai\"></textarea>\n<label><input type=\"checkbox\" id=\"trend\" style=\"width:auto;margin-right:8px\">Cari topik yang sedang ramai (Google Search, khusus Gemini)</label>\n<label for=\"vdur\">Durasi Reels</label>\n<select id=\"vdur\"><option value=\"30\">Sekitar 30 detik</option><option value=\"60\" selected>Sekitar 60 detik</option><option value=\"90\">Sekitar 90 detik</option></select>\n<label for=\"fmt\">Format</label>\n<select id=\"fmt\"><option value=\"post\">Postingan teks</option><option value=\"foto\">Foto + caption</option><option value=\"reels\">Reels (skrip per adegan)</option><option value=\"cerita\">Cerita realistis (prompt video + narasi)</option><option value=\"dialog\">Dialog 2 orang (video percakapan)</option></select>\n<div id=\"dlg\" hidden>\n<div class=\"row2\"><div><label for=\"n1\">Nama tokoh 1</label><input id=\"n1\" maxlength=\"30\" value=\"Ibu Sari\"></div><div><label for=\"s1\">Suara tokoh 1</label><select id=\"s1\"></select></div></div>\n<div class=\"row2\"><div><label for=\"n2\">Nama tokoh 2</label><input id=\"n2\" maxlength=\"30\" value=\"Pak Budi\"></div><div><label for=\"s2\">Suara tokoh 2</label><select id=\"s2\"></select></div></div>\n</div>\n<button class=\"btn\" id=\"go\">Buat 3 ide</button>\n<div class=\"err\" id=\"err\" role=\"alert\"></div>\n</section></aside>\n<div class=\"main\">\n<section class=\"card empty\" id=\"empty\"><b>Hasil akan muncul di sini</b>Pilih niche, tekan Buat 3 ide, lalu pilih satu ide untuk dibuatkan konten lengkap.</section>\n<section class=\"card\" id=\"ideasCard\" hidden><h2>2. Pilih satu ide</h2><div id=\"ideas\"></div></section>\n<section class=\"card\" id=\"outCard\" hidden><h2>3. Hasil</h2><div id=\"out\"></div><button class=\"btn ghost\" id=\"all\">Salin semua</button>\n<div class=\"vb\">\n<div id=\"vopts\" hidden>\n<label for=\"vsrc\">Sumber suara</label>\n<select id=\"vsrc\"><option value=\"ai\">Suara AI</option><option value=\"mic\">Rekam suara sendiri</option></select>\n<div class=\"row2\" id=\"vrow\">\n<div><label for=\"vvoice\">Suara</label><select id=\"vvoice\"><option value=\"Kore\">Wanita, tegas (Kore)</option><option value=\"Zephyr\">Wanita, ceria (Zephyr)</option><option value=\"Aoede\">Wanita, ringan (Aoede)</option><option value=\"Leda\">Wanita, muda (Leda)</option><option value=\"Sulafat\">Wanita, hangat (Sulafat)</option><option value=\"Achernar\">Wanita, lembut (Achernar)</option><option value=\"Vindemiatrix\">Wanita, kalem (Vindemiatrix)</option><option value=\"Charon\">Pria, informatif (Charon)</option><option value=\"Puck\">Pria, ceria (Puck)</option><option value=\"Achird\">Pria, ramah (Achird)</option><option value=\"Orus\">Pria, tegas (Orus)</option><option value=\"Fenrir\">Pria, semangat (Fenrir)</option><option value=\"Algieba\">Pria, halus (Algieba)</option><option value=\"Sadaltager\">Pria, berwibawa (Sadaltager)</option></select></div>\n<div><label for=\"vstyle\">Gaya bicara (khusus OpenAI)</label><select id=\"vstyle\"><option value=\"standar\">Standar (tanpa arahan)</option><option value=\"santai\">Santai ramah</option><option value=\"semangat\">Semangat</option><option value=\"tenang\">Tenang profesional</option><option value=\"cerita\">Bercerita</option></select></div>\n</div>\n<label for=\"vdir\">Arahan suara tambahan (khusus OpenAI)</label><input id=\"vdir\" maxlength=\"200\" placeholder=\"Contoh: logat Indonesia natural, agak cepat, seperti ibu-ibu ngobrol\">\n<button type=\"button\" class=\"btn ghost\" id=\"vtest\">Dengarkan contoh suara</button>\n<label for=\"look\">Tampilan video</label><select id=\"look\"><option value=\"iklan\">Iklan (kotak teks hijau, penutup ajakan)</option><option value=\"std\">Standar</option><option value=\"podcast\">Podcast (teks besar + kartu grafis)</option></select>\n<label for=\"vq\">Kualitas video</label><select id=\"vq\"><option value=\"std\">Standar (720x1280)</option><option value=\"lite\">Hemat memori (540x960)</option></select>\n<label for=\"vname\">Nama file video (waktu otomatis ditambahkan)</label>\n<input id=\"vname\" maxlength=\"50\">\n</div>\n<button class=\"btn\" id=\"mkv\" hidden>Buat video</button><div class=\"note\" id=\"vst\"></div><div id=\"vout\"></div></div>\n</section>\n<section class=\"card\"><h2>Video sinematik (berbayar)</h2>\n<div class=\"note\">1 adegan 6 detik, 9:16, dengan Gemini Omni. Perkiraan sekitar $0,42 per video. Perlu kunci Gemini yang sudah aktif penagihannya.</div>\n<label for=\"kprompt\">Deskripsi adegan</label><textarea id=\"kprompt\" maxlength=\"1500\" placeholder=\"Contoh: nasi kebuli mengepul di nampan, kamera mendekat perlahan, cahaya sore hangat\"></textarea>\n<label for=\"kfoto\">Foto acuan (boleh kosong)</label><input type=\"file\" id=\"kfoto\" accept=\"image/*\">\n<button class=\"btn\" id=\"kgo\">Video sinematik</button><div class=\"note\" id=\"kst\" role=\"status\"></div><div id=\"kout\"></div></section>\n<section class=\"card\"><h2>Banner promo (tanpa AI, gratis)</h2>\n<label for=\"bfoto\">Foto produk</label><input type=\"file\" id=\"bfoto\" accept=\"image/*\">\n<label for=\"bjudul\">Judul</label><input id=\"bjudul\" maxlength=\"60\" placeholder=\"Nasi Kebuli An-Najah\">\n<label for=\"bharga\">Harga atau promo (boleh kosong)</label><input id=\"bharga\" maxlength=\"40\" placeholder=\"Isi harga asli\">\n<label for=\"bket\">Keterangan</label><input id=\"bket\" maxlength=\"90\" placeholder=\"Minimal 10 kotak, Semarang dan sekitarnya\">\n<label for=\"bwa\">Nomor WA</label><input id=\"bwa\" maxlength=\"30\" inputmode=\"tel\" placeholder=\"08xx-xxxx-xxxx\">\n<label for=\"bsize\">Ukuran</label><select id=\"bsize\"><option value=\"1350\">4:5 (Feed Facebook dan Instagram)</option><option value=\"1080\">1:1 (Persegi)</option><option value=\"1920\">9:16 (Story dan status WA)</option></select>\n<button class=\"btn\" id=\"bgo\">Buat banner</button><div class=\"note\" id=\"bst\"></div><div id=\"bout\"></div></section>\n<section class=\"card\"><h2>Paket copy jualan</h2><div class=\"note\">5 sudut promosi, broadcast WA, dan follow-up. Memakai Niche, Ide singkat, dan Profil usaha di atas. Pakai 1 permintaan AI.</div>\n<button class=\"btn\" id=\"cgo\">Buat paket copy</button><div class=\"err\" id=\"cerr\" role=\"alert\"></div><div id=\"cout\"></div></section>\n</div></div>\n<div class=\"note\" id=\"akun\"></div>\n<div class=\"note\" id=\"ver\">Versi 2026-12-31-d · <a href=\"/logout\">Keluar</a></div>\n</div>\n<script>\n(function(){\nvar logs=[],errs=0,btn,box,list;\nfunction add(t,m){var s;try{s=typeof m===\"string\"?m:JSON.stringify(m,null,1)}catch(e){s=String(m)}\nlogs.push(new Date().toTimeString().slice(0,8)+\" \"+t+\" \"+s);if(logs.length>200)logs.shift();if(t===\"ERR\")errs++;draw()}\nfunction draw(){if(!btn)return;btn.textContent=\"Debug\"+(errs?\" (\"+errs+\")\":\"\");btn.style.background=errs?\"#b42318\":\"#13211f\";\nif(box.style.display===\"flex\"){list.textContent=logs.join(\"\\n\");list.scrollTop=list.scrollHeight}}\n[\"log\",\"info\",\"warn\",\"error\"].forEach(function(k){var o=console[k];console[k]=function(){\nvar a=[].slice.call(arguments).map(function(x){try{return typeof x===\"string\"?x:(x&&x.stack)||JSON.stringify(x)}catch(e){return String(x)}}).join(\" \");\nadd(k===\"error\"?\"ERR\":k.toUpperCase(),a);o.apply(console,arguments)}});\nwindow.addEventListener(\"error\",function(e){add(\"ERR\",(e.message||\"error\")+\" (\"+String(e.filename||\"\").split(\"/\").pop()+\":\"+e.lineno+\":\"+e.colno+\")\")});\nwindow.addEventListener(\"unhandledrejection\",function(e){add(\"ERR\",\"Promise: \"+((e.reason&&e.reason.message)||e.reason))});\nvar of=window.fetch;window.fetch=function(u,o){var t0=Date.now(),p=String(typeof u===\"string\"?u:u.url).replace(location.origin,\"\");\nreturn of.apply(this,arguments).then(function(r){add(r.ok?\"NET\":\"ERR\",((o&&o.method)||\"GET\")+\" \"+p+\" -> \"+r.status+\" (\"+(Date.now()-t0)+\"ms)\");\nif(!r.ok)r.clone().text().then(function(x){add(\"ERR\",\"isi: \"+x.slice(0,300))});return r},function(e){add(\"ERR\",p+\" gagal: \"+e.message);throw e})};\nfunction mk(tag,css,txt){var e=document.createElement(tag);e.style.cssText=css;if(txt)e.textContent=txt;return e}\nvar bs=\"border:1px solid #3fbfa8;background:none;color:#d7e4e1;border-radius:8px;padding:6px 10px;font:12px sans-serif;margin-right:6px\";\nbtn=mk(\"button\",\"position:fixed;right:10px;bottom:10px;z-index:9999;border:0;border-radius:999px;color:#fff;padding:8px 14px;font:600 13px sans-serif;background:#13211f\",\"Debug\");\nbox=mk(\"div\",\"display:none;position:fixed;left:0;right:0;bottom:0;z-index:9998;background:#0b1211;color:#d7e4e1;font:12px/1.45 monospace;padding:8px;border-top:2px solid #3fbfa8;max-height:55vh;flex-direction:column\");\nvar bar=mk(\"div\",\"margin-bottom:6px;flex:none\");\nfunction b(txt,fn){var x=mk(\"button\",bs,txt);x.onclick=fn;bar.appendChild(x)}\nb(\"Cek sistem\",function(){var c=document.getElementById(\"code\");\nfetch(\"/api/diag\",{method:\"POST\",headers:{\"Content-Type\":\"application/json\"},body:JSON.stringify({code:c?c.value.trim():\"\"})}).then(function(r){return r.json()}).then(function(d){add(\"DIAG\",d)}).catch(function(e){add(\"ERR\",e.message)})});\nb(\"Salin\",function(){navigator.clipboard.writeText(logs.join(\"\\n\"))});\nb(\"Bersihkan\",function(){logs=[];errs=0;draw()});\nb(\"Tutup\",function(){box.style.display=\"none\"});\nlist=mk(\"pre\",\"margin:0;white-space:pre-wrap;word-break:break-word;overflow:auto;flex:1\");\nbox.append(bar,list);\nbtn.onclick=function(){box.style.display=box.style.display===\"flex\"?\"none\":\"flex\";draw()};\ndocument.body.append(box,btn);\nvar v=document.getElementById(\"ver\");add(\"INFO\",(v?v.textContent:\"\")+\" | \"+navigator.userAgent.slice(0,70));\n})();\n</script>\n<script>\nvar NICHES=[[\"resto-qr\",\"Menu resto QR\"],[\"kebuli\",\"Nasi Kebuli\"],[\"affiliate\",\"Affiliate produk\"],[\"edukasi\",\"Edukasi\"],[\"kisah\",\"Cerita\"],[\"web-app\",\"Web app UMKM\"],[\"website\",\"Website & toko online\"],[\"tips\",\"Tips digital UMKM\"],[\"cerita\",\"Cerita di balik layar\"],[\"teknologi\",\"Teknologi\"],[\"marketing\",\"Digital marketing\"],[\"seo\",\"SEO & Google\"],[\"ai\",\"AI & otomasi\"],[\"sosmed\",\"Media sosial & konten\"]];\nvar niche=\"resto-qr\",lastText=\"\",$=function(s){return document.querySelector(s)};\n$(\"#code\").value=localStorage.getItem(\"nct-code\")||\"\";$(\"#adv\").open=!$(\"#code\").value;\nvar EO='<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/></svg>',EC='<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M17.94 17.94A10.9 10.9 0 0 1 12 19c-7 0-11-7-11-7a19.8 19.8 0 0 1 5.06-5.94M9.9 4.24A10.9 10.9 0 0 1 12 4c7 0 11 7 11 7a19.9 19.9 0 0 1-3.17 4.19M14.12 14.12a3 3 0 1 1-4.24-4.24\"/><path d=\"M1 1l22 22\"/></svg>';\nfunction eye(){var s=$(\"#code\").type===\"text\",b=$(\"#eye\");b.innerHTML=s?EO:EC;b.setAttribute(\"aria-pressed\",String(s));b.setAttribute(\"aria-label\",s?\"Sembunyikan kode akses\":\"Tampilkan kode akses\")}\n$(\"#eye\").onclick=function(){var i=$(\"#code\");i.type=i.type===\"password\"?\"text\":\"password\";eye()};eye();$(\"#wm\").value=localStorage.getItem(\"nct-wm\")||\"\";\nNICHES.forEach(function(n){var b=document.createElement(\"button\");b.className=\"chip\";b.textContent=n[1];b.setAttribute(\"aria-pressed\",n[0]===niche);\nb.onclick=function(){niche=n[0];$(\"#nicheku\").value=\"\";document.querySelectorAll(\".chip\").forEach(function(c){c.setAttribute(\"aria-pressed\",\"false\")});b.setAttribute(\"aria-pressed\",\"true\")};$(\"#niches\").appendChild(b)});\n$(\"#nicheku\").oninput=function(){var v=this.value.trim();niche=v?\"x:\"+v:\"resto-qr\";document.querySelectorAll(\"#niches .chip\").forEach(function(c,i){c.setAttribute(\"aria-pressed\",String(!v&&NICHES[i][0]===niche))})};\nvar scriptKey=\"\",sentImgs=[],sentKey=\"\";\nfunction mediaFiles(){return [].slice.call($(\"#media\").files||[]).slice(0,14)}\nfunction mediaKey(){return mediaFiles().map(function(f){return f.name+\":\"+f.size}).join(\"|\")}\nfunction thumb(f){return loadMedia(f).then(function(el){var w=el.videoWidth||el.width,h=el.videoHeight||el.height,s=Math.min(1,768/Math.max(w,h)),cv=document.createElement(\"canvas\");cv.width=Math.round(w*s);cv.height=Math.round(h*s);cv.getContext(\"2d\").drawImage(el,0,0,cv.width,cv.height);return cv.toDataURL(\"image/jpeg\",0.8).split(\",\")[1]})}\nasync function prepare(){if($(\"#fmt\").value===\"cerita\")return [];var k=mediaKey();if(k!==sentKey){var o=[],fs=mediaFiles();for(var i=0;i<fs.length;i++)o.push(await thumb(fs[i]));sentImgs=o;sentKey=k}return sentImgs}\n[\"s1\",\"s2\"].forEach(function(id,n){$(\"#\"+id).innerHTML=$(\"#vvoice\").innerHTML;$(\"#\"+id).value=n?\"Charon\":\"Kore\"});\n$(\"#fmt\").addEventListener(\"change\",function(){$(\"#dlg\").hidden=$(\"#fmt\").value!==\"dialog\"});$(\"#dlg\").hidden=$(\"#fmt\").value!==\"dialog\";\nfunction who(){return[$(\"#n1\").value.trim()||\"Ibu Sari\",$(\"#n2\").value.trim()||\"Pak Budi\"]}\nfunction editor(d,o,all){var box=document.createElement(\"div\");box.className=\"blk\";var t=document.createElement(\"div\");t.className=\"bh\";var l=document.createElement(\"span\");l.textContent=\"Percakapan (boleh diubah sebelum buat video)\";var c=document.createElement(\"button\");c.className=\"cp\";c.textContent=\"Salin\";\nfunction text(){return d.scenes.map(function(x){return d.names[x.speaker-1]+\": \"+x.voiceover}).join(\"\\n\")}\nc.onclick=function(){navigator.clipboard.writeText(text()).then(function(){c.textContent=\"Tersalin\";setTimeout(function(){c.textContent=\"Salin\"},1200)})};t.append(l,c);box.appendChild(t);\nd.scenes.forEach(function(x){var s=document.createElement(\"select\");s.className=\"who\";d.names.forEach(function(n,k){var p=document.createElement(\"option\");p.value=k+1;p.textContent=n;s.appendChild(p)});s.value=x.speaker;s.onchange=function(){x.speaker=Number(s.value)};\nvar a=document.createElement(\"textarea\");a.className=\"line\";a.rows=2;a.value=x.voiceover;a.oninput=function(){x.voiceover=clean(a.value)};box.append(s,a)});\no.appendChild(box);all.push(\"Percakapan:\\n\"+text())}\nasync function duoAudio(sc,ctx,st){var vs=[$(\"#s1\").value,$(\"#s2\").value],gem=cfgSuara().prov===\"gemini\";\nvar tk=\"d1:\"+hash(cfg().prov+\"|\"+vs.join()+\"|\"+sc.map(function(x){return x.speaker+x.voiceover}).join(\"|\")),t=await cget(tk);\nif(gem){if(!t){t=await post(\"/api/tts\",{turns:sc.map(function(x){return{speaker:x.speaker,text:x.voiceover}}),voices:vs});cput(tk,t)}else console.log(\"cache suara\");\nreturn{audio:t.audio?await b64Buf(ctx,t.audio):pcmBuf(ctx,t.pcm,t.rate)}}\nvar segs=[];for(var i=0;i<sc.length;i++){st.textContent=\"Membuat suara giliran \"+(i+1)+\" dari \"+sc.length+\"...\";var k=\"d1:\"+hash(cfg().prov+\"|\"+vs[sc[i].speaker-1]+\"|\"+sc[i].voiceover),r=await cget(k);if(!r){r=await post(\"/api/tts\",{text:sc[i].voiceover,voice:vs[sc[i].speaker-1]});cput(k,r)}\nsegs.push(r.audio?await b64Buf(ctx,r.audio):pcmBuf(ctx,r.pcm,r.rate))}\nreturn{segs:segs,audio:catBuf(ctx,segs,0.3)}}\nvar BF=[\"bjudul\",\"bharga\",\"bket\",\"bwa\"];\ntry{var bs=JSON.parse(localStorage.getItem(\"nct-banner\")||\"{}\");BF.forEach(function(i){if(bs[i])$(\"#\"+i).value=bs[i]})}catch(e){}\n$(\"#bgo\").onclick=async function(){var st=$(\"#bst\");st.textContent=\"\";$(\"#bout\").textContent=\"\";\ntry{var f=$(\"#bfoto\").files[0];if(!f)throw new Error(\"Pilih foto produk dulu.\");var title=$(\"#bjudul\").value.trim();if(!title)throw new Error(\"Isi judul dulu.\");\nvar v={};BF.forEach(function(i){v[i]=$(\"#\"+i).value.trim()});try{localStorage.setItem(\"nct-banner\",JSON.stringify(v))}catch(e){}\nvar el=await loadMedia(f),W=1080,H=Number($(\"#bsize\").value),cv=document.createElement(\"canvas\");cv.width=W;cv.height=H;var c=cv.getContext(\"2d\");\nfunction lines(t,size,max){if(!t)return[];c.font=\"bold \"+size+\"px sans-serif\";return wrap(c,t,W-140).slice(0,max)}\nvar T=lines(title,H<1200?64:78,2),P=lines(v.bharga,H<1200?54:64,2),K=lines(v.bket,38,3),ts=H<1200?74:90,ps=H<1200?64:76;\nvar panel=60+T.length*ts+(P.length?P.length*ps+56:0)+K.length*50+(v.bwa?122:0)+30,ph=H-panel,iw=el.width,ih=el.height;\nc.save();c.beginPath();c.rect(0,0,W,ph);c.clip();var s=Math.max(W/iw,ph/ih);c.filter=\"blur(30px)\";c.drawImage(el,(W-iw*s)/2,(ph-ih*s)/2,iw*s,ih*s);c.filter=\"none\";\nvar cov=s,fitS=Math.min(W/iw,ph/ih);s=fitS/cov>0.65?cov:fitS;c.drawImage(el,(W-iw*s)/2,(ph-ih*s)/2,iw*s,ih*s);c.restore();\nc.fillStyle=\"#12291f\";c.fillRect(0,ph,W,panel);c.fillStyle=\"#f5bd32\";c.fillRect(0,ph,W,10);c.textAlign=\"left\";c.textBaseline=\"top\";\nvar y=ph+48;c.fillStyle=\"#fff\";c.font=\"bold \"+(H<1200?64:78)+\"px sans-serif\";T.forEach(function(x){c.fillText(x,70,y,W-140);y+=ts});\nif(P.length){c.fillStyle=\"#f5bd32\";c.fillRect(50,y+6,W-100,P.length*ps+28);c.fillStyle=\"#12291f\";c.font=\"bold \"+(H<1200?54:64)+\"px sans-serif\";y+=26;P.forEach(function(x){c.fillText(x,70,y,W-140);y+=ps});y+=30}\nc.fillStyle=\"#dbe8e2\";c.font=\"bold 38px sans-serif\";K.forEach(function(x){c.fillText(x,70,y+8,W-140);y+=50});\nif(v.bwa){y+=26;c.fillStyle=\"#1f9d55\";c.fillRect(50,y,W-100,96);c.fillStyle=\"#fff\";c.textAlign=\"center\";c.font=\"bold 52px sans-serif\";c.fillText(\"Pesan via WA \"+v.bwa,W/2,y+22,W-140)}\nvar url=cv.toDataURL(\"image/jpeg\",0.92),img=document.createElement(\"img\");img.src=url;img.alt=\"Banner promo\";img.style.cssText=\"width:100%;border-radius:10px;margin-top:10px\";\nvar a=document.createElement(\"a\");a.href=url;a.download=(slug(title)||\"banner\")+\".jpg\";a.className=\"btn\";a.textContent=\"Unduh banner\";a.style.cssText=\"display:block;text-align:center;text-decoration:none;margin-top:8px\";$(\"#bout\").append(img,a)}\ncatch(e){st.textContent=e.message}};\n$(\"#cgo\").onclick=function(){var b=$(\"#cgo\"),o=$(\"#cout\");$(\"#cerr\").textContent=\"\";o.textContent=\"\";busy(b,true,\"Membuat copy...\");\nvar kontak=[\"#brand\",\"#cl1\",\"#cl2\",\"#cl3\"].map(function(q){return $(q).value.trim()}).filter(Boolean).join(\" | \");\napi({mode:\"copy\",idea:$(\"#idea\").value,kontak:kontak,images:[]}).then(function(d){(d.angles||[]).forEach(function(x,n){o.appendChild(blk(\"Sudut \"+(n+1)+\": \"+(x.name||\"\"),String(x.text||\"\")))});\nif(d.broadcast)o.appendChild(blk(\"Broadcast WhatsApp\",String(d.broadcast)));(d.followups||[]).forEach(function(x,n){o.appendChild(blk(\"Follow-up \"+(n+1),String(x)))});\nif(!o.children.length)throw new Error(\"Hasil kosong, coba lagi.\")}).catch(function(e){$(\"#cerr\").textContent=e.message}).finally(function(){busy(b,false,\"Buat paket copy\")})};\nfunction api(body){body.names=who();body.code=$(\"#code\").value.trim();body.ai=cfg();body.bio=$(\"#bio\").value;body.niche=niche;body.dur=$(\"#vdur\").value;body.trend=$(\"#trend\").checked;body.format=$(\"#fmt\").value;localStorage.setItem(\"nct-code\",body.code);\nreturn fetch(\"/api/generate\",{method:\"POST\",headers:{\"Content-Type\":\"application/json\"},body:JSON.stringify(body)}).then(function(r){return r.json().then(function(d){if(!r.ok)throw new Error(d.error||\"Gagal\");return d})})}\nfunction busy(b,on,t){b.disabled=on;if(t)b.textContent=t}\n$(\"#go\").onclick=function(){var b=$(\"#go\");$(\"#err\").textContent=\"\";busy(b,true,\"Membuat ide...\");\nprepare().then(function(im){return api({mode:\"ideas\",idea:$(\"#idea\").value,images:im})}).then(function(d){var box=$(\"#ideas\");box.textContent=\"\";\n$(\"#err\").textContent=d.notice||\"\";d.ideas.forEach(function(i){var a=document.createElement(\"button\");a.className=\"idea\";var t=document.createElement(\"b\");t.textContent=i.title;var s=document.createElement(\"span\");s.textContent=i.hook;a.append(t,s);a.onclick=function(){pick(i,a)};box.appendChild(a)});\n$(\"#empty\").hidden=true;$(\"#ideasCard\").hidden=false;$(\"#ideasCard\").scrollIntoView({behavior:\"smooth\"})}).catch(function(e){$(\"#err\").textContent=e.message}).finally(function(){busy(b,false,\"Buat 3 ide\")})};\nfunction pick(i,btn){lastTitle=i.title;$(\"#err\").textContent=\"\";btn.querySelector(\"span\").textContent=\"Menyusun konten...\";\nvar key=mediaKey();prepare().then(function(im){return api({mode:\"post\",idea:$(\"#idea\").value,pick:i,images:im})}).then(function(d){d.story=$(\"#fmt\").value===\"cerita\";if($(\"#fmt\").value===\"dialog\"){d.names=who();d.dialog=true}scriptKey=d.story?null:key;render(d)}).catch(function(e){$(\"#err\").textContent=e.message;window.scrollTo(0,0)}).finally(function(){btn.querySelector(\"span\").textContent=i.hook})}\nfunction blk(label,text){var d=document.createElement(\"div\");d.className=\"blk\";var h=document.createElement(\"div\");h.className=\"bh\";var l=document.createElement(\"span\");l.textContent=label;var c=document.createElement(\"button\");c.className=\"cp\";c.textContent=\"Salin\";\nc.onclick=function(){navigator.clipboard.writeText(text).then(function(){c.textContent=\"Tersalin\";setTimeout(function(){c.textContent=\"Salin\"},1200)})};h.append(l,c);var p=document.createElement(\"div\");p.className=\"txt\";p.textContent=text;d.append(h,p);return d}\nfunction clean(t){return String(t||\"\").replace(/[\\p{Extended_Pictographic}\\uFE0F\\u200D]/gu,\"\").replace(/\\s+/g,\" \").trim()}\nfunction render(d){if(d.scenes)d.scenes=d.scenes.filter(function(x){x.voiceover=clean(x.voiceover);return x.voiceover});if(d.dialog&&d.scenes)d.scenes.forEach(function(x,n){x.speaker=Number(x.speaker)===2?2:Number(x.speaker)===1?1:n%2+1;var p=d.names[x.speaker-1]+\":\";if(x.voiceover.indexOf(p)===0)x.voiceover=x.voiceover.slice(p.length).trim()});$(\"#vrow\").style.display=d.dialog?\"none\":\"\";[\"#vtest\",\"#vdir\"].forEach(function(q){var el=$(q);el.style.display=d.dialog?\"none\":\"\";var l=document.querySelector('label[for=\"'+el.id+'\"]');if(l)l.style.display=el.style.display});lastData=d;$(\"#err\").textContent=d.notice||\"\";$(\"#mkv\").hidden=!(d.scenes&&d.scenes.length);$(\"#vopts\").hidden=$(\"#mkv\").hidden;$(\"#vname\").value=slug(lastTitle)||\"nafa-reel\";$(\"#vout\").textContent=\"\";$(\"#vst\").textContent=\"\";var o=$(\"#out\");o.textContent=\"\";var all=[];\nfunction add(l,t){if(!t)return;o.appendChild(blk(l,t));all.push(l+\":\\n\"+t)}\nadd(\"Caption Facebook\",d.caption);add(\"Hashtag\",(d.hashtags||[]).join(\" \"));add(\"Teks gambar / thumbnail\",d.thumbnail_text);add(\"Prompt gambar\",d.image_prompt);\nif(d.story&&d.scenes){var who=String(d.character||\"\").trim();if(who)add(\"Karakter (sudah disertakan di tiap prompt)\",who);\nd.scenes.forEach(function(x,n){if(who&&x.visual.indexOf(who)!==0)x.visual=who+\". \"+x.visual;var no=\"Adegan \"+(n+1)+\" - \";\nadd(no+\"Prompt gambar\",x.visual+\". Photorealistic, vertical 9:16, natural light, no text, no watermark.\");\nadd(no+\"Prompt gerak\",(x.motion||\"Slow natural movement\")+\". Keep the same face, clothes and setting. No speech, no text, no music.\");\nadd(no+\"Narasi\",x.voiceover)})}\nif(d.dialog&&d.scenes&&d.scenes.length)editor(d,o,all);\nif(!d.story&&!d.dialog&&d.scenes&&d.scenes.length){var s=d.scenes.map(function(x,n){return \"Adegan \"+(n+1)+(scriptKey&&x.media?\" (foto \"+x.media+\")\":\"\")+\"\\nVisual: \"+x.visual+\"\\nVoice over: \"+x.voiceover}).join(\"\\n\\n\");\nvar w=blk(\"Skrip Reels (\"+(d.duration||\"\")+\")\",s);o.appendChild(w);all.push(\"Skrip Reels:\\n\"+s)}\nadd(\"Komentar pertama (pancing interaksi)\",d.first_comment);add(\"Sumber tren (cek dulu sebelum posting)\",(d.sources||[]).join(\"\\n\"));lastText=all.join(\"\\n\\n\");$(\"#outCard\").hidden=false;$(\"#outCard\").scrollIntoView({behavior:\"smooth\"})}\n$(\"#all\").onclick=function(){navigator.clipboard.writeText(lastText);$(\"#all\").textContent=\"Tersalin\";setTimeout(function(){$(\"#all\").textContent=\"Salin semua\"},1200)};\n\nvar lastData=null,lastTitle=\"\";\nfunction slug(s){return String(s||\"\").toLowerCase().replace(/[^a-z0-9]+/g,\"-\").replace(/^-|-$/g,\"\").slice(0,40)}\nfunction fname(ext){var n=new Date(),p=function(x){return String(x).padStart(2,\"0\")},st=n.getFullYear()+p(n.getMonth()+1)+p(n.getDate())+\"-\"+p(n.getHours())+p(n.getMinutes())+p(n.getSeconds());return (slug($(\"#vname\").value)||\"nafa-reel\")+\"-\"+st+\".\"+ext}\nfunction post(p,b){b.code=$(\"#code\").value.trim();if(p!==\"/api/image\"){b.ai=p===\"/api/tts\"?cfgSuara():cfg();b.bio=$(\"#bio\").value}return fetch(p,{method:\"POST\",headers:{\"Content-Type\":\"application/json\"},body:JSON.stringify(b)}).then(function(r){return r.json().then(function(d){if(!r.ok)throw new Error(d.error||\"Gagal\");return d})})}\nfunction loadImg(b64){return new Promise(function(ok,no){var m=new Image();m.onload=function(){ok(m)};m.onerror=function(){no(new Error(\"Gambar rusak\"))};m.src=\"data:image/jpeg;base64,\"+b64})}\nfunction pcmBuf(ctx,b64,rate){var s=atob(b64),n=s.length>>1,buf=ctx.createBuffer(1,n,rate),ch=buf.getChannelData(0);for(var i=0;i<n;i++){var v=s.charCodeAt(2*i)|(s.charCodeAt(2*i+1)<<8);if(v>32767)v-=65536;ch[i]=v/32768}return buf}\nfunction wrap(c,text,max){var w=text.split(\" \"),L=[],l=\"\";w.forEach(function(x){var t=l?l+\" \"+x:x;if(c.measureText(t).width>max&&l){L.push(l);l=x}else l=t});if(l)L.push(l);return L}\nfunction words(s){return s.trim().split(/\\s+/).filter(Boolean)}\nfunction flatMp4(d){\nvar dv=new DataView(d.buffer,d.byteOffset,d.byteLength),u=function(p){return dv.getUint32(p)},u64=function(p){return u(p)*4294967296+u(p+4)};\nfunction boxes(a,b){var o=[];while(a+8<=b){var s=u(a),h=8;if(s===1){s=u64(a+8);h=16}else if(s===0)s=b-a;if(s<h||a+s>b)break;o.push({t:String.fromCharCode(d[a+4],d[a+5],d[a+6],d[a+7]),a:a,p:a+h,e:a+s});a+=s}return o}\nfunction kid(x,t){return boxes(x.p,x.e).filter(function(k){return k.t===t})[0]}\nvar top=boxes(0,d.length),moov=top.filter(function(x){return x.t===\"moov\"})[0],moofs=top.filter(function(x){return x.t===\"moof\"});\nif(!moov||!moofs.length)return d;\nvar tracks={},list=[],runs=[];\nboxes(moov.p,moov.e).forEach(function(k){if(k.t!==\"trak\")return;var th=kid(k,\"tkhd\"),id=u(th.p+(d[th.p]?20:12)),md=kid(k,\"mdia\"),mh=kid(md,\"mdhd\");\nvar tr={trak:k,id:id,ts:u(mh.p+(d[mh.p]?20:12)),s:[],runs:[],next:0,def:[0,0,0]};tracks[id]=tr;list.push(tr)});\nvar mvex=kid(moov,\"mvex\");if(mvex)boxes(mvex.p,mvex.e).forEach(function(x){if(x.t===\"trex\"&&tracks[u(x.p+4)])tracks[u(x.p+4)].def=[u(x.p+12),u(x.p+16),u(x.p+20)]});\nmoofs.forEach(function(mf){var end=mf.a;boxes(mf.p,mf.e).forEach(function(tf){if(tf.t!==\"traf\")return;\nvar h=kid(tf,\"tfhd\"),fl=u(h.p)&0xffffff,tr=tracks[u(h.p+4)],q=h.p+8,base=(fl&0x020000)?mf.a:end,dur=tr.def[0],size=tr.def[1],sf=tr.def[2];\nif(fl&1){base=u64(q);q+=8}if(fl&2)q+=4;if(fl&8){dur=u(q);q+=4}if(fl&16){size=u(q);q+=4}if(fl&32)sf=u(q);\nvar td=kid(tf,\"tfdt\"),dts=td?(d[td.p]?u64(td.p+4):u(td.p+4)):tr.next,pos=base;\nboxes(tf.p,tf.e).forEach(function(r){if(r.t!==\"trun\")return;var f=u(r.p)&0xffffff,n=u(r.p+4),p=r.p+8,first=null;\nif(f&1){pos=base+dv.getInt32(p);p+=4}if(f&4){first=u(p);p+=4}\nvar run={tr:tr,from:pos,len:0,n:n};\nfor(var i=0;i<n;i++){var sd=dur,sz=size,fg=(i===0&&first!==null)?first:sf,ct=0;\nif(f&0x100){sd=u(p);p+=4}if(f&0x200){sz=u(p);p+=4}if(f&0x400){fg=u(p);p+=4}if(f&0x800){ct=dv.getInt32(p);p+=4}\ntr.s.push({dts:dts,dur:sd,size:sz,key:!(fg&0x10000),ct:ct});dts+=sd;pos+=sz;run.len+=sz}\nif(n){runs.push(run);tr.runs.push(run)}});\ntr.next=dts;end=pos})});\nlist=list.filter(function(t){return t.s.length});\nvar T=1000,mvhd=kid(moov,\"mvhd\");T=u(mvhd.p+(d[mvhd.p]?20:12));\nvar t0=Math.min.apply(null,list.map(function(t){return t.s[0].dts/t.ts})),movie=0;\nlist.forEach(function(t){for(var i=0;i<t.s.length-1;i++)t.s[i].dur=Math.max(1,t.s[i+1].dts-t.s[i].dts);\nt.len=t.s.reduce(function(a,x){return a+x.dur},0);t.delay=Math.round((t.s[0].dts/t.ts-t0)*T);t.total=t.delay+Math.round(t.len/t.ts*T);movie=Math.max(movie,t.total)});\nfunction join(a){var n=a.reduce(function(s,x){return s+x.length},0),o=new Uint8Array(n),p=0;a.forEach(function(x){o.set(x,p);p+=x.length});return o}\nfunction box(type,parts){var body=join(parts),o=new Uint8Array(body.length+8);new DataView(o.buffer).setUint32(0,o.length);for(var i=0;i<4;i++)o[4+i]=type.charCodeAt(i);o.set(body,8);return o}\nfunction nums(a){var o=new Uint8Array(a.length*4),v=new DataView(o.buffer);a.forEach(function(x,i){v.setUint32(i*4,x>>>0)});return o}\nfunction raw(x){return d.subarray(x.a,x.e)}\nfunction withDur(x,o0,o1,val){var c=d.slice(x.a,x.e),v=new DataView(c.buffer),ver=c[8];if(ver){v.setUint32(o1,Math.floor(val/4294967296));v.setUint32(o1+4,val>>>0)}else v.setUint32(o0,val);return c}\nfunction rle(vals){var o=[];vals.forEach(function(x){if(o.length&&o[o.length-1][1]===x)o[o.length-1][0]++;else o.push([1,x])});return o}\nfunction flatten(a){return [].concat.apply([],a)}\nfunction stbl(t,old){var stsd=raw(kid(old,\"stsd\")),tt=rle(t.s.map(function(x){return x.dur})),parts=[stsd,box(\"stts\",[nums([0,tt.length].concat(flatten(tt)))])];\nif(t.s.some(function(x){return x.ct})){var c=rle(t.s.map(function(x){return x.ct}));parts.push(box(\"ctts\",[nums([0x01000000,c.length].concat(flatten(c)))]))}\nvar keys=[];t.s.forEach(function(x,i){if(x.key)keys.push(i+1)});if(keys.length<t.s.length)parts.push(box(\"stss\",[nums([0,keys.length].concat(keys))]));\nvar sc=[];t.runs.forEach(function(r,i){if(!sc.length||sc[sc.length-1][1]!==r.n)sc.push([i+1,r.n,1])});\nparts.push(box(\"stsc\",[nums([0,sc.length].concat(flatten(sc)))]));\nparts.push(box(\"stsz\",[nums([0,0,t.s.length].concat(t.s.map(function(x){return x.size})))]));\nparts.push(box(\"stco\",[nums([0,t.runs.length].concat(t.runs.map(function(r){return r.to||0})))]));\nreturn box(\"stbl\",parts)}\nfunction trak(t){var tk=kid(t.trak,\"tkhd\"),md=kid(t.trak,\"mdia\"),mi=kid(md,\"minf\");\nvar out=[withDur(tk,28,36,t.total)];\nif(t.delay>0)out.push(box(\"edts\",[box(\"elst\",[nums([0,2,t.delay,0xffffffff,0x00010000,t.total-t.delay,0,0x00010000])])]));\nvar minf=box(\"minf\",boxes(mi.p,mi.e).map(function(x){return x.t===\"stbl\"?stbl(t,x):raw(x)}));\nout.push(box(\"mdia\",boxes(md.p,md.e).map(function(x){return x.t===\"mdhd\"?withDur(x,24,32,t.len):x.t===\"minf\"?minf:raw(x)})));\nreturn box(\"trak\",out)}\nfunction build(){return box(\"moov\",[withDur(mvhd,24,32,movie)].concat(list.map(trak)))}\nvar ftyp=box(\"ftyp\",[new Uint8Array([105,115,111,109,0,0,2,0,105,115,111,109,105,115,111,50,97,118,99,49,109,112,52,49])]);\nvar head=ftyp.length+build().length+8,at=head;runs.forEach(function(r){r.to=at;at+=r.len});\nvar mdat=new Uint8Array(at-head+8);new DataView(mdat.buffer).setUint32(0,mdat.length);mdat.set([109,100,97,116],4);\nruns.forEach(function(r){mdat.set(d.subarray(r.from,r.from+r.len),r.to-head+8)});\nreturn join([ftyp,build(),mdat])}\n$(\"#mkv\").onclick=async function(){\nvar d=lastData,sc=d.scenes,st=$(\"#vst\"),btn=$(\"#mkv\");btn.disabled=true;$(\"#vout\").textContent=\"\";try{localStorage.setItem(\"nct-busy\",String(Date.now()))}catch(e){}\ntry{\nif(!window.MediaRecorder)throw new Error(\"Browser ini belum mendukung perekaman video. Pakai Chrome.\");\nif(scriptKey!==null&&mediaKey()!==scriptKey)throw new Error(\"Foto berubah setelah skrip dibuat. Tekan Buat 3 ide lagi supaya skripnya sesuai foto.\");\nvar imgs=[],mine=mediaFiles();if(d.story)mine.sort(function(a,b){return a.name.localeCompare(b.name,undefined,{numeric:true})});\nfor(var m=0;m<mine.length;m++){st.textContent=\"Memuat file \"+(m+1)+\" dari \"+mine.length+\"...\";imgs.push(await loadMedia(mine[m]))}\nfor(var i=0;!mine.length&&i<sc.length;i++){var gy=$(\"#gaya\").value,ik=\"i:\"+hash((gy===\"foto\"?\"\":gy+\"|\")+sc[i].visual),r=await cget(ik);\nif(r){st.textContent=\"Gambar \"+(i+1)+\" dari \"+sc.length+\" diambil dari simpanan...\";console.log(\"cache gambar \"+(i+1))}\nelse{st.textContent=\"Membuat gambar \"+(i+1)+\" dari \"+sc.length+\"...\";r=await post(\"/api/image\",{prompt:sc[i].visual,style:gy});cput(ik,r)}\nimgs.push(await loadImg(r.image))}\nvar AC=window.AudioContext||window.webkitAudioContext,ctx=new AC(),audio=null,gagalSuara=\"\";\nvar segs=null;\nif($(\"#vsrc\").value===\"mic\"){st.textContent=\"Rekam suara tiap adegan, lalu tekan Lanjut.\";segs=await recordScenes(sc,ctx);audio=catBuf(ctx,segs,0.3)}\nelse if(d.dialog){st.textContent=\"Membuat suara 2 orang...\";\ntry{var du=await duoAudio(sc,ctx,st);audio=du.audio;if(du.segs)segs=du.segs}catch(e){gagalSuara=e.message;if(!confirm(\"Suara gagal: \"+e.message+\"\\n\\nTetap buat video TANPA suara?\"))throw new Error(\"suara gagal: \"+e.message)}}\nelse{st.textContent=\"Membuat suara...\";\ntry{var tx=sc.map(function(s){return s.voiceover}).join(\" \"),vo=$(\"#vvoice\").value,sy=$(\"#vstyle\").value,dr=$(\"#vdir\").value.trim(),tk=\"t2:\"+hash(cfg().prov+\"|\"+vo+\"|\"+sy+\"|\"+dr+\"|\"+tx),t=await cget(tk);\nif(t)console.log(\"cache suara\");else{t=await post(\"/api/tts\",{text:tx,voice:vo,style:sy,direction:dr});cput(tk,t)}\naudio=t.audio?await b64Buf(ctx,t.audio):pcmBuf(ctx,t.pcm,t.rate)}catch(e){gagalSuara=e.message;if(!confirm(\"Suara gagal: \"+e.message+\"\\n\\nTetap buat video TANPA suara?\"))throw new Error(\"suara gagal: \"+e.message)}}\nvar wc=sc.map(function(s){return Math.max(1,words(s.voiceover).length)}),WT=wc.reduce(function(a,b){return a+b},0);\nvar D=audio?audio.duration+(segs?0:0.4):Math.max(15,WT*0.42),END=2.5,TOTAL=D+END+0.2,starts=[],durs=[],acc=0;\nvar PL=(audio&&!segs)?plan(audio,sc,D,$(\"#look\").value===\"podcast\"?3:5):null,DU=PL?PL.durs:null;if(PL)console.log(\"Awal adegan (detik): \"+PL.starts.map(function(x){return x.toFixed(1)}).join(\", \"));\nwc.forEach(function(n,k){var x=segs?segs[k].duration+0.3:(DU?DU[k]:D*n/WT);starts.push(acc);durs.push(x);acc+=x});\nvar K=$(\"#vq\").value===\"lite\"?0.75:1,W=720,H=1280,cv=document.createElement(\"canvas\");cv.width=W*K;cv.height=H*K;var c=cv.getContext(\"2d\");\nvar BG=[],IM=sc.map(function(s,k){return (mine.length&&imgs[s.media-1])||imgs[k%imgs.length]}),WCACHE={},playing=null;\nfunction cover(el,a,z,px,py){var w=el.videoWidth||el.width,h=el.videoHeight||el.height,s=Math.max(W/w,H/h)*z,dw=w*s,dh=h*s;c.globalAlpha=a;c.drawImage(el,(W-dw)*(0.5+px),(H-dh)*(0.5+py),dw,dh);c.globalAlpha=1}\nfunction shot(i,p,a){var el=IM[i];if(el.tagName===\"VIDEO\"){cover(el,a,1,0,0);return}\nvar m=i%4,z=m===1?1.22-0.18*p:1.04+0.18*p,px=m===2?-0.45+0.9*p:m===3?0.45-0.9*p:0,py=m===0?-0.2+0.4*p:0;cover(el,a,z,px,py)}\nvar POD=$(\"#look\").value===\"podcast\",N=POD?3:5;\nvar CH=sc.map(function(s){var ws=words(s.voiceover),a=potong(ws,N);return a.map(function(x,i){return ws.slice(x,a[i+1]).join(\" \")})});\nvar dest=ctx.createMediaStreamDestination(),stream=cv.captureStream(30);\nif(audio)dest.stream.getAudioTracks().forEach(function(k){stream.addTrack(k)});\nvar mime=[\"video/mp4;codecs=avc1.42E01E,mp4a.40.2\",\"video/mp4\",\"video/webm;codecs=vp9,opus\",\"video/webm;codecs=vp8,opus\",\"video/webm\"].filter(function(m){return MediaRecorder.isTypeSupported(m)})[0];\nvar rec=new MediaRecorder(stream,mime?{mimeType:mime,videoBitsPerSecond:K<1?2000000:3500000}:{}),parts=[];\nrec.ondataavailable=function(e){if(e.data.size)parts.push(e.data)};\nvar done=new Promise(function(ok){rec.onstop=ok});\nvar BR=$(\"#brand\").value.trim(),LN=[$(\"#cl1\").value,$(\"#cl2\").value,$(\"#cl3\").value].map(function(x){return x.trim()}).filter(Boolean);\nvar AD=$(\"#look\").value!==\"std\";\nfunction card(i,cur,t){var tx=sc[i].voiceover,num=(tx.match(/\\d+[%]?/)||[])[0],neg=/\\b(jangan|tidak|bukan|tanpa|susah|gagal|antre|ribet)\\b/i.test(tx),pop=Math.min(1,(t-starts[i])/0.3);\nc.fillStyle=\"#14131f\";c.fillRect(0,0,W,H);c.textAlign=\"center\";c.save();c.translate(W/2,480);c.scale(0.6+0.4*pop,0.6+0.4*pop);c.textBaseline=\"middle\";\nif(num){c.fillStyle=\"#f9d43a\";c.font=\"bold 260px sans-serif\";c.fillText(num,0,0)}else{c.fillStyle=neg?\"#f0529c\":\"#f9d43a\";c.beginPath();c.arc(0,0,130,0,7);c.fill();c.fillStyle=\"#14131f\";c.font=\"bold 170px sans-serif\";c.fillText(neg?\"✕\":\"✓\",0,8)}c.restore();\nc.fillStyle=\"#fff\";c.font=\"bold 68px sans-serif\";wrap(c,cur.toUpperCase(),W-120).forEach(function(x,n){c.fillText(x,W/2,760+n*82)})}\nfunction fit(x,size,max){c.font=\"bold \"+size+\"px sans-serif\";while(size>24&&c.measureText(x).width>max){size-=2;c.font=\"bold \"+size+\"px sans-serif\"}}\nfunction endCard(t){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,\"#0f2e24\");g.addColorStop(1,\"#17402f\");c.fillStyle=g;c.fillRect(0,0,W,H);\nvar el=IM[sc.length-1],ih=H-700,w=el.videoWidth||el.width,h=el.videoHeight||el.height,s=Math.max(W/w,ih/h);\nc.save();c.beginPath();c.rect(0,700,W,ih);c.clip();c.drawImage(el,(W-w*s)/2,700+(ih-h*s)/2,w*s,h*s);c.restore();\nvar f=c.createLinearGradient(0,700,0,860);f.addColorStop(0,\"#153b2c\");f.addColorStop(1,\"rgba(21,59,44,0)\");c.fillStyle=f;c.fillRect(0,700,W,160);\nc.textAlign=\"left\";c.fillStyle=\"#fff\";if(BR){fit(BR,60,W-120);c.fillText(BR,60,140)}\nvar head=LN[0]||\"Hubungi kami\";c.font=\"bold 68px sans-serif\";var L=wrap(c,head,W-190).slice(0,4),bh=L.length*80+56;\nc.fillStyle=\"#f5bd32\";c.fillRect(70,200,W-140,bh);c.fillStyle=\"#12291f\";L.forEach(function(x,n){fit(x,68,W-190);c.fillText(x,95,286+n*80)});\nc.strokeStyle=\"#fff\";c.lineWidth=5;[[55,185,1,1],[W-55,185,-1,1],[55,215+bh,1,-1],[W-55,215+bh,-1,-1]].forEach(function(q){c.beginPath();c.moveTo(q[0]+44*q[2],q[1]);c.lineTo(q[0],q[1]);c.lineTo(q[0],q[1]+44*q[3]);c.stroke()});\nc.fillStyle=\"#fff\";LN.slice(1).forEach(function(x,n){fit(x,38,W-120);c.fillText(x,60,290+bh+n*56)});c.textAlign=\"center\"}\nvar SPK=[\"rgba(16,48,36,.94)\",\"rgba(23,52,110,.94)\"];\nfunction tag(n,x,y){var nm=d.names[n-1];c.save();c.font=\"bold 30px sans-serif\";c.textAlign=\"left\";var w=c.measureText(nm).width+32;c.fillStyle=\"#f5bd32\";c.fillRect(x,y-46,w,46);c.fillStyle=\"#12291f\";c.fillText(nm,x+16,y-13);c.restore()}\nfunction frame0(t){t=Math.max(0,t-0.2);c.setTransform(K,0,0,K,0,0);\nif(t>=D){if(AD){endCard(t);return}c.fillStyle=\"#0f6b5f\";c.fillRect(0,0,W,H);c.fillStyle=\"#fff\";c.textAlign=\"center\";var y=560;\nif(BR){c.font=\"bold 76px sans-serif\";c.fillText(BR,W/2,y);y+=90}\nLN.forEach(function(x,k){c.font=(k===0?\"40px\":\"bold 38px\")+\" sans-serif\";c.fillText(x,W/2,y);y+=70});return}\nvar i=0;while(i<sc.length-1&&t>=starts[i]+durs[i])i++;\nvar p=Math.min(1,(t-starts[i])/durs[i]);\nvar el=IM[i];if(el!==playing){if(playing&&playing.pause)playing.pause();if(el.play){el.currentTime=0;el.play().catch(function(){})}playing=el}\nvar f=Math.min(1,(t-starts[i])/0.45);if(i>0&&f<1){shot(i-1,1,1);shot(i,p,f)}else shot(i,p,1);\nif(!AD){var g=c.createLinearGradient(0,H*0.55,0,H);g.addColorStop(0,\"rgba(0,0,0,0)\");g.addColorStop(1,\"rgba(0,0,0,.6)\");c.fillStyle=g;c.fillRect(0,H*0.55,W,H*0.45)}\nvar ch=CH[i];\nvar cur;if(PL){var cs=PL.chunk[i],ci=0;while(ci<cs.length-1&&t>=cs[ci+1])ci++;cur=ch[ci]||\"\"}else cur=ch[Math.min(ch.length-1,Math.floor(p*ch.length))]||\"\";\nif(POD){if(i>0&&i<sc.length-1&&i%3===2){card(i,cur,t);return}\nc.textAlign=\"center\";c.font=\"bold 62px sans-serif\";c.lineJoin=\"round\";c.lineWidth=12;c.strokeStyle=\"rgba(0,0,0,.85)\";wrap(c,cur.toUpperCase(),W-100).forEach(function(x,n){var y=H-360+n*76;c.strokeText(x,W/2,y);c.fillStyle=(i===0&&n>0)?\"#f9d43a\":\"#fff\";c.fillText(x,W/2,y)});return}\nc.font=\"bold \"+(AD?40:44)+\"px sans-serif\";c.textAlign=\"center\";var L=WCACHE[cur]||(WCACHE[cur]=wrap(c,cur,W-100)),bh=L.length*58+30,by=H-330;\nif(AD){var bw=Math.min(W-80,Math.max.apply(null,L.map(function(x){return c.measureText(x).width}).concat(0))+64);by=H-360;if(cur){c.fillStyle=\"rgba(16,48,36,.94)\";if(d.dialog)c.fillStyle=SPK[sc[i].speaker-1];c.fillRect((W-bw)/2,by,bw,bh);if(d.dialog)tag(sc[i].speaker,(W-bw)/2,by)}c.fillStyle=\"#fff\";L.forEach(function(x,n){c.fillText(x,W/2,by+58+n*58-8)});return}\nc.fillStyle=\"rgba(0,0,0,.6)\";if(d.dialog&&cur)c.fillStyle=SPK[sc[i].speaker-1];c.fillRect(40,by,W-80,bh);if(d.dialog&&cur)tag(sc[i].speaker,40,by);c.fillStyle=\"#fff\";L.forEach(function(x,n){c.fillText(x,W/2,by+58+n*58-8)});\nc.font=\"bold 30px sans-serif\";c.textAlign=\"left\";c.fillStyle=\"#fff\";if(BR)c.fillText(BR,36,70)}\nvar WM=($(\"#wm\").value.trim()||BR||\"\").slice(0,40);localStorage.setItem(\"nct-wm\",WM);\nfunction frame(t){frame0(t);if(!WM||(AD&&t-0.2>=D))return;if(!AD){c.save();c.textAlign=\"center\";c.font=\"bold 64px sans-serif\";c.translate(W/2,H/2);c.rotate(-0.5);c.fillStyle=\"rgba(255,255,255,.16)\";c.fillText(WM,0,0);c.restore()}\nc.save();c.textAlign=\"right\";c.font=\"bold 34px sans-serif\";c.lineWidth=5;c.strokeStyle=\"rgba(0,0,0,.45)\";c.fillStyle=\"rgba(255,255,255,.8)\";if(!AD){var wx=W-30,wy=H-370;c.strokeText(WM,wx,wy);c.fillText(WM,wx,wy);}\nc.font=\"bold 26px sans-serif\";c.fillStyle=\"rgba(255,255,255,.55)\";c.strokeText(WM,W-30,H-40);c.fillText(WM,W-30,H-40);c.restore()}\ntry{if(navigator.wakeLock)navigator.wakeLock.request(\"screen\").catch(function(){})}catch(e){}\nawait ctx.resume();st.textContent=\"Merekam video \"+Math.round(TOTAL)+\" detik. Jangan tutup layar atau pindah aplikasi.\";\nvar t0=performance.now();frame(0);rec.start(500);\nif(audio){var src=ctx.createBufferSource();src.buffer=audio;src.connect(dest);src.start()}\nvar lt=-1;await new Promise(function(ok){(function loop(){var t=(performance.now()-t0)/1000;if(t-lt>=0.028||t>=TOTAL){frame(t);lt=t}if(t>=TOTAL)ok();else requestAnimationFrame(loop)})()});\nrec.stop();await done;if(playing&&playing.pause)playing.pause();\nvar blob=new Blob(parts,{type:(rec.mimeType||\"video/webm\").split(\";\")[0]});\nif(blob.type.indexOf(\"mp4\")>-1){try{blob=new Blob([flatMp4(new Uint8Array(await blob.arrayBuffer()))],{type:\"video/mp4\"})}catch(e){console.error(\"Gagal merapikan MP4: \"+e.message)}}\nvar url=URL.createObjectURL(blob),ext=blob.type.indexOf(\"mp4\")>-1?\"mp4\":\"webm\",name=fname(ext);\nvar v=document.createElement(\"video\");v.src=url;v.controls=true;v.playsInline=true;\nvar dl=document.createElement(\"a\");dl.href=url;dl.download=name;dl.className=\"btn ghost\";dl.style.cssText=\"display:block;text-align:center;text-decoration:none\";dl.textContent=\"Unduh video (\"+ext+\")\";\nvar out=$(\"#vout\");out.append(v,dl);\nvar f=new File([blob],name,{type:blob.type});\nif(navigator.canShare&&navigator.canShare({files:[f]})){var sh=document.createElement(\"button\");sh.className=\"btn\";sh.textContent=\"Bagikan ke Facebook\";sh.onclick=function(){navigator.share({files:[f],text:d.caption||\"\"}).catch(function(){})};out.appendChild(sh)}\nvar n=document.createElement(\"div\");n.className=\"note\";n.textContent=ext===\"webm\"?\"Format WebM. Jika Facebook menolak, buka di CapCut lalu ekspor MP4. \":\"\";n.textContent+=\"Konten buatan AI: aktifkan label 'Info AI' saat posting.\";out.appendChild(n);\nst.textContent=\"Video siap, \"+Math.round(TOTAL)+\" detik.\"+(gagalSuara?\" TANPA SUARA, karena: \"+gagalSuara:\"\");ctx.close()\n}catch(e){st.textContent=\"Gagal: \"+e.message}finally{btn.disabled=false;try{localStorage.removeItem(\"nct-busy\")}catch(e){}}};\n\nfunction catBuf(ctx,bs,gap){var g=Math.round(gap*ctx.sampleRate),n=0;bs.forEach(function(b){n+=b.length+g});var o=ctx.createBuffer(1,n,ctx.sampleRate),d=o.getChannelData(0),p=0;bs.forEach(function(b){d.set(b.getChannelData(0),p);p+=b.length+g});return o}\nfunction recordScenes(sc,ctx){return new Promise(function(done,fail){\nvar out=$(\"#vout\");out.textContent=\"\";var bufs=[],wrap=document.createElement(\"div\"),go=document.createElement(\"button\");go.className=\"btn\";go.textContent=\"Lanjut buat video\";go.disabled=true;\nif(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){fail(new Error(\"Browser tidak mendukung mikrofon\"));return}\nnavigator.mediaDevices.getUserMedia({audio:true}).then(function(stream){\nsc.forEach(function(s,i){var row=document.createElement(\"div\");row.className=\"scene\";var tx=document.createElement(\"div\");tx.textContent=(i+1)+\". \"+s.voiceover;\nvar bt=document.createElement(\"button\");bt.className=\"chip\";bt.textContent=\"Rekam\";bt.style.marginTop=\"8px\";var inf=document.createElement(\"span\");inf.className=\"note\";inf.style.marginLeft=\"10px\";\nvar rec=null,chunks=[];\nbt.onclick=function(){if(rec&&rec.state===\"recording\"){rec.stop();return}\nchunks=[];rec=new MediaRecorder(stream);rec.ondataavailable=function(e){if(e.data.size)chunks.push(e.data)};\nrec.onstop=function(){bt.textContent=\"Rekam ulang\";inf.textContent=\"memproses...\";new Blob(chunks,{type:rec.mimeType}).arrayBuffer().then(function(ab){return ctx.decodeAudioData(ab)}).then(function(b){bufs[i]=b;inf.textContent=\"Selesai, \"+b.duration.toFixed(1)+\" detik\";go.disabled=bufs.filter(Boolean).length<sc.length}).catch(function(e){inf.textContent=\"gagal: \"+e.message})};\nrec.start();bt.textContent=\"Berhenti\";inf.textContent=\"merekam...\"};\nrow.append(tx,bt,inf);wrap.appendChild(row)});\nout.append(wrap,go);\ngo.onclick=function(){stream.getTracks().forEach(function(t){t.stop()});out.textContent=\"\";done(bufs)}\n}).catch(function(e){fail(new Error(\"Mikrofon tidak bisa dipakai: \"+e.message))})})}\n$(\"#vtest\").onclick=async function(){var b=$(\"#vtest\"),st=$(\"#vst\");b.disabled=true;st.textContent=\"Membuat contoh suara...\";\ntry{var AC=window.AudioContext||window.webkitAudioContext,x=new AC();await x.resume();\nvar t=await post(\"/api/tts\",{text:\"Halo, ini contoh suara untuk video Reels kita. Bagaimana, cocok?\",voice:$(\"#vvoice\").value,style:$(\"#vstyle\").value,direction:$(\"#vdir\").value.trim()});\nvar s=x.createBufferSource();s.buffer=t.audio?await b64Buf(x,t.audio):pcmBuf(x,t.pcm,t.rate);s.connect(x.destination);s.onended=function(){x.close()};s.start();st.textContent=\"\"}\ncatch(e){st.textContent=\"Gagal: \"+e.message}finally{b.disabled=false}};\nfunction loadMedia(f){return new Promise(function(ok,no){var u=URL.createObjectURL(f),bad=function(){no(new Error(\"File tidak bisa dibuka: \"+f.name))};\nif(f.type.indexOf(\"video\")===0){var v=document.createElement(\"video\");v.muted=true;v.loop=true;v.playsInline=true;v.preload=\"auto\";v.onloadeddata=function(){ok(v)};v.onerror=bad;v.src=u;v.load()}\nelse{var m=new Image();m.onload=function(){ok(m)};m.onerror=bad;m.src=u}})}\n$(\"#vsrc\").onchange=function(){$(\"#vrow\").hidden=this.value===\"mic\"};\n\nfunction b64Buf(ctx,b64){var s=atob(b64),u=new Uint8Array(s.length);for(var i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return ctx.decodeAudioData(u.buffer)}\nvar CFG_IDS=[\"prov\",\"akey\",\"amodel\",\"abase\",\"vkey\",\"pkey\",\"brand\",\"cl1\",\"cl2\",\"cl3\",\"bio\"];\nfunction cfgSuara(){var a=cfg(),v=$(\"#vkey\").value.trim();return!/^(gemini|openai)$/.test(a.prov)&&v?{prov:\"gemini\",key:v,model:\"\",base:\"\"}:a}\nfunction cfg(){return{prov:$(\"#prov\").value,key:$(\"#akey\").value.trim(),model:$(\"#amodel\").value.trim(),base:$(\"#abase\").value.trim()}}\n(function(){var s={};try{s=JSON.parse(localStorage.getItem(\"nct-cfg\")||\"{}\")}catch(e){}\nfunction save(){var o={};CFG_IDS.forEach(function(i){o[i]=$(\"#\"+i).value});try{localStorage.setItem(\"nct-cfg\",JSON.stringify(o))}catch(e){}}\nfunction tog(){$(\"#vkeyWrap\").hidden=/^(gemini|openai)$/.test($(\"#prov\").value);$(\"#abaseWrap\").hidden=$(\"#prov\").value!==\"custom\"}\nCFG_IDS.forEach(function(id){if(s[id]!=null)$(\"#\"+id).value=s[id];$(\"#\"+id).addEventListener(\"input\",save);$(\"#\"+id).addEventListener(\"change\",save)});\n$(\"#prov\").addEventListener(\"change\",tog);tog();\n$(\"#aiset\").open=!$(\"#akey\").value&&$(\"#prov\").value!==\"gemini\"})();\n$(\"#amcheck\").onclick=function(){var b=$(\"#amcheck\"),i=$(\"#ainfo\");b.disabled=true;i.textContent=\"Memeriksa...\";\npost(\"/api/models\",{}).then(function(d){var dl=$(\"#amodels\");dl.textContent=\"\";d.models.forEach(function(m){var o=document.createElement(\"option\");o.value=m;dl.appendChild(o)});\ni.textContent=\"Kunci valid. \"+d.models.length+\" model tersedia: ketik atau pilih di kolom Model.\"}).catch(function(e){i.textContent=\"Gagal: \"+e.message}).finally(function(){b.disabled=false})};\n\nfunction pauses(buf,minLen){var d=buf.getChannelData(0),sr=buf.sampleRate,w=Math.round(sr*0.02),n=Math.floor(d.length/w),r=new Float32Array(n),i,j,s,mx=0,out=[],st=-1;\nfor(i=0;i<n;i++){s=0;for(j=i*w;j<(i+1)*w;j++)s+=d[j]*d[j];r[i]=Math.sqrt(s/w);if(r[i]>mx)mx=r[i]}\nvar thr=mx*0.04;\nfor(i=0;i<=n;i++){var q=i<n&&r[i]<thr;if(q&&st<0)st=i;if(!q&&st>=0){if((i-st)*0.02>=minLen)out.push({a:st*0.02,b:i*0.02});st=-1}}\nreturn out}\nfunction snapDurs(audio,wc,D){var P=pauses(audio,0.22),S=wc.length,WT=wc.reduce(function(a,b){return a+b},0),s0=0,s1=D;\nif(P.length&&P[0].a<0.05)s0=P[0].b;if(P.length&&P[P.length-1].b>audio.duration-0.05)s1=P[P.length-1].a;if(s1-s0<2){s0=0;s1=D}\nvar B=[0],cum=0,tol=0.4*(s1-s0)/S,last=0,k;\nfor(k=0;k<S-1;k++){cum+=wc[k];var t=s0+(s1-s0)*cum/WT,best=null,bd=1e9;\nP.forEach(function(p){var m=(p.a+p.b)/2;if(m<=last+0.8||m<s0||m>s1)return;var dd=Math.abs(m-t);if(dd<bd){bd=dd;best=m}});\nvar x=(best!==null&&bd<=tol)?best:t;if(x<=last+0.5)x=Math.min(D-0.5,last+0.5);B.push(x);last=x}\nB.push(D);var out=[];for(k=0;k<S;k++)out.push(B[k+1]-B[k]);return out}\n\nfunction hash(s){var h=5381;s=String(s);for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return String(h>>>0)}\nfunction idb(){return new Promise(function(ok,no){var r=indexedDB.open(\"nct\",1);r.onupgradeneeded=function(){r.result.createObjectStore(\"c\")};r.onsuccess=function(){ok(r.result)};r.onerror=function(){no(r.error)}})}\nfunction cget(k){return idb().then(function(db){return new Promise(function(ok){var q=db.transaction(\"c\").objectStore(\"c\").get(k);q.onsuccess=function(){ok(q.result||null)};q.onerror=function(){ok(null)}})}).catch(function(){return null})}\nfunction cput(k,v){return idb().then(function(db){var os=db.transaction(\"c\",\"readwrite\").objectStore(\"c\");os.count().onsuccess=function(){if(this.result>60)os.clear();os.put(v,k)}}).catch(function(){})}\ntry{if(localStorage.getItem(\"nct-busy\")){localStorage.removeItem(\"nct-busy\");$(\"#vq\").value=\"lite\";$(\"#err\").textContent=\"Pembuatan video sebelumnya terhenti, kemungkinan memori HP penuh. Kualitas video otomatis diganti ke Hemat memori. Gambar dan suara yang sudah jadi tersimpan, jadi tidak dibuat ulang. Tutup tab lain sebelum mencoba lagi.\"}}catch(e){}\n\nfunction potong(ws,N){var o=[],n=0;ws.forEach(function(w,j){if(!n||n>=N||/[.!?\\u2026][\"')\\u201d]*$/.test(ws[j-1])){o.push(j);n=0}n++});return o}\nfunction plan(audio,sc,D,N){\nvar P=pauses(audio,0.18),s0=0,s1=D,i;\nif(P.length&&P[0].a<0.05){s0=P[0].b;P=P.slice(1)}\nif(P.length&&P[P.length-1].b>audio.duration-0.05){s1=P[P.length-1].a;P=P.slice(0,-1)}\nif(s1-s0<2){s0=0;s1=D}\nvar S=[],cur=null;\nsc.forEach(function(s,k){var ws=words(s.voiceover),mulai=potong(ws,N);ws.forEach(function(w,j){\nvar u=(w.replace(/[^A-Za-z0-9\\u00C0-\\u024F]/g,\"\").length||1)+(/[,;:][\"')]*$/.test(w)?2:0),e=j===ws.length-1||/[.!?\\u2026][\"')\\u201d]*$/.test(w),tk={k:k,j:j,u:u,awal:mulai.indexOf(j)>-1};\nif(!cur){cur={tok:[],u:0,k:k};S.push(cur)}cur.tok.push(tk);cur.u+=u;if(e)cur=null})});\nvar n=S.length,U=0,c=0,est=[],B=[];if(!n)return null;\nS.forEach(function(x){U+=x.u});S.forEach(function(x){c+=x.u;est.push(s0+(s1-s0)*c/U)});\nif(n>1){var cand=P.filter(function(p){return p.a>s0+0.3&&p.b<s1-0.3}),M=cand.length,memo={};\nvar solve=function(i,j){if(i>=n-1)return{c:0,l:[]};var key=i+\",\"+j;if(memo[key])return memo[key];\nvar rs=solve(i+1,j),best={c:rs.c+9,l:[{a:est[i],b:est[i]}].concat(rs.l)};\nfor(var q=j;q<M;q++){var p=cand[q],d=(p.a+p.b)/2-est[i];if(Math.abs(d)>3)continue;var r=solve(i+1,q+1),cost=r.c+d*d-6*(p.b-p.a);if(cost<best.c)best={c:cost,l:[p].concat(r.l)}}\nreturn memo[key]=best};\nB=solve(0,0).l}\nvar st0=[0],ct=sc.map(function(){return[]});\nS.forEach(function(x,q){var st=q===0?s0:B[q-1].b,en=q===n-1?s1:B[q].a;if(en<st+0.2)en=st+0.2;var cu=0;\nx.tok.forEach(function(tk){var ts=st+(en-st)*cu/x.u;cu+=tk.u;if(tk.awal)ct[tk.k].push(ts)});\nif(q<n-1&&S[q+1].k!==x.k)st0.push((B[q].a+B[q].b)/2)});\nif(st0.length!==sc.length)return null;\nvar du=[];for(i=0;i<sc.length;i++){var d2=(i<sc.length-1?st0[i+1]:D)-st0[i];if(d2<0.3)return null;du.push(d2)}\nreturn{durs:du,starts:st0,chunk:ct}}\n</script><script>\n(function(){\nvar g=function(i){return document.getElementById(i)},url=\"\",pending=null;\nfunction kirim(p,b){var k=g(\"pkey\").value.trim();b.ai=k?{prov:\"gemini\",key:k,model:\"\",base:\"\"}:cfg();return fetch(p,{method:\"POST\",headers:{\"Content-Type\":\"application/json\"},body:JSON.stringify(b)})}\nasync function baca(r){var d=await r.json().catch(function(){return{}});if(!r.ok)throw new Error(d.error||(\"server \"+r.status));return d}\nfunction foto(f){return new Promise(function(ok,no){var m=new Image(),u=URL.createObjectURL(f);m.onload=function(){var k=Math.min(1,1280/Math.max(m.width,m.height)),c=document.createElement(\"canvas\");c.width=Math.round(m.width*k);c.height=Math.round(m.height*k);c.getContext(\"2d\").drawImage(m,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL(\"image/jpeg\",0.85).split(\",\")[1])};m.onerror=function(){no(new Error(\"Foto rusak\"))};m.src=u})}\nfunction tampil(blob){if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(blob);var v=document.createElement(\"video\");v.src=url;v.controls=true;v.playsInline=true;v.style.width=\"100%\";var a=document.createElement(\"a\");a.href=url;a.download=\"video-sinematik.mp4\";a.textContent=\"Unduh video\";g(\"kout\").replaceChildren(v,a)}\nasync function ambil(){for(var i=0;i<60;i++){var r=await kirim(\"/api/video-file\",{file:pending});if((r.headers.get(\"content-type\")||\"\").indexOf(\"video/\")===0){tampil(await r.blob());pending=null;return}await baca(r);await new Promise(function(ok){setTimeout(ok,5000)})}throw new Error(\"Video belum siap\")}\ng(\"kgo\").onclick=async function(){var b=g(\"kgo\"),st=g(\"kst\");\nif(!pending){if(!g(\"kprompt\").value.trim()){st.textContent=\"Tulis dulu deskripsi adegannya.\";return}if(!confirm(\"Video ini berbayar, perkiraan sekitar $0,42. Lanjutkan?\"))return}\nb.disabled=true;\ntry{if(!pending){st.textContent=\"Membuat video, bisa beberapa menit. Jangan tutup halaman.\";g(\"kout\").replaceChildren();var f=g(\"kfoto\").files[0];var d=await baca(await kirim(\"/api/video\",{prompt:g(\"kprompt\").value,images:f?[await foto(f)]:[]}));\nif(d.video){var s=atob(d.video),u=new Uint8Array(s.length);for(var i=0;i<s.length;i++)u[i]=s.charCodeAt(i);tampil(new Blob([u],{type:\"video/mp4\"}))}else pending=d.file}\nif(pending){st.textContent=\"Mengambil video...\";await ambil()}\nst.textContent=\"Selesai. Unduh sekarang, video tidak disimpan di tool ini.\"}\ncatch(e){st.textContent=\"Gagal: \"+e.message+(pending?\". Tekan tombol lagi untuk mengambil ulang tanpa membuat baru.\":\"\")}\nfinally{b.disabled=false;b.textContent=pending?\"Ambil ulang video\":\"Video sinematik\"}};\n})();\n</script><script>\n(function(){var el=document.getElementById(\"akun\");\nfunction cek(){fetch(\"/api/saya\",{method:\"POST\",body:\"{}\"}).then(function(r){return r.json()}).then(function(d){\nif(d.pemilik){el.innerHTML='<a href=\"/admin\">Panel pelanggan</a>';return}\nel.textContent=d.aktif?\"Langganan aktif sampai \"+new Date(d.sampai).toLocaleDateString(\"id-ID\"):\"Sisa uji coba: \"+d.sisa+\" kali\";\nif(!d.aktif&&/^https:\\/\\//.test(d.bayar)){var a=document.createElement(\"a\");a.href=d.bayar;a.textContent=\" · Berlangganan\";el.appendChild(a)}}).catch(function(){})}\ncek();document.addEventListener(\"click\",function(){setTimeout(cek,15000)})})();\n</script></body></html>\n";
const VER = "2026-12-31-d";

const NICHES = {
  "affiliate": "Affiliate produk digital: bahas masalah pembaca dan manfaat produk yang disebut di ide atau profil. Sebut dengan jujur bahwa ini tautan affiliate. Tanpa janji penghasilan, tanpa testimoni atau harga karangan.",
  "edukasi": "Konten edukasi: jelaskan SATU hal yang berguna dengan bahasa awam, langkah demi langkah, dengan contoh sehari-hari. Hanya fakta yang umum diketahui.",
  "kisah": "Cerita pendek inspiratif atau sehari-hari dengan awal, konflik, dan akhir. Cerita karangan harus terasa jelas sebagai ilustrasi, bukan diklaim kisah nyata atau testimoni.",
  "kebuli": "Nasi kebuli dan catering untuk acara keluarga, pengajian, arisan. Target ibu rumah tangga dan keluarga muslim. Hanya pakai harga, area, dan kontak yang ada di profil usaha. Jangan bahas produk digital. Setiap prompt visual harus menyebut benda yang sama dengan narasinya. Nasi kebuli digambarkan sebagai: Indonesian nasi kebuli, brown spiced rice with beef chunks, fried shallots, cucumber pickles. Orang digambarkan sebagai: Indonesian Muslim family, women wearing hijab, Indonesian home.",
  "resto-qr": "Menu resto scan barcode (QR) untuk resto, kafe, warung makan. Fokus pada masalah dan solusi menu digital QR.",
  "web-app": "Web app untuk UMKM: laundry, absensi digital, penggalangan dana/donasi, kasir. Pilih SATU jenis web app per konten. Jangan fokus ke menu QR resto.",
  "website": "Website dan toko online untuk usaha kecil: kenapa perlu website, muncul di Google, katalog produk, kredibilitas usaha. Jangan fokus ke menu QR resto.",
  "tips": "Tips digital praktis lintas jenis usaha (toko, laundry, jasa, kuliner): pencatatan keuangan sederhana, WhatsApp Business, Google Maps / Profil Bisnis Google, foto produk, membalas chat pelanggan, promosi hemat. Jangan membahas menu QR resto sebagai topik utama; produk pemilik boleh disebut sekilas di akhir hanya bila relevan.",
  "cerita": "Cerita di balik layar pemilik membangun sistem untuk UMKM: proses kerja, kendala, pelajaran. Jangan mengarang klien, angka, atau testimoni; tulis sebagai refleksi umum yang jujur.",
  "teknologi": "Teknologi sehari-hari yang berguna untuk pemilik usaha dan pekerja: tren gadget dan aplikasi, cloud, internet, keamanan data dasar. Bahasa awam dengan manfaat praktis. Jangan fokus ke menu QR resto.",
  "marketing": "Digital marketing untuk UMKM: dasar iklan Facebook/Instagram, ide konten, jangkauan organik, mengubah penonton jadi pelanggan. Tanpa janji hasil pasti. Jangan fokus ke menu QR resto.",
  "seo": "SEO dan Google untuk usaha kecil: Profil Bisnis Google, kata kunci, kecepatan website, artikel blog, alasan website tidak muncul di Google. Jangan fokus ke menu QR resto.",
  "ai": "AI dan otomasi untuk pemilik usaha: chatbot WhatsApp, balasan otomatis, membuat konten dengan AI, otomasi tugas berulang. Jujur soal batasan AI. Jangan fokus ke menu QR resto.",
  "sosmed": "Strategi media sosial dan konten untuk usaha kecil: ide konten, jadwal posting, Reels, interaksi dengan pengikut, personal branding pemilik usaha. Jangan fokus ke menu QR resto."
};

const VOICES = ["Kore", "Zephyr", "Aoede", "Leda", "Sulafat", "Achernar", "Vindemiatrix", "Charon", "Puck", "Achird", "Orus", "Fenrir", "Algieba", "Sadaltager"];
const FEMALE = VOICES.slice(0, 7);
const DUR = { "30": "6 adegan, tiap voiceover 11-13 kata, total narasi 68-78 kata", "60": "10 adegan, tiap voiceover 13-15 kata, total narasi 135-150 kata", "90": "14 adegan, tiap voiceover 14-16 kata, total narasi 200-220 kata" };
const MIN_WORDS = { "30": 62, "60": 125, "90": 185 };
const wordCount = sc => (sc || []).reduce((n, s) => n + String(s.voiceover || "").split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length, 0);
const STYLES = { standar: "", santai: "Say in a friendly, relaxed tone: ", semangat: "Say with energy and enthusiasm: ", tenang: "Say in a calm, professional, reassuring tone: ", cerita: "Say warmly, like telling a story to a friend: " };
const OAI = { santai: "Bicara dalam bahasa Indonesia dengan nada ramah, santai, dan jelas.", semangat: "Bicara dalam bahasa Indonesia dengan penuh semangat dan antusias.", tenang: "Bicara dalam bahasa Indonesia dengan tenang, profesional, dan meyakinkan.", cerita: "Bicara dalam bahasa Indonesia dengan hangat seperti bercerita kepada teman." };

const FORMATS = {
  dialog: "Video percakapan 2 orang: sertakan duration dan scenes, panjang {DUR}. Satu adegan = SATU giliran bicara. Tokoh 1 bernama {N1}, tokoh 2 bernama {N2}. Tiap adegan WAJIB punya 'speaker' (angka 1 atau 2), bergantian dan wajar, dimulai dengan hook. 'voiceover' = kalimat yang diucapkan tokoh itu dalam bahasa Indonesia sehari-hari, TANPA menulis nama pembicara di depannya, TANPA emoji. 'visual' = prompt gambar BAHASA INGGRIS sesuai isi kalimat, tanpa teks, tanpa logo, tanpa close-up wajah. Percakapan ini ilustrasi, jangan diklaim testimoni pelanggan asli. Plus caption pendek.",
  cerita: "Cerita pendek realistis berbentuk video: sertakan duration, character, dan scenes, panjang {DUR}. Alur: hook, masalah, perubahan, penutup. 'character' = deskripsi BAHASA INGGRIS yang sangat rinci untuk SATU tokoh utama fiktif dewasa (usia, wajah, rambut atau hijab, warna dan jenis pakaian), berciri Indonesia, tidak meniru orang terkenal. Tiap adegan: 'visual' = prompt gambar BAHASA INGGRIS berisi tempat, aksi, dan sudut kamera yang sesuai voiceover (jangan ulangi deskripsi tokoh); 'motion' = prompt gerak BAHASA INGGRIS, satu gerakan sederhana tanpa berbicara; 'voiceover' = narasi Indonesia yang nyambung antar adegan, TANPA emoji. Cerita ini ilustrasi, jangan diklaim kisah nyata atau testimoni.",
  post: "Postingan teks saja (tanpa scenes, tanpa image_prompt).",
  foto: "Foto + caption: sertakan thumbnail_text (teks singkat di gambar) dan image_prompt (prompt gambar realistis, tanpa teks panjang di gambar).",
  reels: "Reels: sertakan duration dan scenes, panjang {DUR}. Adegan pertama adalah hook yang kuat. Tiap adegan: 'visual' = prompt gambar BAHASA INGGRIS yang menggambarkan PERSIS isi voiceover adegan itu (satu subjek utama, orang berciri Indonesia bila ada orang), fotorealistis, adegan konkret yang cocok dengan niche terpilih (misalnya toko, laundry, kafe, meja kerja, HP, pemilik usaha dari jauh atau dari belakang), tanpa teks, tanpa logo, tanpa close-up wajah; 'voiceover' = narasi Indonesia yang nyambung antar adegan, TANPA emoji, sesuai jumlah kata di atas. Plus caption pendek."
};

const BASES = { openai: "https://api.openai.com/v1", openrouter: "https://openrouter.ai/api/v1", aria: "https://router.ariaseta.com/v1", groq: "https://api.groq.com/openai/v1" };

function sysPrompt(bio, env) {
  const who = String(bio || env.BIO_PROFILE || "").trim().slice(0, 1500) || "Pemilik usaha kecil di Indonesia yang aktif di media sosial (profil usaha belum diisi, jadi jangan menyebut nama usaha, harga, atau kontak tertentu).";
  return "Kamu penulis konten untuk akun media sosial pribadi seorang pemilik usaha. Profil usaha dan penulis:\n" + who + "\n\n" +
  "Aturan gaya: sudut pandang orang pertama ('saya'), bahasa Indonesia santai dan jujur, paragraf pendek, maksimal 2 emoji. Jangan terlalu jualan: beri nilai dulu (masalah nyata pemilik usaha, tips, cerita), baru ajakan halus di akhir (contoh: komen 'DEMO' atau chat WhatsApp bila kontaknya ada di profil). Jangan janji omzet pasti naik, jangan klaim berlebihan, jangan pakai kata-kata clickbait atau spam agar aman dari filter Facebook. Hanya sebut harga/fitur yang ada di profil usaha. Hashtag 3-5 saja. TOPIK UTAMA harus mengikuti niche yang dipilih pada pesan pengguna. Profil usaha hanya referensi untuk ajakan halus di akhir. Jangan mengarang angka, testimoni, atau klien. Jawab HANYA dengan JSON valid tanpa teks lain.";
}

function trendText(b) {
  if (!b.trend) return "";
  const today = new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);
  return "\nHari ini " + today + ". Cari di Google topik yang sedang ramai dalam 7 hari terakhir di Indonesia dan relevan dengan niche ini, lalu jadikan sudut kontennya. Jangan memaksakan tren yang tidak nyambung, hindari politik, SARA, dan musibah, serta jangan menulis klaim yang tidak ada di hasil pencarian.";
}

function photoText(b) {
  const n = (b.images || []).length;
  if (!n) return "";
  return "\n\nTerlampir " + n + " foto milik pemilik, bernomor 1 sampai " + n + " sesuai urutan. Lihat isinya. Ide dan narasi WAJIB berdasarkan foto ini: tiap voiceover membicarakan apa yang terlihat di foto adegan tersebut. Susun urutan foto supaya ceritanya enak (logo cocok untuk penutup). Tiap adegan WAJIB punya field \"media\" berisi nomor foto, semua foto dipakai, satu foto boleh untuk beberapa adegan berurutan. Field 'visual' cukup deskripsi singkat foto itu. Jangan menyebut lauk, benda, atau suasana yang tidak terlihat di foto atau tidak ada di profil usaha.";
}

function nameOf(b, i) { return String((b.names || [])[i] || "").replace(/[^\p{L}\p{N} .'-]/gu, "").trim().slice(0, 30) || ["Ibu Sari", "Pak Budi"][i]; }

function userPrompt(b) {
  if (b.mode === "copy") {
    return "Niche: " + nicheOf(b) + "\nProduk atau penawaran: " + (String(b.idea || "").slice(0, 400) || "(ambil dari profil usaha)") + "\nKontak pemilik (salin persis, jangan diubah): " + (String(b.kontak || "").slice(0, 300) || "[ISI SENDIRI]") +
      "\nBuat paket copy jualan bahasa Indonesia yang natural. JANGAN mengarang harga, promo, stok, batas waktu, angka, atau testimoni; tulis [ISI SENDIRI] bila perlu. JANGAN membuat nomor telepon atau alamat web sendiri. Isi: 5 sudut promosi yang berbeda (copy siap posting, maks 90 kata), 1 pesan broadcast WhatsApp yang sopan dan menyebut cara berhenti menerima pesan, dan 3 pesan follow-up untuk orang yang sudah bertanya tapi belum pesan (tidak memaksa)." +
      '\nFormat JSON: {"angles":[{"name":"nama sudut","text":"..."}],"broadcast":"...","followups":["..."]}';
  }
  const niche = nicheOf(b) + trendText(b) + photoText(b);
  const fmt = (FORMATS[b.format] || FORMATS.post).replace("{DUR}", DUR[b.dur] || DUR["60"]).replace("{N1}", nameOf(b, 0)).replace("{N2}", nameOf(b, 1));
  const idea = (b.idea || "").slice(0, 400);
  if (b.mode === "ideas") {
    return "Niche terpilih (WAJIB jadi topik utama): " + niche + "\nIde dari pemilik: " + (idea || "(kosong, cari topik yang sesuai niche terpilih saja, belum klise)") + (b.format === "dialog" ? "\nIde harus cocok untuk video percakapan antara " + nameOf(b, 0) + " dan " + nameOf(b, 1) + "." : "") +
      '\nBuat 3 ide konten dengan sudut pandang berbeda. Format JSON: {"ideas":[{"title":"judul ide","hook":"kalimat pembuka yang menarik, maks 20 kata"}]}';
  }
  const p = b.pick || {};
  return "Niche terpilih (WAJIB jadi topik utama): " + niche + "\nIde dari pemilik: " + (idea || "-") + "\nIde terpilih: " + String(p.title || "").slice(0, 200) + " | Hook: " + String(p.hook || "").slice(0, 300) +
    "\nFormat: " + fmt +
    '\nFormat JSON: {"caption":"...","hashtags":["#..."],"thumbnail_text":"","image_prompt":"","duration":"","scenes":[{"visual":"","voiceover":""}],"first_comment":"komentar pertama untuk memancing interaksi"}. Kosongkan field yang tidak dipakai format ini (string kosong atau array kosong).';
}

const json = (o, s) => new Response(JSON.stringify(o), { status: s || 200, headers: { "content-type": "application/json" } });

function nicheOf(b) {
  const n = String(b.niche || "");
  return n.startsWith("x:") ? n.slice(2, 152).replace(/\s+/g, " ") : NICHES[n] || NICHES["tips"];
}

async function body(req, env) {
  let b;
  try { b = await req.json(); } catch (e) { return [null, json({ error: "Permintaan tidak valid" }, 400)]; }
  const ai = b.ai && typeof b.ai === "object" ? b.ai : {};
  b.ai = { prov: String(ai.prov || "gemini"), key: String(ai.key || "").slice(0, 400), model: String(ai.model || "").slice(0, 120), base: String(ai.base || "").slice(0, 200) };
  b.images = (Array.isArray(b.images) ? b.images : []).filter(x => typeof x === "string" && x.length < 900000).slice(0, 10);
  return [b, null];
}

const REAL = "Photorealistic photograph, shot on a full-frame camera, 35mm lens, natural window light, candid documentary style, realistic textures, shallow depth of field, no text, no letters, no watermark, not an illustration. Scene: ";

const LOOKS = {
  papercraft: "Layered paper cut craft diorama, handmade colored paper, soft studio shadows, no text, no letters, no watermark. Scene: ",
  kapur: "Hand drawn chalk illustration on a dark green chalkboard, simple white and pastel chalk lines, no text, no letters, no watermark. Scene: ",
  stickman: "Simple stick figure cartoon, thick black lines, plain white background, a few flat accent colors, no text, no letters, no watermark. Scene: "
};

async function img(req, env) {
  const [b, e] = await body(req, env); if (e) return e;
  if (!env.AI) return json({ error: "Binding AI belum aktif, cek wrangler.toml" }, 500);
  try {
    const out = await env.AI.run("@cf/black-forest-labs/flux-1-schnell", { prompt: (LOOKS[b.style] || REAL) + (LOOKS[b.style] ? String(b.prompt || "").replace(/photo-?realistic|fotorealistis|photograph/gi, "") : String(b.prompt || "")).slice(0, 600), steps: 6 });
    if (!out || !out.image) throw new Error("kosong");
    return json({ image: out.image });
  } catch (x) { return json({ error: "Gagal membuat gambar (kuota harian mungkin habis): " + String(x.message || x).slice(0, 120) }, 502); }
}

async function callGemini(key, models, payload, think, ms) {
  let last = { status: 0, model: "-" };
  const start = Date.now();
  for (const m of new Set(models.filter(Boolean))) {
    if (Date.now() - start > 120000) break;
    let skip = false;
    for (const th of (think ? [{ thinkingLevel: "low" }, { thinkingBudget: 0 }, null] : [null])) {
      const p = JSON.parse(payload);
      if (th) p.generationConfig = Object.assign({}, p.generationConfig, { thinkingConfig: th });
      let r;
      try {
        r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + m + ":generateContent", {
          method: "POST", headers: { "content-type": "application/json", "x-goog-api-key": key }, body: JSON.stringify(p), signal: AbortSignal.timeout(ms || 40000)
        });
      } catch (x) { last = { status: 524, model: m }; skip = true; break; }
      if (r.ok) return { r, model: m };
      last = { status: r.status, model: m };
      if (r.status === 400 && th) continue;
      skip = r.status === 404 || r.status === 429 || r.status >= 500;
      break;
    }
    if (!skip) break;
  }
  return { r: null, last };
}

function baseOf(ai) {
  const base = ai.prov === "custom" ? ai.base.replace(/\/+$/, "") : BASES[ai.prov];
  return base && /^https:\/\/[^\s]+$/.test(base) && !/^https:\/\/(localhost|127\.|0\.|10\.|192\.168\.)/.test(base) ? base : null;
}

async function chat(env, b, system, user) {
  const ai = b.ai, prov = ai.prov;
  if (prov === "gemini") {
    const key = ai.key || env.GEMINI_API_KEY;
    if (!key) return { error: "Kunci API Gemini belum diisi di Pengaturan AI", status: 400 };
    const list = [ai.model, env.GEMINI_MODEL, "gemini-3.8-flash", "gemini-4-hydrogen", "gemini-3.6-flash", "gemini-3.5-flash-lite", "gemini-3.1-flash-lite", "gemini-2.5-flash"];
    const make = search => JSON.stringify(Object.assign({
      systemInstruction: { parts: [{ text: system }] }, contents: [{ role: "user", parts: [{ text: user }].concat((b.images || []).map(data => ({ inlineData: { mimeType: "image/jpeg", data } }))) }],
      generationConfig: search ? { temperature: 0.9 } : { temperature: 0.9, responseMimeType: "application/json" }
    }, search ? { tools: [{ google_search: {} }] } : {}));
    let o = await callGemini(key, list, make(!!b.trend), true), notice = "";
    if (!o.r && b.trend) {
      notice = "Pencarian tren gagal (kode " + o.last.status + "), hasil ini dibuat TANPA data tren.";
      o = await callGemini(key, list, make(false), true);
    }
    if (!o.r) return { error: o.last.status === 429 ? "Kuota Gemini habis. Coba lagi nanti atau ganti kunci/penyedia." : o.last.status >= 500 ? "Server Gemini sedang lambat atau sibuk (kode " + o.last.status + "). Semua model cadangan sudah dicoba, coba lagi beberapa menit lagi." : "Gemini error " + o.last.status + " (model " + o.last.model + "). Nama model mungkin sudah berubah, tekan Cek kunci dan model.", status: o.last.status === 429 ? 429 : 502 };
    const d = await o.r.json();
    const cand = (d.candidates || [])[0] || {};
    const text = ((cand.content || {}).parts || []).filter(x => !x.thought).map(x => x.text || "").join("");
    const sources = ((cand.groundingMetadata || {}).groundingChunks || []).map(c => c.web && (c.web.title + " - " + c.web.uri)).filter(Boolean).slice(0, 5);
    if (b.trend && !notice && !sources.length) notice = "AI tidak mengembalikan sumber, anggap topik ini belum terverifikasi sebagai tren.";
    return { text, sources, notice };
  }
  if (!ai.key) return { error: "Kunci API belum diisi di Pengaturan AI", status: 400 };
  if (!ai.model) return { error: "Nama model belum diisi. Tekan Cek kunci dan model di Pengaturan AI.", status: 400 };
  if (prov === "anthropic") {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST", headers: { "content-type": "application/json", "x-api-key": ai.key, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({ model: ai.model, max_tokens: 3000, system, messages: [{ role: "user", content: (b.images || []).map(data => ({ type: "image", source: { type: "base64", media_type: "image/jpeg", data } })).concat([{ type: "text", text: user }]) }] })
    });
    if (!r.ok) return { error: "Anthropic membalas " + r.status + ": " + (await r.text()).slice(0, 180), status: r.status === 429 ? 429 : 502 };
    const d = await r.json();
    return { text: (d.content || []).filter(x => x.type === "text").map(x => x.text).join("") };
  }
  const base = baseOf(ai);
  if (!base) return { error: "Alamat API (Base URL) tidak valid, harus diawali https://", status: 400 };
  const r = await fetch(base + "/chat/completions", {
    method: "POST", headers: { "content-type": "application/json", authorization: "Bearer " + ai.key },
    body: JSON.stringify({ model: ai.model, messages: [{ role: "system", content: system }, { role: "user", content: (b.images || []).length ? [{ type: "text", text: user }].concat(b.images.map(d => ({ type: "image_url", image_url: { url: "data:image/jpeg;base64," + d } }))) : user }] })
  });
  if (!r.ok) return { error: "Penyedia AI membalas " + r.status + ": " + (await r.text()).slice(0, 180), status: r.status === 429 ? 429 : 502 };
  const d = await r.json();
  return { text: (((d.choices || [])[0] || {}).message || {}).content || "" };
}

function parseJson(t) {
  t = String(t || "").replace(/```json|```/g, "").trim();
  const a = t.indexOf("{"), z = t.lastIndexOf("}");
  if (a < 0 || z < a) throw new Error("no json");
  return JSON.parse(t.slice(a, z + 1));
}

async function gen(req, env) {
  const [b, e] = await body(req, env); if (e) return e;
  if (b.mode !== "ideas" && b.mode !== "post" && b.mode !== "copy") return json({ error: "Mode tidak dikenal" }, 400);
  let out = await chat(env, b, sysPrompt(b.bio, env), userPrompt(b));
  if (!out.error && b.mode === "post" && ["reels", "cerita", "dialog"].includes(b.format)) {
    try {
      const first = parseJson(out.text), min = MIN_WORDS[b.dur] || MIN_WORDS["60"], have = wordCount(first.scenes);
      if (have < min) {
        const again = await chat(env, b, sysPrompt(b.bio, env), userPrompt(b) + "\nDraf sebelumnya hanya " + have + " kata, terlalu pendek. Total voiceover WAJIB minimal " + min + " kata.");
        if (!again.error && wordCount(parseJson(again.text).scenes) > have) out = again;
      }
    } catch (x) { /* ditangani di bawah */ }
  }
  if (out.error) return json({ error: out.error }, out.status || 502);
  try {
    const res = parseJson(out.text);
    res.sources = out.sources || [];
    res.notice = out.notice || (b.trend && b.ai.prov !== "gemini" ? "Cari tren hanya berfungsi dengan Gemini." : "");
    return json(res);
  } catch (x) { return json({ error: "Hasil AI tidak terbaca, coba lagi atau ganti model" }, 502); }
}

async function models(req, env) {
  const [b, e] = await body(req, env); if (e) return e;
  const ai = b.ai;
  try {
    let r, pick;
    if (ai.prov === "gemini") {
      const key = ai.key || env.GEMINI_API_KEY;
      if (!key) return json({ error: "Isi kunci API dulu" }, 400);
      r = await fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=100", { headers: { "x-goog-api-key": key } });
      pick = d => (d.models || []).filter(m => (m.supportedGenerationMethods || []).includes("generateContent")).map(m => m.name.replace("models/", ""));
    } else if (ai.prov === "anthropic") {
      if (!ai.key) return json({ error: "Isi kunci API dulu" }, 400);
      r = await fetch("https://api.anthropic.com/v1/models?limit=100", { headers: { "x-api-key": ai.key, "anthropic-version": "2023-06-01" } });
      pick = d => (d.data || []).map(m => m.id);
    } else {
      const base = baseOf(ai);
      if (!ai.key) return json({ error: "Isi kunci API dulu" }, 400);
      if (!base) return json({ error: "Alamat API (Base URL) tidak valid" }, 400);
      r = await fetch(base + "/models", { headers: { authorization: "Bearer " + ai.key } });
      pick = d => (d.data || []).map(m => m.id).filter(n => ai.prov !== "openai" || !/embed|whisper|tts|dall-e|moderation|image|audio|transcribe|realtime/i.test(n));
    }
    if (!r.ok) return json({ error: "Penyedia membalas " + r.status + ". Periksa kunci API Anda." }, 502);
    return json({ models: pick(await r.json()).slice(0, 300).sort() });
  } catch (x) { return json({ error: "Gagal menghubungi penyedia: " + String(x.message || x).slice(0, 100) }, 502); }
}

const voiceOf = (v, d) => VOICES.includes(v) ? v : d;
function audioJson(data) { return json(data.startsWith("UklGR") ? { audio: data } : { pcm: data, rate: 24000 }); }

// Dua pembicara dalam satu permintaan: model 3.8 lewat Interactions API, cadangan model 2.5 lewat generateContent.
async function duoTts(key, b, env) {
  const turns = (b.turns || []).slice(0, 20).map(t => ({ sp: Number(t.speaker) === 2 ? "Speaker2" : "Speaker1", text: String(t.text || "").slice(0, 400).trim() })).filter(t => t.text);
  if (!turns.length) return json({ error: "Naskah percakapan kosong" }, 400);
  const v = [voiceOf((b.voices || [])[0], "Kore"), voiceOf((b.voices || [])[1], "Charon")];
  let last = "";
  for (const model of ["gemini-3.8-flash-tts", "gemini-3.8-flash-lite-tts"]) {
    try {
      const r = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", {
        method: "POST", headers: { "content-type": "application/json", "x-goog-api-key": key }, signal: AbortSignal.timeout(60000),
        body: JSON.stringify({
          model,
          input: [{ type: "user_input", content: turns.map(t => ({ type: "text", text: t.text, annotations: [{ type: "speech_metadata", speaker: t.sp }] })) }],
          response_format: { type: "audio" },
          generation_config: { speech_config: { speakers: [{ speaker: "Speaker1", voice: v[0] }, { speaker: "Speaker2", voice: v[1] }] } }
        })
      });
      if (!r.ok) { last = r.status + " (" + model + ") " + (await r.text()).slice(0, 120); continue; }
      const d = await r.json();
      const a = (d.steps || []).filter(x => x.type === "model_output").flatMap(x => x.content || []).filter(x => x.type === "audio" && x.data).pop();
      if (a) return audioJson(a.data);
      last = "suara kosong (" + model + ")";
    } catch (x) { last = "tidak menjawab (" + model + ")"; }
  }
  const o = await callGemini(key, ["gemini-2.5-flash-preview-tts", "gemini-2.5-pro-preview-tts"], JSON.stringify({
    contents: [{ parts: [{ text: turns.map(t => t.sp + ": " + t.text).join("\n") }] }],
    generationConfig: { responseModalities: ["AUDIO"], speechConfig: { multiSpeakerVoiceConfig: { speakerVoiceConfigs: [0, 1].map(i => ({ speaker: "Speaker" + (i + 1), voiceConfig: { prebuiltVoiceConfig: { voiceName: v[i] } } })) } } }
  }), false, 60000);
  if (o.r) {
    const d = await o.r.json();
    const p = ((((d.candidates || [])[0] || {}).content || {}).parts || [])[0] || {};
    const inl = p.inlineData || p.inline_data;
    if (inl && inl.data) return audioJson(inl.data);
  }
  return json({ error: "suara 2 orang gagal: " + (o.r ? "suara kosong" : o.last.status === 429 ? "kuota suara Gemini habis" : last) }, 502);
}

async function tts(req, env) {
  const [b, e] = await body(req, env); if (e) return e;
  const ai = b.ai, text = String(b.text || "").slice(0, 2600), custom = String(b.direction || "").slice(0, 200).trim();
  // Gemini membacakan apa pun yang ada di teks, jadi arahan gaya hanya dikirim ke OpenAI.
  if (ai.prov === "gemini") {
    const key = ai.key || env.GEMINI_API_KEY;
    if (!key) return json({ error: "Kunci API Gemini belum diisi" }, 400);
    if (b.turns) return duoTts(key, b, env);
    const o = await callGemini(key, [env.TTS_MODEL, "gemini-3.8-flash-tts", "gemini-3.8-flash-lite-tts", "gemini-2.5-flash-preview-tts"], JSON.stringify({
      contents: [{ parts: [{ text }] }],
      generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: VOICES.includes(b.voice) ? b.voice : (env.TTS_VOICE || "Kore") } } } }
    }), false, 90000);
    if (!o.r) return json({ error: o.last.status === 429 ? "kuota suara Gemini habis" : "Gemini TTS error " + o.last.status + " (model " + o.last.model + ")" }, 502);
    const d = await o.r.json();
    const p = ((((d.candidates || [])[0] || {}).content || {}).parts || [])[0] || {};
    const inl = p.inlineData || p.inline_data;
    if (!inl || !inl.data) return json({ error: "suara kosong" }, 502);
    return json(inl.data.startsWith("UklGR") ? { audio: inl.data } : { pcm: inl.data, rate: 24000 });
  }
  if (ai.prov === "openai") {
    if (!ai.key) return json({ error: "Kunci OpenAI belum diisi" }, 400);
    const r = await fetch("https://api.openai.com/v1/audio/speech", {
      method: "POST", headers: { "content-type": "application/json", authorization: "Bearer " + ai.key },
      body: JSON.stringify({ model: "gpt-4o-mini-tts", voice: FEMALE.includes(b.voice) ? "nova" : "onyx", input: text, ...(custom || OAI[b.style] ? { instructions: [OAI[b.style], custom].filter(Boolean).join(" ") } : {}), response_format: "mp3" })
    });
    if (!r.ok) return json({ error: "OpenAI suara error " + r.status }, 502);
    const u = new Uint8Array(await r.arrayBuffer()); let s = "";
    for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000));
    return json({ audio: btoa(s) });
  }
  return json({ error: "Penyedia ini belum punya fitur suara. Pilih Rekam suara sendiri, atau pakai Gemini/OpenAI." }, 400);
}

async function diag(req, env) {
  const [b, e] = await body(req, env); if (e) return e;
  const out = { versi: VER, ai: !!env.AI, geminiKeyServer: !!env.GEMINI_API_KEY, profilServer: !!env.BIO_PROFILE };
  return json(out);
}

// ===== Video sinematik (Gemini Omni, BERBAYAR per detik) =====
const VIDEO_DETIK = 6;
const GAPI = "https://generativelanguage.googleapis.com/v1beta/";
function pesanVideo(st, d) {
  if (st === 429) return "kuota habis atau penagihan Gemini belum aktif";
  if (st === 401 || st === 403) return "kunci API ditolak atau belum berbayar";
  return "error " + st + " " + String((d && d.error && d.error.message) || "").slice(0, 160);
}
async function video(req, env) {
  const [b, e] = await body(req, env); if (e) return e;
  const key = b.ai.key || env.GEMINI_API_KEY;
  if (b.ai.prov !== "gemini" || !key) return json({ error: "Pilih Google Gemini di Pengaturan AI dan isi kuncinya" }, 400);
  const prompt = String(b.prompt || "").trim().slice(0, 1500);
  if (!prompt) return json({ error: "Tulis dulu deskripsi adegannya" }, 400);
  const text = "Cinematic, photorealistic, natural light, smooth camera movement, one continuous shot, no on-screen text, no watermark. Scene: " + prompt;
  const input = b.images[0] ? [{ type: "image", data: b.images[0], mime_type: "image/jpeg" }, { type: "text", text }] : text;
  let st = 0, d = null;
  // model berikutnya hanya dicoba bila model tidak ditemukan, supaya tidak tertagih dua kali
  for (const model of [env.VIDEO_MODEL, "gemini-omni-1.2-flash", "gemini-omni-1.1-flash"].filter(Boolean)) {
    const r = await fetch(GAPI + "interactions", {
      method: "POST", headers: { "content-type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({ model, input, response_format: { type: "video", aspect_ratio: "9:16", resolution: "720p", duration: VIDEO_DETIK + "s", delivery: "uri" } })
    });
    st = r.status; d = await r.json().catch(() => null);
    if (st !== 404) break;
  }
  if (st !== 200) return json({ error: pesanVideo(st, d) }, 502);
  const v = ((d && d.steps) || []).filter(x => x.type === "model_output").flatMap(x => x.content || []).find(x => x.type === "video");
  if (v && v.data) return json({ video: v.data });
  const m = v && v.uri && /files\/([A-Za-z0-9_-]+)/.exec(v.uri);
  if (m) return json({ file: m[1] });
  return json({ error: "video tidak dihasilkan (bisa karena ditolak filter keamanan)" }, 502);
}
async function videoFile(req, env) {
  const [b, e] = await body(req, env); if (e) return e;
  const key = b.ai.key || env.GEMINI_API_KEY, id = String(b.file || "");
  if (!key || !/^[A-Za-z0-9_-]{1,100}$/.test(id)) return json({ error: "Permintaan tidak valid" }, 400);
  const h = { headers: { "x-goog-api-key": key } };
  const r = await fetch(GAPI + "files/" + id, h);
  const d = await r.json().catch(() => null);
  if (!r.ok) return json({ error: pesanVideo(r.status, d) }, 502);
  if (d.state === "FAILED") return json({ error: "Google gagal memproses video" }, 502);
  if (d.state !== "ACTIVE") return json({ pending: true });
  const f = await fetch(GAPI + "files/" + id + ":download?alt=media", h);
  if (!f.ok) return json({ error: "gagal mengunduh video (" + f.status + ")" }, 502);
  return new Response(f.body, { headers: { "content-type": "video/mp4", "cache-control": "no-store" } });
}

// ===== Akun: pemilik (OWNER_PASSWORD) dan pelanggan (D1) =====
const SESI_HARI = 30, JATAH_COBA = 5, JATAH_GAMBAR_COBA = 40, JATAH_GAMBAR_HARIAN = 60, ITERASI = 100000;
const enc = new TextEncoder();
const hex = u => Array.from(new Uint8Array(u), x => x.toString(16).padStart(2, "0")).join("");
async function hmac(secret, msg) {
  const k = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(await crypto.subtle.sign("HMAC", k, enc.encode(msg)));
}
async function sandiHash(sandi, garam) {
  const k = await crypto.subtle.importKey("raw", enc.encode(sandi), "PBKDF2", false, ["deriveBits"]);
  return hex(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: enc.encode(garam), iterations: ITERASI }, k, 256));
}
function sama(a, b) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
const tunda = () => new Promise(r => setTimeout(r, 1500));
const hariIni = () => new Date(Date.now() + 7 * 3600000).toISOString().slice(0, 10);
let tabelSiap = new WeakSet();
async function siapkanTabel(db) {
  if (tabelSiap.has(db)) return;
  await db.prepare("CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT NOT NULL UNIQUE, garam TEXT NOT NULL, sandi TEXT NOT NULL, pakai INTEGER NOT NULL DEFAULT 0, gambar INTEGER NOT NULL DEFAULT 0, gambar_tgl TEXT NOT NULL DEFAULT '', aktif_sampai INTEGER NOT NULL DEFAULT 0, dibuat INTEGER NOT NULL)").run();
  tabelSiap.add(db);
}
const NAMA_P = "__Host-nct", NAMA_U = "__Host-nctu";
const kuki = (nama, v, umur) => nama + "=" + v + "; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=" + umur;
const bacaKuki = (req, nama) => (new RegExp("(?:^|;\\s*)" + nama + "=([0-9a-f.]+)").exec(req.headers.get("cookie") || "") || [])[1];
function pindah(ke, cookies) {
  const h = new Headers({ location: ke });
  (cookies || []).forEach(c => h.append("set-cookie", c));
  return new Response(null, { status: 303, headers: h });
}
async function pemilik(req, env) {
  const m = /^(\d+)\.([0-9a-f]{64})$/.exec(bacaKuki(req, NAMA_P) || "");
  return !!m && Number(m[1]) > Date.now() && sama(m[2], await hmac(env.OWNER_PASSWORD, m[1]));
}
const tandaUser = (env, u, exp) => hmac(env.OWNER_PASSWORD, "user|" + u.id + "|" + exp + "|" + u.sandi);
async function pelanggan(req, env) {
  const m = /^(\d+)\.(\d+)\.([0-9a-f]{64})$/.exec(bacaKuki(req, NAMA_U) || "");
  if (!env.DB || !m || Number(m[2]) < Date.now()) return null;
  await siapkanTabel(env.DB);
  const u = await env.DB.prepare("SELECT * FROM users WHERE id=?").bind(Number(m[1])).first();
  return u && sama(m[3], await tandaUser(env, u, m[2])) ? u : null;
}

const aman = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function halaman(isi, status) {
  return new Response(`<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>NAFA Content Studio</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f3f5f4;color:#13211f;font:16px system-ui,sans-serif}main{width:min(320px,85vw);background:#fff;border:1px solid #d9dedc;border-radius:16px;padding:24px;margin:16px 0}input,button{box-sizing:border-box;width:100%;padding:14px;border-radius:10px;border:1px solid #d9dedc;font:inherit;margin-top:12px}button{background:#13695c;color:#fff;border:0;font-weight:600}p{margin:12px 0 0}.s{color:#b42318}a{color:#13695c}</style></head>
<body><main><b>NAFA Content Studio</b>${isi}</main></body></html>`,
    { status: status || 200, headers: { "content-type": "text/html;charset=utf-8", "cache-control": "no-store" } });
}
function halamanMasuk(env, pesan, status) {
  return halaman(`<form method="post" action="/login"><input name="email" type="email" placeholder="Email (pemilik: kosongkan)" autocomplete="username"><input type="password" name="password" placeholder="Kata sandi" autocomplete="current-password" required><button>Masuk</button></form>${pesan ? `<p class="s">${aman(pesan)}</p>` : ""}${env.DB && env.DAFTAR === "1" ? `<p>Belum punya akun? <a href="/daftar">Daftar, coba ${JATAH_COBA} kali gratis</a></p>` : ""}`, status);
}
function halamanDaftar(pesan, status) {
  return halaman(`<form method="post" action="/daftar"><input name="email" type="email" placeholder="Email" required maxlength="120"><input type="password" name="password" placeholder="Kata sandi (min. 8 karakter)" autocomplete="new-password" required minlength="8" maxlength="100"><button>Daftar</button></form>${pesan ? `<p class="s">${aman(pesan)}</p>` : ""}<p><a href="/">Sudah punya akun? Masuk</a></p>`, status);
}
async function isian(req) {
  try { const f = await req.formData(); return k => String(f.get(k) || ""); } catch (e) { return () => ""; }
}
async function sesiUser(env, u) {
  const exp = String(Date.now() + SESI_HARI * 86400000);
  return pindah("/", [kuki(NAMA_U, u.id + "." + exp + "." + await tandaUser(env, u, exp), SESI_HARI * 86400), kuki(NAMA_P, "", 0)]);
}
async function masuk(req, env) {
  const f = await isian(req), email = f("email").trim().toLowerCase(), p = f("password").slice(0, 100);
  if (!email) {
    if (!sama(await hmac(env.OWNER_PASSWORD, p), await hmac(env.OWNER_PASSWORD, env.OWNER_PASSWORD))) { await tunda(); return halamanMasuk(env, "Kata sandi salah", 401); }
    const exp = String(Date.now() + SESI_HARI * 86400000);
    return pindah("/", [kuki(NAMA_P, exp + "." + await hmac(env.OWNER_PASSWORD, exp), SESI_HARI * 86400), kuki(NAMA_U, "", 0)]);
  }
  if (!env.DB) return halamanMasuk(env, "Akun pelanggan belum aktif", 401);
  await siapkanTabel(env.DB);
  const u = await env.DB.prepare("SELECT * FROM users WHERE email=?").bind(email).first();
  const h = await sandiHash(p, u ? u.garam : "tidak-ada");
  if (!u || !sama(h, u.sandi)) { await tunda(); return halamanMasuk(env, "Email atau kata sandi salah", 401); }
  return sesiUser(env, u);
}
async function daftar(req, env) {
  if (!env.DB || env.DAFTAR !== "1") return halamanMasuk(env, "Pendaftaran belum dibuka", 403);
  if (req.method !== "POST") return halamanDaftar("");
  const f = await isian(req), email = f("email").trim().toLowerCase(), p = f("password");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120) return halamanDaftar("Email tidak valid", 400);
  if (p.length < 8 || p.length > 100) return halamanDaftar("Kata sandi 8 sampai 100 karakter", 400);
  await siapkanTabel(env.DB);
  const garam = hex(crypto.getRandomValues(new Uint8Array(16)));
  try {
    await env.DB.prepare("INSERT INTO users (email,garam,sandi,dibuat) VALUES (?,?,?,?)").bind(email, garam, await sandiHash(p, garam), Date.now()).run();
  } catch (e) { await tunda(); return halamanDaftar("Pendaftaran gagal. Mungkin email sudah terdaftar.", 400); }
  return sesiUser(env, await env.DB.prepare("SELECT * FROM users WHERE email=?").bind(email).first());
}

// Panel pemilik: aktifkan pelanggan setelah bayar
async function admin(req, env) {
  if (!env.DB) return halaman("<p>Database D1 belum dipasang.</p>");
  await siapkanTabel(env.DB);
  let pesan = "";
  if (req.method === "POST") {
    const f = await isian(req), email = f("email").trim().toLowerCase(), hari = Math.floor(Number(f("hari")));
    if (hari >= 1 && hari <= 400) {
      const now = Date.now();
      const r = await env.DB.prepare("UPDATE users SET aktif_sampai = MAX(aktif_sampai, ?) + ? WHERE email=?").bind(now, hari * 86400000, email).run();
      pesan = r.meta.changes ? email + " diaktifkan " + hari + " hari" : "Email tidak ditemukan";
    } else pesan = "Jumlah hari 1 sampai 400";
  }
  const { results } = await env.DB.prepare("SELECT email,pakai,aktif_sampai FROM users ORDER BY id DESC LIMIT 50").all();
  return halaman(`<form method="post" action="/admin"><input name="email" type="email" placeholder="Email pelanggan" required><input name="hari" type="number" value="30" min="1" max="400" required><button>Aktifkan</button></form><p>${aman(pesan)}</p>${results.map(u => `<p>${aman(u.email)}<br><small>coba ${u.pakai}/${JATAH_COBA} · ${u.aktif_sampai > Date.now() ? "aktif s.d. " + new Date(u.aktif_sampai).toISOString().slice(0, 10) : "belum aktif"}</small></p>`).join("")}<p><a href="/">Kembali</a></p>`);
}

// Jatah pelanggan: dipotong di server, dikembalikan bila gagal
async function untukPelanggan(req, env, path, u) {
  const bayar = env.PAYMENT_URL ? " Perpanjang di " + env.PAYMENT_URL : " Hubungi penjual untuk berlangganan.";
  const aktif = u.aktif_sampai > Date.now();
  if (path === "/api/saya") return json({ aktif, sisa: Math.max(0, JATAH_COBA - u.pakai), sampai: u.aktif_sampai, bayar: env.PAYMENT_URL || "" });
  if (path === "/api/diag") return json({ versi: VER });
  // pelanggan tidak boleh memakai kunci atau profil milik pemilik
  const envU = { ...env, GEMINI_API_KEY: undefined, BIO_PROFILE: undefined };
  let potong = null;
  if (path === "/api/generate") {
    const b = await req.clone().json().catch(() => ({}));
    if (b.mode !== "ideas" && !aktif) potong = await env.DB.prepare("UPDATE users SET pakai=pakai+1 WHERE id=? AND pakai<?").bind(u.id, JATAH_COBA).run();
    if ((potong && !potong.meta.changes) || (!aktif && u.pakai >= JATAH_COBA)) return json({ error: "Uji coba " + JATAH_COBA + " kali sudah habis." + bayar }, 402);
  }
  if (path === "/api/image") {
    const tgl = hariIni();
    const r = aktif
      ? await env.DB.prepare("UPDATE users SET gambar = CASE WHEN gambar_tgl=?1 THEN gambar+1 ELSE 1 END, gambar_tgl=?1 WHERE id=?2 AND (gambar_tgl<>?1 OR gambar<?3)").bind(tgl, u.id, JATAH_GAMBAR_HARIAN).run()
      : await env.DB.prepare("UPDATE users SET gambar=gambar+1 WHERE id=? AND gambar<?").bind(u.id, JATAH_GAMBAR_COBA).run();
    if (!r.meta.changes) return json({ error: "Jatah gambar habis." + (aktif ? " Coba lagi besok." : bayar) }, 402);
  }
  const res = await rute(req, envU, path);
  if (potong && !res.ok) await env.DB.prepare("UPDATE users SET pakai=pakai-1 WHERE id=?").bind(u.id).run();
  return res;
}
function rute(req, env, path) {
  const f = { "/api/generate": gen, "/api/image": img, "/api/tts": tts, "/api/models": models, "/api/diag": diag, "/api/video": video, "/api/video-file": videoFile }[path];
  return f ? f(req, env) : new Response("Not found", { status: 404 });
}

export default {
  async fetch(req, env) {
    const u = new URL(req.url), path = u.pathname;
    // Tanpa sandi di Cloudflare, semua ditutup (bukan dibuka).
    if (!env.OWNER_PASSWORD) return new Response("OWNER_PASSWORD belum diatur di Cloudflare (Settings > Variables and Secrets)", { status: 500 });
    if (path === "/login" && req.method === "POST") return masuk(req, env);
    if (path === "/daftar") return daftar(req, env);
    if (path === "/logout") return pindah("/", [kuki(NAMA_P, "", 0), kuki(NAMA_U, "", 0)]);
    const bos = await pemilik(req, env), user = bos ? null : await pelanggan(req, env);
    if (!bos && !user) {
      if (path.startsWith("/api/")) return json({ error: "Sesi habis, muat ulang halaman lalu login lagi" }, 401);
      return halamanMasuk(env, "");
    }
    if (path === "/admin") return bos ? admin(req, env) : new Response("Not found", { status: 404 });
    if (req.method === "POST" && path.startsWith("/api/")) {
      if (bos) return path === "/api/saya" ? json({ pemilik: true }) : rute(req, env, path);
      return untukPelanggan(req, env, path, user);
    }
    if (path === "/" || path === "/index.html")
      return new Response(HTML, { headers: { "content-type": "text/html;charset=utf-8", "cache-control": "no-store" } });
    return new Response("Not found", { status: 404 });
  }
};
