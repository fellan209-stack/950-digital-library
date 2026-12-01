const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const DB_KEY = "950_library_v1";
let lang = "ar", role = "admin", activePage = "home";
let db = JSON.parse(localStorage.getItem(DB_KEY) || "null") || {parts:[
 {id:"demo-1",name:"Drive Shaft",category:"Shaft",material:"Alloy Steel",method:"Manual Measurement",dimensions:"250 × 25 mm",description:"نموذج تجريبي لعمود نقل الحركة. استبدل هذه البيانات ببيانات قطعة موثقة.",status:"approved",fileName:"",data:null,created:new Date().toISOString()},
 {id:"demo-2",name:"Deep Groove Ball Bearing",category:"Bearing",material:"Bearing Steel",method:"3D Scanning",dimensions:"6204 · 20 × 47 × 14 mm",description:"نموذج تجريبي لمحمل كروي ذو مجرى عميق.",status:"approved",fileName:"",data:null,created:new Date().toISOString()},
 {id:"demo-3",name:"Spur Gear",category:"Gear",material:"Steel",method:"Original CAD",dimensions:"Module 2 · 30 teeth",description:"نموذج توضيحي لترس مستقيم.",status:"approved",fileName:"",data:null,created:new Date().toISOString()}
]};
function save(){localStorage.setItem(DB_KEY,JSON.stringify(db));render();}
const dict={
 ar:{home:"الرئيسية",library:"مكتبة القطع",upload:"رفع قطعة",review:"مراجعة الملفات",about:"عن المكتبة",heroTitle:"المكتبة الرقمية للقطع الميكانيكية",heroText:"منصة لحفظ النماذج الرقمية للقطع الميكانيكية ومشاركتها وإعادة استخدامها.",browse:"استعراض المكتبة",publishedParts:"قطع منشورة",pendingFiles:"بانتظار المراجعة",categories:"تصنيفات",recent:"أحدث القطع",recentHint:"نماذج متاحة داخل المكتبة",viewAll:"عرض الكل ←",prototypeTitle:"تنبيه النسخة التجريبية",prototypeText:"البيانات والملفات محفوظة على هذا الجهاز فقط. النشر المشترك والحسابات الفعلية يتطلبان إعداد خادم مركزي.",libraryHint:"ابحث عن نموذج ميكانيكي أو تصفح التصنيفات",addPart:"＋ إضافة قطعة",searchPlaceholder:"ابحث باسم القطعة أو الوصف...",emptyLibrary:"لا توجد قطع مطابقة لبحثك.",uploadTitle:"إضافة قطعة ميكانيكية",uploadHint:"أدخل بيانات القطعة وارفع ملف النموذج الرقمي",partName:"اسم القطعة *",category:"التصنيف *",material:"المادة",method:"طريقة الحصول على النموذج",dimensions:"الأبعاد",partFile:"ملف القطعة (STL أو STEP) *",description:"الوصف وملاحظات القياس",fileHint:"النسخة الحالية تحفظ الملفات محلياً داخل المتصفح. تجنب الملفات الكبيرة جداً.",submitReview:"إرسال للمراجعة",reviewTitle:"مراجعة الملفات",reviewHint:"اعتماد القطع قبل ظهورها في المكتبة العامة",demoRole:"الدور التجريبي",roleHint:"تبديل الدور هنا للعرض التجريبي فقط، وليس نظام صلاحيات آمن.",aboutText:"مكتبة رقمية مقترحة لحفظ وإدارة النماذج ثلاثية الأبعاد للقطع الميكانيكية، بهدف دعم التعليم والبحث وإعادة تصنيع قطع الغيار.",about1:"حفظ النماذج الرقمية وبياناتها الفنية",about2:"مراجعة الملفات قبل اعتمادها",about3:"إتاحة البحث والتنزيل وإعادة الاستخدام"},
 en:{home:"Home",library:"Parts Library",upload:"Upload Part",review:"Review Queue",about:"About",heroTitle:"Digital Mechanical Parts Library",heroText:"A platform to preserve, share and reuse digital models of mechanical parts.",browse:"Browse Library",publishedParts:"Published Parts",pendingFiles:"Pending Review",categories:"Categories",recent:"Recently Added",recentHint:"Models available in the library",viewAll:"View all →",prototypeTitle:"Prototype notice",prototypeText:"Data and files are stored on this device only. Shared publishing and real accounts require a central backend.",libraryHint:"Search for a mechanical model or browse categories",addPart:"＋ Add Part",searchPlaceholder:"Search by part name or description...",emptyLibrary:"No matching parts found.",uploadTitle:"Add Mechanical Part",uploadHint:"Enter part details and upload its digital model",partName:"Part Name *",category:"Category *",material:"Material",method:"Model Acquisition Method",dimensions:"Dimensions",partFile:"Part File (STL or STEP) *",description:"Description and Measurement Notes",fileHint:"This version stores files locally in your browser. Avoid very large files.",submitReview:"Submit for Review",reviewTitle:"File Review",reviewHint:"Approve parts before publishing them to the public library",demoRole:"Demo Role",roleHint:"Role switching is for demonstration only, not a secure permission system.",aboutText:"A proposed digital library for storing and managing 3D models of mechanical parts to support education, research and spare-parts remanufacturing.",about1:"Store digital models and technical metadata",about2:"Review files before approval",about3:"Enable search, download and reuse"}
};
function t(k){return (dict[lang]||dict.ar)[k]||k}
function applyLang(){document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";$("#langBtn").textContent=lang==="ar"?"EN":"عربي";$$("[data-i18n]").forEach(el=>el.textContent=t(el.dataset.i18n));$$("[data-placeholder]").forEach(el=>el.placeholder=t(el.dataset.placeholder));$("#brandSub").textContent=lang==="ar"?"المكتبة الرقمية للقطع الميكانيكية":"Digital Mechanical Parts Library";render();}
function toast(msg){let el=$("#toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2400)}
function esc(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function card(p){return `<article class="part-card" data-id="${p.id}"><div class="part-preview">⚙</div><div class="part-body"><h3>${esc(p.name)}</h3><p>${esc(p.description||"")}</p><span class="tag">${esc(p.category)}</span><span class="tag">${p.status==="approved"?(lang==="ar"?"منشور":"Published"):(lang==="ar"?"قيد المراجعة":"Pending")}</span></div></article>`}
function render(){
 const approved=db.parts.filter(p=>p.status==="approved"), pending=db.parts.filter(p=>p.status==="pending");
 $("#statParts").textContent=approved.length;$("#statPending").textContent=pending.length;$("#pendingBadge").textContent=pending.length;
 $("#recentGrid").innerHTML=approved.slice().reverse().slice(0,3).map(card).join("")||`<div class="empty">${t("emptyLibrary")}</div>`;
 const q=($("#searchInput")?.value||"").toLowerCase(),cat=$("#categoryFilter")?.value||"";
 const filtered=approved.filter(p=>(p.name+" "+p.description+" "+p.material).toLowerCase().includes(q)&&(!cat||p.category===cat));
 $("#libraryGrid").innerHTML=filtered.map(card).join("");$("#emptyLibrary").classList.toggle("hidden",filtered.length>0);
 $("#reviewList").innerHTML=pending.length?pending.map(p=>`<div class="review-item"><div><h3>${esc(p.name)}</h3><p>${esc(p.category)} · ${esc(p.material||"")} · ${esc(p.fileName||"")}</p><p>${esc(p.description||"")}</p></div><div class="actions">${role!=="user"?`<button class="approve" data-approve="${p.id}">${lang==="ar"?"اعتماد":"Approve"}</button><button class="reject" data-reject="${p.id}">${lang==="ar"?"رفض":"Reject"}</button>`:`<span class="tag">${lang==="ar"?"بانتظار المشرف":"Awaiting review"}</span>`}</div></div>`).join(""):`<div class="empty">${lang==="ar"?"لا توجد ملفات بانتظار المراجعة.":"No files awaiting review."}</div>`;
}
function go(page){activePage=page;$$(".page").forEach(p=>p.classList.toggle("active",p.id===page));$$(".nav").forEach(n=>n.classList.toggle("active",n.dataset.page===page));$("#sidebar").classList.remove("open");window.scrollTo(0,0)}
$$(".nav").forEach(b=>b.addEventListener("click",()=>go(b.dataset.page)));
$$("[data-go]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.go)));
$("#menuBtn").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
$("#langBtn").addEventListener("click",()=>{lang=lang==="ar"?"en":"ar";applyLang()});
$("#searchInput").addEventListener("input",render);$("#categoryFilter").addEventListener("change",render);
$("#roleSelect").addEventListener("change",e=>{role=e.target.value;render()});
$("#uploadForm").addEventListener("submit",async e=>{
 e.preventDefault();let f=e.currentTarget,fd=new FormData(f),file=fd.get("file");
 if(file.size>15*1024*1024){toast(lang==="ar"?"حجم الملف أكبر من 15 MB":"File exceeds 15 MB");return}
 const ext=file.name.split(".").pop().toLowerCase();if(!["stl","step","stp","3mf"].includes(ext)){toast("Unsupported file type");return}
 let data=null;
 // Keep a local copy for small files. STEP/3MF can be downloaded but are not previewed.
 if(file.size<8*1024*1024)data=await file.arrayBuffer().then(b=>Array.from(new Uint8Array(b)));
 db.parts.push({id:"p-"+Date.now(),name:fd.get("name"),category:fd.get("category"),material:fd.get("material"),method:fd.get("method"),dimensions:fd.get("dimensions"),description:fd.get("description"),status:"pending",fileName:file.name,data,created:new Date().toISOString()});
 save();f.reset();go("review");toast(lang==="ar"?"تم إرسال القطعة للمراجعة":"Part submitted for review");
});
document.addEventListener("click",e=>{
 const c=e.target.closest(".part-card");if(c){showDetail(c.dataset.id);return}
 const a=e.target.closest("[data-approve]");if(a){let p=db.parts.find(x=>x.id===a.dataset.approve);if(p){p.status="approved";save();toast(lang==="ar"?"تم اعتماد القطعة":"Part approved")}return}
 const r=e.target.closest("[data-reject]");if(r){db.parts=db.parts.filter(x=>x.id!==r.dataset.reject);save();toast(lang==="ar"?"تم رفض الملف":"File rejected")}
});
function showDetail(id){
 const p=db.parts.find(x=>x.id===id);if(!p)return;
 const fileBtn=p.data?`<button class="primary" id="downloadPart">${lang==="ar"?"تنزيل الملف":"Download file"}</button>`:`<span class="tag">${lang==="ar"?"لا يوجد ملف مرفق في البيانات التجريبية":"No attached model in demo data"}</span>`;
 $("#detailContent").innerHTML=`<h2>${esc(p.name)}</h2><span class="tag">${esc(p.category)}</span><div class="viewer" id="viewer"><div style="height:100%;display:grid;place-items:center;color:#67849a;font-size:54px">⚙</div></div><div class="detail-meta"><div class="meta"><small>${t("material")}</small>${esc(p.material||"—")}</div><div class="meta"><small>${t("method")}</small>${esc(p.method||"—")}</div><div class="meta"><small>${t("dimensions")}</small>${esc(p.dimensions||"—")}</div><div class="meta"><small>${lang==="ar"?"حالة الملف":"Status"}</small>${p.status==="approved"?(lang==="ar"?"منشور":"Published"):(lang==="ar"?"قيد المراجعة":"Pending")}</div></div><p>${esc(p.description||"")}</p>${fileBtn}`;
 $("#detailModal").classList.remove("hidden");
 if(p.data && p.fileName.toLowerCase().endsWith(".stl"))try{renderSTL(p)}catch(err){console.warn(err)}
 $("#downloadPart")?.addEventListener("click",()=>{const blob=new Blob([new Uint8Array(p.data)]);const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=p.fileName;a.click();URL.revokeObjectURL(url)});
}
function renderSTL(p){
 if(!window.THREE||!THREE.STLLoader)return;
 const el=$("#viewer"),w=el.clientWidth,h=el.clientHeight;el.innerHTML="";
 const scene=new THREE.Scene();scene.background=new THREE.Color(0xedf3f7);
 const camera=new THREE.PerspectiveCamera(45,w/h,.1,1000);camera.position.set(2,2,3);
 const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setSize(w,h);el.appendChild(renderer.domElement);
 scene.add(new THREE.HemisphereLight(0xffffff,0x667788,2));
 const light=new THREE.DirectionalLight(0xffffff,2);light.position.set(3,4,5);scene.add(light);
 const loader=new THREE.STLLoader();const buffer=new Uint8Array(p.data).buffer;
 const geometry=loader.parse(buffer);geometry.computeVertexNormals();geometry.center();
 const mat=new THREE.MeshStandardMaterial({color:0x39799f,metalness:.35,roughness:.42});
 const mesh=new THREE.Mesh(geometry,mat);scene.add(mesh);
 const box=new THREE.Box3().setFromObject(mesh),size=box.getSize(new THREE.Vector3()),max=Math.max(size.x,size.y,size.z)||1;mesh.scale.setScalar(2/max);camera.position.set(3,2.4,3);camera.lookAt(0,0,0);
 let down=false,px=0,py=0;renderer.domElement.addEventListener("pointerdown",e=>{down=true;px=e.clientX;py=e.clientY});window.addEventListener("pointerup",()=>down=false);renderer.domElement.addEventListener("pointermove",e=>{if(down){mesh.rotation.y+=(e.clientX-px)*.01;mesh.rotation.x+=(e.clientY-py)*.01;px=e.clientX;py=e.clientY}});renderer.domElement.addEventListener("wheel",e=>{camera.position.multiplyScalar(e.deltaY>0?1.08:.92);camera.lookAt(0,0,0)});
 function animate(){requestAnimationFrame(animate);renderer.render(scene,camera)}animate();
}
$("#closeModal").addEventListener("click",()=>$("#detailModal").classList.add("hidden"));
$("#detailModal").addEventListener("click",e=>{if(e.target.id==="detailModal")$("#detailModal").classList.add("hidden")});
applyLang();render();
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
