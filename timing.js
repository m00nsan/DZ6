(() => {
 const nav = performance.getEntriesByType('navigation')[0];
 const lessLink = document.querySelector('link[rel="stylesheet/less"]');
 const styles = lessLink ? (window.less?.pageLoadFinished || Promise.reject(new Error('LESS unavailable'))).then(() => performance.now()) : Promise.resolve(null);
 const loaded = new Promise(resolve => { if(document.readyState === 'complete') resolve(); else window.addEventListener('load', resolve, {once:true}); });
 Promise.all([loaded, styles]).then(async ([_, lessTime]) => {
  await document.fonts.ready;
  requestAnimationFrame(() => requestAnimationFrame(() => {
   const render = performance.now();
   const rows = [['DOMContentLoaded', nav.domContentLoadedEventEnd], ['load', nav.loadEventEnd], ['LESS', lessTime], ['Отображение (оценка)', render]];
   const panel = document.createElement('aside'); panel.style.cssText = 'position:fixed;bottom:12px;right:12px;background:white;color:black;border:1px solid #aaa;padding:12px;z-index:99999;font:14px monospace;box-shadow:0 2px 8px #0003';
   panel.textContent = rows.map(([k,v]) => k + ': ' + (v === null ? '—' : v.toFixed(1)+' мс')).join('\n'); panel.style.whiteSpace='pre'; document.body.append(panel); console.table(Object.fromEntries(rows));
  }));
 }).catch(e => console.error('Ошибка измерения LESS',e));
})();