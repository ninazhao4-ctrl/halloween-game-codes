// Microsoft Clarity analytics (loaded asynchronously on every page).
(function(c,l,a,r,i,t,y){
  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window,document,"clarity","script","yf1cmkdtze");

const menuButton=document.querySelector('.menu-button');const nav=document.querySelector('.nav');if(menuButton&&nav){menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open))});nav.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false')})}document.querySelectorAll('a[href^="#"]').forEach(link=>link.addEventListener('click',e=>{const target=document.querySelector(link.getAttribute('href'));if(target){e.preventDefault();target.scrollIntoView({behavior:'smooth',block:'start'})}}));
const countdownPanel = document.getElementById("launch-countdown");

if (countdownPanel) {
  const launchDate = new Date("2026-09-08T00:00:00");

  const daysElement = document.getElementById("countdown-days");
  const hoursElement = document.getElementById("countdown-hours");
  const minutesElement = document.getElementById("countdown-minutes");
  const secondsElement = document.getElementById("countdown-seconds");

  const formatNumber = (number) => String(number).padStart(2, "0");

  const updateCountdown = () => {
    const remaining = launchDate.getTime() - Date.now();

    if (remaining <= 0) {
      clearInterval(countdownTimer);

      countdownPanel.innerHTML = `
        <div class="countdown-content launch-live">
          <span class="status-label">
            <span class="dot"></span>
            Full Launch
          </span>
          <h2>The Game Is<br><span>Now Available</span></h2>
          <p>
            We are checking the full release for verified codes,
            redemption features, and launch updates.
          </p>
        </div>
      `;

      return;
    }

    const days = Math.floor(remaining / 86400000);
    const hours = Math.floor((remaining % 86400000) / 3600000);
    const minutes = Math.floor((remaining % 3600000) / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);

    daysElement.textContent = formatNumber(days);
    hoursElement.textContent = formatNumber(hours);
    minutesElement.textContent = formatNumber(minutes);
    secondsElement.textContent = formatNumber(seconds);
  };

  updateCountdown();
  const countdownTimer = setInterval(updateCountdown, 1000);
}

/* Apply below-the-fold backgrounds only once they are near the viewport. */
(function () {
  var lazyBackgrounds = [
    ['.home-guide-card.roster', "url('/assets/images/characters.webp')"],
    ['.home-guide-card.michael', "url('/assets/images/michael-blue.webp')"],
    ['.overview-image', "url('/assets/images/game-logo.webp')"],
    ['.wiki-card.characters', "url('/assets/images/characters.webp')"],
    ['.wiki-card.maps', "url('/assets/images/maps.webp')"],
    ['.wiki-card.perks', "url('/assets/images/perks.webp')"],
    ['.wiki-card.multiplayer', "url('/assets/images/multiplayer.webp')"],
    ['.reward-card.regal', "url('/assets/images/michael-mask.webp')"],
    ['.reward-card.phantom', "url('/assets/images/michael-blue.webp')"],
    ['.reward-card.deluxe', "url('/assets/images/characters.webp')"],
    ['.reward-card.physical', "url('/assets/images/game-poster.webp')"],
    ['.featured-art.michael', "linear-gradient(90deg,transparent,#040a10),url('/assets/images/michael-mask.webp')"],
    ['.featured-art.blue-michael', "linear-gradient(90deg,#040a10,transparent),url('/assets/images/michael-blue.webp')"],
    ['.regal-art', "linear-gradient(0deg,rgba(4,8,12,.4),rgba(4,8,12,.1)),url('/assets/images/michael-mask.webp')"],
    ['.deluxe-art', "linear-gradient(0deg,rgba(4,8,12,.38),rgba(4,8,12,.05)),url('/assets/images/characters.webp')"]
  ];
  var pending = [];
  lazyBackgrounds.forEach(function (pair) {
    document.querySelectorAll(pair[0]).forEach(function (el) {
      el.setAttribute('data-lazy-bg', pair[1]);
      pending.push(el);
    });
  });
  if (!pending.length) return;
  var apply = function (el) {
    var value = el.getAttribute('data-lazy-bg');
    if (!value) return;
    el.style.backgroundImage = value;
    el.removeAttribute('data-lazy-bg');
  };
  if (!('IntersectionObserver' in window)) {
    pending.forEach(apply);
    return;
  }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      apply(entry.target);
      observer.unobserve(entry.target);
    });
  }, {rootMargin: '300px 0px'});
  pending.forEach(function (el) { observer.observe(el); });
})();
