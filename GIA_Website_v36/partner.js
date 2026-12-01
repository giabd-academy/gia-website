/* GIA — Partner with GIA enquiry form → Firestore web_leads (imported into office Leads) */
(function(){
  var CFG={apiKey:"AIzaSyAQRyQkxjAWEwgh5nn11Bmo72ke9-bYciQ",authDomain:"gia-erp.firebaseapp.com",projectId:"gia-erp",storageBucket:"gia-erp.firebasestorage.app",messagingSenderId:"951435359568",appId:"1:951435359568:web:347edd9a6364611e83e855"};
  var DB=null; try{ if(typeof firebase!=="undefined"){ if(!firebase.apps||!firebase.apps.length) firebase.initializeApp(CFG); DB=firebase.firestore(); } }catch(e){}
  var f=document.getElementById("pform"); if(!f) return;
  function v(n){ var el=f.querySelector('[name="'+n+'"]'); return el?(el.value||"").trim():""; }
  function radio(n){ var el=f.querySelector('[name="'+n+'"]:checked'); return el?el.value:""; }
  function checks(n){ return Array.prototype.map.call(f.querySelectorAll('[name="'+n+'"]:checked'),function(x){return x.value;}); }
  function msg(t){ document.getElementById("pmsg").textContent=t||""; }
  function mark(n,bad){ var el=f.querySelector('[name="'+n+'"]'); if(el){ var w=el.closest(".fld"); if(w) w.classList.toggle("err",bad); } }
  document.getElementById("psend").addEventListener("click",async function(){
    var btn=this; msg("");
    var org=v("org"), name=v("name"), email=v("email"), type=radio("orgType");
    var bad=false; [["org",!org],["name",!name],["email",!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)]].forEach(function(p){ mark(p[0],p[1]); if(p[1]) bad=true; });
    if(!type){ bad=true; }
    if(bad){ msg(L("Please choose the organization type and fill in the organization, contact person and a valid email.","組織の種類を選び、組織名・ご担当者名・有効なメールアドレスをご入力ください。","প্রতিষ্ঠানের ধরন বাছাই করুন এবং প্রতিষ্ঠানের নাম, যোগাযোগকারীর নাম ও সঠিক ইমেইল দিন।")); return; }
    if(!document.getElementById("pconsent").checked){ msg(L("Please tick the consent box to send.","送信するには同意欄にチェックしてください。","পাঠাতে সম্মতির ঘরে টিক দিন।")); return; }
    var interest=checks("interest");
    var extra={organization:org, orgType:type, country:v("country"), city:v("city"), position:v("position"), website:v("website"), interest:interest.join(", "), sector:v("sector"), volume:v("volume"), lang:(window.giaLang?giaLang():"en")};
    var summary=["Partnership enquiry",type,org,v("country"),interest.join(", "),v("sector"),v("volume")?("Volume: "+v("volume")):""].filter(Boolean).join(" · ");
    var d={ ref:"GIA-PTN-"+String(Date.now()).slice(-6), type:"Partnership", name:name+" ("+org+")", phone:v("phone"), email:email,
      course:"Partnership · "+type, service:type, message:summary+(v("message")?"\n"+v("message"):""), extra:extra,
      source:"Website", status:"New", imported:false, createdAt:new Date().toISOString() };
    btn.disabled=true;
    try{
      if(!DB) throw new Error("offline");
      await DB.collection("web_leads").add(d);
      if(window.giaTrack) giaTrack("generate_lead",{type:"Partnership"});
      document.getElementById("pref").textContent=d.ref;
      document.getElementById("pbody").style.display="none"; document.getElementById("pdone").classList.add("show");
      f.scrollIntoView({behavior:"smooth",block:"start"});
    }catch(e){
      btn.disabled=false;
      msg(L("Could not send online right now. Please email giabd.official@gmail.com or WhatsApp +880 1830-150171.","現在オンライン送信ができません。giabd.official@gmail.com または WhatsApp（+880 1830-150171）までご連絡ください。","এখন অনলাইনে পাঠানো যাচ্ছে না। giabd.official@gmail.com-এ ইমেইল করুন অথবা WhatsApp করুন +880 1830-150171।"));
    }
  });
})();
