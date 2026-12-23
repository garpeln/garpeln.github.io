/**
 * 站内搜索（双击 Ctrl 或点击侧栏“搜索”唤起）
 * ------------------------------------------------------------------
 * 数据源：/other/cb-search.json（由 _pages/other/cb-search.json 生成，包含标题/日期/标签）
 * 依赖：jquery + bootstrap3-typeahead（先加载）
 * 交互细节：Esc 关闭、回车跳第一条、输入时按标题模糊匹配
 */
 $(document).ready(function() {
     var time1 = 0;
     var show = false;
     var names = new Array(); //文章名字等
     var urls = new Array(); //文章地址
     $(document).keyup(function(e) {
         var time2 = new Date().getTime();
         if (e.keyCode == 17) {
             var gap = time2 - time1;
             time1 = time2;
             if (gap < 500) {
                 if (show) {
                     $(".cb-search-tool").css("display", "none");
                     show = false;
                 } else {
                     $(".cb-search-tool").css("display", "block");
                     show = true;
                     $("#cb-search-content").val("");
                     $("#cb-search-content").focus();
                 }
                 time1 = 0;
             }
         } else if (e.keyCode == 27) {
             $(".cb-search-tool").css("display", "none");
             show = false;
             time1 = 0;
         }
     });

     $("#cb-search-content").keyup(function(e) {
         var time2 = new Date().getTime();
         if (e.keyCode == 17) {
             var gap = time2 - time1;
             time1 = time2;
             if (gap < 500) {
                 if (show) {
                     $(".cb-search-tool").css("display", "none");
                     show = false;
                 } else {
                     $(".cb-search-tool").css("display", "block");
                     show = true;
                     $("#cb-search-content").val("");
                     $("#cb-search-content").focus();
                 }
                 time1 = 0;
             }
         }
     });

     $("#cb-close-btn").click(function() {
         $(".cb-search-tool").css("display", "none");
         show = false;
         time1 = 0;
     });

    // 添加针对 input 元素的点击事件处理程序，阻止事件冒泡
    $("#cb-search-content").click(function(event) {
        event.stopPropagation();
    });
    
     $("#cb-search-btn").click(function() {
         $(".cb-search-tool").css("display", "block");
         show = true;
         $("#cb-search-content").val("");
         $("#cb-search-content").focus();
         time1 = 0;
     });

     $("#cb-search-btn-two").click(function() {
         $(".cb-search-tool").css("display", "block");
         show = true;
         $("#cb-search-content").val("");
         $("#cb-search-content").focus();
         time1 = 0;
     });

     $.getJSON("/other/cb-search.json").done(function(data) {
         if (data.code == 0) {
             for (var index in data.data) {
                 var item = data.data[index];
                 names.push(item.title);
                 urls.push(item.url);
             }

             $("#cb-search-content").typeahead({
                 source: names,

                 afterSelect: function(item) {
                     $(".cb-search-tool").css("display", "none");
                     show = false;
                     window.location.href = (urls[names.indexOf(item)]);
                     return item;
                 }
             });
         }
     });

 });
