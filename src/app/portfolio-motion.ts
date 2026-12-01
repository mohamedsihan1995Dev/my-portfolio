/** Native scrolling: compositor-friendly motion, with no third-party library. */
export class PortfolioMotion {
  private readonly preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  private readonly desktop = window.matchMedia('(min-width: 901px)');
  private readonly stage: HTMLElement | null;
  private readonly hero: HTMLElement | null;
  private observer?: IntersectionObserver;
  private frame = 0;
  private lastProgress = -1;
  private started = false;

  constructor(private readonly root: HTMLElement) {
    this.stage = root.querySelector<HTMLElement>('.hero-stage');
    this.hero = root.querySelector<HTMLElement>('.hero');
  }

  start(): void {
    if (this.started) return;
    this.started = true;
    this.preference.addEventListener('change', this.onPreference);
    this.root.addEventListener('focusin', this.onFocus);
    if (!this.preference.matches) this.enable(true);
  }

  private readonly onPreference = (): void => {
    this.disable();
    if (!this.preference.matches) this.enable(false);
  };

  private enable(intro: boolean): void {
    if (intro && window.scrollY < 80 && !location.hash) {
      this.root.querySelectorAll<HTMLElement>('.hero-copy > *, .hero .portrait, .hero-scroll').forEach((el, i) => {
        el.classList.add('hero-enter');
        el.style.setProperty('--hero-delay', `${Math.min(i, 5) * 80}ms`);
      });
    }
    if ('IntersectionObserver' in window) {
      this.observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) this.reveal(entry.target);
        }
      }, { threshold: 0, rootMargin: '0px 0px -12px 0px' });
      // Reveal independent parts rather than hiding a whole section at once.
      const selectors = [
        '.about > div:first-child', '.about-copy', '.technology-strip figure',
        '.sectionhead > div', '.sectionhead > p', '.domain-band > div',
        '.skill', '.project', '.job', '.qual', '.stat', '.filters',
        '.contact-intro', '.contact-form', '.deployment-panel'
      ].join(',');
      const groups = new Map<Element, number>();
      this.root.querySelectorAll<HTMLElement>(selectors).forEach(el => {
        el.classList.add('reveal-item');
        const group = el.parentElement;
        const index = group ? (groups.get(group) ?? 0) : 0;
        if (group) groups.set(group, index + 1);
        if (el.getBoundingClientRect().top < window.innerHeight - 12) return;
        el.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 90}ms`);
        if (el.matches('.about > div:first-child, .sectionhead > div')) el.classList.add('reveal-from-left');
        if (el.matches('.about-copy, .sectionhead > p')) el.classList.add('reveal-from-right');
        if (el.matches('.technology-strip figure')) el.classList.add('reveal-visual');
        el.classList.add('reveal-pending');
        this.observer?.observe(el);
      });
    }
    window.addEventListener('scroll', this.schedule, { passive: true });
    window.addEventListener('resize', this.schedule, { passive: true });
    this.desktop.addEventListener('change', this.schedule);
    this.schedule();
  }

  private reveal(el: Element): void {
    el.classList.remove('reveal-pending');
    this.observer?.unobserve(el);
  }

  private readonly onFocus = (event: FocusEvent): void => {
    if (!(event.target instanceof Element)) return;
    let el: Element | null = event.target.closest('.reveal-pending');
    while (el) {
      el.classList.add('reveal-immediate');
      this.reveal(el);
      el = el.parentElement?.closest('.reveal-pending') ?? null;
    }
  };

  private readonly schedule = (): void => {
    if (!this.frame) this.frame = requestAnimationFrame(this.update);
  };

  private readonly update = (): void => {
    this.frame = 0;
    if (!this.stage || !this.hero || this.preference.matches) return;
    if (!this.desktop.matches) {
      this.resetHero();
      return;
    }
    const rect = this.hero.getBoundingClientRect();
    const header = this.root.querySelector<HTMLElement>('.site-header');
    const headerHeight = header?.offsetHeight ?? 0;
    const p = Math.max(0, Math.min(1, (headerHeight - rect.top) / Math.max(1, rect.height * .82)));
    if (Math.abs(p - this.lastProgress) < .001 && p !== 0 && p !== 1) return;
    if (p === this.lastProgress) return;
    this.lastProgress = p;
    const ease = p * p * (3 - 2 * p);
    this.stage.classList.add('hero-scroll-motion');
    this.stage.style.setProperty('--hero-copy-y', `${(ease * 54).toFixed(2)}px`);
    this.stage.style.setProperty('--hero-copy-opacity', (1 - ease * .55).toFixed(3));
    this.stage.style.setProperty('--hero-photo-y', `${(p * 6).toFixed(2)}%`);
    this.stage.style.setProperty('--hero-photo-scale', (1 + p * .14).toFixed(4));
    this.stage.style.setProperty('--hero-photo-opacity', (1 - ease * .38).toFixed(3));
    this.stage.style.setProperty('--hero-dim', (ease * .30).toFixed(3));
  };

  private resetHero(): void {
    this.lastProgress = -1;
    this.stage?.classList.remove('hero-scroll-motion');
    for (const key of ['--hero-copy-y', '--hero-copy-opacity', '--hero-photo-y', '--hero-photo-scale', '--hero-photo-opacity', '--hero-dim']) {
      this.stage?.style.removeProperty(key);
    }
  }

  private disable(): void {
    this.observer?.disconnect();
    this.observer = undefined;
    window.removeEventListener('scroll', this.schedule);
    window.removeEventListener('resize', this.schedule);
    this.desktop.removeEventListener('change', this.schedule);
    if (this.frame) cancelAnimationFrame(this.frame);
    this.frame = 0;
    this.root.querySelectorAll('.reveal-pending, .hero-enter').forEach(el => el.classList.remove('reveal-pending', 'hero-enter'));
    this.resetHero();
  }

  destroy(): void {
    this.disable();
    this.preference.removeEventListener('change', this.onPreference);
    this.root.removeEventListener('focusin', this.onFocus);
    this.started = false;
  }
}
