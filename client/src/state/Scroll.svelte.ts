let dom = $state<HTMLDivElement | null>(null);

export const Scroll = {
  get dom() { return dom },
  set dom(value) { dom = value },
  toSection(e: MouseEvent) {
    if (!dom || !(e.currentTarget instanceof HTMLAnchorElement)) {
      return;
    }
    e.preventDefault();
    const url = new URL(e.currentTarget.href);
    const id = url.hash.slice(1);
    const element = document.getElementById(id);
    const position = element ? dom.scrollTop + document.getElementById(id)!.getBoundingClientRect().y - 100 : 0;
    dom.scrollTo({ top: position, left: 0, behavior: 'smooth' });
  },
  toTop() {
    if (!dom) {
      return;
    }
    dom.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  },
};
