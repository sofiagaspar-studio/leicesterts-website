/* Cookie choices and visitor counting for leicesterts.co.uk.
   Nothing loads, and no cookies are set, until a visitor says yes.
   Put the school's two Statcounter codes below. Until both are filled in, this file does nothing. */
(function () {
  'use strict';
  var PROJECT = 13384330; /* the number Statcounter calls sc_project */
  var SECURITY = '033d4234'; /* the code Statcounter calls sc_security */
  var KEY = 'lts-cookies', DAYS = 180, D = document;
  if (!PROJECT || !SECURITY) return;

  function read() {
    try {
      var c = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (c && (c.a === 'yes' || c.a === 'no') && Date.now() - c.t < DAYS * 864e5) return c.a;
    } catch (e) {}
    return null;
  }
  function save(a) { try { localStorage.setItem(KEY, JSON.stringify({ a: a, t: Date.now() })); } catch (e) {} }

  var started = false;
  function start() {
    if (started) return;
    started = true;
    window.sc_project = PROJECT;
    window.sc_security = SECURITY;
    window.sc_invisible = 1;
    /* Only the counter itself may load. Statcounter's screen recorder (recorder.js) stays blocked,
       because the privacy page says we do not record anyone's screen. */
    var m = D.createElement('meta');
    m.httpEquiv = 'Content-Security-Policy';
    m.content = "script-src 'self' 'unsafe-inline' https://www.statcounter.com/counter/counter.js https://www.statcounter.com/counter/detect.js";
    D.head.appendChild(m);
    var s = D.createElement('script');
    s.async = true;
    s.src = 'https://www.statcounter.com/counter/counter.js';
    D.body.appendChild(s);
  }
  /* A no stops the counting from the next page, and clears the counter's cookie from this website. */
  function stop() {
    var host = location.hostname.replace(/^www\./, '');
    ['', ';domain=' + location.hostname, ';domain=.' + host].forEach(function (d) {
      D.cookie = 'sc_is_visitor_unique=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/' + d;
    });
  }

  var box, opener;
  function show(from) {
    opener = from || null;
    if (!box) {
      box = D.createElement('section');
      box.className = 'cookies';
      box.setAttribute('aria-labelledby', 'cookiesT');
      box.innerHTML = '<div class="wrap"><div><h2 id="cookiesT" tabindex="-1">Can we count your visit?</h2>' +
        '<p>We would like to use cookies from Statcounter to see how our website is used and which organisations visit. You can say no, and everything will still work. ' +
        '<a href="website-privacy.html">Website privacy and cookies</a></p></div>' +
        '<div class="cookies-b"><button class="btn" type="button" data-a="yes">Yes, you can</button>' +
        '<button class="btn" type="button" data-a="no">No, thank you</button></div></div>';
      box.addEventListener('click', function (e) {
        var b = e.target.closest('[data-a]');
        if (!b) return;
        var a = b.getAttribute('data-a');
        save(a);
        if (a === 'yes') start(); else stop();
        box.hidden = true;
        if (opener) opener.focus();
      });
      var skip = D.querySelector('.skip');
      if (skip) skip.after(box); else D.body.prepend(box);
    }
    box.hidden = false;
    if (from) D.getElementById('cookiesT').focus();
  }

  var list = D.querySelector('footer a[href="website-privacy.html"]');
  if (list) {
    var li = D.createElement('li'), b = D.createElement('button');
    b.type = 'button'; b.className = 'aslink'; b.textContent = 'Cookie choices';
    b.addEventListener('click', function () { show(b); });
    li.appendChild(b);
    list.parentNode.after(li);
  }

  var a = read();
  if (a === 'yes') start();
  else if (a !== 'no') show();
})();
