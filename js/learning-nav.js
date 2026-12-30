(function(){
  var nav=document.querySelector('.learning-menu');
  if(!nav)return;
  var links=Array.prototype.slice.call(nav.querySelectorAll('a'));
  var path=location.pathname.split('/').pop(),target=null;
  if(path==='learning-paths'){
    target=links.find(function(a){return new URL(a.href).pathname.endsWith('/learning-paths')});
  }else if(path==='learning-track'){
    var track=new URLSearchParams(location.search).get('track');
    target=links.find(function(a){var u=new URL(a.href);return u.pathname.endsWith('/learning-track')&&u.searchParams.get('track')===track});
    if(!target)target=links.find(function(a){return a.getAttribute('href')==='./#tracks'});
  }else if(location.hash==='#tracks'){
    target=links.find(function(a){return a.getAttribute('href')==='./#tracks'});
  }else{
    target=links.find(function(a){return a.getAttribute('href')==='./'});
  }
  links.forEach(function(a){a.classList.remove('on');a.removeAttribute('aria-current')});
  if(target){target.classList.add('on');target.setAttribute('aria-current','page')}
})();
