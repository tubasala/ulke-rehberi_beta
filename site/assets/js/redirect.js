// Classic script for pages that moved: forwards to data-target, keeping the query string and
// hash (?lang=, ?a=&b=, #…). The <meta http-equiv="refresh"> in the page covers visitors without
// JavaScript.
(function redirect() {
  const target = document.currentScript?.dataset.target;
  if (target) location.replace(`${target}${location.search}${location.hash}`);
})();
