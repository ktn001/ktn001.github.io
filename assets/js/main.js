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
      } else {
        document.querySelector('#docsIndex details').setAttribute('open', '')
      }
    },

    changeLang: function(select) {
      let regex = /\/([a-z]{2}_[A-Z]{2})\//g;
      let corresp  = regex.exec(window.location.href);
      let url = window.location.href.replace(corresp[1], select.value);
      window.location.href = url;
    },

    setNumbersAndToc: function() {
      let observationOptions = {
        root: document.getElementById('content'),
        rootMargin: "0px 0px 0px 0px",
        threshold: 1.0
      }
      let observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          let tocEntry = document.querySelector('.tocEntry[href="#' + entry.target.id + '"]')
          if (entry.isIntersecting) {
            tocEntry.classList.add('active')
          } else {
            tocEntry.classList.remove('active')
          }
        })
      }, observationOptions)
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
        observer.observe(title)
      })

      
    },
  }
}
frontEnd.init()
