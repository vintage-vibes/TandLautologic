const burger = document.querySelector("#burger");



document.addEventListener("DOMContentLoaded", () => {

    const burger = document.querySelector("#burger");
    const navLinks = document.querySelector("#navLinks");

    
    if (!burger || !navLinks) return;

    function closeMenu() {
        burger.classList.remove("active");
        navLinks.classList.remove("active");

        burger.setAttribute("aria-expanded", "false");
        burger.setAttribute("aria-label", "Open navigation");
    }

    burger.addEventListener("click", () => {

        const isOpen = !navLinks.classList.contains("active");

        burger.classList.toggle("active", isOpen);
        navLinks.classList.toggle("active", isOpen);

        burger.setAttribute("aria-expanded", isOpen);
        burger.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", (e) => {
        if (!burger.contains(e.target) &&
            !navLinks.contains(e.target)) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeMenu();
    });

});







(function(){
  var track=document.querySelector('[data-track]'),
      stages=[].slice.call(document.querySelectorAll('[data-stage]')),
      dots=[].slice.call(document.querySelectorAll('.dots i')),
      arc=document.getElementById('arc'),needle=document.getElementById('needle'),
      rpm=document.getElementById('rpm'),hint=document.getElementById('hint'),
      root=document.documentElement,n=stages.length,ticking=false,
      still=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  function clamp(v){return Math.max(0,Math.min(1,v))}
  function update(){
    ticking=false;
    var r=track.getBoundingClientRect(),span=track.offsetHeight-window.innerHeight,
        p=clamp(-r.top/span);
    root.style.setProperty('--p',p.toFixed(4));
    arc.setAttribute('stroke-dashoffset',(100-p*100).toFixed(2));
    needle.setAttribute('transform','rotate('+(-90+p*180).toFixed(1)+' 100 110)');
    rpm.textContent=Math.round(p*8000/100)*100+' rpm';
    hint.style.opacity=p>.03?0:1;
    var pos=p*(n-1),active=Math.round(pos);
    stages.forEach(function(s,i){
      var d=Math.abs(pos-i),o=still?(i===active?1:0):clamp(1.6-d*2.6),
          y=(pos-i)*-40;
      s.style.opacity=o.toFixed(3);
      s.style.transform='translateY(calc(-50% + '+(still?0:y).toFixed(1)+'px))';
      s.classList.toggle('on',i===active);
      s.setAttribute('aria-hidden',i===active?'false':'true');
    });
    dots.forEach(function(d,i){d.classList.toggle('on',i===active)});
  }
  function req(){if(!ticking){ticking=true;requestAnimationFrame(update)}}
  addEventListener('scroll',req,{passive:true});addEventListener('resize',req);update();
})();



(function(){
  var track=document.querySelector('[data-track]'),
      stages=[].slice.call(document.querySelectorAll('[data-stage]')),
      dots=[].slice.call(document.querySelectorAll('.dots i')),
      arc=document.getElementById('arc'),needle=document.getElementById('needle'),
      rpm=document.getElementById('rpm'),hint=document.getElementById('hint'),
      root=document.documentElement,n=stages.length,ticking=false,
      still=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  function clamp(v){return Math.max(0,Math.min(1,v))}
  function update(){
    ticking=false;
    var r=track.getBoundingClientRect(),span=track.offsetHeight-window.innerHeight,
        p=clamp(-r.top/span);
    root.style.setProperty('--p',p.toFixed(4));
    arc.setAttribute('stroke-dashoffset',(100-p*100).toFixed(2));
    needle.setAttribute('transform','rotate('+(-90+p*180).toFixed(1)+' 100 110)');
    rpm.textContent=Math.round(p*8000/100)*100+' rpm';
    hint.style.opacity=p>.03?0:1;
    var pos=p*(n-1),active=Math.round(pos);
    stages.forEach(function(s,i){
      var d=Math.abs(pos-i),o=still?(i===active?1:0):clamp(1.6-d*2.6),
          y=(pos-i)*-40;
      s.style.opacity=o.toFixed(3);
      s.style.transform='translateY(calc(-50% + '+(still?0:y).toFixed(1)+'px))';
      s.classList.toggle('on',i===active);
      s.setAttribute('aria-hidden',i===active?'false':'true');
    });
    dots.forEach(function(d,i){d.classList.toggle('on',i===active)});
  }
  function req(){if(!ticking){ticking=true;requestAnimationFrame(update)}}
  addEventListener('scroll',req,{passive:true});addEventListener('resize',req);update();
})();

