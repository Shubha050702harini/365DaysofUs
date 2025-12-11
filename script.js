// Memories array with your original titles
const memories = [
  {id:'m1', title:'When we clicked our first picture', img:'assets/asset1.jpg'},
  {id:'m2', title:'When the picture sings mogathirai...', img:'assets/asset2.jpg'},
  {id:'m3', title:'First meetup after long distance', img:'assets/asset3.jpg'},
  {id:'m4', title:'When the wait of 22 years came to an end', img:'assets/asset4.jpg'},
  {id:'m5', title:'When we realised we were in love', img:'assets/asset5.jpg'},
  {id:'m6', title:'BGM rolls ~ Mugam paarka varugiren...', img:'assets/asset6.jpg'},
  {id:'m7', title:'When I verbalized all our favourite moments into words', img:'assets/asset7.jpg'},
  {id:'m8', title:'Our first date and me aala mulungra maari looking at you', img:'assets/asset8.jpg'},
  {id:'m9', title:'Ahh, my instant turn on!', img:'assets/asset9.jpg'},
  {id:'m10', title:'Naan vandhen en dhanush kaaga', img:'assets/asset10.jpg'},
  {id:'m11', title:'Hey siri, Play peelings', img:'assets/asset11.jpg'},
  {id:'m12', title:'When you met my people and made it ours', img:'assets/asset12.jpg'},
  {id:'m13', title:'The place where it all began', img:'assets/asset13.jpg'},
  {id:'m14', title:'Its all these little things that made me fall head over heals everytime', img:'assets/asset14.jpg'},
  {id:'m15', title:'I love it when you express', img:'assets/asset15.jpg'},
  {id:'m16', title:' When you made me believe in manifestations', img:'assets/asset16.jpg'},
  {id:'m17', title:'When you rest on what made you restless', img:'assets/asset17.jpg'},
  {id:'m18', title:'Those little things that remind me of my right choice', img:'assets/asset18.jpg'},
  {id:'m19', title:'When you broke the shell and embraced expressing', img:'assets/asset19.jpg'},
  {id:'m20', title:'Notes like this never fail to leave me teared up', img:'assets/asset20.jpg'},
  {id:'m21', title:'When we checked one of my bucketlist', img:'assets/asset21.jpg'},
  {id:'m22', title:'The first time I saw you overwhelmed due to distance', img:'assets/asset22.jpg'},
  {id:'m23', title:'When our instant plans turned out as moments', img:'assets/asset23.jpg'},
  {id:'m24', title:'When we saw the husband and wife in us', img:'assets/asset24.jpg'},
  {id:'m25', title:'When visiting temples became OUR THING', img:'assets/asset25.jpg'},
  {id:'m26', title:'Us after every pop ! pop !', img:'assets/asset26.jpg'},
  {id:'m27', title:'When I realized kanparthu kadhaika mudiyamal naanum thavikinra feeling is truer', img:'assets/asset27.jpg'},
  {id:'m28', title:'Firsts are always special', img:'assets/asset28.jpg'},
  {id:'m29', title:'When we stepped into the year as US and now look at us', img:'assets/asset29.jpg'},
  {id:'m30', title:'Shubha Shubhaharinidhanush ah thanna nenacha ava Shubhaharinidhanushahve maarina', img:'assets/asset30.jpg'},
  {id:'m31', title:'First parlour date', img:'assets/asset31.jpg'},
  {id:'m32', title:'I was never that anxious and desperate to impress someone', img:'assets/asset32.jpg'},
  {id:'m33', title:'When yours became mine, OURS !', img:'assets/asset33.jpg'},
  {id:'m34', title:'Oru veetil naam irundhu ondraanga nam virundhu, Un pasiyum en pasiyum......', img:'assets/asset34.jpg'},
  {id:'m35', title:'Most favorite', img:'assets/asset35.jpg'},
  {id:'m36', title:'When you caressed the woman, The child in me', img:'assets/asset36.jpg'},
  {id:'m37', title:'My last 7 minutes could just be this', img:'assets/asset37.jpg'},
  {id:'m38', title:'Us everytime when its time to depart', img:'assets/asset38.jpg'},
  {id:'m39', title:'Our favourite', img:'assets/asset39.jpg'},
  {id:'m40', title:'The first time I cooked as you tasted me', img:'assets/asset40.jpg'},
  {id:'m41', title:'Frame ah paarunga ji', img:'assets/asset41.jpg'},
  {id:'m42', title:'When kisses became our love language', img:'assets/asset42.jpg'},
  {id:'m43', title:'Its just the beginning of forever', img:'assets/asset43.jpg'},
  {id:'m44', title:"To more chapters", img:'assets/asset44.jpg'}
];

