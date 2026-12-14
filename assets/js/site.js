/* ============================================================
   WmTool 官网脚本：年份 + 下载占位
   无第三方依赖
   ============================================================ */

(function () {
  'use strict';

  var year = document.getElementById('year');
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  /* 安装包直链接入前，避免点击后跳回页首 */
  var downloadLinks = document.querySelectorAll('[data-download]');
  downloadLinks.forEach(function (link) {
    link.addEventListener('click', function (event) {
      var href = link.getAttribute('href');
      if (!href || href === '#') {
        event.preventDefault();
      }
    });
  });
})();
