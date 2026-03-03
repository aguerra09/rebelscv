(window as any).dataLayer = (window as any).dataLayer || [];
function gtag(){ (window as any).dataLayer.push(arguments); }
// @ts-ignore
gtag('js', new Date());
// @ts-ignore
gtag('config', 'G-GSTKP52FD0');

if (import.meta.env.MODE === 'production') {
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=G-GSTKP52FD0';
  document.head.appendChild(script);
}

export const Analytics = {
  sendEvent(event: string, props: { [key: string]: string } = {}) {
    // @ts-ignore
    gtag('event', event, props);
  },
};
