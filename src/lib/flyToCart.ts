'use client';

/**
 * "Thêm vào giỏ" animation: a small photo of the guitar jumps from the button into the cart icon
 * (header icon on desktop, "Giỏ hàng" tab on phones), then the icon bumps.
 * Resolves when the photo lands (right away if there is no visible cart icon or motion is reduced).
 */
export function flyToCart(from: Element, img: string): Promise<void> {
  const target = [...document.querySelectorAll<HTMLElement>('.jg-cartbtn, .jg-cartnav')].find((el) => {
    const r = el.getBoundingClientRect();
    return el.offsetParent !== null && r.width > 0 && r.bottom > 0 && r.top < window.innerHeight;
  });
  if (!target || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return Promise.resolve();

  const SIZE = 64;
  const a = from.getBoundingClientRect();
  const icon = target.querySelector('svg') || target;
  const b = icon.getBoundingClientRect();
  const x0 = a.left + a.width / 2 - SIZE / 2;
  const y0 = a.top + a.height / 2 - SIZE / 2;
  const dx = b.left + b.width / 2 - SIZE / 2 - x0;
  const dy = b.top + b.height / 2 - SIZE / 2 - y0;

  // Outer box moves sideways, inner box moves up/down with a different easing: together they arc.
  const outer = document.createElement('div');
  outer.style.cssText = `position:fixed;left:${x0}px;top:${y0}px;width:${SIZE}px;height:${SIZE}px;z-index:2000;pointer-events:none`;
  const inner = document.createElement('div');
  inner.style.cssText = 'width:100%;height:100%';
  const pic = document.createElement('img');
  pic.src = img;
  pic.alt = '';
  pic.style.cssText =
    'display:block;width:100%;height:100%;object-fit:cover;border-radius:14px;border:3px solid #fff;box-sizing:border-box;box-shadow:0 10px 28px rgba(28,23,20,.3)';
  inner.appendChild(pic);
  outer.appendChild(inner);
  document.body.appendChild(outer);

  const ms = 750;
  outer.animate([{ transform: 'translateX(0)' }, { transform: `translateX(${dx}px)` }], { duration: ms, easing: 'cubic-bezier(.3,0,.7,1)', fill: 'forwards' });
  // Rise first, then drop into the icon.
  inner.animate([{ transform: 'translateY(0)' }, { transform: `translateY(${dy}px)` }], {
    duration: ms,
    easing: dy < 0 ? 'cubic-bezier(.2,.6,.5,1)' : 'cubic-bezier(.5,-.9,.8,.4)',
    fill: 'forwards',
  });
  pic.animate(
    [
      { transform: 'scale(1)', opacity: 1 },
      { transform: 'scale(1.1)', opacity: 1, offset: 0.25 },
      { transform: 'scale(.28)', opacity: 0.85 },
    ],
    { duration: ms, easing: 'ease-in', fill: 'forwards' },
  );

  // A timer rather than animation.finished: it lands on time even if the browser delays that promise.
  return new Promise<void>((resolve) => window.setTimeout(resolve, ms)).then(() => {
    outer.remove();
    icon.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.3)' }, { transform: 'scale(.92)' }, { transform: 'scale(1)' }], {
      duration: 420,
      easing: 'ease-out',
    });
  });
}
