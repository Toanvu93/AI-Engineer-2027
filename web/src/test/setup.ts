import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

afterEach(() => {
  cleanup();
  localStorage.clear();
  document.body.className = '';
  window.location.hash = '';
});

// jsdom chưa cài đặt <dialog>.showModal()/close(): bổ sung bản đơn giản cho test.
if (typeof HTMLDialogElement.prototype.showModal !== 'function') {
  HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) {
    this.setAttribute('open', '');
  };
  HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) {
    this.removeAttribute('open');
    this.dispatchEvent(new Event('close'));
  };
}

// jsdom không cài đặt cuộn trang: bổ sung hàm rỗng để test không in cảnh báo.
window.scrollTo = () => undefined;
Element.prototype.scrollIntoView = () => undefined;