(function(){
  var sec=document.getElementById('services'),
      items=[].slice.call(sec.querySelectorAll('.svc-item')),
      ticks=[].slice.call(sec.querySelectorAll('.ticks i')),
      n=items.length,ticking=false,
      still=window.matchMedia('(prefers-reduced-motion:reduce)').matches,
      cur=document.createElement('span');
  cur.className='cur';
  items.forEach(function(it){
    var t=document.createElement('div'),d=document.createElement('p');
    t.className='st';d.className='sd';
    it._t=t;it._d=d;it._T=it.dataset.title;it._D=it.dataset.desc;
    it.appendChild(t);it.appendChild(d);
  });
  function c(v){return Math.max(0,Math.min(1,v))}
  function update(){
    ticking=false;
    var r=sec.getBoundingClientRect(),span=sec.offsetHeight-window.innerHeight,
        p=c(-r.top/span),idx=Math.min(n-1,Math.floor(p*n)),s=p*n-idx;
    if(p>=1){idx=n-1;s=1}
    var tT,tD;
    if(s<.75){tT=c(s/.25);tD=c((s-.25)/.3)}
    else{var u=(s-.75)/.25;tD=1-c(u/.5);tT=1-c((u-.5)/.5)}
    if(still){tT=1;tD=1}
    items.forEach(function(it,i){
      var on=i===idx;
      it.classList.toggle('on',on);
      if(!on)return;
      var a=Math.round(it._T.length*tT),b=Math.round(it._D.length*tD);
      it._t.textContent=it._T.slice(0,a);
      it._d.textContent=it._D.slice(0,b);
      (b>0?it._d:it._t).appendChild(cur);
    });
    ticks.forEach(function(k,i){k.style.setProperty('--f',i<idx?1:i===idx?c(p*n-idx):0)});
    sec.style.visibility='visible';
  }
  function req(){if(!ticking){ticking=true;requestAnimationFrame(update)}}
  addEventListener('scroll',req,{passive:true});addEventListener('resize',req);update();
})();



gsap.registerPlugin(ScrollTrigger);

const journey = document.querySelector(".about-journey");

if (journey) {

    const pin = journey.querySelector(".journey-pin");
    const chapters = gsap.utils.toArray(".journey-chapter");
    const backgrounds = gsap.utils.toArray(".journey-bg");

    const counter = document.querySelector("#journey-counter");
    const progress = document.querySelector("#journey-progress-bar");

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: journey,
            start: "top top",
            end: "+=300%",
            pin: pin,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true
        }
    });

    chapters.forEach((chapter, i) => {

        const content = chapter.querySelector(".journey-content");
        const number = chapter.querySelector(".journey-number");

        gsap.set(chapter, {
            autoAlpha: 0
        });

        gsap.set(content, {
            y: 70,
            autoAlpha: 0
        });

        gsap.set(number, {
            scale: .8,
            autoAlpha: 0
        });

        if (i === 0) {

            gsap.set(chapter, { autoAlpha: 1 });
            gsap.set(content, { y: 0, autoAlpha: 1 });
            gsap.set(number, { scale: 1, autoAlpha: 1 });

        } else {

            const previous = chapters[i - 1];
            const previousBg = backgrounds[i - 1];
            const currentBg = backgrounds[i];

            tl.to(previous.querySelector(".journey-content"), {
                y: -60,
                autoAlpha: 0,
                duration: .35
            });

            tl.to(previous.querySelector(".journey-number"), {
                scale: 1.15,
                autoAlpha: 0,
                duration: .3
            }, "<");

            tl.to(previous, {
                autoAlpha: 0,
                duration: .2
            }, "<");

            tl.to(previousBg, {
                autoAlpha: 0,
                scale: 1.08,
                duration: .5
            }, "<");

            tl.fromTo(currentBg,
                {
                    autoAlpha: 0,
                    scale: 1.15
                },
                {
                    autoAlpha: 1,
                    scale: 1,
                    duration: .6
                },
                "<"
            );

            tl.to(chapter, {
                autoAlpha: 1,
                duration: .2
            }, "<");

            tl.to(content, {
                y: 0,
                autoAlpha: 1,
                duration: .5
            }, "<");

            tl.to(number, {
                scale: 1,
                autoAlpha: 1,
                duration: .5
            }, "<");
        }

        // Background movement
        tl.to(backgrounds[i], {
            scale: 1.05,
            duration: 1
        }, ">");

        // Update chapter counter
        tl.call(() => {
            counter.textContent =
                `0${i + 1} / 0${chapters.length}`;
        });

    });

    // Scroll progress
    ScrollTrigger.create({
        trigger: journey,
        start: "top top",
        end: "bottom bottom",
        onUpdate: self => {
            progress.style.width =
                `${self.progress * 100}%`;
        }
    });

}




