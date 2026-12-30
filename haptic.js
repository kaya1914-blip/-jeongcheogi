/* 모든 화면이 함께 쓰는 버튼 반응 */
(function haptic() {
  // 버튼을 누를 때 짧은 진동과 눌리는 움직임. 안드로이드는 진동, 아이폰은 보이지 않는 스위치로 시도(iOS 버전에 따라 안 될 수 있음)
  var TAP = 'button,[role=button],[role=tab],[onclick],summary,select,a[href],label,input[type=checkbox],input[type=radio],input[type=range],input[type=submit],input[type=button]';
  var css = document.createElement('style');
  css.textContent = 'button,[role=button],[role=tab],summary{transition:scale .2s cubic-bezier(.3,1.6,.5,1);touch-action:manipulation;-webkit-tap-highlight-color:transparent}'
    + 'button:not(:disabled):active,[role=button]:active,[role=tab]:active{scale:.95;transition-duration:.04s}summary:active{scale:.985;transition-duration:.04s}'
    + '@media (prefers-reduced-motion:reduce){button:active,[role=button]:active,[role=tab]:active,summary:active{scale:none!important}}';
  document.head.appendChild(css);
  var ios = !navigator.vibrate && /iPhone|iPad|iPod/.test(navigator.userAgent), sw = null, last = 0;
  // 너무 짧아 안 느껴지는 진동(앱이 따로 내는 8ms 등)은 느껴지는 길이로 — 뒤에 온 진동이 앞의 것을 끊기 때문
  var v0 = navigator.vibrate;
  if (v0) Object.defineProperty(Navigator.prototype, 'vibrate', { configurable: true, writable: true, value: function (p) { return v0.call(navigator, typeof p === 'number' && p > 0 && p < 18 ? 18 : p); } });
  document.addEventListener('click', function (e) {
    if (!e.isTrusted || !e.target || !e.target.closest) return;
    var b = e.target.closest(TAP);
    if (!b && getComputedStyle(e.target).cursor !== 'pointer') return;
    if (b && b.disabled) return;
    if (Date.now() - last < 40) return; // 라벨과 체크박스가 함께 눌리는 경우 한 번만
    last = Date.now();
    if (navigator.vibrate) { try { navigator.vibrate(18); } catch (err) {} return; }
    if (!ios) return;
    if (!sw) {
      sw = document.createElement('label'); sw.style.display = 'none';
      var i = document.createElement('input'); i.type = 'checkbox'; i.setAttribute('switch', ''); sw.appendChild(i);
      document.head.appendChild(sw);
    }
    sw.click();
  }, true);
})();
