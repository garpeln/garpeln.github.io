/**
 * 全站主交互脚本
 * ------------------------------------------------------------------
 * 1. 返回顶部按钮、滚动时右栏悬浮元素的样式切换
 * 2. 代码块美化（prettify + 行号）
 * 3. 站外链接统一新窗口打开（并补 rel="noopener"）
 * 4. 顶部阅读进度条
 * 依赖：jquery.js、stickUp.min.js、prettify/prettify.js（加载顺序见 _includes/js_include.html）
 */
$(document).ready(function () {

    $(function () {
        // 向下滚动超过 150px 后，让返回顶部 / 二维码 / 主题按钮上浮
        $(window).scroll(function () {
            if ($(window).scrollTop() > 150) {
                $("#backtotop").addClass("showme");
                $("#qrcodeBtn, #qrcode").addClass("qrcodeMoveTop");
                $("#themeModel").addClass("themeModelMoveTop");
            } else {
                $("#backtotop").removeClass("showme");
                $("#qrcodeBtn, #qrcode").removeClass("qrcodeMoveTop");
                $("#themeModel").removeClass("themeModelMoveTop");
            }
        });

        $("#backtotop").click(function () {
            $('body,html').animate({ scrollTop: 0 }, 400);
            return false;
        });

        // 代码块：加行号并由 prettify 重新着色
        $("pre").addClass("prettyprint linenums");
        if (typeof prettyPrint === 'function') {
            prettyPrint();
        }

        // 顶部导航吸附（当前模板里没有 .navbar-wrapper，存在时才执行）
        if ($('.navbar-wrapper').length) {
            $('.navbar-wrapper').stickUp();
        }
    });

    // 站外链接统一新窗口打开，并补上 rel 防止 window.opener 泄漏
    $('a[href^="http"]').each(function () {
        if ($(this).attr('href').indexOf(window.location.hostname) === -1) {
            $(this).attr({ target: '_blank', rel: 'noopener noreferrer' });
        }
    });
});

// 顶部阅读进度条：滚动距离 / 可滚动总高度
$(window).scroll(function () {
    var scrollTop = $(window).scrollTop(),
        docHeight = $(document).height(),
        winHeight = $(window).height(),
        scrollable = docHeight - winHeight;

    if (scrollable <= 0) return;   // 页面不足一屏时不更新，避免负数与除零

    var scrollPercent = (scrollTop / scrollable * 100).toFixed(1);
    $("#percentageCounter").css({ width: scrollPercent + "%" });
}).trigger("scroll");