/* partners carousel */
(function(){
  var track=document.getElementById('pTrack'),prev=document.getElementById('pPrev'),next=document.getElementById('pNext');
  if(!track)return;
  function step(){var c=track.querySelector('.p-card');return c?c.getBoundingClientRect().width+parseFloat(getComputedStyle(track).columnGap||0):300}
  function state(){
    var max=track.scrollWidth-track.clientWidth;
    prev.disabled=track.scrollLeft<=2;
    next.disabled=track.scrollLeft>=max-2;
  }
  prev.addEventListener('click',function(){track.scrollBy({left:-step(),behavior:'smooth'})});
  next.addEventListener('click',function(){track.scrollBy({left:step(),behavior:'smooth'})});
  track.addEventListener('scroll',state,{passive:true});
  track.addEventListener('keydown',function(e){
    if(e.key==='ArrowRight'){e.preventDefault();next.click()}
    if(e.key==='ArrowLeft'){e.preventDefault();prev.click()}
  });
  addEventListener('resize',state);state();
})();

/* partners: mouse drag to scroll */
(function(){
  var track=document.getElementById('pTrack');
  if(!track)return;
  var down=false,moved=false,startX=0,startLeft=0;
  function step(){var c=track.querySelector('.p-card');return c?c.getBoundingClientRect().width+parseFloat(getComputedStyle(track).columnGap||0):300}
  track.addEventListener('pointerdown',function(e){
    if(e.pointerType!=='mouse'||e.button!==0)return; /* touch and pen already scroll natively */
    down=true;moved=false;startX=e.clientX;startLeft=track.scrollLeft;
  });
  addEventListener('pointermove',function(e){
    if(!down)return;
    var dx=e.clientX-startX;
    if(!moved&&Math.abs(dx)>4){moved=true;track.classList.add('drag')}
    if(moved)track.scrollLeft=startLeft-dx;
  });
  function end(){
    if(!down)return;
    down=false;
    if(!moved)return;
    track.classList.remove('drag');
    var s=step(),i=Math.round(track.scrollLeft/s);
    track.scrollTo({left:i*s,behavior:'smooth'}); /* settle on the nearest card */
  }
  addEventListener('pointerup',end);
  addEventListener('pointercancel',end);
  track.addEventListener('dragstart',function(e){e.preventDefault()});
})();



/* ===================================
   WHY CHOOSE US - FLOATING TEXT
=================================== */

gsap.registerPlugin(ScrollTrigger);

const whySection = document.querySelector(".why-section");

if (whySection) {

    const whyItems = gsap.utils.toArray(
        ".why-intro, .why-block"
    );

    whyItems.forEach((item, index) => {

        gsap.fromTo(item,
            {
                y: 90,
                autoAlpha: 0
            },
            {
                y: 0,
                autoAlpha: 1,
                ease: "none",
                scrollTrigger: {
                    trigger: item,
                    start: "top 90%",
                    end: "top 45%",
                    scrub: 1
                }
            }
        );

    });

    // Subtle image movement while scrolling
    gsap.to(".why-image img", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
            trigger: whySection,
            start: "top bottom",
            end: "bottom top",
            scrub: 1
        }
    });

}



/* =================================
   INTERACTIVE SERVICE DIRECTORY
================================= */

