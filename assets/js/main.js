'use strict'

if (typeof frontEnd === "undefined") {
  var frontEnd = {

    init: function() {
      frontEnd.initPluginsList()
      frontEnd.setNumbersAndToc()

      document.addEventListener('change', function(event) {
        let _target = null

        if (_target = event.target.closest('#sel_lang')) {
          frontEnd.changeLang(_target)
        }
      })
    },

    initPluginsList : function() {
      if (subjectId) {
        let details = document.getElementById('docsIndex').querySelector('details[data-subject="' + subjectId + '"]')
        if (details) {
          details.setAttribute("open", "")
          details.parentElement.closest('details').setAttribute('open','')
        }
      }
    },

    changeLang: function(select) {
      let regex = /\/([a-z]{2}_[A-Z]{2})\//g;
      let corresp  = regex.exec(window.location.href);
      let url = window.location.href.replace(corresp[1], select.value);
      window.location.href = url;
    },

    setNumbersAndToc: function() {
      let l1 = 0, l2 = 0, l3 = 0, l4 = 0, lId = 0

      content = document.getElementById('content')
      toc = document.getElementById('toc')

      content.querySelectorAll("h1, h2, h3, h4").forEach(function(title){
        let tag = title.tagName.toLowerCase()
        let num = ''
        let tocEntry = document.createElement('a')
        lId++
        let ID = 'title_' + lId
        title.setAttribute('id',ID)

        if (title.classList.contains('num')) {
          tocEntry.classList.add('num')
          if (tag === 'h1') { l1++; l2 = l3 = l4 = 0; num = `${l1}`; }
          if (tag === 'h2') { l2++; l3 = l4 = 0;      num = `${l1}.${l2}`; }
          if (tag === 'h3') { l3++; l4 = 0;           num = `${l1}.${l2}.${l3}`; }
          if (tag === 'h4') { l4++;                   num = `${l1}.${l2}.${l3}.${l4}`; }
        }
        title.dataset.num = num

        tocEntry.classList.add('tocEntry')
        tocEntry.setAttribute('href', '#' + ID)
        tocEntry.dataset.num = num
        tocEntry.dataset.level = tag
        tocEntry.innerText = title.innerText
        toc.appendChild(tocEntry)
      })

      
    },
  }
}
frontEnd.init()
















//let content = document.getElementById('content')
//let toc = document.getElementById('toc')
//content.querySelectorAll('h1,h2,h3,h4').forEach(function(title) {
//  let num = window.getComputedStyle(title, '::before').content
//  console.log(num)
//  console.log(title.innerText)
//})



//$(function(){
//  $('#div_content ul').each(function() {
//    $(this).addClass('browser-default');
//  })
//  $('.sidenav').sidenav();
//  $('.collapsible').collapsible();
//  var elem = document.querySelector('.collapsible.expandable');
//  M.Collapsible.init(elem, {accordion: false});
//  $('.dropdown-trigger').dropdown();
//  setLeftMenu();
//
//  $('#div_summary').empty().append('<ul></ul>');
//  $('#div_content h1,h2,h3,h4').each(function(){
//    var id = encodeURIComponent($(this).text() + Math.random());
//    $(this).attr('id',id)
//    if($(this).is('h1')){
//      $('#div_summary ul').append('<li><a href="#'+id+'" class="tocAnchor">'+$(this).text()+'</a></li>')
//      $(this).after('<hr>')
//    }
//    if($(this).is('h2')){
//      $('#div_summary ul').append('<li><a href="#'+id+'" class="tocAnchor" style="margin-left:10px;">'+$(this).text()+'</a></li>')
//    }
//    if($(this).is('h3')){
//      $('#div_summary ul').append('<li><a href="#'+id+'" class="tocAnchor" style="margin-left:20px;">'+$(this).text()+'</a></li>')
//    }
//    if($(this).is('h4')){
//      $('#div_summary ul').append('<li><a href="#'+id+'" class="tocAnchor" style="margin-left:30px;">'+$(this).text()+'</a></li>')
//    }
//    $(this).addClass('scrollspy');
//  });
//  $('.scrollspy').scrollSpy();
//  var regex = /\/([a-z]{2}_[A-Z]{2})\//g;
//  var corresp  = regex.exec(window.location.href)
//  if(corresp !== null && corresp[1]){
//    $('.sel_lang').val(corresp[1])
//  }
//  $('select').formSelect();
//
//  setTimeout (function() {
//    images = document.getElementById('div_content').getElementsByTagName('img')
//    for (let i = 0; i < images.length; i++) {
//      if (images[i].naturalWidth == 0 ) {
//        src = images[i].getAttribute('src')
//        console.warn ("L'image '" + src + "' est introuvable")
//        src = src.replace(page_lang,'fr_FR')
//        images[i].setAttribute('src',src)
//      }
//    }
//  },200)
//})
//
//$('blockquote').css({"padding-bottom":"1px"});
//$('blockquote p img[title*="warning"]').closest('blockquote').css({'background': "red", "color":"darkblue"});
//$('blockquote p img[title*="bulb"]').closest('blockquote').css({'background':"#70db70","color":"darkblue"});
//$('blockquote p img[title]').closest('p').css({"text-indent":"-35px","margin-left":"30px","margin-right":"1em"});
//$('blockquote p img[title]').css({"width":"30px","height":"30px","position":"relative",top:"10px"});
//
