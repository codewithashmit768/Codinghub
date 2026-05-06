
var data = {
  html: {
    title: "HTML", icon: "🌐", desc: "5 videos · Beginner",
    videos: [
      { title: "Apna college", dur: "", src: "https://www.youtube.com/embed/HcOc7P5BMi4?si=JK7yjnatQJRfjEkD" },
      { title: "Programming with mosh", dur: "", src: "https://www.youtube.com/embed/qz0aGYrrlhU" },
      { title: "Code with harry", dur: "", src: "https://www.youtube.com/embed/k2DSi1zGEc8?si=GvWNpm3TmF8aOppv&amp;start=7373" },
      { title: "freeCodeCamp.org", dur: "", src: "https://www.youtube.com/embed/kUMe1FH4CHE?si=1iz6xG4svev3L4IS&amp;start=7373" },
      { title: "Complete Coding by Prashant Sir", dur: "", src: "https://www.youtube.com/embed/rklidcZ-aLU?si=wwNIbSOzuA7Pnf62&amp;start=7373" },
    ]
  },
  css: {
    title: "CSS", icon: "🎨", desc: "5 videos · Beginner",
    videos: [
      { title: "Apna college", dur: "", src: "https://www.youtube.com/embed/ESnrn1kAD4E?si=jSs0x03qyL0aJ6zb&amp;start=7373" },
      { title: "Code with harry", dur: "", src: "https://www.youtube.com/embed/Edsxf_NBFrw?si=TveqVap1qqHXLawr&amp;start=7373" },
      { title: "Bro code", dur: "", src: "https://www.youtube.com/embed/wRNinF7YQqQ?si=i0pOZy01uMGPR7a3&amp;start=7373" },
      { title: "freeCodeCamp.org", dur: "", src: "https://www.youtube.com/embed/OXGznpKZ_sA?si=SYvQLnPaOiCrUq5U&amp;start=7373" },
      { title: "Complete Coding by Prashant Sir", dur: "", src: "https://www.youtube.com/embed/OpWjt_wbV4E?si=Z8uJsclRmpju3zIt&amp;start=7373" },
    ]
  },
  javascript: {
    title: "JavaScript", icon: "⚡", desc: "5 videos · Intermediate",
    videos: [
      { title: "Programming with mosh", dur: "", src: "https://www.youtube.com/embed/W6NZfCO5SIk" },
      { title: "freeCodeCamp.org", dur: "", src: "https://www.youtube.com/embed/PkZNo7MFNFg?si=A6gUh87IZUd7EG5q" },
      { title: "Code with harry", dur: "", src: "https://www.youtube.com/embed/hKB-YGF14SY?si=uCwl4kdioetSqBs8" },
      { title: "Complete Coding by Prashant Sir", dur: "", src: "https://www.youtube.com/embed/cpoXLj24BDY?si=qtLwcPUlMDWV0JJW" },
      { title: "Apna College", dur: "", src: "https://www.youtube.com/embed/VlPiVmYuoqw?si=Vjjbxd49U4wx8r_X" },
    ]
  },

  c: {
    title: "C", icon: "⚙️", desc: "5 videos · Intermediate",
    videos: [
      { title: "freeCodeCamp.org", dur: "", src: "https://www.youtube.com/embed/KJgsSFOSQv0" },
      { title: "Apna College", dur: "", src: "https://www.youtube.com/embed/irqbmMNs2Bo?si=rBpq36WgpEEFHT93" },
      { title: "Code with harry", dur: "", src: "https://www.youtube.com/embed/aZb0iu4uGwA?si=4rGnyKU_8jr68dSx" },
      { title: "Bro code", dur: "", src: "https://www.youtube.com/embed/-TkoO8Z07hI?si=YR07vsnadzmNVxyu" },
      { title: "Complete Coding by Prashant Sir", dur: "", src: "https://www.youtube.com/embed/p0QUmC2WJwM?si=avZIKcS8WLIcxj2T" },
    ]
  },
  java: {
    title: "Java", icon: "☕", desc: "5 videos · Intermediate",
    videos: [
      { title: "Programming with mosh", dur: "", src: "https://www.youtube.com/embed/eIrMbAQSU34" },
      { title: "Apna College", dur: "", src: "https://www.youtube.com/embed/UmnCZ7-9yDY?si=CtNeqdO0Y1xf19Bi" },
      { title: "Bro Code", dur: "", src: "https://www.youtube.com/embed/xTtL8E4LzTQ?si=BzqCCxrExpVRH4cR" },
      { title: "Code with harry", dur: "", src: "https://www.youtube.com/embed/rV_3Lewxx6o?si=vQl8ZJqxJzt6C7Dj" },
      { title: "edureka!", dur: "", src: "https://www.youtube.com/embed/hBh_CC5y8-s?si=f8nVScxpzk3q1eMC" },
    ]
  },
  cpp: {
    title: "C++", icon: "🔷", desc: "5 videos · Intermediate",
    videos: [
      { title: "freeCodeCamp.org", dur: "", src: "https://www.youtube.com/embed/vLnPwxZdW4Y" },
      { title: "Code with harry", dur: "", src: "https://www.youtube.com/embed/yGB9jhsEsr8?si=jgAGDNAu2ymOkKJE" },
      { title: "College Wallah", dur: "", src: "https://www.youtube.com/embed/e7sAf4SbS_g?si=ClSST7AKyBYCQp9R" },
      { title: "Bro Code", dur: "", src: "https://www.youtube.com/embed/-TkoO8Z07hI?si=Oits4vxozw8GvyoU" },
      { title: "Programming with mosh", dur: "", src: "https://www.youtube.com/embed/ZzaPdXTrSb8?si=KoBod1HCT7tK2OwG" },
    ]
  }
};


var params = new URLSearchParams(window.location.search);
var lang = params.get('lang');
var langData = data[lang];

document.getElementById('lang-icon').textContent = langData.icon;
document.getElementById('lang-title').textContent = langData.title;
document.getElementById('lang-desc').textContent = langData.desc;

var container = document.getElementById('playlist-items');

for (var i = 0; i < langData.videos.length; i++) {
  var video = langData.videos[i];
  var item = document.createElement('div');
  item.className = 'playlist-item';
  item.innerHTML =
    '<div class="item-num">' + (i + 1) + '</div>' +
    '<div class="item-title">' + video.title + '</div>' +
    '<div class="item-dur">' + video.dur + '</div>';

  item.onclick = (function(v, el) {
    return function() {
      playVideo(v, el);
    };
  })(video, item);

  container.appendChild(item);
}

playVideo(langData.videos[0], container.children[0]);

function playVideo(video, el) {
  document.getElementById('player').src = video.src + '?autoplay=1';
  document.getElementById('video-title').textContent = video.title;
  document.getElementById('video-meta').textContent = 'Duration: ' + video.dur;

  var allItems = document.querySelectorAll('.playlist-item');
  for (var i = 0; i < allItems.length; i++) {
    allItems[i].classList.remove('active');
  }
  el.classList.add('active');
}