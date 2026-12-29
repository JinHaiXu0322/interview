const $=s=>document.querySelector(s), main=$('#main'), dialog=$('#dialog')
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const paths={
  share:'M8 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0 M22 5a3 3 0 1 0-6 0 3 3 0 0 0 6 0 M22 19a3 3 0 1 0-6 0 3 3 0 0 0 6 0 M8 11l8-5M8 13l8 5',
  clock:'M12 7v5l3 2M21 12a9 9 0 1 0-18 0 9 9 0 0 0 18 0',
  dice:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2 M7.5 8h.3m4 4h.3m4 4h.3',
  arrow:'M5 12h14m-6-6 6 6-6 6',back:'M19 12H5m6 6-6-6 6-6',next:'m9 6 6 6-6 6',down:'m6 9 6 6 6-6',
  user:'M20 21v-2a5 5 0 0 0-5-5H9a5 5 0 0 0-5 5v2 M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  search:'M20.5 20.5 16 16 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0',
  book:'M12 6C9 4 5 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-3-1-7-1-10 1v14',
  layers:'m2 7 10-5 10 5-10 5z M2 12l10 5 10-5M2 17l10 5 10-5',
  close:'M6 6l12 12M6 18 18 6',lock:'M6 10h12q2 0 2 2v7q0 2-2 2H6q-2 0-2-2v-7q0-2 2-2M7.5 10V7a4.5 4.5 0 0 1 9 0v3M12 14v3',
  check:'m4 12 5 5L20 6',save:'M6 3h12v18l-6-4-6 4z',pic:'M3 4h18v16H3z M4 16l5-5 4 4 3-3 5 5 M16 8v.4',
  page:'M5 3h11l3 3v15H5z M9 9h6m-6 4h6m-6 4h3',star:'M12 2l2.7 6.3 6.8.7-5.1 4.6 1.4 6.9L12 17l-5.8 3.5 1.4-6.9L2.5 9l6.8-.7z',
  spark:'M10 3c0 6-2 9-8 9 6 0 8 3 8 9 0-6 2-9 8-9-6 0-8-3-8-9zM19 2v6m-3-3h6',
  bolt:'M14 2 4 14h7l-1 8 10-12h-7z'
}
const icon=(name,size=18)=>'<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="'+paths[name]+'"/></svg>'
const btn=(act,label,cls='plain',data='')=>'<button type="button" class="'+cls+'" data-act="'+act+'" data-value="'+esc(data)+'">'+label+'</button>'
const link=(path,label,cls='')=>'<a href="#/'+path+'" class="'+cls+'">'+label+'</a>'

export { $,main,dialog,esc,icon,btn,link }
