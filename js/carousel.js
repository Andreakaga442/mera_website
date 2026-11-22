/*
 * js/carousel.js — Galeries photographiques (galerie du laboratoire, galerie générale,
 * projet MERA). Soutien : souris, touch, clavier, crochets, points (dots).
 */
(function () {
  'use strict';

  window.MERA = window.MERA || {};

  function Carousel(root) {
    this.root = root;
    this.track = root.querySelector('.carousel-track');
    this.prev = root.querySelector('[data-carousel="prev"]');
    this.next = root.querySelector('[data-carousel="next"]');
    this.items = [];
    this.index = 0;
    this.dragging = false;
    this.dragX = 0;
    this.dots = null;

    var paths = (root.dataset.images || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    var alt = root.dataset.alt || '';
    paths.forEach(function (p) {
      var el = document.createElement('div');
      el.className = 'carousel-item';
      var img = new Image();
      img.src = p;
      img.alt = alt;
      el.appendChild(img);
      this.track.appendChild(el);
    }, this);

    this.items = Array.prototype.slice.call(this.track.children);
    this.disabled = this.items.length <= 1;
    if (this.disabled) {
      if (this.prev) this.prev.disabled = true;
      if (this.next) this.next.disabled = true;
    } else {
      this.bind();
    }
    if (root.hasAttribute('data-dots') && this.items.length) this.renderDots();
    this.update();
  }

  Carousel.prototype.renderDots = function () {
    var self = this;
    var dots = document.createElement('div');
    dots.className = 'carousel-dots';
    dots.setAttribute('role', 'tablist');
    this.items.forEach(function (item, i) {
      var d = document.createElement('button');
      d.type = 'button';
      d.className = 'dot';
      d.setAttribute('role', 'tab');
      d.setAttribute('aria-selected', i === self.index ? 'true' : 'false');
      d.setAttribute('aria-label', 'Page ' + (i + 1));
      d.addEventListener('click', function () { self.goTo(i); });
      dots.appendChild(d);
    });
    this.dots = dots;
    this.root.insertBefore(dots, this.track.nextSibling);
    this.updateDots();
  };

  Carousel.prototype.bind = function () {
    var self = this;
    if (this.prev) this.prev.addEventListener('click', function () { self.goTo(self.index - 1); });
    if (this.next) this.next.addEventListener('click', function () { self.goTo(self.index + 1); });

    this.root.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); self.goTo(self.index - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); self.goTo(self.index + 1); }
    });

    this.track.addEventListener('pointerdown', function (e) {
      if (e.cancelable) e.preventDefault();
      self.dragging = true;
      self.dragX = e.clientX;
      self.track.style.transition = 'none';
      self.track.style.userSelect = 'none';
    });

    this.track.addEventListener('pointermove', function (e) {
      if (!self.dragging) return;
      var dx = e.clientX - self.dragX;
      var w = self.root.offsetWidth || 400;
      self.track.style.transform = 'translateX(' + (-self.index * 100 + (dx / w) * 100) + '%)';
    });

    this.track.addEventListener('pointerup', function (e) {
      var dx = e.clientX - self.dragX;
      self.track.style.transition = '';
      self.track.style.userSelect = '';
      self.dragging = false;
      if (dx < -120 && self.index < self.items.length - 1) self.goTo(self.index + 1);
      else if (dx > 120 && self.index > 0) self.goTo(self.index - 1);
      else self.goTo(self.index);
    });
  };

  Carousel.prototype.goTo = function (i) {
    if (this.disabled) return;
    this.index = Math.max(0, Math.min(i, this.items.length - 1));
    this.update();
    this.updateDots();
  };

  Carousel.prototype.update = function () {
    this.track.style.transform = 'translateX(' + (-this.index * 100) + '%)';
  };

  Carousel.prototype.updateDots = function () {
    var self = this;
    if (!this.dots) return;
    Array.prototype.slice.call(this.dots.querySelectorAll('[role="tab"]')).forEach(function (d, i) {
      d.classList.toggle('active', i === self.index);
      d.setAttribute('aria-selected', i === self.index ? 'true' : 'false');
    });
  };

  window.MERA.Carousel = Carousel;
})();
