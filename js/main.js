// 图片加载失败时的兜底处理
document.querySelectorAll('img').forEach(function (img) {
  img.addEventListener('error', function () {
    img.style.visibility = 'hidden';
    var p = img.parentElement;
    if (p) {
      p.style.background = '#e8e8ed';
      p.style.minHeight = '180px';
      p.style.borderRadius = '12px';
      p.style.display = 'flex';
      p.style.alignItems = 'center';
      p.style.justifyContent = 'center';
    }
  });
});