// Keep bookmarks to individual consultations and the selected language.
const target = new URL('/asesoria/', location.origin);
target.search = location.search;
target.hash = location.hash === '#asesorias' ? '#servicios' : location.hash;
location.replace(target.href);
