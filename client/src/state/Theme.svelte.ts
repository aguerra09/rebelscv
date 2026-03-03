const key = 'augmentcv::theme';

let theme = $state((() => {
  const stored = localStorage.getItem(key) as ('light');
  if (['light'].includes(stored)) {
    return stored;
  } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
    return 'light';
  }
  return 'light';
})());

document.documentElement.classList.add(theme);

const variables: {
  light: { [key: string]: string};
} = {
  light: {},
};

for (let s = 0, sl = document.styleSheets.length; s < sl; s++) {
  const sheet = document.styleSheets[s];
  try {
    sheet.cssRules
  } catch (e) {
    continue;
  }
  for (let r = 0, rl = sheet.cssRules.length; r < rl; r++) {
    const rule = sheet.cssRules[r];
    if (!(rule instanceof CSSStyleRule)) {
      continue;
    }
    (['light'] as (keyof typeof variables)[]).forEach((theme) => {
      if (rule.selectorText === `:root.${theme}`) {
        for (let v = 0, vl = rule.style.length; v < vl; v++) {
          const variable = rule.style[v];
          variables[theme][variable] = rule.style.getPropertyValue(variable);
        }
      }
    });
  }
}

export const Theme = {
  get current() { return theme },
  set current(value: 'light') {
    const current = theme;
    theme = value;
    document.documentElement.classList.replace(current, theme);
    localStorage.setItem(key, theme);
  },
  getVariable(variable: string) {
    return variables[theme][variable];
  },
};
