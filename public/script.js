// 页面交互脚本
document.addEventListener('DOMContentLoaded', () => {
  // 导航栏滚动效果
  const navbar = document.querySelector('.navbar');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if (currentScroll > lastScroll && currentScroll > 100) {
      navbar.style.transform = 'translateY(-100%)';
    } else {
      navbar.style.transform = 'translateY(0)';
    }
    lastScroll = currentScroll;
  });

  // 空状态：渲染时间
  const renderTime = document.createElement('div');
  renderTime.id = 'render-time';
  const loadTime = performance.now();
  console.log(`页面加载耗时: ${loadTime.toFixed(1)}ms`);
});
