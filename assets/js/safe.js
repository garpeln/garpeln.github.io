/**
 * 外链安全跳转
 * ------------------------------------------------------------------
 * 目的：点击站外链接时不直接跳走，而是先打开 /go-wild?target=<base64>，
 *       由那个页面提示“该网页不属于本站”，用户确认后再跳转。
 * 维护方式：
 *   1) 不想被拦截的域名 / 链接，加到 WHITELIST_KEYWORDS
 *   2) 不想被拦截的 a 标签，给它加上 EXCLUDED_CLASSES 里的任一 class
 * 修复记录：旧版判断写的是 target.nodeName === ''，这个条件永远为 false，
 *           等于安全跳转功能一直是失效状态；这里改为 'A' 后才真正生效。
 */
(function () {
    // 命中这些关键词的链接直接放行（本站域名、常见合作站等）
    var WHITELIST_KEYWORDS = [
        'gorpeln.top',
        '202090.xyz',
        'github.com'
    ];

    // 带这些 class 的 a 标签不拦截（按需增删）
    var EXCLUDED_CLASSES = [
        'link_item',            // 友链 & 留言
        'friend-item',          // 首页 - 友情链接
        'contact-item',         // 首页 - 个人档案
        'footer-item',          // 页脚
        'cf-article-title',     // 友链文章
        'search-btn',           // 搜索按钮
        'safe-item-auto-load'   // 手机菜单“开往”、works 点赞留言等
    ];

    function hasExcludedClass(element) {
        while (element) {
            if (element.classList && EXCLUDED_CLASSES.some(function (cn) {
                return element.classList.contains(cn);
            })) {
                return true;
            }
            element = element.parentElement;
        }
        return false;
    }

    window.addEventListener('load', function () {
        document.body.addEventListener('click', function (e) {
            // 从点击目标向上找最近的 <a>
            var target = e.target;
            while (target && target.nodeName !== 'A') {
                target = target.parentNode;
            }

            // 不是链接、在排除名单里、命中白名单、同域链接，都放行
            if (!target || target.nodeName !== 'A') return;
            if (hasExcludedClass(target)) return;
            if (!target.href) return;
            if (WHITELIST_KEYWORDS.some(function (kw) { return target.href.indexOf(kw) !== -1; })) return;
            if (target.hostname === window.location.hostname) return;

            e.preventDefault();

            // btoa 只支持 Latin-1，含中文等字符的链接会抛异常，这种情况直接放行
            var encodedUrl;
            try {
                encodedUrl = btoa(target.href);
            } catch (err) {
                window.open(target.href, '_blank', 'noopener');
                return;
            }

            window.open('/go-wild?target=' + encodedUrl, '_blank', 'noopener');
        });
    });
})();