// Elements
const enterBtn = document.getElementById('enterBtn');
const playMusicBtn = document.getElementById('playMusicBtn');
const landing = document.getElementById('landing');
const journeyPage = document.getElementById('journeyPage');
const bgm = document.getElementById('bgm');
const journeyPath = document.getElementById('journeyPath');

enterBtn.addEventListener('click', () => {
  landing.style.display = 'none';
  journeyPage.style.display = 'block';
  renderJourney();
  createFloatingHearts(15);
  createFloatingAnniversary(10);  // 6 floating messages

});

playMusicBtn.addEventListener('click', () => {
  bgm.play().catch(()=>{console.log("Music blocked by browser.");});
});

function renderJourney() {
  // Start text
  const startText = document.createElement('div');
  startText.className='start-text';
  startText.innerText='Dec 13 2024 ❤️';
  journeyPage.appendChild(startText);

  // Grid container
  const grid = document.createElement('div');
  grid.className='polaroid-grid';
  journeyPage.appendChild(grid);

  // Add polaroids
  memories.forEach((mem,index)=>{
    const p = document.createElement('div');
    p.className='polaroid';
    p.innerHTML = (mem.id==='m44') ?
      `<div class="infinity-container"><span class="infinity">∞</span><p class="caption">${mem.title}</p></div>` :
      `<img src="${mem.img}"><p class="caption">${mem.title}</p>`;
    p.addEventListener('click', ()=>{
      p.classList.toggle('flipped');
      p.scrollIntoView({behavior:'smooth', block:'center'});
    });
    grid.appendChild(p);
    setTimeout(()=>p.style.opacity=1, index*150);
  });

  // Draw connecting dotted lines
  drawDottedLines(grid);
}

// Draw dotted lines connecting polaroids in order
function drawDottedLines(grid){
  const polaroids = Array.from(grid.children);
  const svgNS = "http://www.w3.org/2000/svg";

  polaroids.forEach((p, i)=>{
    if(i<polaroids.length-1){
      const rect1 = p.getBoundingClientRect();
      const rect2 = polaroids[i+1].getBoundingClientRect();
      const x1 = rect1.left + rect1.width/2 + window.scrollX;
      const y1 = rect1.top + rect1.height/2 + window.scrollY;
      const x2 = rect2.left + rect2.width/2 + window.scrollX;
      const y2 = rect2.top + rect2.height/2 + window.scrollY;

      const line = document.createElementNS(svgNS,'line');
      line.setAttribute('x1',x1);
      line.setAttribute('y1',y1);
      line.setAttribute('x2',x2);
      line.setAttribute('y2',y2);
      line.setAttribute('stroke','#d95d6b');
      line.setAttribute('stroke-width','2');
      line.setAttribute('stroke-dasharray','6 6');
      journeyPath.appendChild(line);
    }
  });
}

// Floating hearts
function createFloatingHearts(count){
  for(let i=0;i<count;i++){
    const heart = document.createElement('div');
    heart.className='heart-symbol';
    heart.innerText='❤️';
    heart.style.left=`${Math.random()*90}%`;
    heart.style.top=`${Math.random()*80 + 20}%`;
    heart.style.fontSize=`${12 + Math.random()*24}px`;
    heart.style.animationDuration=`${4 + Math.random()*5}s`;
    journeyPage.appendChild(heart);
  }
}
function createFloatingAnniversary(count){
  for(let i=0;i<count;i++){
    const txt = document.createElement('div');
    txt.className = 'floating-text';
    txt.innerText = 'Happy Anniversary ❤️';

    txt.style.left = `${Math.random()*80 + 10}%`;
    txt.style.top = `${Math.random()*80 + 40}%`;
    txt.style.fontSize = `${20 + Math.random()*20}px`;
    txt.style.animationDuration = `${6 + Math.random()*4}s`;

    journeyPage.appendChild(txt);
  }
}
