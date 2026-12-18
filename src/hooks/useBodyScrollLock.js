import { useLayoutEffect } from 'react';

let lockCount = 0;
let restoreScroll = null;

function lockBodyScroll() {
  if (typeof document === 'undefined' || lockCount++ > 0) return;

  const { body, documentElement } = document;
  const { scrollX, scrollY, innerWidth } = window;
  const original = {
    position: body.style.position,
    top: body.style.top,
    left: body.style.left,
    width: body.style.width,
    paddingRight: body.style.paddingRight
  };
  const scrollbarWidth = innerWidth - documentElement.clientWidth;
  if (scrollbarWidth > 0) {
    const padding = parseFloat(window.getComputedStyle(body).paddingRight) || 0;
    body.style.paddingRight = `${padding + scrollbarWidth}px`;
  }
  Object.assign(body.style, { position: 'fixed', top: `${-scrollY}px`, left: `${-scrollX}px`, width: '100%' });
  body.classList.add('body-scroll-locked');

  restoreScroll = () => {
    Object.assign(body.style, original);
    body.classList.remove('body-scroll-locked');
    window.scrollTo({ left: scrollX, top: scrollY, behavior: 'instant' });
  };
}

function unlockBodyScroll() {
  if (!lockCount || --lockCount > 0) return;
  restoreScroll?.();
  restoreScroll = null;
}

export default function useBodyScrollLock(isLocked) {
  useLayoutEffect(() => {
    if (!isLocked) return;
    lockBodyScroll();
    return unlockBodyScroll;
  }, [isLocked]);
}
