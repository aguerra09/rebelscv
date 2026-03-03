import { Analyze } from 'state/Analyze.svelte';
import { Home } from 'state/Home.svelte';
import { Scroll } from 'state/Scroll.svelte';

export enum View {
  ANALYZE,
  COOKIES,
  HOME,
  PRIVACY,
}

const pathnames = {
  [View.ANALYZE]: 'analyze',
  [View.COOKIES]: 'cookies',
  [View.HOME]: '',
  [View.PRIVACY]: 'privacy',
};

let basename = $state<string>('');
let view = $state<View>(null!);

const update = () => {
  switch (view) {
    case View.ANALYZE:
      Analyze.reset();
      break;
    case View.HOME:
      Home.reset();
      break;
  }

  let next: View | null = null;
  if (location.pathname.substring(0, basename.length) === basename) {
    const pathname = location.pathname.substring(basename.length).split('/')[1] || '';
    switch (pathname) {
      case pathnames[View.ANALYZE]:
        if (Analyze.hasParsedCV) {
          next = View.ANALYZE;
        }
        break;
      case pathnames[View.COOKIES]:
        next = View.COOKIES;
        break;
      case pathnames[View.HOME]:
        next = View.HOME;
        break;
      case pathnames[View.PRIVACY]:
        next = View.PRIVACY;
        break;
    }
  }
  if (next !== null) {
    view = next;
    Scroll.toTop();
  } else {
    history.replaceState({}, '', `${basename}/`);
    update();
  }
};
window.addEventListener('popstate', update);
update();

export const Router = {
  get view() { return view },
  getURL(view: View) { return `${basename}/${pathnames[view]}`; },
  push(view: View) {
    if (Router.view === view) {
      return;
    }
    history.pushState({}, '', Router.getURL(view));
    update();
  },
  update() {
    update();
  },
};