const serviceData = [

    {
        number: "01 / 05",
        category: "TRANSPORT & FLEET",
        title: "Heavy Duty Trucks",
        image: "images/truck-2.jpg",
        alt: "Heavy duty truck",
        description:
            "Keeping commercial vehicles on the road through servicing, mechanical repairs and fault diagnosis.",
        services: [
            "Fleet servicing and maintenance",
            "Brakes and suspension",
            "Gearboxes and clutches",
            "Electrical fault diagnosis",
            "Breakdown diagnosis"
        ]
    },

    {
        number: "02 / 05",
        category: "AGRICULTURE & PLANT",
        title: "Agricultural Machinery",
        image: "images/agri.jpeg",
        alt: "Agricultural tractor",
        description:
            "Supporting agricultural operations with machinery maintenance and repairs for equipment that works in demanding conditions.",
        services: [
            "Tractor servicing",
            "Engine maintenance",
            "Hydraulic repairs",
            "PTO repairs",
            "On-farm call-outs"
        ]
    },

    {
        number: "03 / 05",
        category: "POWER & EQUIPMENT",
        title: "Generators & Power",
        image: "images/small-machinery-2.jpg",
        alt: "Industrial generator",
        description:
            "Maintaining standby and prime power generators to help keep essential equipment and operations running.",
        services: [
            "Generator servicing",
            "Load testing",
            "Scheduled maintenance",
            "Alternator repairs",
            "Controller repairs"
        ]
    },

    {
        number: "04 / 05",
        category: "TWO-WHEEL MACHINES",
        title: "Motorcycle Repairs",
        image: "images/motorcycle.jpeg",
        alt: "Motorcycle workshop",
        description:
            "Routine maintenance and mechanical repairs for road, dual-sport and working motorcycles.",
        services: [
            "Full and minor services",
            "Brake maintenance",
            "Tyres and chains",
            "Electrical diagnostics",
            "Engine repairs"
        ]
    },

    {
        number: "05 / 05",
        category: "DIESEL SPECIALIST",
        title: "Diesel Engines",
        image: "images/diesel.jpg",
        alt: "Diesel engine",
        description:
            "Diesel engine maintenance and repairs, from fuel injection systems to turbochargers and complete overhauls.",
        services: [
            "Injector and pump testing",
            "Turbocharger repairs",
            "Cooling system repairs",
            "Engine diagnostics",
            "Engine overhauls"
        ]
    }

];


const serviceRows = document.querySelectorAll(".service-row");

const detailNumber = document.querySelector("#detail-number");
const detailCategory = document.querySelector("#detail-category");
const detailTitle = document.querySelector("#detail-title");
const detailDescription = document.querySelector("#detail-description");
const detailImage = document.querySelector("#detail-image");
const detailList = document.querySelector("#detail-list");
const serviceProgress = document.querySelector("#service-progress");


function showService(index) {

    const service = serviceData[index];

    if (!service) return;

    // Update active directory row
    serviceRows.forEach((row, i) => {
        row.classList.toggle("active", i === index);
    });

    // Fade out current information
    gsap.to(".detail-content, .detail-image", {
        opacity: 0,
        y: 15,
        duration: .2,
        onComplete: () => {

            // Update information
            detailNumber.textContent = service.number;
            detailCategory.textContent = service.category;
            detailTitle.textContent = service.title;
            detailDescription.textContent = service.description;

            detailImage.src = service.image;
            detailImage.alt = service.alt;

            // Rebuild service list
            detailList.innerHTML = "";

            service.services.forEach(item => {
                const li = document.createElement("li");
                li.textContent = item;
                detailList.appendChild(li);
            });

            // Reveal updated information
            gsap.to(".detail-content, .detail-image", {
                opacity: 1,
                y: 0,
                duration: .45,
                stagger: .08,
                ease: "power2.out"
            });

        }
    });

    // Update progress
    serviceProgress.style.width =
        `${((index + 1) / serviceData.length) * 100}%`;

}


// Click events
serviceRows.forEach((row, index) => {

    row.addEventListener("click", () => {
        showService(index);
    });

});


// Initial service
if (serviceRows.length) {
    showService(0);
}


// Automatic footer year

const footerYear = document.querySelector("#footer-year");

if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
}



