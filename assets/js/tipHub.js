/**
 * 轻量 toast 提示（不依赖任何库）
 * ------------------------------------------------------------------
 * 用法：TipHub.show('提示文案', 2000)   // 第二个参数是显示时长（毫秒）
 * 样式：.tip-hub 定义在 assets/css/tipHub.css
 * 使用页面：/links /nav /notes /resume
 */
// tipHub.js

class TipHub {
  static show(message, duration = 2000) {
    const tipHubElement = document.createElement('div');
    tipHubElement.classList.add('tip-hub');
    tipHubElement.textContent = message;

    document.body.appendChild(tipHubElement);

    setTimeout(() => {
      tipHubElement.classList.add('visible');
    }, 10);

    setTimeout(() => {
      this.hide(tipHubElement);
    }, duration);
  }

  static hide(tipHubElement) {
    tipHubElement.classList.remove('visible');

    setTimeout(() => {
      document.body.removeChild(tipHubElement);
    }, 300);
  }
}

