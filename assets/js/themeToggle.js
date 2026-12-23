/**
 * 黑夜模式切换
 * ------------------------------------------------------------------
 * 使用方：
 *   - _layouts/default.html  桌面右栏 #themeModel、移动端菜单 #themeModelOfmobile
 *   - 独立页面（404 / nav / notes / login / resume / p / go-wild 等）也会引入
 * 因此这里所有元素都必须先判空：独立页面通常没有 #themeModel，
 * 旧版直接访问 classList 会抛 TypeError，导致后续绑定全部失效。
 * 状态存在 localStorage 的 darkMode 键，值只有 'enabled' / 'disabled'。
 */
document.addEventListener("DOMContentLoaded", function () {
    var darkMode = localStorage.getItem('darkMode');

    var themeToggleButton = document.getElementById('themeModel');            // 桌面版按钮
    var themeOfMobileToggleButton = document.getElementById('themeModelOfmobile'); // 移动版按钮

    // 记忆偏好：页面渲染时就套用（default.html 的头部还有一段更早执行的同样逻辑，避免闪白）
    if (darkMode === 'enabled') {
        document.body.classList.add('dark-mode');
        if (themeToggleButton) themeToggleButton.classList.add('themeModelLight');
    }

    function toggleTheme() {
        var isDark = document.body.classList.toggle('dark-mode');
        localStorage.setItem('darkMode', isDark ? 'enabled' : 'disabled');

        if (themeToggleButton) {
            themeToggleButton.classList.toggle('themeModelLight', isDark);
        }
    }

    if (themeToggleButton) {
        themeToggleButton.addEventListener('click', toggleTheme);
    }
    if (themeOfMobileToggleButton) {
        themeOfMobileToggleButton.addEventListener('click', toggleTheme);
    }
});
