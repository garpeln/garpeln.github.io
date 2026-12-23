/**
 * 左侧栏日历卡片
 * ------------------------------------------------------------------
 * 依赖：lunar.min.js（农历数据，必须在自己的脚本之前加载）
 * 输出：_layouts/default.html 里 #calendar-week / #calendar-date / #calendar-solar /
 *       #calendar-lunar / #calendar-main 这几个节点
 * 时区：内部按北京时间（UTC+8）计算，换时区要改下面的 8 * 3600000
 */
function renderCalendar() {
  const calendar = document.getElementById("card-calendar");
  if (!calendar) return;

  const now = new Date();
  // 北京时间
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const shanghaiNow = new Date(utc + 8 * 3600000);

  const year = shanghaiNow.getFullYear();
  const month = shanghaiNow.getMonth(); // 0~11
  const date = shanghaiNow.getDate();
  const weekDay = shanghaiNow.getDay(); // 0周日

  const monthStr = `${month + 1}月`;
  const weekStr = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"][weekDay];

  // 一年第几天
  const start = new Date(year, 0, 1);
  const dayOfYear = Math.ceil((shanghaiNow - start) / (1000 * 60 * 60 * 24));

  // 周数
  const weekNum = Math.ceil((dayOfYear + start.getDay()) / 7);

  // 填充左侧文字
  calendar.querySelector("#calendar-week").innerText = `${year.toString().slice(-2)}年${monthStr} ${weekStr}`;
  calendar.querySelector("#calendar-date").innerText = String(date).padStart(2, "0");
  calendar.querySelector("#calendar-solar").innerText = `第${weekNum}周 第${dayOfYear}天`;

  // 农历
  let lunarText = "农历加载失败";
  try {
    const lunar = Lunar.fromDate(shanghaiNow);
    lunarText = `${lunar.getYearInGanZhi()}年 ${lunar.getMonthInChinese()}月${lunar.getDayInChinese()}`;
  } catch (err) {
    console.error("农历转换异常：", err);
  }
  calendar.querySelector("#calendar-lunar").innerText = lunarText;

  // 渲染右侧日历网格
  const container = calendar.querySelector("#calendar-main");
  container.innerHTML = "";

  // 表头
  const weekHeader = document.createElement("div");
  weekHeader.className = "calendar-rh";
  const weekTitles = ["日", "一", "二", "三", "四", "五", "六"];
  weekTitles.forEach(t => {
    const cell = document.createElement("div");
    cell.className = "calendar-d" + weekTitles.indexOf(t);
    const a = document.createElement("a");
    a.innerText = t;
    cell.appendChild(a);
    weekHeader.appendChild(cell);
  });
  container.appendChild(weekHeader);

  // 当月第一天
  const firstDay = new Date(year, month, 1);
  const firstWeek = firstDay.getDay();
  // 当月总天数
  const lastDay = new Date(year, month + 1, 0).getDate();

  let currentDay = 1;
  // 一共6行日历
  for (let r = 0; r < 6; r++) {
    const row = document.createElement("div");
    row.className = "calendar-r" + r;

    for (let c = 0; c < 7; c++) {
      const cell = document.createElement("div");
      cell.className = "calendar-d" + c;

      const a = document.createElement("a");
      if (r === 0 && c < firstWeek) {
        // 空白占位
        a.innerText = "";
      } else if (currentDay <= lastDay) {
        a.innerText = currentDay;
        if (currentDay === date) {
          a.classList.add("now");
        }
        currentDay++;
      } else {
        a.innerText = "";
      }
      cell.appendChild(a);
      row.appendChild(cell);
    }
    container.appendChild(row);
    if (currentDay > lastDay) break;
  }
}

// 页面加载执行
document.addEventListener("DOMContentLoaded", renderCalendar);
