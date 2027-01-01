/*
 * 健康记录插件 (Health Record Plugin)
 * 版本：0.9.0
 * 作者：duany
 * 许可证：MIT
 */

var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

var main_exports = {};
__export(main_exports, {
  default: () => HealthRecordPlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian = require("obsidian");

var LOG = "健康记录：";
var VIEW_TYPE_HEALTH = "health-record-view";

var I18N = {
  "zh-CN": {
    "log.prefix": "健康记录：",
    "view.title": "健康记录",
    "ribbon.open": "健康记录",
    "cmd.open": "打开健康记录",
    "cmd.recordWater": "记一杯水",
    "cmd.recordToilet": "记一次如厕",
    "cmd.recordBreakfast": "记早餐",
    "cmd.recordLunch": "记午餐",
    "cmd.recordDinner": "记晚餐",
    "cmd.recordSnack": "记加餐",
    "cmd.sleepOnset": "记录入睡",
    "cmd.sleepWake": "记录起床",
    "cmd.lastNight": "记昨晚的睡眠（补记）",
    "cmd.undo": "撤销上一条记录",
    "cmd.manual": "补记一条",
    "cmd.openFile": "打开当前记录文件",
    "hue.water": "水蓝",
    "hue.orange": "橙",
    "hue.purple": "紫",
    "hue.green": "绿",
    "hue.slate": "青灰",
    "hue.coral": "珊瑚",
    "hue.pink": "粉",
    "hue.grass": "草绿",
    "unit.min": "{m}分",
    "unit.hour": "{h}小时",
    "unit.hourMin": "{h}小时{m}分",
    "unit.minShort": "分",
    "unit.hourShort": "小时",
    "unit.hourMinShort": "小时{m}分",
    "date.monthLabel": "{y}年{m}月",
    "date.dayLabel": "{m}月{d}日",
    "metric.sleep": "睡眠",
    "metric.count": "条数",
    "metric.entries": "{n} 条",
    "metric.times": "{n} 次",
    "trend.empty": "这段时间的记录不足，画不出趋势",
    "bars.none": "未记",
    "bars.pendingWide": "{onset} → 未记",
    "bars.noWake": "未记起床",
    "bars.noSleep": "没有睡眠记录",
    "bars.durParen": "（{d}）",
    "panel.log": "记录",
    "panel.list": "明细",
    "panel.sleep": "睡眠",
    "panel.count": "次数",
    "panel.matrix": "计数",
    "panel.gaps": "缺口",
    "panel.rank": "最短",
    "tab.today": "今日",
    "tab.last7": "近 7 天",
    "tab.thisWeek": "本周",
    "tab.last30": "近 30 天",
    "tab.thisMonth": "本月",
    "nav.prev": "上一段",
    "nav.next": "下一段",
    "nav.backRecent": "回到最近",
    "nav.backPeriod": "回到本期",
    "render.failTitle": "读取失败",
    "render.failSub": "请重新打开侧边栏",
    "day.prev": "前一天",
    "day.next": "后一天",
    "day.backToday": "返回今天",
    "header.makeup": "补记",
    "ov.noYesterday": "昨日未记",
    "ov.noBaseTitle": "昨天没有记录，无从对比",
    "ov.vsSameTime": "与昨日同时刻相比",
    "ov.vsFullDay": "与昨日全天相比",
    "ov.sleep": "睡眠",
    "ov.noPrevNight": "前晚未记",
    "ov.vsPrevNight": "与前一晚相比",
    "ov.records": "日常记录",
    "ov.hint": "从今天记起，明天这里就能和今天比",
    "sleep.noWakeNight": "这一晚没记起床",
    "sleep.asleepLastNight": "昨夜已入睡",
    "sleep.asleepTonight": "今晚已入睡",
    "sleep.staleWarn": "只记了入睡，已经过去 {h} 小时——不再自动接起床，点「补上起床」把时刻填进去",
    "sleep.fillWake": "补上起床",
    "sleep.recordWake": "记录起床",
    "sleep.edit": "修改",
    "sleep.oddWarn": "这个时长不像真的，多半是某一头记错了",
    "sleep.none": "尚未记录睡眠",
    "sleep.makeupNight": "补记这一晚",
    "sleep.hint": "睡前不用点；醒来点「我醒了」，入睡照上一晚填，不准就改",
    "sleep.iWoke": "我醒了",
    "night.own": "{date} 那一晚",
    "night.borrowed": "{date} 夜里",
    "quick.title": "快速记录",
    "quick.undo": "撤销",
    "quick.manage": "管理类型",
    "quick.aria": "记录{name}（今天已 {n} 次）",
    "quick.tooltip": "{name}：今天 {n} 次",
    "list.title": "{date}明细",
    "list.emptyTitle": "这一天还没有记录",
    "list.emptySub": "上面的按钮点一下就记下来了",
    "list.pendingWake": "{type}（待记起床）",
    "period.dawn": "凌晨",
    "period.morning": "上午",
    "period.afternoon": "下午",
    "period.evening": "晚上",
    "list.unregistered": "类型未注册",
    "list.locate": "在原文里定位",
    "list.edit": "修改",
    "list.delete": "删除",
    "list.deleteConfirm": "再点一次确认删除",
    "stat.avgSleep": "平均睡眠",
    "stat.sleepDays": "记了睡眠",
    "stat.records": "记录条数",
    "stat.recordsVal": "{n} 条",
    "stat.recordedDays": "有记录",
    "stat.recordedDaysVal": "{a} / {b} 天",
    "stat.hint": "这段时间还没有记录，记几天后这里就有图可看了",
    "delta.days": "{n} 天",
    "delta.entries": "{n} 条",
    "sp.note": "最短 {min} · 最长 {max}",
    "sp.pending": " · {n} 晚未记起床",
    "sp.noneFull": "还没有记全的晚上",
    "sp.title": "入睡 → 起床",
    "cp.title": "次数",
    "cp.summary": "平均 {avg} · 最高 {max} · {n} / {total} 天有",
    "cp.empty": "这段时间还没有可统计的记录",
    "week.notYet": "这一周还没到，先看本周或往回翻",
    "mx.title": "计数",
    "mx.noTypes": "没有在显示的类型，去今日页的「管理类型」里打开一个或新建一个",
    "mx.note": "格子里是当天的条数",
    "gap.wholeDay": "整天没记",
    "gap.noWake": "未记起床",
    "gap.unknown": "{n} 行类型不在清单里，没计入统计",
    "gap.title": "缺口",
    "gap.count": "{n} 处",
    "gap.allDone": "这段时间每天都记上了",
    "gap.fixNight": "补这一晚",
    "month.notYet": "这个月还没到，往回翻一个月",
    "rank.title": "最短的几晚",
    "rank.tooFew": "记全三晚才有得排，现在只有{n}晚",
    "rank.note": "点一行改那一晚",
    "rank.best": "最长的几晚：",
    "file.notFound": "找不到这份记录文件，可能刚被改名或删掉",
    "file.openFail": "打不开记录文件：{msg}",
    "picker.dateTitle": "选择日期",
    "picker.today": "今天",
    "picker.yesterday": "昨天",
    "picker.dayBefore": "前天",
    "picker.threeDays": "大前天",
    "picker.prevMonth": "上一月",
    "picker.nextMonth": "下一月",
    "picker.timeTitle": "选择时间",
    "picker.now": "现在",
    "picker.hour": "时",
    "picker.minute": "分",
    "picker.cancel": "取消",
    "picker.ok": "确定",
    "edit.titleEdit": "修改记录",
    "edit.titleNew": "补记一条",
    "edit.type": "类型",
    "edit.dateSleep": "日期（填入睡那晚）",
    "edit.date": "日期",
    "edit.onset": "入睡时间",
    "edit.onsetPicker": "选择入睡时间",
    "edit.onsetSuggested": "按上一晚 {onset} 填的，不准就在上面改",
    "edit.onsetTip": "记不准就选个整点，比空着强",
    "edit.wake": "起床时间",
    "edit.wakePicker": "选择起床时间",
    "edit.time": "时间",
    "edit.timePicker": "选择时间",
    "edit.content": "内容（可留空）",
    "edit.note": "备注（可留空）",
    "edit.notePh": "记一句",
    "edit.previewEmpty": "填完入睡和起床，这里会算出这一觉多长",
    "edit.preview": "这一觉 {d}（{onset} → {wake}）",
    "edit.previewOdd": "——是不是有一头记错了？",
    "edit.save": "保存",
    "edit.cancel": "取消",
    "err.dateFormat": "日期格式应为 YYYY-MM-DD",
    "err.future": "未来的日子还没有可记的",
    "err.changeDate": "修改记录不能换日期：请先删除，再补记到目标日期",
    "err.onsetFormat": "入睡时间格式应为 HH:MM",
    "err.wakeFormat": "起床时间格式应为 HH:MM",
    "err.sameTime": "起床与入睡是同一时刻，请检查",
    "err.timeFormat": "时间格式应为 HH:MM",
    "edit.updated": "已修改",
    "edit.recorded": "已记录",
    "edit.saveFail": "保存失败",
    "err.recordGone": "记录已被修改或不存在，请刷新后重试",
    "err.unsafe": "文件结构不完整或记录下有附注，请在原文件中核对",
    "err.busy": "目录或文件已变化，请确认设置后重试",
    "err.duplicate": "这一晚已有睡眠，请编辑原记录",
    "err.draft": "有未保存的更改，再次关闭将放弃更改",
    "err.read": "读取失败，已停止操作，请检查同步后重试",
    "err.invalidSleep": "时间异常，请核对",
    "types.title": "记录类型",
    "types.intro": "睡眠固定记「入睡 + 起床」两个时刻，其余都是计数型。类型名就是写进 Markdown 的那一列，改名等于换一个新类型，所以只能删不能改。",
    "types.sleepSummary": "双时刻类型 · 锁定",
    "types.hidden": "已隐藏",
    "types.askSummary": "记时问内容",
    "types.countSummary": "计数类型",
    "types.moveUp": "上移",
    "types.moveDown": "下移",
    "types.icon": "图标",
    "types.iconAria": "图标 {name}",
    "types.color": "颜色",
    "types.show": "显示出来",
    "types.hide": "先隐藏",
    "types.noAsk": "不问内容",
    "types.ask": "问内容",
    "types.confirmDelete": "确认删除",
    "types.delete": "删除",
    "types.deleteNote": "再点一次「确认删除」。文件里已有的「{name}」行原样留着，只是不再被读出来统计。",
    "types.newLabel": "新建计数类型",
    "types.newPh": "名字，例如 运动 / 吃药",
    "types.add": "添加",
    "types.emptyName": "类型名为空",
    "types.exists": "「{name}」已经存在",
    "types.limit": "类型最多 16 个，先删掉几个再加",
    "types.added": "已添加「{name}」，点网格里的格子即可记录",
    "types.newNote": "名字最多 8 个字，不能含竖线。全部类型合计最多 16 个（含睡眠），加完想换图标和颜色，点它的名字展开就有。",
    "settings.display": "显示",
    "settings.range.name": "本周 / 本月怎么算",
    "settings.range.desc": "只影响周、月统计，不改变记录或归档方式。",
    "settings.range.rolling": "动态（近 7 天 / 近 30 天）",
    "settings.range.calendar": "按日历（本周 / 本月）",
    "settings.storage": "归档与位置",
    "settings.period.name": "归档周期",
    "settings.period.desc": "切换只决定以后往哪个文件下笔，老文件原样留着、照样读得出来。",
    "settings.period.month": "按月（{name}）",
    "settings.period.year": "按年（{name}）",
    "settings.root": "仓库根目录",
    "settings.currentAuto": "（当前，第一次记录时自动创建）",
    "settings.folder.name": "记录位置",
    "settings.folder.desc": "只读取所选目录，不移动旧文件。备份请另存。重新扫描可查找含日期和记录的年份开头或 Health Records 文件。",
    "settings.rescan": "重新扫描",
    "settings.scanning": "扫描中…",
    "settings.adopted": "已按扫描结果定位记录文件",
    "settings.scanFail": "扫描失败",
    "notice.saveFail": "设置保存失败",
    "notice.noDotDot": "存储目录不允许包含 .. 段",
    "notice.openViewFail": "无法打开视图，请重启 Obsidian 后重试",
    "notice.noType": "类型不存在：{type}",
    "notice.recordFail": "记录失败：{msg}",
    "notice.onsetDoneTonight": "今晚的入睡已经记过了",
    "notice.onsetDoneLastNight": "昨晚的入睡已经记过了",
    "notice.nightComplete": "这一晚已经记全了（{onset} → {wake}），要补请用补记",
    "notice.onset": "入睡 {onset}",
    "notice.onsetOther": "记在 {date} 那一晚：入睡 {onset}",
    "notice.staleFirst": "这一晚的起床一直没记，先把这一条补上",
    "notice.sameMinute": "入睡与起床同为 {time}，先把入睡时刻改一下",
    "notice.wake": "起床 {time}",
    "notice.deleted": "已删除",
    "notice.deleteFail": "删除失败",
    "notice.nothingToUndo": "没有可撤销的记录",
    "notice.undoGone": "该记录已被修改或删除",
    "notice.undone": "已撤销",
    "notice.undoFail": "撤销失败",
    "notice.openFileFail": "打开记录文件失败：{msg}",
    "weekday.short": "一,二,三,四,五,六,日",
    "weekday.long": "周{w}"
  },
  "zh-TW": {
    "log.prefix": "健康記錄：",
    "view.title": "健康記錄",
    "ribbon.open": "健康記錄",
    "cmd.open": "開啟健康記錄",
    "cmd.recordWater": "記一杯水",
    "cmd.recordToilet": "記一次如廁",
    "cmd.recordBreakfast": "記早餐",
    "cmd.recordLunch": "記午餐",
    "cmd.recordDinner": "記晚餐",
    "cmd.recordSnack": "記加餐",
    "cmd.sleepOnset": "記錄入睡",
    "cmd.sleepWake": "記錄起床",
    "cmd.lastNight": "記昨晚的睡眠（補記）",
    "cmd.undo": "撤銷上一條記錄",
    "cmd.manual": "補記一條",
    "cmd.openFile": "開啟當前記錄檔案",
    "hue.water": "水藍",
    "hue.orange": "橙",
    "hue.purple": "紫",
    "hue.green": "綠",
    "hue.slate": "青灰",
    "hue.coral": "珊瑚",
    "hue.pink": "粉",
    "hue.grass": "草綠",
    "unit.min": "{m}分",
    "unit.hour": "{h}小時",
    "unit.hourMin": "{h}小時{m}分",
    "unit.minShort": "分",
    "unit.hourShort": "小時",
    "unit.hourMinShort": "小時{m}分",
    "date.monthLabel": "{y}年{m}月",
    "date.dayLabel": "{m}月{d}日",
    "metric.sleep": "睡眠",
    "metric.count": "條數",
    "metric.entries": "{n} 條",
    "metric.times": "{n} 次",
    "trend.empty": "這段時間的記錄不足，畫不出趨勢",
    "bars.none": "未記",
    "bars.pendingWide": "{onset} → 未記",
    "bars.noWake": "未記起床",
    "bars.noSleep": "沒有睡眠記錄",
    "bars.durParen": "（{d}）",
    "panel.log": "記錄",
    "panel.list": "明細",
    "panel.sleep": "睡眠",
    "panel.count": "次數",
    "panel.matrix": "計數",
    "panel.gaps": "缺口",
    "panel.rank": "最短",
    "tab.today": "今日",
    "tab.last7": "近 7 天",
    "tab.thisWeek": "本週",
    "tab.last30": "近 30 天",
    "tab.thisMonth": "本月",
    "nav.prev": "上一段",
    "nav.next": "下一段",
    "nav.backRecent": "回到最近",
    "nav.backPeriod": "回到本期",
    "render.failTitle": "讀取失敗",
    "render.failSub": "請重新開啟側邊欄",
    "day.prev": "前一天",
    "day.next": "後一天",
    "day.backToday": "返回今天",
    "header.makeup": "補記",
    "ov.noYesterday": "昨日未記",
    "ov.noBaseTitle": "昨天沒有記錄，無從對比",
    "ov.vsSameTime": "與昨日同時刻相比",
    "ov.vsFullDay": "與昨日全天相比",
    "ov.sleep": "睡眠",
    "ov.noPrevNight": "前晚未記",
    "ov.vsPrevNight": "與前一晚相比",
    "ov.records": "日常記錄",
    "ov.hint": "從今天記起，明天這裡就能和今天比",
    "sleep.noWakeNight": "這一晚沒記起床",
    "sleep.asleepLastNight": "昨夜已入睡",
    "sleep.asleepTonight": "今晚已入睡",
    "sleep.staleWarn": "只記了入睡，已經過去 {h} 小時——不再自動接起床，點「補上起床」把時刻填進去",
    "sleep.fillWake": "補上起床",
    "sleep.recordWake": "記錄起床",
    "sleep.edit": "修改",
    "sleep.oddWarn": "這個時長不像真的，多半是某一頭記錯了",
    "sleep.none": "尚未記錄睡眠",
    "sleep.makeupNight": "補記這一晚",
    "sleep.hint": "睡前不用點；醒來點「我醒了」，入睡照上一晚填，不準就改",
    "sleep.iWoke": "我醒了",
    "night.own": "{date} 那一晚",
    "night.borrowed": "{date} 夜裡",
    "quick.title": "快速記錄",
    "quick.undo": "撤銷",
    "quick.manage": "管理類型",
    "quick.aria": "記錄{name}（今天已 {n} 次）",
    "quick.tooltip": "{name}：今天 {n} 次",
    "list.title": "{date}明細",
    "list.emptyTitle": "這一天還沒有記錄",
    "list.emptySub": "上面的按鈕點一下就記下來了",
    "list.pendingWake": "{type}（待記起床）",
    "period.dawn": "凌晨",
    "period.morning": "上午",
    "period.afternoon": "下午",
    "period.evening": "晚上",
    "list.unregistered": "類型未註冊",
    "list.locate": "在原文裡定位",
    "list.edit": "修改",
    "list.delete": "刪除",
    "list.deleteConfirm": "再點一次確認刪除",
    "stat.avgSleep": "平均睡眠",
    "stat.sleepDays": "記了睡眠",
    "stat.records": "記錄條數",
    "stat.recordsVal": "{n} 條",
    "stat.recordedDays": "有記錄",
    "stat.recordedDaysVal": "{a} / {b} 天",
    "stat.hint": "這段時間還沒有記錄，記幾天後這裡就有圖可看了",
    "delta.days": "{n} 天",
    "delta.entries": "{n} 條",
    "sp.note": "最短 {min} · 最長 {max}",
    "sp.pending": " · {n} 晚未記起床",
    "sp.noneFull": "還沒有記全的晚上",
    "sp.title": "入睡 → 起床",
    "cp.title": "次數",
    "cp.summary": "平均 {avg} · 最高 {max} · {n} / {total} 天有",
    "cp.empty": "這段時間還沒有可統計的記錄",
    "week.notYet": "這一週還沒到，先看本週或往回翻",
    "mx.title": "計數",
    "mx.noTypes": "沒有在顯示的類型，去今日頁的「管理類型」裡開啟一個或新建一個",
    "mx.note": "格子裡是當天的條數",
    "gap.wholeDay": "整天沒記",
    "gap.noWake": "未記起床",
    "gap.unknown": "{n} 行類型不在清單裡，沒計入統計",
    "gap.title": "缺口",
    "gap.count": "{n} 處",
    "gap.allDone": "這段時間每天都記上了",
    "gap.fixNight": "補這一晚",
    "month.notYet": "這個月還沒到，往回翻一個月",
    "rank.title": "最短的幾晚",
    "rank.tooFew": "記全三晚才有得排，現在只有{n}晚",
    "rank.note": "點一行改那一晚",
    "rank.best": "最長的幾晚：",
    "file.notFound": "找不到這份記錄檔案，可能剛被改名或刪掉",
    "file.openFail": "打不開記錄檔案：{msg}",
    "picker.dateTitle": "選擇日期",
    "picker.today": "今天",
    "picker.yesterday": "昨天",
    "picker.dayBefore": "前天",
    "picker.threeDays": "大前天",
    "picker.prevMonth": "上一月",
    "picker.nextMonth": "下一月",
    "picker.timeTitle": "選擇時間",
    "picker.now": "現在",
    "picker.hour": "時",
    "picker.minute": "分",
    "picker.cancel": "取消",
    "picker.ok": "確定",
    "edit.titleEdit": "修改記錄",
    "edit.titleNew": "補記一條",
    "edit.type": "類型",
    "edit.dateSleep": "日期（填入睡那晚）",
    "edit.date": "日期",
    "edit.onset": "入睡時間",
    "edit.onsetPicker": "選擇入睡時間",
    "edit.onsetSuggested": "按上一晚 {onset} 填的，不準就在上面改",
    "edit.onsetTip": "記不準就選個整點，比空著強",
    "edit.wake": "起床時間",
    "edit.wakePicker": "選擇起床時間",
    "edit.time": "時間",
    "edit.timePicker": "選擇時間",
    "edit.content": "內容（可留空）",
    "edit.note": "備註（可留空）",
    "edit.notePh": "記一句",
    "edit.previewEmpty": "填完入睡和起床，這裡會算出這一覺多長",
    "edit.preview": "這一覺 {d}（{onset} → {wake}）",
    "edit.previewOdd": "——是不是有一頭記錯了？",
    "edit.save": "儲存",
    "edit.cancel": "取消",
    "err.dateFormat": "日期格式應為 YYYY-MM-DD",
    "err.future": "未來的日子還沒有可記的",
    "err.changeDate": "修改記錄不能換日期：請先刪除，再補記到目標日期",
    "err.onsetFormat": "入睡時間格式應為 HH:MM",
    "err.wakeFormat": "起床時間格式應為 HH:MM",
    "err.sameTime": "起床與入睡是同一時刻，請檢查",
    "err.timeFormat": "時間格式應為 HH:MM",
    "edit.updated": "已修改",
    "edit.recorded": "已記錄",
    "edit.saveFail": "儲存失敗",
    "err.recordGone": "記錄已被修改或不存在，請重新整理後重試",
    "err.unsafe": "檔案結構不完整或記錄下有附註，請在原檔案中核對",
    "err.busy": "目錄或檔案已變更，請確認設定後重試",
    "err.duplicate": "這一晚已有睡眠，請編輯原記錄",
    "err.draft": "有未儲存的變更，再次關閉將放棄變更",
    "err.read": "讀取失敗，已停止操作，請檢查同步後重試",
    "err.invalidSleep": "時間異常，請核對",
    "types.title": "記錄類型",
    "types.intro": "睡眠固定記「入睡 + 起床」兩個時刻，其餘都是計數型。類型名就是寫進 Markdown 的那一列，改名等於換一個新類型，所以只能刪不能改。",
    "types.sleepSummary": "雙時刻類型 · 鎖定",
    "types.hidden": "已隱藏",
    "types.askSummary": "記時問內容",
    "types.countSummary": "計數類型",
    "types.moveUp": "上移",
    "types.moveDown": "下移",
    "types.icon": "圖示",
    "types.iconAria": "圖示 {name}",
    "types.color": "顏色",
    "types.show": "顯示出來",
    "types.hide": "先隱藏",
    "types.noAsk": "不問內容",
    "types.ask": "問內容",
    "types.confirmDelete": "確認刪除",
    "types.delete": "刪除",
    "types.deleteNote": "再點一次「確認刪除」。檔案裡已有的「{name}」行原樣留著，只是不再被讀出來統計。",
    "types.newLabel": "新建計數類型",
    "types.newPh": "名字，例如 運動 / 吃藥",
    "types.add": "新增",
    "types.emptyName": "類型名為空",
    "types.exists": "「{name}」已經存在",
    "types.limit": "類型最多 16 個，先刪掉幾個再加",
    "types.added": "已新增「{name}」，點網格里的格子即可記錄",
    "types.newNote": "名字最多 8 個字，不能含豎線。全部類型合計最多 16 個（含睡眠），加完想換圖示和顏色，點它的名字展開就有。",
    "settings.display": "顯示",
    "settings.range.name": "本週 / 本月怎麼算",
    "settings.range.desc": "只影響週、月統計，不改變記錄或歸檔方式。",
    "settings.range.rolling": "動態（近 7 天 / 近 30 天）",
    "settings.range.calendar": "按日曆（本週 / 本月）",
    "settings.storage": "歸檔與位置",
    "settings.period.name": "歸檔週期",
    "settings.period.desc": "切換隻決定以後往哪個檔案下筆，老檔案原樣留著、照樣讀得出來。",
    "settings.period.month": "按月（{name}）",
    "settings.period.year": "按年（{name}）",
    "settings.root": "儲存庫根目錄",
    "settings.currentAuto": "（當前，第一次記錄時自動建立）",
    "settings.folder.name": "記錄位置",
    "settings.folder.desc": "只讀取所選目錄，不移動舊檔案。備份請另存。重新掃描可尋找含日期與記錄的年份開頭或 Health Records 檔案。",
    "settings.rescan": "重新掃描",
    "settings.scanning": "掃描中…",
    "settings.adopted": "已按掃描結果定位記錄檔案",
    "settings.scanFail": "掃描失敗",
    "notice.saveFail": "設定儲存失敗",
    "notice.noDotDot": "儲存目錄不允許包含 .. 段",
    "notice.openViewFail": "無法開啟檢視，請重啟 Obsidian 後重試",
    "notice.noType": "類型不存在：{type}",
    "notice.recordFail": "記錄失敗：{msg}",
    "notice.onsetDoneTonight": "今晚的入睡已經記過了",
    "notice.onsetDoneLastNight": "昨晚的入睡已經記過了",
    "notice.nightComplete": "這一晚已經記全了（{onset} → {wake}），要補請用補記",
    "notice.onset": "入睡 {onset}",
    "notice.onsetOther": "記在 {date} 那一晚：入睡 {onset}",
    "notice.staleFirst": "這一晚的起床一直沒記，先把這一條補上",
    "notice.sameMinute": "入睡與起床同為 {time}，先把入睡時刻改一下",
    "notice.wake": "起床 {time}",
    "notice.deleted": "已刪除",
    "notice.deleteFail": "刪除失敗",
    "notice.nothingToUndo": "沒有可撤銷的記錄",
    "notice.undoGone": "該記錄已被修改或刪除",
    "notice.undone": "已撤銷",
    "notice.undoFail": "撤銷失敗",
    "notice.openFileFail": "開啟記錄檔案失敗：{msg}",
    "weekday.short": "一,二,三,四,五,六,日",
    "weekday.long": "週{w}"
  },
  en: {
    "log.prefix": "Health Record: ",
    "view.title": "Health Record",
    "ribbon.open": "Health Record",
    "cmd.open": "Open Health Record",
    "cmd.recordWater": "Log a glass of water",
    "cmd.recordToilet": "Log a bathroom visit",
    "cmd.recordBreakfast": "Log breakfast",
    "cmd.recordLunch": "Log lunch",
    "cmd.recordDinner": "Log dinner",
    "cmd.recordSnack": "Log a snack",
    "cmd.sleepOnset": "Log bedtime",
    "cmd.sleepWake": "Log wake-up",
    "cmd.lastNight": "Log last night's sleep (make-up)",
    "cmd.undo": "Undo last record",
    "cmd.manual": "Add a past record",
    "cmd.openFile": "Open current record file",
    "hue.water": "Sky blue",
    "hue.orange": "Orange",
    "hue.purple": "Purple",
    "hue.green": "Green",
    "hue.slate": "Slate",
    "hue.coral": "Coral",
    "hue.pink": "Pink",
    "hue.grass": "Lime",
    "unit.min": "{m}m",
    "unit.hour": "{h}h",
    "unit.hourMin": "{h}h {m}m",
    "unit.minShort": "m",
    "unit.hourShort": "h",
    "unit.hourMinShort": "h {m}m",
    "date.monthLabel": "{mon} {y}",
    "date.dayLabel": "{mon} {d}",
    "weekday.short": "Mon,Tue,Wed,Thu,Fri,Sat,Sun",
    "weekday.long": "{w}",
    "metric.sleep": "Sleep",
    "metric.count": "Entries",
    "metric.entries": "{n}",
    "metric.times": "{n}×",
    "trend.empty": "Not enough records in this range to draw a trend",
    "bars.none": "None",
    "bars.pendingWide": "{onset} → ?",
    "bars.noWake": "no wake time",
    "bars.noSleep": "No sleep logged",
    "bars.durParen": " ({d})",
    "panel.log": "Log",
    "panel.list": "Details",
    "panel.sleep": "Sleep",
    "panel.count": "Counts",
    "panel.matrix": "Grid",
    "panel.gaps": "Gaps",
    "panel.rank": "Shortest",
    "tab.today": "Today",
    "tab.last7": "Last 7 days",
    "tab.thisWeek": "This week",
    "tab.last30": "Last 30 days",
    "tab.thisMonth": "This month",
    "nav.prev": "Previous",
    "nav.next": "Next",
    "nav.backRecent": "Back to latest",
    "nav.backPeriod": "Back to current",
    "render.failTitle": "Failed to load",
    "render.failSub": "Please reopen the sidebar",
    "day.prev": "Previous day",
    "day.next": "Next day",
    "day.backToday": "Back to today",
    "header.makeup": "Add past",
    "ov.noYesterday": "None yesterday",
    "ov.noBaseTitle": "Nothing logged yesterday to compare with",
    "ov.vsSameTime": "Compared with yesterday at this time",
    "ov.vsFullDay": "Compared with all of yesterday",
    "ov.sleep": "Sleep",
    "ov.noPrevNight": "No prior night",
    "ov.vsPrevNight": "Compared with the night before",
    "ov.records": "Non-sleep logs",
    "ov.hint": "Log today — compare here tomorrow",
    "sleep.noWakeNight": "No wake time for this night",
    "sleep.asleepLastNight": "Asleep since last night",
    "sleep.asleepTonight": "Asleep tonight",
    "sleep.staleWarn": "Only bedtime was logged, {h} hours ago — it won't be paired with a wake time automatically any more. Tap \"Add wake time\" to fill it in",
    "sleep.fillWake": "Add wake time",
    "sleep.recordWake": "Log wake-up",
    "sleep.edit": "Edit",
    "sleep.oddWarn": "This duration doesn't look right — one end was probably logged wrong",
    "sleep.none": "No sleep logged yet",
    "sleep.makeupNight": "Log this night",
    "sleep.hint": "No need to tap at bedtime — tap \"I'm awake\" when you get up; bedtime copies from the night before, edit if off",
    "sleep.iWoke": "I'm awake",
    "night.own": "Night of {date}",
    "night.borrowed": "Night of {date}",
    "quick.title": "Quick log",
    "quick.undo": "Undo",
    "quick.manage": "Manage types",
    "quick.aria": "Log {name} ({n} today)",
    "quick.tooltip": "{name}: {n} today",
    "list.title": "Details for {date}",
    "list.emptyTitle": "Nothing logged for this day",
    "list.emptySub": "Tap a button above to log something",
    "list.pendingWake": "{type} (wake time pending)",
    "period.dawn": "Early morning",
    "period.morning": "Morning",
    "period.afternoon": "Afternoon",
    "period.evening": "Evening",
    "list.unregistered": "Unknown type",
    "list.locate": "Show in file",
    "list.edit": "Edit",
    "list.delete": "Delete",
    "list.deleteConfirm": "Tap again to delete",
    "stat.avgSleep": "Avg sleep",
    "stat.sleepDays": "Sleep logged",
    "stat.records": "Records",
    "stat.recordsVal": "{n}",
    "stat.recordedDays": "Days logged",
    "stat.recordedDaysVal": "{a} / {b} days",
    "stat.hint": "Nothing logged in this range yet — after a few days of logging, charts will show up here",
    "delta.days": "{n} days",
    "delta.entries": "{n}",
    "sp.note": "Shortest {min} · Longest {max}",
    "sp.pending": " · {n} nights missing wake time",
    "sp.noneFull": "No complete nights yet",
    "sp.title": "Asleep → Awake",
    "cp.title": "Counts",
    "cp.summary": "Avg {avg} · Max {max} · {n} / {total} days",
    "cp.empty": "Nothing to count in this range yet",
    "week.notYet": "This week hasn't started yet — view the current week or go back",
    "mx.title": "Grid",
    "mx.noTypes": "No visible types. Turn one on or create one under \"Manage types\" on the Today tab",
    "mx.note": "Each cell is that day's count",
    "gap.wholeDay": "Nothing logged",
    "gap.noWake": "No wake time",
    "gap.unknown": "{n} lines with unlisted types, not counted",
    "gap.title": "Gaps",
    "gap.count": "{n}",
    "gap.allDone": "Every day in this range has records",
    "gap.fixNight": "Fix this night",
    "month.notYet": "This month hasn't started yet — go back a month",
    "rank.title": "Shortest nights",
    "rank.tooFew": "Needs three complete nights to rank; only {n} so far",
    "rank.note": "Tap a row to edit that night",
    "rank.best": "Longest nights:",
    "file.notFound": "Can't find this record file — it may have just been renamed or deleted",
    "file.openFail": "Couldn't open the record file: {msg}",
    "picker.dateTitle": "Pick a date",
    "picker.today": "Today",
    "picker.yesterday": "Yesterday",
    "picker.dayBefore": "2 days ago",
    "picker.threeDays": "3 days ago",
    "picker.prevMonth": "Previous month",
    "picker.nextMonth": "Next month",
    "picker.timeTitle": "Pick a time",
    "picker.now": "Now",
    "picker.hour": "Hour",
    "picker.minute": "Min",
    "picker.cancel": "Cancel",
    "picker.ok": "OK",
    "edit.titleEdit": "Edit record",
    "edit.titleNew": "Add a past record",
    "edit.type": "Type",
    "edit.dateSleep": "Date (the night you fell asleep)",
    "edit.date": "Date",
    "edit.onset": "Bedtime",
    "edit.onsetPicker": "Pick bedtime",
    "edit.onsetSuggested": "Filled in from the previous night ({onset}); change it above if it's off",
    "edit.onsetTip": "Not sure? Pick the nearest hour — better than leaving it blank",
    "edit.wake": "Wake time",
    "edit.wakePicker": "Pick wake time",
    "edit.time": "Time",
    "edit.timePicker": "Pick a time",
    "edit.content": "Content (optional)",
    "edit.note": "Note (optional)",
    "edit.notePh": "A short note",
    "edit.previewEmpty": "Fill in bedtime and wake time to see how long you slept",
    "edit.preview": "Slept {d} ({onset} → {wake})",
    "edit.previewOdd": " — is one of them wrong?",
    "edit.save": "Save",
    "edit.cancel": "Cancel",
    "err.dateFormat": "Date must be YYYY-MM-DD",
    "err.future": "Can't log days in the future",
    "err.changeDate": "You can't change the date of a record: delete it, then add it again on the right day",
    "err.onsetFormat": "Bedtime must be HH:MM",
    "err.wakeFormat": "Wake time must be HH:MM",
    "err.sameTime": "Wake time equals bedtime, please check",
    "err.timeFormat": "Time must be HH:MM",
    "edit.updated": "Updated",
    "edit.recorded": "Logged",
    "edit.saveFail": "Save failed",
    "err.recordGone": "The record was changed or no longer exists. Refresh and try again",
    "err.unsafe": "Check the source file for incomplete markup or attached notes.",
    "err.busy": "Storage or file changed. Check settings and retry.",
    "err.duplicate": "Sleep already logged for this night. Edit the existing record.",
    "err.draft": "Unsaved changes. Close again to discard.",
    "err.read": "Read failed. Check sync and retry.",
    "err.invalidSleep": "Check sleep times",
    "types.title": "Record types",
    "types.intro": "Sleep always records two times (bedtime + wake time); every other type is a counter. The type name is the column written into Markdown, so renaming would mean a new type — types can be deleted but not renamed.",
    "types.sleepSummary": "Two-time type · locked",
    "types.hidden": "Hidden",
    "types.askSummary": "Asks for content",
    "types.countSummary": "Counter type",
    "types.moveUp": "Move up",
    "types.moveDown": "Move down",
    "types.icon": "Icon",
    "types.iconAria": "Icon {name}",
    "types.color": "Color",
    "types.show": "Show",
    "types.hide": "Hide",
    "types.noAsk": "Don't ask content",
    "types.ask": "Ask content",
    "types.confirmDelete": "Confirm delete",
    "types.delete": "Delete",
    "types.deleteNote": "Tap \"Confirm delete\" again. Existing \"{name}\" lines in your files stay as they are; they just won't be counted any more.",
    "types.newLabel": "New counter type",
    "types.newPh": "Name, e.g. Exercise / Meds",
    "types.add": "Add",
    "types.emptyName": "Type name is empty",
    "types.exists": "\"{name}\" already exists",
    "types.limit": "At most 16 types — delete some before adding more",
    "types.added": "Added \"{name}\" — tap its tile in the grid to log it",
    "types.newNote": "Names: up to 8 characters, no vertical bar. Up to 16 types in total (including Sleep). To change the icon or color afterwards, tap its name to expand it.",
    "settings.display": "Display",
    "settings.range.name": "How \"week\" and \"month\" are counted",
    "settings.range.desc": "Only changes weekly and monthly statistics, not entries or file storage.",
    "settings.range.rolling": "Rolling (last 7 / 30 days)",
    "settings.range.calendar": "Calendar (this week / month)",
    "settings.storage": "Archive & location",
    "settings.period.name": "Archive period",
    "settings.period.desc": "Only decides which file new records go into. Old files stay as they are and are still read.",
    "settings.period.month": "Monthly ({name})",
    "settings.period.year": "Yearly ({name})",
    "settings.root": "Vault root",
    "settings.currentAuto": " (current, created on first record)",
    "settings.folder.name": "Record location",
    "settings.folder.desc": "Only the selected folder is read. Old files are not moved. Keep backups elsewhere. Rescan finds dated logs starting with a year or Health Records.",
    "settings.rescan": "Rescan",
    "settings.scanning": "Scanning…",
    "settings.adopted": "Record files located from the scan",
    "settings.scanFail": "Scan failed",
    "notice.saveFail": "Failed to save settings",
    "notice.noDotDot": "The storage folder can't contain \"..\" segments",
    "notice.openViewFail": "Couldn't open the view. Restart Obsidian and try again",
    "notice.noType": "Type doesn't exist: {type}",
    "notice.recordFail": "Couldn't log: {msg}",
    "notice.onsetDoneTonight": "Tonight's bedtime is already logged",
    "notice.onsetDoneLastNight": "Last night's bedtime is already logged",
    "notice.nightComplete": "This night is already complete ({onset} → {wake}); use \"Add a past record\" to change it",
    "notice.onset": "Asleep {onset}",
    "notice.onsetOther": "Logged on the night of {date}: asleep {onset}",
    "notice.staleFirst": "This night never got a wake time — fill that in first",
    "notice.sameMinute": "Bedtime and wake time are both {time}; change the bedtime first",
    "notice.wake": "Awake {time}",
    "notice.deleted": "Deleted",
    "notice.deleteFail": "Delete failed",
    "notice.nothingToUndo": "Nothing to undo",
    "notice.undoGone": "That record was changed or deleted",
    "notice.undone": "Undone",
    "notice.undoFail": "Undo failed",
    "notice.openFileFail": "Couldn't open the record file: {msg}"
  }
};

var I18N_LANG = "zh-CN";

function tr(key, vars) {
  const dict = I18N[I18N_LANG] || I18N["zh-CN"];
  let s = dict[key];
  if (s === undefined) s = I18N["zh-CN"][key];
  if (s === undefined) return key;
  if (!vars) return s;
  return s.replace(/\{(\w+)\}/g, (m0, name) => (vars[name] === undefined || vars[name] === null ? m0 : String(vars[name])));
}

function resolveLanguage(code) {
  if (!code || typeof code !== "string") return "en";
  const lower = code.toLowerCase();
  if (lower.indexOf("zh") !== 0) return "en";
  if (/hant|tw|hk|mo/.test(lower)) return "zh-TW";
  return "zh-CN";
}

function applyLanguage(code) {
  if (code === undefined) {
    try {
      code = typeof import_obsidian.getLanguage === "function" ? import_obsidian.getLanguage() : "en";
    } catch {
      code = "en";
    }
  }
  I18N_LANG = resolveLanguage(code);
  LOG = tr("log.prefix");
  return I18N_LANG;
}

/** 睡眠条时间轴的起点固定为 18:00：夜晚在视觉上连续，跨午夜不拆成两段 */
var NIGHT_ORIGIN = 18 * 60;

var T_SLEEP = "睡眠";
var T_WATER = "水";
var T_TOILET = "如厕";
var T_BREAKFAST = "早餐";
var T_LUNCH = "午餐";
var T_DINNER = "晚餐";
var T_SNACK = "加餐";

var BUILTIN_TYPES = [
  { name: T_SLEEP, icon: "bed", group: "sleep", short: "睡", hue: 248, locked: true },
  { name: T_WATER, icon: "droplet", group: "count", short: "水", hue: 198 }
];

function defaultTypes() {
  return BUILTIN_TYPES.map((t) => Object.assign({}, t));
}

var ICON_CHOICES = ["activity", "heart", "dumbbell", "footprints", "droplet", "utensils", "coffee", "sun", "sunrise", "moon", "star", "book-open", "pill", "smile", "zap", "leaf"];

var TYPE_MAP = {};
var TYPE_ORDER = [];

function registerType(meta) {
  if (!meta || !meta.name || TYPE_MAP[meta.name]) return;
  TYPE_MAP[meta.name] = meta;
  TYPE_ORDER.push(meta.name);
}

var HUE_PALETTE = [
  { hue: 198, get name() { return tr("hue.water"); } },
  { hue: 32, get name() { return tr("hue.orange"); } },
  { hue: 262, get name() { return tr("hue.purple"); } },
  { hue: 150, get name() { return tr("hue.green"); } },
  { hue: 205, get name() { return tr("hue.slate"); } },
  { hue: 12, get name() { return tr("hue.coral"); } },
  { hue: 320, get name() { return tr("hue.pink"); } },
  { hue: 88, get name() { return tr("hue.grass"); } }
];

function setTypes(list) {
  TYPE_MAP = {};
  TYPE_ORDER = [];
  for (const item of Array.isArray(list) ? list : []) {
    if (!item || typeof item.name !== "string") continue;
    const name = item.name.trim();
    if (!name || TYPE_MAP[name]) continue;
    const builtin = BUILTIN_TYPES.find((t) => t.name === name);
    if (builtin) {
      registerType(Object.assign({}, builtin, {
        icon: item.icon || builtin.icon,
        hue: Number.isFinite(item.hue) ? item.hue : builtin.hue,
        ask: item.ask !== undefined ? !!item.ask : !!builtin.ask,
        on: item.on !== false
      }));
      continue;
    }
    const slot = TYPE_ORDER.length % HUE_PALETTE.length;
    registerType({ name, icon: item.icon || "activity", group: "count", short: (item.short || name).slice(0, 3), hue: Number.isFinite(item.hue) ? item.hue : HUE_PALETTE[slot].hue, ask: !!item.ask, on: item.on !== false });
  }
  if (!TYPE_MAP[T_SLEEP]) registerType(Object.assign({}, BUILTIN_TYPES[0]));
}

setTypes(defaultTypes());

function typeMeta(name) {
  return TYPE_MAP[name] || null;
}

function isSleepType(name) {
  const meta = TYPE_MAP[name];
  return !!meta && meta.group === "sleep";
}

function countTypes() {
  return TYPE_ORDER.filter((n) => TYPE_MAP[n].group !== "sleep");
}

var FILE_LANGS = ["zh-CN", "zh-TW", "en"];
var FILE_FORMATS = {
  "zh-CN": {
    folder: "健康记录",
    title: "健康记录",
    monthFile: (id) => `${id}月健康记录.md`,
    yearFile: (y) => `${y}年健康记录.md`,
    weekdays: ["周一", "周二", "周三", "周四", "周五", "周六", "周日"],
    legend: [
      "> 格式：一天一节，节标题是 `## YYYY-MM-DD 周几`；节里一行一条记录，写成 `- 类型 | 时间 | 备注`。",
      "> 睡眠的第三列是**起床时间**，不是备注；而且整条记在**入睡那晚**——`10-18` 下面的 `睡眠 | 23:40 | 07:10` 是 18 日深夜睡下、19 日早上起床。",
      "> 其余类型的第三列是内容或备注。插件认不出的行一律原样保留、不参与改写。",
      "> 想给某一天多写几句，用 `>` 引用块或普通段落：插件不读它、不显示它，新记录一律排在它下面，不会把那段话挪走。"
    ],
    mark: "格式：一天一节"
  },
  "zh-TW": {
    folder: "健康記錄",
    title: "健康記錄",
    monthFile: (id) => `${id}月健康記錄.md`,
    yearFile: (y) => `${y}年健康記錄.md`,
    weekdays: ["週一", "週二", "週三", "週四", "週五", "週六", "週日"],
    legend: [
      "> 格式：一天一節，節標題是 `## YYYY-MM-DD 週幾`；節裡一行一筆記錄，寫成 `- 類型 | 時間 | 備註`。",
      "> 睡眠的第三欄是**起床時間**，不是備註；而且整筆記在**入睡那晚**——`10-18` 底下的 `睡眠 | 23:40 | 07:10` 是 18 日深夜睡下、19 日早上起床。",
      "> 其餘類型的第三欄是內容或備註。外掛認不出的行一律原樣保留、不參與改寫。",
      "> 想給某一天多寫幾句，用 `>` 引用區塊或一般段落：外掛不讀它、不顯示它，新記錄一律排在它下面，不會把那段話挪走。"
    ],
    mark: "格式：一天一節"
  },
  en: {
    folder: "Health Records",
    title: "Health Records",
    monthFile: (id) => `Health Records ${id}.md`,
    yearFile: (y) => `Health Records ${y}.md`,
    weekdays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    legend: [
      "> Format: one section per day, headed `## YYYY-MM-DD Weekday`; one record per line, written as `- Type | Time | Note`.",
      "> For Sleep the third column is the **wake-up time**, not a note, and the whole entry goes under the **night you fell asleep** — `Sleep | 23:40 | 07:10` under `10-18` means asleep late on the 18th, up on the morning of the 19th.",
      "> For every other type the third column is content or a note. Lines the plugin doesn't recognise are kept exactly as they are and never rewritten.",
      "> To write more about a day, use a `>` quote or a plain paragraph: the plugin doesn't read or show it, and new records always go below it, so your text stays put."
    ],
    mark: "Format: one section per day"
  }
};
var LEGEND_MARKS = FILE_LANGS.map((l) => FILE_FORMATS[l].mark);

var BUILTIN_NAMES = {
  "睡眠": { "zh-CN": "睡眠", "zh-TW": "睡眠", en: "Sleep" },
  "水": { "zh-CN": "水", "zh-TW": "水", en: "Water" },
  "如厕": { "zh-CN": "如厕", "zh-TW": "如廁", en: "Toilet" },
  "早餐": { "zh-CN": "早餐", "zh-TW": "早餐", en: "Breakfast" },
  "午餐": { "zh-CN": "午餐", "zh-TW": "午餐", en: "Lunch" },
  "晚餐": { "zh-CN": "晚餐", "zh-TW": "晚餐", en: "Dinner" },
  "加餐": { "zh-CN": "加餐", "zh-TW": "加餐", en: "Snack" }
};

function builtinKeyOf(name) {
  if (typeof name !== "string" || !name) return null;
  const lower = name.toLowerCase();
  for (const key of Object.keys(BUILTIN_NAMES)) {
    const names = BUILTIN_NAMES[key];
    if (names["zh-CN"] === name || names["zh-TW"] === name || names.en.toLowerCase() === lower) return key;
  }
  return null;
}

function resolveTypeName(raw) {
  if (Object.prototype.hasOwnProperty.call(TYPE_MAP, raw)) return raw;
  const key = builtinKeyOf(raw);
  return key && Object.prototype.hasOwnProperty.call(TYPE_MAP, key) ? key : raw;
}

function typeNameIn(name, lang) {
  const names = BUILTIN_NAMES[name];
  return names ? names[lang] || name : name;
}

function typeLabel(name) {
  const label = typeNameIn(name, I18N_LANG);
  return label !== name && Object.prototype.hasOwnProperty.call(TYPE_MAP, label) ? name : label;
}

function typeShort(name) {
  const meta = typeMeta(name);
  const short = (meta && meta.short) || name;
  if (!BUILTIN_NAMES[name] || I18N_LANG === "zh-CN") return short;
  const label = typeLabel(name);
  return I18N_LANG === "en" ? label.slice(0, 3) : label.slice(0, short.length);
}

function recordFileNameFor(dateStr, period, lang) {
  const f = FILE_FORMATS[lang] || FILE_FORMATS["zh-CN"];
  return period === "year" ? f.yearFile(dateStr.slice(0, 4)) : f.monthFile(dateStr.slice(0, 7));
}

function parseRecordFileName(name) {
  let m = name.match(/^(\d{4}-\d{2})月(健康记录|健康記錄)\.md$/);
  if (m) return { period: "month", id: m[1], lang: m[2] === "健康记录" ? "zh-CN" : "zh-TW" };
  m = name.match(/^(\d{4})年(健康记录|健康記錄)\.md$/);
  if (m) return { period: "year", id: m[1], lang: m[2] === "健康记录" ? "zh-CN" : "zh-TW" };
  m = name.match(/^Health Records (\d{4}-\d{2})\.md$/i);
  if (m) return { period: "month", id: m[1], lang: "en" };
  m = name.match(/^Health Records (\d{4})\.md$/i);
  if (m) return { period: "year", id: m[1], lang: "en" };
  return null;
}

function fileLangFromPath(filePath) {
  const name = String(filePath || "").substring(String(filePath || "").lastIndexOf("/") + 1);
  const parsed = parseRecordFileName(name);
  return parsed ? parsed.lang : I18N_LANG;
}

function detectFileLang(content) {
  const lines = String(content || "").split(/\r?\n/);
  const mask = fenceMask(lines);
  const live = lines.filter((l, i) => !mask[i]);
  for (const l of live) {
    const m = l.match(/^\uFEFF?# (健康记录|健康記錄|Health Records?)\s*$/i);
    if (m) return m[1] === "健康记录" ? "zh-CN" : m[1] === "健康記錄" ? "zh-TW" : "en";
  }
  for (const l of live) {
    for (const lang of FILE_LANGS) if (l.indexOf(FILE_FORMATS[lang].mark) !== -1) return lang;
  }
  for (const l of live) {
    const m = l.match(/^## \d{4}-\d{1,2}-\d{1,2}\s+(\S+)/);
    if (!m) continue;
    if (m[1].charAt(0) === "周") return "zh-CN";
    if (m[1].charAt(0) === "週") return "zh-TW";
    if (/^(mon|tue|wed|thu|fri|sat|sun)/i.test(m[1])) return "en";
  }
  for (const l of live) {
    const m = l.match(/^- ([^|]+?)\s*\|/);
    if (!m) continue;
    const key = builtinKeyOf(m[1]);
    if (!key) continue;
    const names = BUILTIN_NAMES[key];
    if (names.en.toLowerCase() === m[1].toLowerCase()) return "en";
    if (names["zh-TW"] !== names["zh-CN"]) return m[1] === names["zh-TW"] ? "zh-TW" : "zh-CN";
  }
  return null;
}

function weekdayShortList() {
  return tr("weekday.short").split(",");
}

function weekdayShort(d) {
  return weekdayShortList()[(d.getDay() + 6) % 7];
}

function weekdayName(d) {
  return tr("weekday.long", { w: weekdayShort(d) });
}

function pad2(n) {
  return String(n).padStart(2, "0");
}

function formatDate(d) {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function monthIdOfDate(dateStr) {
  return dateStr.slice(0, 7);
}

function nowTimeStr() {
  const d = new Date();
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}

function parseTimeText(raw) {
  if (typeof raw !== "string") return null;
  const m = raw.trim().match(/^(\d{1,2}):(\d{2})$/);
  if (!m) return null;
  const hh = Number(m[1]);
  const mm = Number(m[2]);
  if (hh > 23 || mm > 59) return null;
  return { hh, mm };
}

function normalizeTimeText(raw) {
  const p = parseTimeText(raw);
  return p ? `${pad2(p.hh)}:${pad2(p.mm)}` : null;
}

function timeToMinutes(text) {
  const p = parseTimeText(text);
  return p ? p.hh * 60 + p.mm : null;
}

function snapMinute(m) {
  return Math.min(55, Math.max(0, Math.round(m / 5) * 5));
}

function normalizeDateText(raw) {
  if (typeof raw !== "string") return null;
  const m = raw.trim().match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  if (mo < 1 || mo > 12) return null;
  const probe = new Date(y, mo - 1, d);
  if (probe.getFullYear() !== y || probe.getMonth() !== mo - 1 || probe.getDate() !== d) return null;
  return `${y}-${pad2(mo)}-${pad2(d)}`;
}

function dateFromStr(dateStr) {
  const m = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
}

function addDays(date, n) {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  d.setDate(d.getDate() + n);
  return d;
}

function startOfWeek(date) {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const offset = d.getDay() === 0 ? 6 : d.getDay() - 1;
  d.setDate(d.getDate() - offset);
  return d;
}

function startOfMonth(date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function daysInMonth(year, monthIndex) {
  return new Date(year, monthIndex + 1, 0).getDate();
}

// 睡眠归入睡那晚，起床早于入睡表示跨午夜，缺起床时间表示尚未结束。
function sleepDuration(onset, wake) {
  const a = timeToMinutes(onset);
  const b = timeToMinutes(wake);
  if (a === null || b === null || a === b) return null;
  let diff = b - a;
  if (diff < 0) diff += 1440;
  return diff;
}

const PENDING_MAX_HOURS = 24;

function pendingAgeHours(record, now) {
  if (!record || !record.onset) return 0;
  const d = dateFromStr(record.date);
  const mins = timeToMinutes(record.onset);
  if (!d || mins === null) return 0;
  const t = new Date(d.getFullYear(), d.getMonth(), d.getDate() + (mins < 720 ? 1 : 0), Math.floor(mins / 60), mins % 60);
  return ((now || new Date()).getTime() - t.getTime()) / 3600000;
}

function nightPosition(minutesOfDay) {
  return (minutesOfDay - NIGHT_ORIGIN + 2880) % 1440;
}

// 中午前的入睡归前一晚，补记尚未到达的钟点时最多回退一天。
function nightDateForOnset(timeStr, now) {
  const mins = timeToMinutes(timeStr);
  const base = now instanceof Date ? now : new Date();
  if (mins === null) return formatDate(base);
  const nowMins = base.getHours() * 60 + base.getMinutes();
  const offset = (mins <= nowMins ? 0 : -1) + (mins < 12 * 60 ? -1 : 0);
  return formatDate(addDays(base, Math.max(-1, offset)));
}

function sleepBarGeometry(onset, wake) {
  const a = timeToMinutes(onset);
  if (a === null) return null;
  const start = nightPosition(a);
  const duration = sleepDuration(onset, wake);
  if (duration === null) return wake ? null : { start, length: 0, pending: true };
  return { start, length: duration, pending: false };
}

function formatDuration(min) {
  if (min === null || min === undefined) return "—";
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (h === 0) return tr("unit.min", { m });
  if (m === 0) return tr("unit.hour", { h });
  return tr("unit.hourMin", { h, m });
}

function minutesToClock(min) {
  const wrapped = ((min % 1440) + 1440) % 1440;
  return `${pad2(Math.floor(wrapped / 60))}:${pad2(wrapped % 60)}`;
}

const EN_MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

function formatMonthLabel(monthId) {
  const parts = monthId.split("-");
  return tr("date.monthLabel", { y: parts[0], m: Number(parts[1]), mon: EN_MONTHS[Number(parts[1]) - 1] });
}

function formatDateLabel(dateStr) {
  const d = dateFromStr(dateStr);
  return tr("date.dayLabel", { m: d.getMonth() + 1, d: d.getDate(), mon: EN_MONTHS[d.getMonth()]?.slice(0, 3) });
}

function paintIcon(el, name, fallback) {
  try {
    (0, import_obsidian.setIcon)(el, name);
  } catch {
    el.empty();
  }
  if (el.querySelector("svg")) return;
  if (!fallback) return;
  (0, import_obsidian.setIcon)(el, fallback);
}

function matchDayHeader(line) {
  const m = line.match(/^## (\d{4})-(\d{1,2})-(\d{1,2})(?=\s|$)/);
  if (!m) return null;
  return normalizeDateText(`${m[1]}-${m[2]}-${m[3]}`);
}

function isKnownType(type) {
  return Object.prototype.hasOwnProperty.call(TYPE_MAP, type);
}

function sanitizeNote(raw) {
  return String(raw || "").replace(/\|/g, "｜").trim();
}

function formatRecordLine(record, lang) {
  let type = record.type;
  if (lang) {
    const local = typeNameIn(record.type, lang);
    type = local !== record.type && Object.prototype.hasOwnProperty.call(TYPE_MAP, local) ? record.type : local;
  }
  if (isSleepType(record.type)) {
    return record.wake ? `- ${type} | ${record.onset} | ${record.wake}` : `- ${type} | ${record.onset} |`;
  }
  const note = sanitizeNote(record.note);
  return note ? `- ${type} | ${record.time} | ${note}` : `- ${type} | ${record.time}`;
}

function parseRecordLine(line) {
  if (!line.startsWith("- ")) return null;
  const parts = line.slice(2).split("|").map((p) => p.trim());
  if (parts.length < 2 || parts.length > 3) return null;
  const type = resolveTypeName(parts[0]);
  if (!isKnownType(type)) return null;

  if (isSleepType(type)) {
    const onset = normalizeTimeText(parts[1]);
    if (!onset) return null;
    const wakeRaw = parts.length === 3 ? parts[2] : "";
    let wake = "";
    if (wakeRaw !== "") {
      wake = normalizeTimeText(wakeRaw);
      if (!wake) return null;
    }
    return { type, onset, wake };
  }

  const time = normalizeTimeText(parts[1]);
  if (!time) return null;
  return { type, time, note: parts.length === 3 ? parts[2] : "" };
}

function parseUnregisteredLine(line) {
  if (!line.startsWith("- ")) return null;
  const parts = line.slice(2).split("|").map((p) => p.trim());
  if (parts.length < 2 || parts.length > 3) return null;
  if (!normalizeTimeText(parts[1])) return null;
  return { type: parts[0], time: parts[1], note: parts.length === 3 ? parts[2] : "" };
}

// 与 Obsidian 的判定一致：首行恰好是 --- 才算属性区开始，结束于下一行行首的 ---。
// Obsidian 不校验 YAML 内容是否合法（无效属性同样整块隐藏），... 也不是结束标记。
function frontmatterEnd(lines) {
  if (!/^\uFEFF?---[ \t]*\r?$/.test(lines[0] || "")) return -1;
  for (let i = 1; i < lines.length; i++) {
    if (/^---[ \t]*\r?$/.test(lines[i])) return i;
  }
  return lines.length;
}

function fenceMask(lines) {
  return scanRecordMarkdown(lines).mask;
}

function scanRecordMarkdown(lines) {
  const start = frontmatterEnd(lines) + 1;
  const mask = new Array(lines.length).fill(false);
  mask.fill(true, 0, start);
  let fence = null;
  for (let i = start; i < lines.length; i++) {
    const t = lines[i].trim();
    if (fence) {
      mask[i] = true;
      const close = new RegExp(`^${fence.char}{${fence.length},}$`);
      if (close.test(t)) fence = null;
      continue;
    }
    const open = t.match(/^(`{3,}|~{3,})(.*)$/);
    if (open && !(open[1][0] === "`" && open[2].includes("`"))) {
      fence = { char: open[1][0], length: open[1].length };
      mask[i] = true;
    }
  }
  return { mask, fence };
}

const recordSources = new WeakMap();
function checkDocument(content, target) {
  const source = recordSources.get(target);
  if (source && source.text !== content) throw new Error(tr("err.recordGone"));
  const lines = content.split(/\r?\n/);
  if (frontmatterEnd(lines) === lines.length) throw new Error(tr("err.unsafe"));
  return lines;
}

function parseRecords(content, filePath, cachedSource = null) {
  const records = [];
  const source = cachedSource || { text: content, path: filePath };
  const lines = content.split(/\r?\n/);
  const mask = fenceMask(lines);
  let currentDate = null;
  const seen = new Map();

  for (let i = 0; i < lines.length; i++) {
    if (mask[i]) continue;
    const line = lines[i];
    const trimmed = line.trim();
    if (trimmed.startsWith("# ") && !trimmed.startsWith("## ")) {
      currentDate = null;
      continue;
    }
    const date = matchDayHeader(line);
    if (date !== null) {
      currentDate = date;
      continue;
    }
    if (/^## /.test(trimmed)) currentDate = null;
    if (!currentDate) continue;

    let parsed = parseRecordLine(line);
    let unregistered = false;
    if (!parsed) {
      parsed = parseUnregisteredLine(line);
      if (!parsed) continue;
      unregistered = true;
    }

    const key = `${currentDate}|${formatRecordLine(parsed)}`;
    const occurrence = (seen.get(key) || 0) + 1;
    seen.set(key, occurrence);

    parsed.date = currentDate;
    parsed.filePath = filePath;
    parsed.srcLine = i;
    parsed.srcText = line;
    parsed.occurrence = occurrence;
    parsed.unregistered = unregistered;
    records.push(parsed);
    if (!cachedSource) recordSources.set(parsed, source);
  }
  return records;
}

// 同步合并后同日可能有多节。删改查全部，新增写最后一节。
function findSections(lines, dateStr, mask) {
  const fenced = mask || fenceMask(lines);
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    if (fenced[i]) continue;
    if (matchDayHeader(lines[i]) !== dateStr) continue;
    let bodyEnd = lines.length;
    for (let j = i + 1; j < lines.length; j++) {
      if (!fenced[j] && (/^## /.test(lines[j]) || /^# (?!#)/.test(lines[j]))) {
        bodyEnd = j;
        break;
      }
    }
    out.push({ headerIdx: i, bodyEnd });
    i = bodyEnd - 1;
  }
  return out;
}

function findSection(lines, dateStr, mask) {
  const all = findSections(lines, dateStr, mask);
  return all.length ? all[all.length - 1] : null;
}

function recordSortKey(record) {
  return isSleepType(record.type) ? record.onset : record.time;
}

function lineSortKey(line) {
  const parsed = parseRecordLine(line) || parseUnregisteredLine(line);
  if (!parsed) return null;
  return normalizeTimeText(recordSortKey(parsed)) || null;
}

function withLegend(lines, lang) {
  const mask = fenceMask(lines);
  if (lines.some((l, i) => !mask[i] && LEGEND_MARKS.some((mark) => l.indexOf(mark) !== -1))) return lines;
  const fmt = FILE_FORMATS[lang] || FILE_FORMATS[detectFileLang(lines.join("\n")) || I18N_LANG] || FILE_FORMATS["zh-CN"];
  const firstDay = lines.findIndex((l, i) => !mask[i] && matchDayHeader(l) !== null);
  let h1 = lines.findIndex((l, i) => !mask[i] && /^\uFEFF?# (?!#)/.test(l));
  if (h1 !== -1 && firstDay !== -1 && h1 > firstDay) h1 = -1;
  const body = lines.slice(h1 === -1 ? 0 : h1 + 1);
  while (body.length && body[0].trim() === "") body.shift();
  const fmEnd = frontmatterEnd(lines);
  if (h1 === -1 && fmEnd >= 0) {
    const afterFm = lines.slice(fmEnd + 1);
    while (afterFm.length && afterFm[0].trim() === "") afterFm.shift();
    return [...lines.slice(0, fmEnd + 1), "", "# " + fmt.title, "", ...fmt.legend, "", ...afterFm];
  }
  const head = h1 === -1 ? ["# " + fmt.title] : lines.slice(0, h1 + 1);
  return [...head, "", ...fmt.legend, "", ...body];
}

function fileIntro(lang) {
  const fmt = FILE_FORMATS[lang] || FILE_FORMATS[I18N_LANG] || FILE_FORMATS["zh-CN"];
  return withLegend(["# " + fmt.title], lang || I18N_LANG).join("\n") + "\n";
}

function dayHeaderLine(dateStr, lang) {
  const d = dateFromStr(dateStr);
  const fmt = FILE_FORMATS[lang] || FILE_FORMATS["zh-CN"];
  return `## ${dateStr} ${fmt.weekdays[(d.getDay() + 6) % 7]}`;
}

function sectionTail(lines, section, mask) {
  for (let i = section.bodyEnd - 1; i > section.headerIdx; i--) {
    if (mask[i] || lines[i].trim() === "") continue;
    return i + 1;
  }
  return section.headerIdx + 1;
}

function applyRecordInsert(content, dateStr, record, eol) {
  const lang = detectFileLang(content) || I18N_LANG;
  let lines = withLegend(checkDocument(content), lang);
  const { mask, fence } = scanRecordMarkdown(lines);
  const lineText = formatRecordLine(record, lang);
  const section = findSection(lines, dateStr, mask);

  if (section) {
    const key = normalizeTimeText(recordSortKey(record));
    let lastProse = -1;
    for (let i = section.headerIdx + 1; i < section.bodyEnd; i++) {
      if (mask[i] || lines[i].trim() === "") continue;
      if (lineSortKey(lines[i]) === null) lastProse = i;
    }
    let insertAt = -1;
    let lastRecord = -1;
    for (let i = lastProse === -1 ? section.headerIdx + 1 : lastProse + 1; i < section.bodyEnd; i++) {
      if (mask[i]) continue;
      const at = lineSortKey(lines[i]);
      if (at === null) continue;
      lastRecord = i;
      if (insertAt === -1 && at > key) insertAt = i;
    }
    const atEnd = insertAt === -1;
    if (atEnd) insertAt = lastRecord === -1 ? sectionTail(lines, section, mask) : lastRecord + 1;
    const block = [lineText];
    if (atEnd) {
      const next = lines[insertAt];
      if (next !== undefined && next.trim() !== "") block.push("");
    }
    lines.splice(insertAt, 0, ...block);
  } else {
    let beforeIdx = -1;
    for (let i = 0; i < lines.length; i++) {
      if (mask[i]) continue;
      const d = matchDayHeader(lines[i]);
      if (d === null) continue;
      if (d > dateStr) {
        beforeIdx = i;
        break;
      }
    }
    const block = [dayHeaderLine(dateStr, lang), "", lineText];
    if (beforeIdx === -1) {
      while (lines.length && lines[lines.length - 1].trim() === "") lines.pop();
      if (fence) lines.push(fence.char.repeat(fence.length));
      lines.push("", ...block);
    } else {
      lines.splice(beforeIdx, 0, ...block, "");
    }
  }
  if (lines.length && lines[lines.length - 1] !== "") lines.push("");
  return lines.join(eol);
}

// 解析和定位须使用相同的行身份计算 occurrence，区分同日重复记录。
function lineIdentity(line) {
  const parsed = parseRecordLine(line) || parseUnregisteredLine(line);
  return parsed ? formatRecordLine(parsed) : null;
}

function locateRecord(lines, target, mask) {
  const fenced = mask || fenceMask(lines);
  const want = formatRecordLine(target);
  let n = 0;
  for (const section of findSections(lines, target.date, fenced)) {
    for (let i = section.headerIdx + 1; i < section.bodyEnd; i++) {
      if (fenced[i]) continue;
      const id = lineIdentity(lines[i]);
      if ((id === null ? lines[i] : id) !== want) continue;
      n++;
      if (n === (target.occurrence || 1)) return i;
    }
  }
  return -1;
}

function applyRecordRemove(content, target, eol) {
  const lines = checkDocument(content, target);
  const mask = fenceMask(lines);
  const idx = locateRecord(lines, target, mask);
  if (idx === -1) throw new Error(tr("err.recordGone"));
  let next = idx + 1;
  while (next < lines.length && !lines[next].trim()) next++;
  if (/^[ \t]+\S/.test(lines[next] || "")) throw new Error(tr("err.unsafe"));
  lines.splice(idx, 1);
  return lines.join(eol);
}

function applyRecordUpdate(content, target, nextRecord, eol) {
  const lines = checkDocument(content, target);
  const mask = fenceMask(lines);
  const idx = locateRecord(lines, target, mask);
  if (idx === -1) throw new Error(tr("err.recordGone"));
  lines[idx] = formatRecordLine(nextRecord, detectFileLang(content) || I18N_LANG);
  return lines.join(eol);
}

var RecordManager = class {
  constructor(app, settings) {
    this.app = app;
    this.settings = settings;
    this.readCache = new Map();
    this.inFlight = new Map();
    // 读盘期间若有写入，旧结果不得回填缓存。
    this.writeSeq = 0;
    this.filesCache = null;
    this.writeQueue = Promise.resolve();
    this.onSelfWrite = null;
    this.storageEpoch = 0;
    this.blocked = false;
  }

  enqueueWrite(task) {
    const run = this.writeQueue.then(task, task);
    this.writeQueue = run.catch(() => {});
    return run;
  }

  updateSettings(settings) {
    this.settings = settings;
  }
  storageKey() {
    return JSON.stringify([this.storageEpoch, this.settings.storageFolder || "", this.settings.archivePeriod]);
  }

  checkStorage(key) {
    if (this.blocked || this.closed || this.storageKey() !== key) throw new Error(tr("err.busy"));
  }

  checkTarget(target, text) {
    const s = recordSources.get(target);
    if (!s || !s.file || s.path !== target.filePath || s.text !== text ||
        this.app.vault.getAbstractFileByPath(s.path) !== s.file) throw new Error(tr("err.recordGone"));
    this.checkStorage(s.key);
  }


  invalidateCache() {
    this.readCache.clear();
    this.inFlight.clear();
    this.filesCache = null;
    this.writeSeq++;
  }

  dropFileCache(filePath) {
    if (this.filesCache && !this.filesCache.list.includes(filePath)) this.filesCache = null;
    this.readCache.delete(filePath);
    this.inFlight.delete(filePath);
    this.writeSeq++;
  }

  recordFileName(dateStr) {
    return recordFileNameFor(dateStr, this.settings.archivePeriod, I18N_LANG);
  }

  buildPath(name) {
    const folder = this.settings.storageFolder;
    return folder ? (0, import_obsidian.normalizePath)(`${folder}/${name}`) : (0, import_obsidian.normalizePath)(name);
  }

  looksLikeRecordName(name) {
    if (/(?:备份|備份|副本|冲突|衝突|backup|conflict|copy|\.bak\.)/i.test(name)) return false;
    if (parseRecordFileName(name)) return true;
    if (/ \d+\.md$/.test(name)) return false;
    return /^(?:\d{4}|Health Records \d{4})/i.test(name) && name.endsWith(".md");
  }

  async looksLikeRecordFile(file) {
    try {
      const content = await this.app.vault.cachedRead(file);
      return /^## \d{4}-\d{1,2}-\d{1,2}(?:\s|$)/m.test(content) && /^- \S+\s*\|\s*\d{1,2}:\d{2}/m.test(content);
    } catch {
      return false;
    }
  }

  async recordFiles() {
    if (this.filesCache && this.filesCache.folder === (this.settings.storageFolder || "") && Date.now() - this.filesCache.at < 5000) return this.filesCache.list;
    const seq = this.writeSeq;
    const folder = this.settings.storageFolder || "";
    const list = [];
    for (const file of this.app.vault.getMarkdownFiles()) {
      const at = file.path.lastIndexOf("/");
      const dir = at === -1 ? "" : file.path.substring(0, at);
      if (dir !== folder || !this.looksLikeRecordName(file.name)) continue;
      list.push(file.path);
    }
    list.sort((a, b) => Number(!parseRecordFileName(a.split("/").pop())) - Number(!parseRecordFileName(b.split("/").pop())) || a.localeCompare(b));
    if (seq === this.writeSeq && folder === (this.settings.storageFolder || "")) this.filesCache = { at: Date.now(), list, folder };
    return list;
  }

  async resolveWritePath(dateStr, existing) {
    const canonical = this.buildPath(this.recordFileName(dateStr));
    const records = existing || await this.loadRange(dateStr, dateStr);
    if (records.some((r) => r.filePath === canonical)) return canonical;
    // Nonstandard legacy notes remain readable but are never automatic append targets.
    const homes = new Set(records.map(r => r.filePath).filter(path => {
      const info = path && parseRecordFileName(path.split("/").pop());
      return info && dateStr.startsWith(info.id);
    }));
    if (homes.size === 1) return homes.values().next().value;
    if (homes.size > 1) throw new Error(tr("err.busy"));
    for (const lang of [I18N_LANG, ...FILE_LANGS]) {
      const path = this.buildPath(recordFileNameFor(dateStr, this.settings.archivePeriod, lang));
      if (this.app.vault.getAbstractFileByPath(path) instanceof import_obsidian.TFile) return path;
    }
    return canonical;
  }

  async ensureDirectory(dirPath) {
    if (!dirPath) return;
    if (this.app.vault.getAbstractFileByPath(dirPath) instanceof import_obsidian.TFolder) return;
    const parent = dirPath.substring(0, dirPath.lastIndexOf("/"));
    if (parent) await this.ensureDirectory(parent);
    if (!this.app.vault.getAbstractFileByPath(dirPath)) {
      try {
        await this.app.vault.createFolder(dirPath);
      } catch (e) {
        if (!(this.app.vault.getAbstractFileByPath(dirPath) instanceof import_obsidian.TFolder)) throw e;
      }
    }
  }

  async ensureFile(filePath, makeContent, check = () => {}) {
    const existing = this.app.vault.getAbstractFileByPath(filePath);
    if (existing instanceof import_obsidian.TFile) return { file: existing, created: false };
    const dir = filePath.substring(0, filePath.lastIndexOf("/"));
    const initialContent = makeContent();
    await this.ensureDirectory(dir);
    check();
    try {
      const file = await this.app.vault.create(filePath, initialContent);
      return { file, created: true, initialContent };
    } catch (e) {
      const retry = this.app.vault.getAbstractFileByPath(filePath);
      if (retry instanceof import_obsidian.TFile) return { file: retry, created: false };
      throw e;
    }
  }

  // Capture the destination before queueing, not when an earlier write completes.
  async addRecord(record, key = this.storageKey()) {
    this.checkStorage(key);
    return this.enqueueWrite(async () => {
      const check = () => this.checkStorage(key);
      check();
      const revision = this.writeSeq;
      const rows = await this.loadRange(record.date, record.date);
      check();
      const path = await this.resolveWritePath(record.date, rows);
      check();
      if (revision !== this.writeSeq) throw new Error(tr("err.busy"));
      const previous = rows.find(r => r.filePath === path);
      const source = previous && recordSources.get(previous);
      if (source && source.file !== this.app.vault.getAbstractFileByPath(path)) throw new Error(tr("err.busy"));
      const sleep = isSleepType(record.type);
      const ensureUnique = items => {
        if (sleep && items.some(r => r.date === record.date && isSleepType(r.type))) throw new Error(tr("err.duplicate"));
      };
      ensureUnique(rows);
      const token = { path, key };
      await this.writeFile(path, (content, eol) => {
        if (sleep) ensureUnique(parseRecords(content, path));
        return applyRecordInsert(content, record.date, record, eol);
      }, true, check, token);
      return token;
    });
  }

  async writeFile(filePath, mutateFn, allowCreate = true, check = () => {}, token = {}) {
    check();
    const apply = (content, eol) => {
      check();
      token.before = content;
      token.after = mutateFn(content, eol);
      return token.after;
    };
    const { file, created, initialContent } = await this.ensureFile(filePath, () => {
      if (!allowCreate) throw new Error(tr("err.recordGone"));
      return apply(fileIntro(fileLangFromPath(filePath)), "\n");
    }, check);
    token.file = file;
    if (created) {
      this.dropFileCache(filePath);
      return initialContent;
    }
    check();

    const transform = content => {
      if (this.app.vault.getAbstractFileByPath(filePath) !== file) throw new Error(tr("err.recordGone"));
      return apply(content, content.includes("\r\n") ? "\r\n" : "\n");
    };
    if (this.onSelfWrite) this.onSelfWrite(filePath);
    try {
      const vault = this.app.vault;
      if (typeof vault.process === "function") return await vault.process(file, transform);
      const before = await vault.read(file);
      const next = transform(before);
      if (await vault.read(file) !== before || vault.getAbstractFileByPath(filePath) !== file) throw new Error(tr("err.recordGone"));
      check();
      await vault.modify(file, next);
      return next;
    } finally {
      if (this.onSelfWrite) this.onSelfWrite(null);
      this.dropFileCache(filePath);
      if (file.path && file.path !== filePath) this.dropFileCache(file.path);
    }
  }

  undo(token) {
    return this.enqueueWrite(() => this.writeFile(token.path, content => {
      if (this.app.vault.getAbstractFileByPath(token.path) !== token.file || content !== token.after) throw new Error(tr("notice.undoGone"));
      return token.before;
    }, false, () => this.checkStorage(token.key)));
  }

  mutateTarget(target, next) {
    return this.enqueueWrite(async () => {
      const source = recordSources.get(target);
      if (!source || !source.file) throw new Error(tr("err.recordGone"));
      const check = () => this.checkStorage(source.key);
      check();
      if (next && isSleepType(next.type) && !isSleepType(target.type)) {
        const rows = await this.loadRange(target.date, target.date);
        if (rows.some(r => isSleepType(r.type))) throw new Error(tr("err.duplicate"));
      }
      return this.writeFile(target.filePath, (text, eol) => {
        this.checkTarget(target, text);
        if (next && isSleepType(next.type) && !isSleepType(target.type) && parseRecords(text, target.filePath).some(r => r.date === target.date && isSleepType(r.type))) throw new Error(tr("err.duplicate"));
        return next ? applyRecordUpdate(text, target, next, eol) : applyRecordRemove(text, target, eol);
      }, false, check);
    });
  }

  removeRecord(target) { return this.mutateTarget(target, null); }
  updateRecord(target, next) { return this.mutateTarget(target, next); }

  async loadFile(filePath) {
    const cached = this.readCache.get(filePath);
    if (cached && Date.now() - cached.at < 5000) return cached.records;
    if (this.inFlight.has(filePath)) return this.inFlight.get(filePath);
    const seq = this.writeSeq;
    const key = this.storageKey();
    const run = (async () => {
      const file = this.app.vault.getAbstractFileByPath(filePath);
      if (!(file instanceof import_obsidian.TFile)) throw new Error(tr("err.read"));
      try {
        const text = await this.app.vault.cachedRead(file);
        const source = { file, key, text, path: filePath };
        const rows = parseRecords(text, filePath, source);
        Object.defineProperty(rows, "source", { value: source });
        const days = new Map();
        for (const r of rows) {
          if (!days.has(r.date)) days.set(r.date, []);
          days.get(r.date).push(r);
        }
        Object.defineProperty(rows, "days", { value: days });
        return rows;
      } catch (e) {
        console.error(LOG + "读取记录文件失败:", filePath, e);
        throw new Error(tr("err.read"));
      }
    })();
    this.inFlight.set(filePath, run);
    try {
      const records = await run;
      if (seq === this.writeSeq) this.readCache.set(filePath, { at: Date.now(), records });
      return records;
    } finally {
      if (this.inFlight.get(filePath) === run) this.inFlight.delete(filePath);
    }
  }

  // 跨文件合并按日期过滤，用文件内的出现序号保留同日重复记录。
  async loadRange(startStr, endStr) {
    const seen = new Set();
    const out = [];
    for (const path of await this.recordFiles()) {
      const rows = await this.loadFile(path);
      const buckets = rows.days ? (startStr === endStr ? [[startStr, rows.days.get(startStr) || []]] : rows.days) : [[startStr, rows]];
      for (const [date, items] of buckets) {
        if (date < startStr || date > endStr) continue;
        for (const r of items) {
          if (r.date < startStr || r.date > endStr) continue;
          const key = `${r.date}|${formatRecordLine(r)}|${r.occurrence}`;
          if (seen.has(key)) continue;
          seen.add(key);
          if (rows.source) recordSources.set(r, rows.source);
          out.push(r);
        }
      }
    }
    out.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : (a.time || a.onset || "").localeCompare(b.time || b.onset || "")));
    return out;
  }

  async findPendingSleep(todayStr) {
    const records = await this.loadRange(formatDate(addDays(dateFromStr(todayStr), -2)), todayStr);
    const now = new Date();
    const pending = records.filter((r) => isSleepType(r.type) && !r.unregistered && r.onset && !r.wake && pendingAgeHours(r, now) >= 0 && pendingAgeHours(r, now) <= PENDING_MAX_HOURS);
    if (!pending.length) return null;
    pending.sort((a, b) => pendingAgeHours(a, now) - pendingAgeHours(b, now));
    return pending[0];
  }

  async findStalePending(todayStr) {
    const records = await this.loadRange(formatDate(addDays(dateFromStr(todayStr), -3)), todayStr);
    const now = new Date();
    const stale = records.filter((r) => isSleepType(r.type) && !r.unregistered && r.onset && !r.wake && pendingAgeHours(r, now) > PENDING_MAX_HOURS);
    if (!stale.length) return null;
    stale.sort((a, b) => pendingAgeHours(a, now) - pendingAgeHours(b, now));
    return stale[0];
  }

  hasOnsetForDate(records, dateStr) {
    return records.some((r) => isSleepType(r.type) && r.date === dateStr && !r.wake);
  }
};

function groupByDay(records) {
  const map = new Map();
  for (const rec of records) {
    let day = map.get(rec.date);
    if (!day) {
      day = { date: rec.date, sleeps: [], byType: new Map(), unknown: [], total: 0 };
      map.set(rec.date, day);
    }
    if (rec.unregistered) {
      day.unknown.push(rec);
      continue;
    }
    if (isSleepType(rec.type)) day.sleeps.push(rec);
    else {
      let list = day.byType.get(rec.type);
      if (!list) {
        list = [];
        day.byType.set(rec.type, list);
      }
      list.push(rec);
      day.total++;
    }
  }
  return map;
}

function countOf(day, name) {
  const list = day && day.byType.get(name);
  return list ? list.length : 0;
}

function countRecords(day) {
  if (!day) return [];
  const all = [];
  for (const list of day.byType.values()) all.push(...list);
  return all.sort((a, b) => (a.time < b.time ? -1 : a.time > b.time ? 1 : 0));
}

function primarySleep(day) {
  if (!day || !day.sleeps.length) return null;
  const order = r => (timeToMinutes(r.onset) + 720) % 1440;
  return day.sleeps.reduce((a, b) => order(a) > order(b) ? a : b);
}

function average(values) {
  const nums = values.filter((v) => v !== null && v !== undefined);
  if (!nums.length) return null;
  return Math.round(nums.reduce((s, v) => s + v, 0) / nums.length);
}

function sameTimeCount(records, nowMinutes) {
  let n = 0;
  for (const r of records || []) {
    const m = timeToMinutes(r.time);
    if (m !== null && m <= nowMinutes) n++;
  }
  return n;
}

function previousViewRange(range, rolling, tab) {
  const start = dateFromStr(range.start);
  const end = dateFromStr(range.end);
  const today = new Date();
  const last = end.getTime() < today.getTime() ? end : today;
  if (rolling) {
    const n = tab === "week" ? 7 : 30;
    return { start: formatDate(addDays(start, -n)), end: formatDate(addDays(start, -1)) };
  }
  if (tab === "week") {
    const progress = (last.getDay() + 6) % 7 + 1;
    const ps = addDays(start, -7);
    return { start: formatDate(ps), end: formatDate(addDays(ps, progress - 1)) };
  }
  const dayNum = last.getDate();
  let py = start.getFullYear(), pm = start.getMonth() - 1;
  if (pm < 0) { pm = 11; py -= 1; }
  const prevLen = new Date(py, pm + 1, 0).getDate();
  return { start: formatDate(new Date(py, pm, 1)), end: formatDate(new Date(py, pm, Math.min(dayNum, prevLen))) };
}

var SVG_NS = "http://www.w3.org/2000/svg";

function svgEl(parent, tag, attrs) {
  const el = parent.ownerDocument.createElementNS(SVG_NS, tag);
  if (attrs) for (const key of Object.keys(attrs)) el.setAttribute(key, String(attrs[key]));
  parent.appendChild(el);
  return el;
}

var TREND_METRICS = [
  {
    key: "sleep", get label() { return tr("metric.sleep"); }, chart: "bar",
    valueOf(day) {
      const sleep = primarySleep(day);
      return sleep ? sleepDuration(sleep.onset, sleep.wake) : null;
    },
    format(v) { return v === null ? "—" : formatDuration(Math.round(v)); }
  },
  {
    key: "count", get label() { return tr("metric.count"); }, chart: "line",
    valueOf(day) { return day && day.total + day.sleeps.length ? day.total + day.sleeps.length : null; },
    format(v) { return v === null ? "—" : tr("metric.entries", { n: v }); }
  }
];

function trendMetrics() {
  const out = TREND_METRICS.slice(0, 2);
  for (const type of pluginCountTypes()) {
    out.push({
      key: "type:" + type,
      label: typeLabel(type),
      chart: "line",
      valueOf(day) { const n = countOf(day, type); return n ? n : null; },
      format(v) { return v === null ? "—" : tr("metric.times", { n: v }); }
    });
  }
  return out;
}

function pluginCountTypes() {
  return countTypes().filter((n) => TYPE_MAP[n].on !== false);
}

function renderTrend(host, days, opts) {
  const metric = opts.metric;
  const box = host.getBoundingClientRect ? host.getBoundingClientRect() : null;
  const width = Math.max(180, Math.round(box && box.width ? box.width : 300));
  const height = Math.max(150, Math.round(box && box.height ? box.height : 200));
  const padL = 30, padR = 10, padT = 12, padB = 20;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const values = days.map((entry) => metric.valueOf(entry.day));
  const present = values.filter((v) => v !== null);
  const asBar = days.length <= 7;
  const svg = svgEl(host, "svg", { viewBox: `0 0 ${width} ${height}`, class: "hr-trend", preserveAspectRatio: "none" });

  if (present.length < (asBar ? 1 : 2)) {
    const tip = svgEl(svg, "text", { x: width / 2, y: height / 2, class: "hr-trend-empty", "text-anchor": "middle" });
    tip.textContent = tr("trend.empty");
    return svg;
  }

  let lo = Math.min(...present);
  let hi = Math.max(...present);
  if (hi - lo < 1) { hi += 0.5; lo -= 0.5; }
  const pad = (hi - lo) * 0.18;
  lo = asBar ? 0 : (metric.key === "count" ? Math.max(0, Math.floor(lo - pad)) : Math.floor((lo - pad) * 2) / 2);
  hi = metric.key === "count" ? Math.ceil(hi + pad) : Math.ceil((hi + pad) * 2) / 2;
  if (asBar && hi <= lo) hi = lo + 1;

  const stepX = days.length > 1 ? plotW / (days.length - 1) : 0;
  const xAt = (index) => padL + index * stepX;
  const yAt = (v) => padT + plotH - ((v - lo) / (hi - lo)) * plotH;

  for (const gv of [lo, (lo + hi) / 2, hi]) {
    const y = yAt(gv);
    svgEl(svg, "line", { x1: padL, y1: y, x2: width - padR, y2: y, class: "hr-trend-grid" });
    const label = svgEl(svg, "text", { x: padL - 6, y: y + 3, class: "hr-trend-axis", "text-anchor": "end" });
    label.textContent = metric.key === "count" ? String(Math.round(gv)) : String(Math.round(gv * 10) / 10);
  }

  if (asBar) {
    const band = plotW / days.length;
    const bw = Math.max(6, Math.min(26, band * 0.52));
    const xc = (i) => padL + band * (i + 0.5);
    const base = yAt(lo);
    const todayStr = formatDate(new Date());
    values.forEach((v, i) => {
      const isToday = days[i].date === todayStr;
      if (v === null) {
        svgEl(svg, "line", { x1: (xc(i) - bw / 2).toFixed(1), y1: base, x2: (xc(i) + bw / 2).toFixed(1), y2: base, class: "hr-trend-none" });
        return;
      }
      const y = yAt(v);
      const bar = svgEl(svg, "rect", {
        x: (xc(i) - bw / 2).toFixed(1), y: y.toFixed(1),
        width: bw.toFixed(1), height: Math.max(2, base - y).toFixed(1),
        rx: Math.min(4, bw / 3).toFixed(1),
        class: "hr-trend-bar" + (isToday ? " is-today" : "")
      });
      svgEl(bar, "title").textContent = `${formatDateLabel(days[i].date)} ${metric.format(v)}`;
      bar.addEventListener("click", () => opts.onPickDay && opts.onPickDay(days[i].date));
      const t = svgEl(svg, "text", { x: xc(i).toFixed(1), y: (y - 5).toFixed(1), class: "hr-trend-val" + (isToday ? " is-today" : ""), "text-anchor": "middle" });
      t.textContent = String(v);
    });
    for (const i of [0, days.length - 1]) {
      const t = svgEl(svg, "text", { x: xc(i), y: height - 4, class: "hr-trend-axis", "text-anchor": i === 0 ? "start" : "end" });
      t.textContent = formatDateLabel(days[i].date);
    }
    return svg;
  }

  let seg = [];
  const segments = [];
  values.forEach((v, i) => {
    if (v === null) {
      if (seg.length > 1) segments.push(seg);
      seg = [];
    } else seg.push([xAt(i), yAt(v), i]);
  });
  if (seg.length > 1) segments.push(seg);
  for (const chain of segments) {
    svgEl(svg, "path", { d: "M " + chain.map((pt) => `${pt[0].toFixed(1)} ${pt[1].toFixed(1)}`).join(" L "), class: "hr-trend-line" });
  }

  values.forEach((v, i) => {
    if (v === null) return;
    const isToday = days[i].date === formatDate(new Date());
    const dot = svgEl(svg, "circle", { cx: xAt(i), cy: yAt(v), r: isToday ? 4 : 2.6, class: "hr-trend-dot" + (isToday ? " is-today" : "") });
    const tip = svgEl(dot, "title");
    tip.textContent = `${formatDateLabel(days[i].date)} ${metric.format(v)}`;
    dot.addEventListener("click", () => opts.onPickDay && opts.onPickDay(days[i].date));
  });

  for (const i of [0, days.length - 1]) {
    const t = svgEl(svg, "text", { x: xAt(i), y: height - 4, class: "hr-trend-axis", "text-anchor": i === 0 ? "start" : "end" });
    t.textContent = formatDateLabel(days[i].date);
  }
  return svg;
}

function renderSleepBars(host, days, opts) {
  const todayStr = formatDate(new Date());
  const rows = days.map((entry) => {
    const sleep = entry.day ? primarySleep(entry.day) : null;
    return { date: entry.date, sleep, geo: sleep ? sleepBarGeometry(sleep.onset, sleep.wake) : null };
  });
  const withSleep = rows.filter((r) => r.geo);

  const wrap = host.createDiv({ cls: "hr-tl" });
  const starts = withSleep.map((r) => r.geo.start);
  const ends = withSleep.filter((r) => !r.geo.pending).map((r) => r.geo.start + r.geo.length);
  const lo = starts.length ? Math.floor(Math.min(...starts) / 180) * 180 : 0;
  const maxStart = starts.length ? Math.max(...starts) : 0;
  const need = Math.max(ends.length ? Math.max(...ends) + 20 : 0, maxStart + 120);
  const hi = Math.min(Math.max(Math.ceil(need / 180) * 180, lo + 540), lo + 1440);
  const span = hi - lo;
  const posPct = (min) => `${((min - lo) / span) * 100}%`;
  wrap.style.setProperty("--hr-tl-steps", String(span / 180));
  wrap.style.setProperty("--hr-tl-rows", String(rows.length));
  const wide = days.length <= 7;
  if (!wide) wrap.addClass("is-dense");

  const axis = wrap.createDiv({ cls: "hr-tl-row hr-tl-axis" });
  axis.createSpan({ cls: "hr-tl-day" });
  const ruler = axis.createDiv({ cls: "hr-tl-ruler" });
  for (let m = lo; m <= hi; m += 180) {
    const tick = ruler.createSpan({ cls: "hr-tl-tick", text: String(Number(minutesToClock(NIGHT_ORIGIN + m).slice(0, 2))) });
    tick.style.setProperty("--pos", posPct(m));
  }
  axis.createSpan({ cls: "hr-tl-val" });

  for (const r of rows) {
    const d = dateFromStr(r.date);
    const row = wrap.createDiv({ cls: "hr-tl-row" });
    if (r.date === todayStr) row.addClass("is-today");
    row.createSpan({ cls: "hr-tl-day", text: wide ? weekdayShort(d) : String(d.getDate()) });
    const track = row.createDiv({ cls: "hr-tl-track" });
    if (r.geo) {
      const bar = track.createDiv({ cls: "hr-tl-bar" + (r.geo.pending ? " is-pending" : "") });
      const len = r.geo.pending ? span - Math.max(0, r.geo.start - lo) : Math.max(r.geo.length, 18);
      const left = Math.min(100, Math.max(0, ((r.geo.start - lo) / span) * 100));
      bar.style.setProperty("--left", `${left}%`);
      bar.style.setProperty("--w", `${Math.min(100 - left, (len / span) * 100)}%`);
      if (!r.geo.pending) row.style.setProperty("--hr-level", String(Math.min(1, Math.max(0, (r.geo.length - 240) / 360))));
    }
    const min = r.sleep ? sleepDuration(r.sleep.onset, r.sleep.wake) : null;
    const text = !r.sleep
      ? tr("bars.none")
      : min === null
        ? r.sleep.wake ? tr("err.invalidSleep") : (wide ? tr("bars.pendingWide", { onset: r.sleep.onset }) : r.sleep.onset)
        : wide ? `${r.sleep.onset} → ${r.sleep.wake}` : formatDuration(min);
    row.createSpan({ cls: "hr-tl-val" + (r.sleep ? "" : " is-off"), text });
    row.setAttribute("title", `${formatDateLabel(r.date)} ${r.sleep ? `${r.sleep.onset} → ${r.sleep.wake || tr("bars.noWake")}${min === null ? "" : tr("bars.durParen", { d: formatDuration(min) })}` : tr("bars.noSleep")}`);
    row.addEventListener("click", () => opts.onPickRow(r.date, r.sleep));
  }
  return wrap;
}

var PANELS = {
  today: [["log", "panel.log"], ["list", "panel.list"]],
  week: [["sleep", "panel.sleep"], ["count", "panel.count"], ["matrix", "panel.matrix"], ["gaps", "panel.gaps"]],
  month: [["sleep", "panel.sleep"], ["count", "panel.count"], ["rank", "panel.rank"]]
};

var HealthRecordView = class extends import_obsidian.ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.tab = plugin.settings.lastTab || "today";
    this.anchor = new Date();
    this.date = formatDate(new Date());
    this.trendMetric = plugin.settings.trendMetric || "sleep";
    this.rendering = false;
    this.pendingRefresh = false;
    this.resizeObserver = null;
    this.timers = new Set();
  }

  getViewType() {
    return VIEW_TYPE_HEALTH;
  }

  getDisplayText() {
    return tr("view.title");
  }

  getIcon() {
    return "activity";
  }

  async onOpen() {
    this.closed = false;
    this.buildSkeleton();
    this.observeWidth();
    await this.render();
  }

  async onClose() {
    this.closed = true;
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
      this.resizeObserver = null;
    }
    for (const t of this.timers) window.clearTimeout(t);
    this.timers.clear();
  }

  later(fn, ms) {
    const t = window.setTimeout(() => {
      this.timers.delete(t);
      fn();
    }, ms);
    this.timers.add(t);
    return t;
  }

  observeWidth() {
    const root = this.rootEl;
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
      this.resizeObserver = null;
    }
    const win = root.ownerDocument.defaultView || window;
    if (win.ResizeObserver) {
      this.resizeObserver = new win.ResizeObserver(() => this.updateNarrowClass());
      this.resizeObserver.observe(root);
    }
    this.updateNarrowClass();
  }

  updateNarrowClass() {
    const width = this.rootEl.clientWidth;
    const height = this.rootEl.clientHeight;
    if (width > 0 && width < 400) this.rootEl.addClass("is-narrow");
    else this.rootEl.removeClass("is-narrow");
    if (this.lastSize && (Math.abs(this.lastSize.w - width) > 24 || Math.abs(this.lastSize.h - height) > 40)) {
      this.lastSize = { w: width, h: height };
      this.scheduleChartResize();
      return;
    }
    this.lastSize = { w: width, h: height };
  }

  scheduleChartResize() {
    if (this.resizeTimer) window.clearTimeout(this.resizeTimer);
    this.timers.delete(this.resizeTimer);
    this.resizeTimer = window.setTimeout(() => {
      this.timers.delete(this.resizeTimer);
      this.resizeTimer = null;
      void this.render();
    }, 220);
    this.timers.add(this.resizeTimer);
  }

  buildSkeleton() {
    const container = this.containerEl.children[1];
    container.empty();
    container.addClass("health-record");
    this.rootEl = container.createDiv({ cls: "hr-root" });
    this.headerEl = this.rootEl.createDiv({ cls: "hr-header" });
    const topRow = this.headerEl.createDiv({ cls: "hr-header-row" });
    this.tabsEl = topRow.createDiv({ cls: "hr-tabs" });
    this.headerActions = topRow.createDiv({ cls: "hr-header-actions" });
    const subRow = this.headerEl.createDiv({ cls: "hr-header-row is-sub" });
    this.headerMeta = subRow.createDiv({ cls: "hr-header-meta" });
    this.navEl = subRow.createDiv({ cls: "hr-nav" });
    this.statsEl = this.rootEl.createDiv({ cls: "hr-stats" });
    this.bodyEl = this.rootEl.createDiv({ cls: "hr-body" });
    this.segEl = this.rootEl.createDiv({ cls: "hr-seg" });
    this.buildTabs();
  }

  currentPanel() {
    const defs = PANELS[this.tab];
    const saved = (this.plugin.settings.lastPanels || {})[this.tab];
    return defs.some((d) => d[0] === saved) ? saved : defs[0][0];
  }

  setPanel(key) {
    const map = Object.assign({}, this.plugin.settings.lastPanels);
    map[this.tab] = key;
    this.plugin.remember("lastPanels", map);
  }

  buildSeg() {
    this.segEl.empty();
    const defs = PANELS[this.tab];
    if (defs.length < 2) {
      this.segEl.addClass("hr-hidden");
      return;
    }
    this.segEl.removeClass("hr-hidden");
    const active = this.currentPanel();
    for (const [key, label] of defs) {
      const btn = this.segEl.createEl("button", { cls: "hr-seg-btn" + (key === active ? " is-on" : ""), text: tr(label) });
      btn.addEventListener("click", () => {
        if (key === active) return;
        this.setPanel(key);
        void this.render();
      });
    }
  }

  buildTabs() {
    this.tabsEl.empty();
    const rolling = this.rolling();
    const defs = [["today", tr("tab.today")], ["week", rolling ? tr("tab.last7") : tr("tab.thisWeek")], ["month", rolling ? tr("tab.last30") : tr("tab.thisMonth")]];
    for (const [key, label] of defs) {
      const btn = this.tabsEl.createEl("button", { cls: "hr-tab", text: label });
      if (key === this.tab) btn.addClass("is-active");
      btn.addEventListener("click", () => {
        if (this.tab === key) {
          if (key === "today" && this.date !== formatDate(new Date())) {
            this.date = formatDate(new Date());
            void this.render();
          }
          return;
        }
        this.tab = key;
        this.anchor = new Date();
        this.date = formatDate(new Date());
        this.plugin.remember("lastTab", key);
        void this.render();
      });
    }
  }

  buildNav() {
    this.navEl.empty();
    if (this.tab === "today") {
      this.navEl.addClass("hr-hidden");
      return;
    }
    this.navEl.removeClass("hr-hidden");
    const pill = this.navEl.createDiv({ cls: "hr-nav-pill" });
    const mk = (icon, delta) => {
      const btn = pill.createEl("button", { cls: "hr-nav-btn", attr: { "aria-label": delta < 0 ? tr("nav.prev") : tr("nav.next") } });
      paintIcon(btn, icon, "chevron");
      btn.addEventListener("click", () => {
        this.anchor = this.rolling()
          ? addDays(this.anchor, delta * this.windowDays())
          : this.tab === "week"
            ? addDays(this.anchor, delta * 7)
            : new Date(this.anchor.getFullYear(), this.anchor.getMonth() + delta, 1);
        void this.render();
      });
    };
    mk("chevron-left", -1);
    const label = pill.createSpan({ cls: "hr-nav-label" });
    mk("chevron-right", 1);
    if (!this.isCurrentPeriod()) {
      const back = this.navEl.createEl("button", { cls: "hr-text-btn is-small", text: this.rolling() ? tr("nav.backRecent") : tr("nav.backPeriod") });
      back.addEventListener("click", () => {
        this.anchor = new Date();
        this.date = formatDate(new Date());
        void this.render();
      });
    }
    return label;
  }

  windowDays() {
    return this.tab === "week" ? 7 : 30;
  }

  rolling() {
    return this.plugin.settings.rangeMode !== "calendar";
  }

  rangeForTab() {
    if (this.tab !== "today") {
      if (this.rolling()) {
        const end = this.anchor;
        const start = addDays(end, -(this.windowDays() - 1));
        return { start: formatDate(start), end: formatDate(end), startDay: start };
      }
      if (this.tab === "week") {
        const start = startOfWeek(this.anchor);
        return { start: formatDate(start), end: formatDate(addDays(start, 6)), startDay: start };
      }
      const start = startOfMonth(this.anchor);
      return { start: formatDate(start), end: formatDate(addDays(start, daysInMonth(start.getFullYear(), start.getMonth()) - 1)), startDay: start };
    }
    const today = this.date;
    return { start: today, end: today, startDay: dateFromStr(today) };
  }

  async render() {
    if (this.closed) return;
    if (this.rendering) {
      this.pendingRefresh = true;
      return;
    }
    this.rendering = true;
    const prevKey = this._renderKey || "";
    const prevPanel = this.bodyEl.querySelector(".hr-panel");
    const prevScroll = prevPanel ? prevPanel.scrollTop : 0;
    try {
      this.buildTabs();
      const range = this.rangeForTab();
      const pr = this.tab === "today" ? null : previousViewRange(range, this.rolling(), this.tab);
      const from = pr ? pr.start : formatDate(addDays(dateFromStr(range.start), -3));
      const records = await this.plugin.manager.loadRange(from, range.end);
      if (this.closed || this.pendingRefresh) return;
      const byDay = groupByDay(records.filter(r => r.date >= range.start));
      const prevDays = pr ? this.expandDaysList(pr.start, pr.end, groupByDay(records.filter(r => r.date <= pr.end))) : null;
      this.renderHeader(range);
      const label = this.buildNav();
      if (label) {
        label.setText(this.rolling() || this.tab === "week" ? this.weekLabel(range) : formatMonthLabel(monthIdOfDate(range.start)));
      }
      this.rootEl.insertBefore(this.statsEl, this.bodyEl);
      this.bodyEl.empty();
      this.statsEl.empty();
      this.buildSeg();
      if (this.tab === "today") await this.renderToday(byDay, groupByDay(records));
      else if (this.tab === "week") this.renderWeek(byDay, range, prevDays);
      else this.renderMonth(byDay, range, prevDays);
      // Keep the summary in the same scroll area as charts on short or narrow screens.
      const panel = this.bodyEl.querySelector(".hr-panel");
      if (panel && this.tab !== "today" && (this.rootEl.clientHeight < 620 || this.rootEl.clientWidth < 540)) panel.prepend(this.statsEl);
      const nextKey = `${this.tab}|${this.currentPanel()}|${this.date}|${formatDate(this.anchor)}`;
      this._renderKey = nextKey;
      if (prevKey === nextKey && prevScroll > 0) {
        const panel = this.bodyEl.querySelector(".hr-panel");
        if (panel) panel.scrollTop = prevScroll;
      }
    } catch (e) {
      if (this.closed || this.pendingRefresh) return;
      this.statsEl.empty();
      console.error(LOG + "视图渲染失败:", e);
      this.bodyEl.empty();
      const err = this.bodyEl.createDiv({ cls: "hr-empty" });
      err.createDiv({ cls: "hr-empty-title", text: tr("render.failTitle") });
      err.createDiv({ cls: "hr-empty-sub", text: e && e.message ? e.message : tr("render.failSub") });
    } finally {
      this.rendering = false;
      if (this.pendingRefresh) {
        this.pendingRefresh = false;
        void this.render();
      }
    }
  }

  onDayRollover(prevDay) {
    if (this.tab === "today") {
      if (this.date === prevDay) this.date = formatDate(new Date());
    } else if (formatDate(this.anchor) === prevDay) {
      this.anchor = new Date();
    }
    void this.render();
  }

  refresh() {
    void this.render();
  }

  isCurrentPeriod() {
    const now = new Date();
    if (this.rolling()) return formatDate(this.anchor) === formatDate(now);
    if (this.tab === "week") return formatDate(startOfWeek(this.anchor)) === formatDate(startOfWeek(now));
    return this.anchor.getFullYear() === now.getFullYear() && this.anchor.getMonth() === now.getMonth();
  }

  weekLabel(range) {
    const a = dateFromStr(range.start);
    const b = dateFromStr(range.end);
    return `${a.getMonth() + 1}/${a.getDate()} - ${b.getMonth() + 1}/${b.getDate()}`;
  }

  renderHeader(range) {
    this.headerMeta.empty();
    const today = formatDate(new Date());
    if (this.tab === "today") {
      const d = dateFromStr(this.date);
      const mkDayNav = (icon, aria, delta) => {
        const btn = this.headerMeta.createEl("button", { cls: "hr-nav-btn", attr: { "aria-label": aria } });
        paintIcon(btn, icon, "chevron");
        btn.addEventListener("click", () => {
          this.date = formatDate(addDays(d, delta));
          void this.render();
        });
        return btn;
      };
      mkDayNav("chevron-left", tr("day.prev"), -1);
      const title = this.headerMeta.createSpan({ cls: "hr-title" });
      title.createSpan({ text: formatDateLabel(this.date) });
      title.createSpan({ cls: "hr-title-week", text: " " + weekdayName(d) });
      const next = mkDayNav("chevron-right", tr("day.next"), 1);
      if (this.date >= today) next.disabled = true;
      if (this.date !== today) {
        const back = this.headerMeta.createEl("button", { cls: "hr-back-today", text: tr("day.backToday") });
        back.addEventListener("click", () => {
          this.date = today;
          void this.render();
        });
      }
    }
    this.headerActions.empty();
    const more = this.headerActions.createEl("button", { cls: "hr-text-btn" });
    const moreIcon = more.createSpan({ cls: "hr-text-btn-icon" });
    paintIcon(moreIcon, "pen-line", "pencil");
    more.createSpan({ text: tr("header.makeup") });
    more.addEventListener("click", () => {
      const todayStr = formatDate(new Date());
      const day = this.tab === "today" ? this.date : range.end;
      this.openEditor({ date: day > todayStr ? todayStr : day });
    });
  }

  async renderToday(byDay, contextByDay) {
    const day = byDay.get(this.date) || { date: this.date, sleeps: [], byType: new Map(), total: 0 };
    const host = this.bodyEl.createDiv({ cls: "hr-panel" });
    if (this.currentPanel() === "list") {
      this.renderTodayOverview(day, contextByDay, host);
      this.renderDayList(day, host);
      return;
    }
    const night = this.resolveNight(day, contextByDay);
    const today = this.date === formatDate(new Date());
    const wakeFirst = night && night.pending;
    if (wakeFirst) this.renderSleepCard(day, night, host);
    if (today) this.renderQuickGrid(day, host);
    if (!wakeFirst) this.renderSleepCard(day, night, host);
  }

  renderTodayOverview(day, contextByDay, host) {
    const strip = host.createDiv({ cls: "hr-today-strip" });
    const isToday = day.date === formatDate(new Date());
    const nowMin = new Date().getHours() * 60 + new Date().getMinutes();
    const prevDay = contextByDay.get(formatDate(addDays(dateFromStr(day.date), -1))) || null;
    const mk = (label, value, deltaText, opts) => {
      const o = opts || {};
      const item = strip.createDiv({ cls: "hr-today-item" });
      item.createDiv({ cls: "hr-today-label", text: label });
      const line = item.createDiv({ cls: "hr-today-line" });
      line.createSpan({ cls: "hr-today-value", text: String(value) });
      if (o.noBase) {
        line.createSpan({ cls: "hr-today-delta is-none", text: o.noBaseText || tr("ov.noYesterday") });
      } else if (deltaText) {
        line.createSpan({ cls: "hr-today-delta" + (o.sleep ? " is-sleep" : ""), text: deltaText });
      }
      item.setAttribute("title", o.title || (o.noBase ? tr("ov.noBaseTitle") : isToday ? tr("ov.vsSameTime") : tr("ov.vsFullDay")));
    };
    const night = this.resolveNight(day, contextByDay);
    const nightMin = night && night.record.wake ? sleepDuration(night.record.onset, night.record.wake) : null;
    if (nightMin !== null) {
      const min = nightMin;
      let anchor = null;
      for (const [k, d] of contextByDay) {
        if (k > day.date) continue;
        if (d && d.sleeps && d.sleeps.some((r) => r.onset === night.record.onset) && (!anchor || k > anchor)) anchor = k;
      }
      const prevNightObj = anchor ? contextByDay.get(formatDate(addDays(dateFromStr(anchor), -1))) : null;
      const prevSleep = prevNightObj ? primarySleep(prevNightObj) : null;
      const prevMin = prevSleep && prevSleep.wake ? sleepDuration(prevSleep.onset, prevSleep.wake) : null;
      const d = prevMin === null || min === null ? null : min - prevMin;
      mk(tr("ov.sleep"), formatDuration(min), d ? (d > 0 ? "↑" : "↓") + formatDuration(Math.abs(d)) : null,
        { sleep: true, noBase: prevMin === null, noBaseText: tr("ov.noPrevNight"), title: tr("ov.vsPrevNight") });
    }
    for (const type of this.plugin.visibleTypes()) {
      const n = countOf(day, type);
      const prevList = prevDay ? (prevDay.byType.get(type) || []) : null;
      if (prevList === null) { mk(type, n, null, { noBase: true }); continue; }
      const p = isToday ? sameTimeCount(prevList, nowMin) : prevList.length;
      const d = n - p;
      mk(typeLabel(type), n, d ? (d > 0 ? "↑" : "↓") + Math.abs(d) : null, {});
    }
    let prevTotal = null;
    if (prevDay) {
      prevTotal = isToday
        ? Array.from(prevDay.byType.values()).reduce((s, l) => s + sameTimeCount(l, nowMin), 0)
        : prevDay.total;
    }
    const dTotal = prevTotal === null ? null : day.total - prevTotal;
    mk(tr("ov.records"), day.total, dTotal ? (dTotal > 0 ? "↑" : "↓") + Math.abs(dTotal) : null, { noBase: prevTotal === null });
    const updFade = () => {
      const over = strip.scrollWidth - strip.clientWidth;
      strip.classList.toggle("is-more-right", over > 1 && strip.scrollLeft < over - 1);
      strip.classList.toggle("is-more-left", strip.scrollLeft > 1);
    };
    strip.addEventListener("scroll", updFade, { passive: true });
    window.requestAnimationFrame(updFade);
    if (isToday && day.total === 0 && (!prevDay || (prevDay.total === 0 && prevDay.sleeps.length === 0))) {
      host.createDiv({ cls: "hr-today-hint", text: tr("ov.hint") });
    }
  }

  renderSleepCard(day, night, host) {
    const card = (host || this.bodyEl).createDiv({ cls: "hr-card hr-sleep-card" });
    const head = card.createDiv({ cls: "hr-sleep-head" });
    const main = head.createDiv({ cls: "hr-sleep-main" });
    const top = main.createDiv({ cls: "hr-sleep-top" });
    const valueEl = top.createDiv({ cls: "hr-sleep-value" });
    const unitEl = top.createDiv({ cls: "hr-sleep-unit" });
    const isToday = this.date === formatDate(new Date());
    const notes = [];
    const headActs = [];
    const footActs = [];
    let chip = null;
    let hint = null;

    const staleHours = night && night.pending ? pendingAgeHours(night.record, new Date()) : 0;
    const stalePending = !!(night && night.pending && staleHours > PENDING_MAX_HOURS);
    if (night && night.pending) {
      valueEl.createSpan({ text: night.record.onset });
      unitEl.setText(stalePending ? tr("sleep.noWakeNight") : night.borrowed ? tr("sleep.asleepLastNight") : tr("sleep.asleepTonight"));
      if (stalePending || staleHours < 0 || !isToday) {
        if (stalePending) notes.push({ cls: "hr-sleep-warn", text: tr("sleep.staleWarn", { h: Math.ceil(staleHours) }) });
        headActs.push({ icon: "pen-line", label: tr("sleep.fillWake"), run: () => this.openEditor({ existing: night.record }), cls: "hr-btn-primary" });
      } else {
        headActs.push({ icon: "bed-double", label: tr("sleep.recordWake"), run: () => this.plugin.recordWake(night.record), cls: "hr-btn-primary" });
      }
    } else if (night && sleepDuration(night.record.onset, night.record.wake) === null) {
      valueEl.createSpan({ text: "—" });
      unitEl.setText(tr("err.invalidSleep"));
      headActs.push({ icon: "pen-line", label: tr("sleep.edit"), run: () => this.openEditor({ existing: night.record }), cls: "hr-btn-inline" });
    } else if (night) {
      const min = sleepDuration(night.record.onset, night.record.wake);
      const h = Math.floor(min / 60);
      const m = min % 60;
      valueEl.createSpan({ text: h === 0 ? String(m) : String(h) });
      valueEl.createSpan({ cls: "hr-sleep-value-sub", text: h === 0 ? tr("unit.minShort") : m ? tr("unit.hourMinShort", { m }) : tr("unit.hourShort") });
      unitEl.setText(night.label);
      chip = `${night.record.onset} → ${night.record.wake}`;
      headActs.push({ icon: "pen-line", label: tr("sleep.edit"), run: () => this.openEditor({ existing: night.record }), cls: "hr-btn-inline" });
      if (min > 840 || min < 90) {
        notes.push({ cls: "hr-sleep-warn", text: tr("sleep.oddWarn") });
      }
    } else if (!isToday) {
      valueEl.createSpan({ text: "—" });
      unitEl.setText(tr("sleep.none"));
      headActs.push({ icon: "pen-line", label: tr("sleep.makeupNight"), run: () => this.openEditor({ type: T_SLEEP, date: this.date }), cls: "hr-btn-primary" });
    } else {
      valueEl.createSpan({ text: "—" });
      unitEl.setText(tr("sleep.none"));
      hint = tr("sleep.hint");
      headActs.push({ icon: "sunrise", label: tr("sleep.iWoke"), run: () => void this.plugin.openSleepMakeup(), cls: "hr-btn-primary" });
    }

    for (const n of notes) main.createDiv({ cls: n.cls, text: n.text });
    if (headActs.length) {
      const edit = head.createDiv({ cls: "hr-sleep-edit" });
      for (const a of headActs) this.addButton(edit, a.icon, a.label, a.run, a.cls);
    }
    if (chip || hint || footActs.length) {
      const foot = card.createDiv({ cls: "hr-sleep-foot" });
      if (chip) foot.createDiv({ cls: "hr-time-chip", text: chip });
      else if (hint) foot.createDiv({ cls: "hr-sleep-hint", text: hint });
      if (footActs.length) {
        const acts = foot.createDiv({ cls: "hr-sleep-acts" });
        for (const a of footActs) this.addButton(acts, a.icon, a.label, a.run, a.cls);
      }
    }
  }

  resolveNight(day, contextByDay) {
    const own = primarySleep(day);
    if (own) return { record: own, label: tr("night.own", { date: formatDateLabel(day.date) }), borrowed: false, pending: !own.wake };
    const backLimit = this.date === formatDate(new Date()) ? 1 : 3;
    for (let back = 1; back <= backLimit; back++) {
      const key = formatDate(addDays(dateFromStr(day.date), -back));
      const prev = contextByDay.get(key);
      const sleep = prev ? primarySleep(prev) : null;
      if (sleep) return { record: sleep, label: tr("night.borrowed", { date: formatDateLabel(key) }), borrowed: true, pending: !sleep.wake };
    }
    return null;
  }

  addButton(parent, icon, label, handler, cls) {
    const btn = parent.createEl("button", { cls: "hr-btn " + (cls || "hr-btn-ghost") });
    const iconEl = btn.createSpan({ cls: "hr-btn-icon" });
    paintIcon(iconEl, icon, "circle");
    btn.createSpan({ cls: "hr-btn-label", text: label });
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      handler();
    });
    return btn;
  }

  renderQuickGrid(day, host) {
    const section = (host || this.bodyEl).createDiv({ cls: "hr-section" });
    const head = section.createDiv({ cls: "hr-section-head" });
    head.createSpan({ cls: "hr-section-title", text: tr("quick.title") });
    const acts = head.createDiv({ cls: "hr-section-acts" });
    if (this.plugin._lastWrite) {
      const undo = acts.createEl("button", { cls: "hr-quiet-btn", text: tr("quick.undo") });
      undo.addEventListener("click", () => void this.plugin.undoLast());
    }
    section.addClass("hr-capture");
    const manage = acts.createEl("button", { cls: "hr-quiet-btn hr-customize", attr: { "aria-label": tr("quick.manage"), title: tr("quick.manage") } });
    paintIcon(manage, "sliders-horizontal", "settings");
    manage.addEventListener("click", () => new TypeManagerModal(this.app, this.plugin).open());

    const grid = section.createDiv({ cls: "hr-quick-grid" });
    for (const type of this.plugin.visibleTypes()) {
      const meta = typeMeta(type);
      const btn = grid.createEl("button", { cls: "hr-quick" });
      btn.style.setProperty("--hue", String(meta.hue));
      const iconEl = btn.createSpan({ cls: "hr-quick-icon" });
      paintIcon(iconEl, meta.icon, "circle");
      btn.createSpan({ cls: "hr-quick-label", text: typeLabel(meta.name) });
      const count = countOf(day, type);
      if (count) {
        const badge = btn.createSpan({ cls: "hr-quick-count", text: String(count) });
        badge.setAttribute("aria-hidden", "true");
      }
      btn.style.setProperty("--hr-quick-level", String(Math.min(count, 4)));
      if (count) btn.addClass("is-done");
      btn.addEventListener("click", async () => {
        if (btn.disabled) return;
        const before = this.plugin._lastWrite;
        btn.disabled = true;
        try {
          await this.plugin.quickRecord(type);
          if (!meta.ask && this.plugin._lastWrite !== before && btn.isConnected) {
            btn.addClass("hr-quick-flash");
            this.later(() => btn.removeClass("hr-quick-flash"), 420);
          }
        } finally { btn.disabled = false; }
      });
      btn.setAttribute("aria-label", tr("quick.aria", { name: typeLabel(meta.name), n: count }));
      btn.title = tr("quick.tooltip", { name: typeLabel(meta.name), n: count });
    }
  }

  renderDayList(day, host) {
    const section = (host || this.bodyEl).createDiv({ cls: "hr-section" });
    const head = section.createDiv({ cls: "hr-section-head" });
    head.createSpan({ cls: "hr-section-title", text: tr("list.title", { date: formatDateLabel(day.date) }) });
    const total = day.total + day.sleeps.length;
    head.createSpan({ cls: "hr-section-count", text: String(total) });

    const unknownCount = (day.unknown || []).length;
    if (total === 0 && unknownCount === 0) {
      const empty = section.createDiv({ cls: "hr-empty" });
      const icon = empty.createDiv({ cls: "hr-empty-icon" });
      paintIcon(icon, "sparkles", "star");
      empty.createDiv({ cls: "hr-empty-title", text: tr("list.emptyTitle") });
      empty.createDiv({ cls: "hr-empty-sub", text: tr("list.emptySub") });
      return;
    }

    const rows = [];
    for (const rec of day.sleeps) {
      rows.push({ time: rec.onset, text: rec.wake ? `${typeLabel(rec.type)} → ${rec.wake}` : tr("list.pendingWake", { type: typeLabel(rec.type) }), rec });
    }
    for (const rec of countRecords(day)) {
      rows.push({ time: rec.time, text: typeLabel(rec.type) + (rec.note ? ` · ${rec.note}` : ""), rec });
    }
    for (const rec of day.unknown || []) {
      rows.push({ time: rec.time, text: `${rec.type}${rec.note ? ` · ${rec.note}` : ""}`, rec, unknown: true });
    }
    rows.sort((a, b) => (a.time < b.time ? -1 : a.time > b.time ? 1 : 0));

    const list = section.createDiv({ cls: "hr-list" });
    const periodOf = (t) => {
      const m = timeToMinutes(t);
      if (m === null) return null;
      if (m < 300) return tr("period.dawn");
      if (m < 720) return tr("period.morning");
      if (m < 1080) return tr("period.afternoon");
      return tr("period.evening");
    };
    let lastPeriod = null;
    for (const row of rows) {
      const p = periodOf(row.time);
      if (p && p !== lastPeriod) {
        lastPeriod = p;
        list.createDiv({ cls: "hr-list-period", text: p });
      }
      const meta = typeMeta(row.rec.type) || { icon: "circle", hue: 210 };
      const item = list.createDiv({ cls: "hr-item" + (row.unknown ? " is-unknown" : "") });
      item.style.setProperty("--hue", String(meta.hue));
      item.createSpan({ cls: "hr-item-time", text: row.time });
      const iconEl = item.createSpan({ cls: "hr-item-icon" });
      paintIcon(iconEl, meta.icon, "circle");
      item.createSpan({ cls: "hr-item-text", text: row.text });
      if (row.unknown) item.createSpan({ cls: "hr-item-tag", text: tr("list.unregistered") });
      const jump = item.createEl("button", { cls: "hr-item-btn", attr: { "aria-label": tr("list.locate") } });
      paintIcon(jump, "external-link", "arrow-up-right");
      jump.addEventListener("click", (e) => {
        e.stopPropagation();
        this.openInFile(row.rec);
      });
      const edit = item.createEl("button", { cls: "hr-item-btn", attr: { "aria-label": tr("list.edit") } });
      paintIcon(edit, "pen-line", "pencil");
      edit.addEventListener("click", (e) => {
        e.stopPropagation();
        this.openEditor({ existing: row.rec });
      });
      const del = item.createEl("button", { cls: "hr-item-btn hr-item-del", attr: { "aria-label": tr("list.delete") } });
      paintIcon(del, "trash-2", "x");
      let armed = false;
      let disarmTimer = 0;
      del.addEventListener("click", (e) => {
        e.stopPropagation();
        if (del.disabled) return;
        if (!armed) {
          armed = true;
          del.addClass("is-armed");
          paintIcon(del, "check", "check");
          new import_obsidian.Notice(tr("list.deleteConfirm"), 2500);
          del.setAttribute("aria-label", tr("list.deleteConfirm"));
          item.addClass("is-arming");
          disarmTimer = window.setTimeout(() => {
            armed = false;
            del.removeClass("is-armed");
            paintIcon(del, "trash-2", "x");
            del.setAttribute("aria-label", tr("list.delete"));
            item.removeClass("is-arming");
          }, 3000);
          return;
        }
        window.clearTimeout(disarmTimer);
        del.disabled = true;
        void this.plugin.removeRecord(row.rec);
      });
    }
  }

  daysInRange(range, byDay) {
    const today = formatDate(new Date());
    const endStr = range.end < today ? range.end : today;
    return this.expandDaysList(range.start, endStr, byDay);
  }

  expandDaysList(startStr, endStr, byDay) {
    const out = [];
    for (let d = dateFromStr(startStr), e = dateFromStr(endStr); d.getTime() <= e.getTime(); d = addDays(d, 1)) {
      const key = formatDate(d);
      out.push({ date: key, day: byDay ? (byDay.get(key) || null) : null });
    }
    return out;
  }

  renderRangeStats(days, prevDays) {
    const { sleepAvg, sleepDays, recordTotal, recordedDays } = this.collectRangeMetrics(days);
    const prev = prevDays && prevDays.length ? this.collectRangeMetrics(prevDays) : null;
    const dSleep = prev && prev.sleepAvg !== null && sleepAvg !== null ? sleepAvg - prev.sleepAvg : null;
    const dTotal = prev && prev.hasAny ? recordTotal - prev.recordTotal : null;
    const dDays = prev && prev.hasAny ? sleepDays - prev.sleepDays : null;
    this.statCell(this.statsEl, tr("stat.avgSleep"), sleepAvg !== null ? formatDuration(sleepAvg) : "—", this.formatStatDelta(dSleep, "dur"), "is-sleep");
    this.statCell(this.statsEl, tr("stat.sleepDays"), `${sleepDays} / ${days.length}`, this.formatStatDelta(dDays, "day"));
    this.statCell(this.statsEl, tr("stat.records"), tr("stat.recordsVal", { n: recordTotal }), this.formatStatDelta(dTotal, "num"));
    this.statCell(this.statsEl, tr("stat.recordedDays"), tr("stat.recordedDaysVal", { a: recordedDays, b: days.length }));
    if (!recordTotal) this.statsEl.createDiv({ cls: "hr-stat-hint", text: tr("stat.hint") });
  }

  collectRangeMetrics(days) {
    const durations = [];
    let recordTotal = 0;
    let recordedDays = 0;
    let sleepDays = 0;
    for (const entry of days) {
      const day = entry.day;
      if (!day) continue;
      const sleep = primarySleep(day);
      if (sleep) sleepDays++;
      const min = sleep ? sleepDuration(sleep.onset, sleep.wake) : null;
      if (min !== null) durations.push(min);
      const n = day.total + day.sleeps.length;
      if (n) recordedDays++;
      recordTotal += n;
    }
    return { sleepDays, sleepAvg: durations.length ? average(durations) : null, recordTotal, recordedDays, hasAny: recordTotal > 0 || recordedDays > 0 };
  }

  formatStatDelta(v, kind) {
    if (v === null || v === undefined || v === 0) return null;
    const sign = v > 0 ? "↑ " : "↓ ";
    const abs = Math.abs(v);
    if (kind === "dur") return sign + formatDuration(abs);
    if (kind === "day") return sign + tr("delta.days", { n: abs });
    return sign + tr("delta.entries", { n: abs });
  }

  panelHead(host, title, note) {
    const head = host.createDiv({ cls: "hr-panel-head" });
    head.createSpan({ cls: "hr-section-title", text: title });
    if (note) head.createSpan({ cls: "hr-panel-note", text: note });
    return head;
  }

  renderSleepPanel(days) {
    const host = this.bodyEl.createDiv({ cls: "hr-panel" });
    const vals = [];
    let pending = 0;
    for (const entry of days) {
      const sleep = entry.day ? primarySleep(entry.day) : null;
      if (!sleep) continue;
      const min = sleepDuration(sleep.onset, sleep.wake);
      if (min !== null) vals.push(min);
      else if (!sleep.wake) pending++;
    }
    const note = vals.length
      ? tr("sp.note", { min: formatDuration(Math.min(...vals)), max: formatDuration(Math.max(...vals)) }) + (pending ? tr("sp.pending", { n: pending }) : "")
      : tr("sp.noneFull");
    this.panelHead(host, tr("sp.title"), note);
    const shown = days.length > 7 ? days.slice().reverse() : days;
    renderSleepBars(host.createDiv({ cls: "hr-tl-host" }), shown, {
      onPickRow: (dateStr, sleep) => {
        if (sleep) this.openEditor({ existing: sleep });
        else this.openEditor({ type: T_SLEEP, date: dateStr });
      }
    });
  }

  renderCountPanel(days) {
    const host = this.bodyEl.createDiv({ cls: "hr-panel" });
    const metrics = trendMetrics().filter((m) => m.chart === "line");
    let metric = metrics.find((m) => m.key === this.trendMetric);
    if (!metric) {
      metric = metrics[0];
      this.trendMetric = metric.key;
    }
    const head = this.panelHead(host, tr("cp.title"), "");
    const chips = head.createDiv({ cls: "hr-chips" });
    for (const one of metrics) {
      const chip = chips.createEl("button", {
        cls: "hr-chip" + (metric.key === one.key ? " is-on" : ""),
        text: one.label
      });
      chip.addEventListener("click", () => {
        this.trendMetric = one.key;
        this.plugin.remember("trendMetric", one.key);
        void this.render();
      });
    }
    renderTrend(host.createDiv({ cls: "hr-trend-host" }), days, {
      metric,
      onPickDay: (dateStr) => {
        this.date = dateStr;
        this.tab = "today";
        this.plugin.remember("lastTab", "today");
        this.setPanel("list");
        this.buildTabs();
        void this.render();
      }
    });
    const values = days.map((entry) => metric.valueOf(entry.day)).filter((v) => v !== null);
    host.createDiv({
      cls: "hr-panel-note",
      text: values.length
        ? tr("cp.summary", { avg: metric.format(Math.round((values.reduce((a, b) => a + b, 0) / values.length) * 10) / 10), max: metric.format(Math.max(...values)), n: values.length, total: days.length })
        : tr("cp.empty")
    });
  }

  renderWeek(byDay, range, prevDays) {
    const days = this.daysInRange(range, byDay);
    if (!days.length) {
      this.segEl.addClass("hr-hidden");
      this.bodyEl.createDiv({ cls: "hr-card hr-page-empty", text: tr("week.notYet") });
      return;
    }
    this.renderRangeStats(days, prevDays);
    const panel = this.currentPanel();
    if (panel === "sleep") this.renderSleepPanel(days);
    else if (panel === "count") this.renderCountPanel(days);
    else if (panel === "matrix") this.renderWeekCounts(days);
    else this.renderGaps(days);
  }

  renderWeekCounts(days) {
    const types = this.plugin.visibleTypes();
    const host = this.bodyEl.createDiv({ cls: "hr-panel" });
    if (!types.length) {
      this.panelHead(host, tr("mx.title"), "");
      host.createDiv({ cls: "hr-empty-sub", text: tr("mx.noTypes") });
      return;
    }
    this.panelHead(host, tr("mx.title"), tr("mx.note"));

    const grid = host.createDiv({ cls: "hr-matrix" });
    grid.style.setProperty("--hr-cols", String(types.length));
    if (types.length >= 8) grid.addClass("is-many");

    const headRow = grid.createDiv({ cls: "hr-mx-row hr-mx-head" });
    headRow.createSpan({ cls: "hr-mx-label" });
    for (const type of types) {
      const meta = typeMeta(type) || { hue: 210 };
      const cell = headRow.createSpan({ cls: "hr-mx-head-cell" });
      cell.style.setProperty("--hue", String(meta.hue));
      cell.createSpan({ cls: "hr-mx-head-text", text: typeShort(type) });
      cell.setAttribute("title", type);
    }

    const colMax = new Map();
    for (const type of types) {
      let mx = 0;
      for (const entry of days) mx = Math.max(mx, countOf(entry.day, type));
      colMax.set(type, mx);
    }
    for (const entry of days) {
      const d = dateFromStr(entry.date);
      const isToday = entry.date === formatDate(new Date());
      const row = grid.createDiv({ cls: "hr-mx-row" + (isToday ? " is-today" : "") });
      row.createSpan({ cls: "hr-mx-label", text: weekdayShort(d) });
      for (const type of types) {
        const n = countOf(entry.day, type);
        const cell = row.createSpan({ cls: "hr-mx-cell" + (n ? "" : " is-zero"), text: n ? String(n) : "·" });
        const hue = (typeMeta(type) || { hue: 210 }).hue;
        cell.style.setProperty("--hue", String(hue));
        if (n) {
          const mx = colMax.get(type) || n;
          const alpha = (0.12 + 0.34 * (n / (mx || 1))).toFixed(3);
          cell.style.background = `hsl(${hue} 55% 50% / ${alpha})`;
        }
      }
    }
  }

  renderGaps(days) {
    const gaps = [];
    for (const entry of days) {
      if (!entry.day) {
        gaps.push({ date: entry.date, text: tr("gap.wholeDay") });
        continue;
      }
      const sleep = primarySleep(entry.day);
      if (sleep && !sleep.wake) gaps.push({ date: entry.date, text: tr("gap.noWake"), sleep });
      if (sleep && sleep.wake && sleepDuration(sleep.onset, sleep.wake) === null) gaps.push({ date: entry.date, text: tr("err.invalidSleep"), sleep });
      const n = (entry.day.unknown || []).length;
      if (n) gaps.push({ date: entry.date, text: tr("gap.unknown", { n }), unknown: true });
    }
    const host = this.bodyEl.createDiv({ cls: "hr-panel" });
    this.panelHead(host, tr("gap.title"), gaps.length ? tr("gap.count", { n: gaps.length }) : "");
    if (!gaps.length) {
      host.createDiv({ cls: "hr-empty-sub", text: tr("gap.allDone") });
      return;
    }
    const list = host.createDiv({ cls: "hr-list" });
    for (const gap of gaps) {
      const item = list.createDiv({ cls: "hr-item is-gap" });
      item.createSpan({ cls: "hr-item-time", text: formatDateLabel(gap.date) });
      item.createSpan({ cls: "hr-item-text", text: gap.text });
      if (!gap.sleep && gap.unknown) {
        item.addClass("is-unknown");
      } else {
        const edit = item.createEl("button", { cls: "hr-item-btn", attr: { "aria-label": tr("gap.fixNight") } });
        paintIcon(edit, "pen-line", "pencil");
        edit.addEventListener("click", (e) => {
          e.stopPropagation();
          if (gap.sleep) this.openEditor({ existing: gap.sleep });
          else this.openEditor({ type: T_SLEEP, date: gap.date });
        });
      }
    }
  }

  renderMonth(byDay, range, prevDays) {
    const days = this.daysInRange(range, byDay);
    if (!days.length) {
      this.segEl.addClass("hr-hidden");
      this.bodyEl.createDiv({ cls: "hr-card hr-page-empty", text: tr("month.notYet") });
      return;
    }
    this.renderRangeStats(days, prevDays);
    const panel = this.currentPanel();
    if (panel === "sleep") this.renderSleepPanel(days);
    else if (panel === "count") this.renderCountPanel(days);
    else this.renderMonthRank(byDay, range);
  }

  renderMonthRank(byDay, range) {
    const host = this.bodyEl.createDiv({ cls: "hr-panel" });
    const list = [];
    for (const [date, day] of byDay) {
      const sleep = primarySleep(day);
      if (!sleep) continue;
      const min = sleepDuration(sleep.onset, sleep.wake);
      if (min === null) continue;
      list.push({ date, min, sleep });
    }
    if (list.length < 3) {
      this.panelHead(host, tr("rank.title"), "");
      host.createDiv({ cls: "hr-empty-sub", text: tr("rank.tooFew", { n: list.length }) });
      return;
    }
    list.sort((a, b) => a.min - b.min);
    const worst = list.slice(0, 3);
    const best = list.slice(-2).reverse();

    this.panelHead(host, tr("rank.title"), tr("rank.note"));
    const rows = host.createDiv({ cls: "hr-rank" });
    for (const item of worst) {
      const row = rows.createDiv({ cls: "hr-rank-row" });
      row.createSpan({ cls: "hr-rank-date", text: formatDateLabel(item.date) });
      row.createSpan({ cls: "hr-rank-value", text: formatDuration(item.min) });
      row.createSpan({ cls: "hr-rank-time", text: `${item.sleep.onset} → ${item.sleep.wake}` });
      row.addEventListener("click", () => this.openEditor({ existing: item.sleep }));
    }
    const bestRow = host.createDiv({ cls: "hr-rank-best" });
    bestRow.createSpan({ cls: "hr-section-hint", text: tr("rank.best") });
    for (const item of best) bestRow.createSpan({ cls: "hr-rank-pill", text: `${formatDateLabel(item.date)} ${formatDuration(item.min)}` });
  }

  statCell(parent, label, value, delta, deltaCls) {
    const cell = parent.createDiv({ cls: "hr-stat" });
    cell.createDiv({ cls: "hr-stat-value", text: value });
    if (delta) cell.createDiv({ cls: "hr-stat-delta" + (deltaCls ? " " + deltaCls : ""), text: delta });
    cell.createDiv({ cls: "hr-stat-label", text: label });
  }

  openEditor(opts) {
    new RecordEditModal(this.app, this.plugin, opts).open();
  }

  openInFile(record) {
    const file = this.app.vault.getAbstractFileByPath(record.filePath);
    if (!(file instanceof import_obsidian.TFile)) {
      this.plugin.manager.filesCache = null;
      new import_obsidian.Notice(LOG + tr("file.notFound"));
      return;
    }
    const leaf = this.app.workspace.getLeaf(false);
    void Promise.resolve(leaf.openFile(file, { eState: { line: record.srcLine } }))
      .catch((e) => new import_obsidian.Notice(LOG + tr("file.openFail", { msg: e && e.message ? e.message : String(e) })));
  }
};

var DatePickerModal = class extends import_obsidian.Modal {
  constructor(app, opts) {
    super(app);
    this.onPick = opts.onPick;
    this.value = normalizeDateText(opts.value) || formatDate(new Date());
    this.shown = dateFromStr(this.value);
  }

  onOpen() {
    const { contentEl } = this;
    contentEl.addClass("hr-picker");
    contentEl.createEl("h2", { text: tr("picker.dateTitle"), cls: "hr-modal-title" });

    const quick = contentEl.createDiv({ cls: "hr-pick-quick" });
    const today = new Date();
    for (const [label, back] of [[tr("picker.today"), 0], [tr("picker.yesterday"), 1], [tr("picker.dayBefore"), 2], [tr("picker.threeDays"), 3]]) {
      const target = formatDate(addDays(today, -back));
      const btn = quick.createEl("button", { cls: "hr-pick-quick-btn" + (target === this.value ? " is-on" : ""), text: label });
      btn.addEventListener("click", () => this.choose(target));
    }

    this.navEl = contentEl.createDiv({ cls: "hr-pick-nav" });
    this.gridEl = contentEl.createDiv({ cls: "hr-pick-grid" });
    this.paint();
  }

  paint() {
    const year = this.shown.getFullYear();
    const month = this.shown.getMonth();
    this.navEl.empty();
    const prev = this.navEl.createEl("button", { cls: "hr-pick-arrow", attr: { "aria-label": tr("picker.prevMonth") } });
    paintIcon(prev, "chevron-left", "chevron");
    prev.addEventListener("click", () => {
      this.shown = new Date(year, month - 1, 1);
      this.paint();
    });
    this.navEl.createSpan({ cls: "hr-pick-title", text: formatMonthLabel(`${year}-${pad2(month + 1)}`) });
    const next = this.navEl.createEl("button", { cls: "hr-pick-arrow", attr: { "aria-label": tr("picker.nextMonth") } });
    paintIcon(next, "chevron-right", "chevron");
    next.addEventListener("click", () => {
      this.shown = new Date(year, month + 1, 1);
      this.paint();
    });

    this.gridEl.empty();
    for (const w of weekdayShortList()) this.gridEl.createDiv({ cls: "hr-pick-week", text: w });
    const first = (new Date(year, month, 1).getDay() + 6) % 7;
    for (let i = 0; i < first; i++) this.gridEl.createDiv({ cls: "hr-pick-cell is-blank" });
    const total = daysInMonth(year, month);
    const todayStr = formatDate(new Date());
    for (let d = 1; d <= total; d++) {
      const key = `${year}-${pad2(month + 1)}-${pad2(d)}`;
      const cell = this.gridEl.createDiv({ cls: "hr-pick-cell", text: String(d) });
      if (key === todayStr) cell.addClass("is-today");
      if (key === this.value) cell.addClass("is-on");
      if (key > todayStr) {
        cell.addClass("is-future");
        continue;
      }
      cell.addEventListener("click", () => this.choose(key));
    }
  }

  choose(dateStr) {
    this.value = dateStr;
    if (this.onPick) this.onPick(dateStr);
    this.close();
  }

  onClose() {
    this.contentEl.empty();
  }
};

var HOURS = [];
for (let h = 0; h < 24; h++) HOURS.push(h);
var MINUTES = [];
for (let m = 0; m < 60; m += 5) MINUTES.push(m);

var TimePickerModal = class extends import_obsidian.Modal {
  constructor(app, opts) {
    super(app);
    this.onPick = opts.onPick;
    this.titleText = opts.title || tr("picker.timeTitle");
    this.itemH = 40;
    const loose = String(opts.value || "").trim().match(/^(\d{1,2}):(\d{1,2})$/);
    if (loose && Number(loose[1]) <= 23 && Number(loose[2]) <= 59) {
      this.hour = Number(loose[1]);
      this.minute = Number(loose[2]);
    } else {
      const now = new Date();
      this.hour = now.getHours();
      this.minute = now.getMinutes();
    }
  }

  onOpen() {
    const { contentEl } = this;
    contentEl.addClass("hr-picker", "hr-time-picker");

    const head = contentEl.createDiv({ cls: "hr-pick-head" });
    head.createEl("h2", { text: this.titleText, cls: "hr-modal-title" });
    const nowBtn = head.createEl("button", { cls: "hr-pick-now", text: tr("picker.now"), attr: { type: "button" } });
    nowBtn.addEventListener("click", () => {
      const now = new Date();
      this.hour = now.getHours();
      this.minute = now.getMinutes();
      this.paint();
      this.syncWheels(false);
    });

    this.readoutEl = contentEl.createDiv({ cls: "hr-time-hero" });

    const wheels = contentEl.createDiv({ cls: "hr-time-wheels" });
    this.hourWheel = this.buildWheel(wheels, tr("picker.hour"), HOURS, (v) => {
      this.hour = v;
      this.paint();
    });
    this.minWheel = this.buildWheel(wheels, tr("picker.minute"), MINUTES, (v) => {
      this.minute = v;
      this.paint();
    });
    this.hourCells = this.hourWheel.items;
    this.minCells = this.minWheel.items;

    const btns = contentEl.createDiv({ cls: "hr-modal-btns is-even" });
    btns.createEl("button", { cls: "hr-btn hr-btn-ghost", text: tr("picker.cancel"), attr: { type: "button" } })
      .addEventListener("click", () => this.close());
    btns.createEl("button", { cls: "hr-btn hr-btn-primary", text: tr("picker.ok"), attr: { type: "button" } })
      .addEventListener("click", () => this.confirm());

    this.paint();
    const kick = () => this.syncWheels(false);
    if (typeof window.requestAnimationFrame === "function") {
      window.requestAnimationFrame(() => window.setTimeout(kick, 30));
    } else {
      window.setTimeout(kick, 30);
    }
  }

  buildWheel(parent, label, values, setValue) {
    const col = parent.createDiv({ cls: "hr-wheel" });
    col.createDiv({ cls: "hr-wheel-label", text: label });
    const view = col.createDiv({ cls: "hr-wheel-view" });
    view.createDiv({ cls: "hr-wheel-band" });
    const scrub = view.createDiv({ cls: "hr-wheel-scrub" });
    const items = [];
    for (const v of values) {
      const item = scrub.createEl("button", { cls: "hr-wheel-item", text: pad2(v), attr: { type: "button" } });
      item.addEventListener("click", () => {
        setValue(v);
        this.scrollWheel(scrub, values.indexOf(v), false);
      });
      items.push({ value: v, el: item });
    }
    let timer = 0;
    scrub.addEventListener("scroll", () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        const idx = Math.max(0, Math.min(values.length - 1, Math.round(scrub.scrollTop / this.itemH)));
        setValue(values[idx]);
      }, 80);
    });
    return { values, items, scrub, view };
  }

  scrollWheel(scrub, idx, smooth) {
    if (idx < 0) return;
    const top = idx * this.itemH;
    if (typeof scrub.scrollTo === "function") {
      scrub.scrollTo({ top, behavior: smooth ? "smooth" : "auto" });
    } else {
      scrub.scrollTop = top;
    }
  }

  syncWheels(smooth) {
    this.scrollWheel(this.hourWheel.scrub, this.hourWheel.values.indexOf(this.hour), smooth);
    this.scrollWheel(this.minWheel.scrub, this.minWheel.values.indexOf(snapMinute(this.minute)), smooth);
  }

  paint() {
    this.readoutEl.setText(`${pad2(this.hour)}:${pad2(this.minute)}`);
    const near = snapMinute(this.minute);
    for (const c of this.hourCells) c.el.toggleClass("is-on", c.value === this.hour);
    for (const c of this.minCells) c.el.toggleClass("is-on", c.value === near);
  }

  confirm() {
    const time = `${pad2(this.hour)}:${pad2(this.minute)}`;
    if (this.onPick) this.onPick(time);
    this.close();
  }

  onClose() {
    this.contentEl.empty();
  }
};

function watchEditorViewport(host, scroller) {
  const doc = scroller.ownerDocument;
  const win = doc.defaultView || window;
  const viewport = win.visualViewport;
  host.addClass("hr-editor-host");

  const revealField = () => {
    const field = doc.activeElement;
    if (!field || !scroller.contains(field) || !field.matches("input, textarea")) return;
    const area = scroller.getBoundingClientRect();
    const rect = field.getBoundingClientRect();
    if (rect.top < area.top) scroller.scrollTop += rect.top - area.top - 4;
    else if (rect.bottom > area.bottom) scroller.scrollTop += rect.bottom - area.bottom + 4;
  };
  const resize = () => {
    const top = viewport ? viewport.offsetTop : 0;
    const bottom = viewport ? Math.max(0, win.innerHeight - viewport.height - top) : 0;
    host.style.setProperty("--hr-view-top", top + "px");
    host.style.setProperty("--hr-view-bottom", bottom + "px");
    revealField();
  };

  // 部分 WebView 仅更新宿主的 --keyboard-height，只有表单高度会变化。
  const observer = win.ResizeObserver && new win.ResizeObserver(revealField);
  if (observer) observer.observe(scroller);
  scroller.addEventListener("focusin", revealField);
  win.addEventListener("resize", resize);
  if (viewport) {
    viewport.addEventListener("resize", resize);
    viewport.addEventListener("scroll", resize);
  }
  resize();
  return () => {
    if (observer) observer.disconnect();
    scroller.removeEventListener("focusin", revealField);
    win.removeEventListener("resize", resize);
    if (viewport) {
      viewport.removeEventListener("resize", resize);
      viewport.removeEventListener("scroll", resize);
    }
    host.removeClass("hr-editor-host");
    host.style.removeProperty("--hr-view-top");
    host.style.removeProperty("--hr-view-bottom");
  };
}

var RecordEditModal = class extends import_obsidian.Modal {
  constructor(app, plugin, opts) {
    super(app);
    this.plugin = plugin;
    this.opts = opts || {};
    this.storageKey = plugin.manager.storageKey();
  }

  onOpen() {
    const existing = this.opts.existing;
    const { contentEl } = this;
    contentEl.addClass("hr-modal");
    const body = import_obsidian.Platform.isMobile ? contentEl.createDiv("hr-editor-body") : contentEl;
    body.createEl("h2", { text: existing ? tr("edit.titleEdit") : tr("edit.titleNew"), cls: "hr-modal-title" });

    const form = body.createDiv({ cls: "hr-form" });

    const typeRow = form.createDiv({ cls: "hr-field" });
    typeRow.createDiv({ cls: "hr-field-label", text: tr("edit.type") });
    const chips = typeRow.createDiv({ cls: "hr-chip-row" });
    let selected = existing ? existing.type : (this.opts.type || this.plugin.visibleTypes()[0] || T_SLEEP);
    const paintChips = () => {
      chips.empty();
      const choices = TYPE_ORDER.filter((t) => TYPE_MAP[t].on !== false || t === selected);
      if (selected && choices.indexOf(selected) === -1) choices.unshift(selected);
      for (const type of choices) {
        const chip = chips.createEl("button", { cls: "hr-chip-btn" + (type === selected ? " is-on" : ""), text: typeLabel(type) });
        chip.addEventListener("click", () => {
          selected = type;
          paintChips();
          paintFields();
        });
      }
    };

    const dateField = this.makeField(form, tr("edit.dateSleep"), "text", "YYYY-MM-DD", existing ? existing.date : this.opts.date);
    this.attachPicker(dateField, { kind: "date", title: tr("picker.dateTitle") });
    const onsetField = this.makeField(form, tr("edit.onset"), "text", "HH:MM", existing && isSleepType(existing.type) ? existing.onset : (this.opts.onset || ""));
    this.attachPicker(onsetField, {
      kind: "time",
      title: tr("edit.onsetPicker"),
      onPick: (time) => this.snapDateForOnset(dateField, time, !!existing)
    });
    let dateTouched = false;
    dateField.input.addEventListener("input", () => { dateTouched = true; });
    onsetField.input.addEventListener("change", () => {
      if (!dateTouched) this.snapDateForOnset(dateField, onsetField.input.value, !!existing);
    });
    onsetField.wrap.createDiv({
      cls: "hr-field-note",
      text: !existing && this.opts.onset
        ? tr("edit.onsetSuggested", { onset: this.opts.onset })
        : tr("edit.onsetTip")
    });
    const wakeField = this.makeField(form, tr("edit.wake"), "text", "HH:MM", existing && isSleepType(existing.type) ? existing.wake : (this.opts.wake || ""));
    this.attachPicker(wakeField, { kind: "time", title: tr("edit.wakePicker") });
    const timeField = this.makeField(form, tr("edit.time"), "text", "HH:MM", existing && !isSleepType(existing.type) ? existing.time : (this.opts.time || ""));
    this.attachPicker(timeField, { kind: "time", title: tr("edit.timePicker") });
    const noteField = this.makeField(form, this.opts.askNote ? tr("edit.content") : tr("edit.note"), "text", tr("edit.notePh"), existing && !isSleepType(existing.type) ? existing.note : "");

    const sleepPreview = form.createDiv({ cls: "hr-sleep-preview hr-hidden" });
    const updatePreview = () => {
      if (!isSleepType(selected)) {
        sleepPreview.addClass("hr-hidden");
        return;
      }
      sleepPreview.removeClass("hr-hidden");
      const onset = normalizeTimeText(onsetField.input.value);
      const wake = normalizeTimeText(wakeField.input.value);
      if (!onset || !wake) {
        sleepPreview.setText(tr("edit.previewEmpty"));
        sleepPreview.removeClass("is-warn");
        return;
      }
      const min = sleepDuration(onset, wake);
      if (min === null) {
        sleepPreview.setText(tr("err.sameTime"));
        sleepPreview.addClass("is-warn");
        return;
      }
      const odd = min < 90 || min > 840;
      sleepPreview.setText(tr("edit.preview", { d: formatDuration(min), onset, wake }) + (odd ? tr("edit.previewOdd") : ""));
      sleepPreview.toggleClass("is-warn", odd);
    };
    for (const f of [onsetField, wakeField]) {
      f.input.addEventListener("input", updatePreview);
      f.input.addEventListener("change", updatePreview);
    }

    const paintFields = () => {
      const isSleep = isSleepType(selected);
      dateField.labelEl.setText(isSleep ? tr("edit.dateSleep") : tr("edit.date"));
      onsetField.wrap.toggleClass("hr-hidden", !isSleep);
      wakeField.wrap.toggleClass("hr-hidden", !isSleep);
      timeField.wrap.toggleClass("hr-hidden", isSleep);
      noteField.wrap.toggleClass("hr-hidden", isSleep);
      updatePreview();
    };

    paintChips();
    paintFields();
    const state = () => JSON.stringify([selected, ...[dateField, onsetField, wakeField, timeField, noteField].map(f => f.input.value)]);
    const initial = state();
    this.draft = () => state() === initial ? null : state();

    const btns = contentEl.createDiv({ cls: "hr-modal-btns" });
    const save = btns.createEl("button", { cls: "hr-btn hr-btn-primary", text: tr("edit.save") });
    save.addEventListener("click", () => {
      if (this.saving) return;
      this.saving = true;
      save.disabled = true;
      void this.submit(existing, selected, dateField, onsetField, wakeField, timeField, noteField)
        .finally(() => {
          this.saving = false;
          save.disabled = false;
        });
    });
    btns.createEl("button", { cls: "hr-btn hr-btn-ghost", text: tr("edit.cancel") }).addEventListener("click", () => this.close());

    if (import_obsidian.Platform.isMobile) {
      this.modalEl.addClass("hr-editor");
      this.stopViewport = watchEditorViewport(this.containerEl, body);
    } else {
      const target = isSleepType(selected) ? onsetField : (this.opts.askNote ? noteField : timeField);
      target.input.focus();
      if (this.opts.askNote) target.input.select();
    }
  }

  attachPicker(field, opts) {
    const isTime = opts.kind === "time";
    const btn = field.row.createEl("button", { cls: "hr-pick-btn", attr: { type: "button", "aria-label": opts.title } });
    paintIcon(btn, isTime ? "clock" : "calendar", isTime ? "clock-3" : "calendar-days");
    btn.addEventListener("click", () => {
      const apply = (value) => {
        field.input.value = value;
        const win = field.input.ownerDocument.defaultView || window;
        field.input.dispatchEvent(new win.Event("input", { bubbles: true }));
        field.input.removeClass("is-error");
        if (opts.onPick) opts.onPick(value);
      };
      if (isTime) {
        new TimePickerModal(this.app, { value: field.input.value, title: opts.title, onPick: apply }).open();
      } else {
        new DatePickerModal(this.app, { value: field.input.value, onPick: apply }).open();
      }
    });
  }

  snapDateForOnset(dateField, time, isEdit) {
    if (isEdit) return;
    const now = new Date();
    const todayStr = formatDate(now);
    const yestStr = formatDate(addDays(now, -1));
    const cur = dateField.input.value.trim();
    if (cur !== "" && cur !== todayStr && cur !== yestStr) return;
    const mins = timeToMinutes(time);
    if (mins === null) return;
    if (mins < 12 * 60) {
      dateField.input.value = yestStr;
      return;
    }
    const nowMins = now.getHours() * 60 + now.getMinutes();
    if (mins >= NIGHT_ORIGIN && nowMins < mins) dateField.input.value = yestStr;
  }

  makeField(parent, label, type, placeholder, value) {
    const wrap = parent.createDiv({ cls: "hr-field" });
    const labelEl = wrap.createDiv({ cls: "hr-field-label", text: label });
    const row = wrap.createDiv({ cls: "hr-field-row" });
    const input = row.createEl("input", { type, cls: "hr-input", placeholder, attr: { autocomplete: "off" } });
    if (value) input.value = value;
    return { wrap, row, labelEl, input };
  }

  async submit(existing, type, dateField, onsetField, wakeField, timeField, noteField) {
    const date = normalizeDateText(dateField.input.value || formatDate(new Date()));
    if (!date) return this.fail(dateField, tr("err.dateFormat"));
    if (date > formatDate(new Date())) return this.fail(dateField, tr("err.future"));

    if (existing && date !== existing.date) {
      return this.fail(dateField, tr("err.changeDate"));
    }

    let record;
    if (isSleepType(type)) {
      const onset = normalizeTimeText(onsetField.input.value);
      if (!onset) return this.fail(onsetField, tr("err.onsetFormat"));
      const wakeRaw = wakeField.input.value.trim();
      let wake = "";
      if (wakeRaw !== "") {
        wake = normalizeTimeText(wakeRaw);
        if (!wake) return this.fail(wakeField, tr("err.wakeFormat"));
      }
      if (wake && wake === onset) return this.fail(wakeField, tr("err.sameTime"));
      record = { type: T_SLEEP, onset, wake };
    } else {
      const time = normalizeTimeText(timeField.input.value);
      if (!time) return this.fail(timeField, tr("err.timeFormat"));
      record = { type, time, note: noteField.input.value.trim() };
    }

    try {
      this.plugin.manager.checkStorage(this.storageKey);
      if (existing) await this.plugin.manager.updateRecord(existing, Object.assign(record, { date: existing.date }));
      else await this.plugin.manager.addRecord(Object.assign({ date }, record), this.storageKey);
      this.saved = true;
      this.close();
      new import_obsidian.Notice(existing ? tr("edit.updated") : tr("edit.recorded"));
      this.plugin.refreshAllViews();
    } catch (e) {
      this.fail(dateField, e && e.message ? e.message : tr("edit.saveFail"));
    }
  }

  fail(field, message) {
    field.input.addClass("is-error");
    field.wrap.querySelector(".hr-field-error")?.remove();
    field.wrap.createDiv({ cls: "hr-field-error", text: message });
    if (import_obsidian.Platform.isMobile) field.wrap.scrollIntoView({ block: "nearest" });
    const win = field.input.ownerDocument.defaultView || window;
    win.setTimeout(() => field.input.removeClass("is-error"), 1500);
  }

  close() {
    if (!this.saved && this.saving) return;
    const draft = !this.saved && this.draft && this.draft();
    if (draft && (draft !== this.discardDraft || Date.now() > this.discardUntil)) {
      this.discardDraft = draft;
      this.discardUntil = Date.now() + 4000;
      new import_obsidian.Notice(tr("err.draft"), 4000);
      return;
    }
    super.close();
  }

  onClose() {
    if (this.stopViewport) this.stopViewport();
    this.stopViewport = null;
    this.contentEl.empty();
  }
};

var TypeManagerModal = class extends import_obsidian.Modal {
  constructor(app, plugin) {
    super(app);
    this.plugin = plugin;
    this.openName = null;
    this.pendingDelete = null;
  }

  onOpen() {
    const { contentEl } = this;
    contentEl.addClass("hr-types");
    contentEl.createEl("h2", { text: tr("types.title"), cls: "hr-modal-title" });
    contentEl.createDiv({
      cls: "hr-field-note",
      text: tr("types.intro")
    });
    this.listEl = contentEl.createDiv({ cls: "hr-type-list" });
    this.buildNewRow(contentEl.createDiv({ cls: "hr-type-new" }));
    this.paint();
  }

  summaryOf(meta) {
    if (meta.group === "sleep") return tr("types.sleepSummary");
    const slot = HUE_PALETTE.find((s) => s.hue === meta.hue);
    return [meta.on === false ? tr("types.hidden") : "", meta.ask ? tr("types.askSummary") : "", slot ? slot.name : ""].filter(Boolean).join(" · ") || tr("types.countSummary");
  }

  paint() {
    this.listEl.empty();
    for (const item of this.plugin.settings.types) {
      const meta = typeMeta(item.name);
      if (!meta) continue;
      const locked = meta.group === "sleep";
      const open = !locked && this.openName === item.name;
      const row = this.listEl.createDiv({ cls: "hr-type-row" + (open ? " is-open" : "") });
      const head = row.createDiv({ cls: "hr-type-head" });
      const icon = head.createDiv({ cls: "hr-type-icon" });
      icon.style.setProperty("--hue", String(meta.hue));
      paintIcon(icon, meta.icon, "circle");
      const info = head.createDiv({ cls: "hr-type-info" });
      info.createDiv({ cls: "hr-type-name", text: typeLabel(item.name) });
      info.createDiv({ cls: "hr-type-sub", text: this.summaryOf(meta) });
      if (locked) continue;
      const moves = head.createDiv({ cls: "hr-type-moves" });
      const list = this.plugin.settings.types;
      const idx = list.findIndex((t) => t.name === item.name);
      const neighbor = (step) => {
        for (let i = idx + step; i >= 0 && i < list.length; i += step) {
          if (list[i].name !== T_SLEEP) return i;
        }
        return -1;
      };
      for (const [icon, label, step] of [["chevron-up", tr("types.moveUp"), -1], ["chevron-down", tr("types.moveDown"), 1]]) {
        const moveBtn = moves.createEl("button", { cls: "hr-move-btn", attr: { type: "button", "aria-label": label, title: label } });
        paintIcon(moveBtn, icon, "chevron");
        const to = neighbor(step);
        moveBtn.disabled = to < 0;
        moveBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          if (to < 0) return;
          const arr = list.slice();
          const [moving] = arr.splice(idx, 1);
          arr.splice(to, 0, moving);
          this.plugin.settings.types = arr;
          void this.commit();
        });
      }
      const caret = head.createDiv({ cls: "hr-type-caret" });
      paintIcon(caret, open ? "chevron-up" : "chevron-down", "chevron");
      head.addEventListener("click", () => {
        this.openName = open ? null : item.name;
        this.pendingDelete = null;
        this.paint();
      });
      if (open) this.buildOptions(row, item, meta);
    }
  }

  buildOptions(row, item, meta) {
    const body = row.createDiv({ cls: "hr-type-body" });

    body.createDiv({ cls: "hr-opt-label", text: tr("types.icon") });
    const icons = body.createDiv({ cls: "hr-icon-pick" });
    for (const name of ICON_CHOICES) {
      const btn = icons.createEl("button", { cls: "hr-icon-opt" + (name === meta.icon ? " is-on" : ""), attr: { type: "button", "aria-label": tr("types.iconAria", { name }) } });
      paintIcon(btn, name, "circle");
      btn.addEventListener("click", async (e) => {
        e.stopPropagation();
        item.icon = name;
        await this.commit();
      });
    }

    body.createDiv({ cls: "hr-opt-label", text: tr("types.color") });
    const hues = body.createDiv({ cls: "hr-hue-pick" });
    for (const slot of HUE_PALETTE) {
      const dot = hues.createEl("button", { cls: "hr-hue-opt" + (slot.hue === meta.hue ? " is-on" : ""), attr: { type: "button", "aria-label": slot.name, title: slot.name } });
      dot.style.background = `hsl(${slot.hue} 55% 55%)`;
      dot.addEventListener("click", async (e) => {
        e.stopPropagation();
        item.hue = slot.hue;
        await this.commit();
      });
    }

    const acts = body.createDiv({ cls: "hr-type-acts" });
    acts.createEl("button", { cls: "hr-mini-btn", text: meta.on === false ? tr("types.show") : tr("types.hide"), attr: { type: "button" } })
      .addEventListener("click", async () => {
        item.on = meta.on === false;
        await this.commit();
      });
    acts.createEl("button", { cls: "hr-mini-btn" + (item.ask ? " is-on" : ""), text: item.ask ? tr("types.noAsk") : tr("types.ask"), attr: { type: "button" } })
      .addEventListener("click", async () => {
        item.ask = !item.ask;
        await this.commit();
      });
    const del = acts.createEl("button", { cls: "hr-mini-btn is-del" + (this.pendingDelete === item.name ? " is-armed" : ""), text: this.pendingDelete === item.name ? tr("types.confirmDelete") : tr("types.delete"), attr: { type: "button" } });
    del.addEventListener("click", async (e) => {
      e.stopPropagation();
      if (this.pendingDelete !== item.name) {
        this.pendingDelete = item.name;
        this.paint();
        return;
      }
      this.plugin.settings.types = this.plugin.settings.types.filter((t) => t.name !== item.name);
      this.pendingDelete = null;
      this.openName = null;
      await this.commit();
    });
    if (this.pendingDelete === item.name) {
      body.createDiv({ cls: "hr-opt-note", text: tr("types.deleteNote", { name: typeLabel(item.name) }) });
    }
  }

  async commit() {
    this.plugin.settings.types = this.plugin.normalizeTypes(this.plugin.settings.types);
    const ok = await this.plugin.saveSettings();
    this.plugin.refreshAllViews();
    this.paint();
    return ok;
  }

  buildNewRow(host) {
    host.createDiv({ cls: "hr-opt-label", text: tr("types.newLabel") });
    const line = host.createDiv({ cls: "hr-type-newline" });
    const input = line.createEl("input", { cls: "hr-row-input", attr: { type: "text", placeholder: tr("types.newPh"), maxlength: "16" } });
    const add = line.createEl("button", { cls: "hr-mini-btn is-primary", text: tr("types.add"), attr: { type: "button" } });
    const doAdd = async () => {
      const full = sanitizeTypeName(input.value, 16);
      const builtin = builtinKeyOf(full);
      const typed = builtin ? full : sanitizeTypeName(full);
      if (!typed) return new import_obsidian.Notice(LOG + tr("types.emptyName"));
      const name = builtin || typed;
      if (isKnownType(resolveTypeName(name))) return new import_obsidian.Notice(LOG + tr("types.exists", { name: typed }));
      const used = this.plugin.settings.types.length;
      this.plugin.settings.types = this.plugin.normalizeTypes([...this.plugin.settings.types, { name, icon: "activity", short: (builtin ? undefined : name.slice(0, 2)), hue: HUE_PALETTE[used % HUE_PALETTE.length].hue, ask: false }]);
      if (!this.plugin.settings.types.some((t) => t.name === name)) {
        new import_obsidian.Notice(LOG + tr("types.limit"));
        return;
      }
      this.openName = name;
      input.value = "";
      if (!await this.commit()) { input.value = typed; return; }
      new import_obsidian.Notice(tr("types.added", { name: typeLabel(name) }));
    };
    add.addEventListener("click", () => void doAdd());
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.isComposing && e.keyCode !== 229) void doAdd();
    });
    host.createDiv({ cls: "hr-opt-note", text: tr("types.newNote") });
  }

  onClose() {
    this.contentEl.empty();
    this.plugin.refreshAllViews();
  }
};

var DEFAULT_SETTINGS = {
  storageFolder: "健康记录",
  folderPicked: false,
  archivePeriod: "month",
  lastTab: "today",
  lastPanels: {},
  trendMetric: "sleep",
  rangeMode: "rolling",
  types: []
};

function sanitizeTypeName(raw, max = 8) {
  const name = String(raw || "").split("").filter((ch) => ch !== "|" && ch.charCodeAt(0) > 32).join("").trim().slice(0, max).trim();
  return name;
}

function settingsSection(containerEl, title) {
  const Group = import_obsidian.SettingGroup;
  if (typeof Group === "function") {
    const group = new Group(containerEl);
    group.setHeading(title);
    return group.listEl;
  }
  const heading = new import_obsidian.Setting(containerEl).setName(title);
  if (typeof heading.setHeading === "function") heading.setHeading();
  return containerEl;
}

var HealthRecordSettingTab = class extends import_obsidian.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  display() {
    const { containerEl } = this;
    containerEl.empty();

    const page = containerEl.createDiv({cls: "hr-preferences"});
    const displayEl = settingsSection(page, tr("settings.display"));
    new import_obsidian.Setting(displayEl)
      .setName(tr("quick.title"))
      .addButton(btn => btn.setButtonText(tr("quick.manage")).onClick(() => new TypeManagerModal(this.app, this.plugin).open()));
    new import_obsidian.Setting(displayEl)
      .setName(tr("settings.range.name"))
      .setDesc(tr("settings.range.desc"))
      .addDropdown((drop) => drop
        .addOption("rolling", tr("settings.range.rolling"))
        .addOption("calendar", tr("settings.range.calendar"))
        .setValue(this.plugin.settings.rangeMode)
        .onChange(async (value) => {
          this.plugin.settings.rangeMode = value;
          if (!await this.plugin.saveSettings()) drop.setValue(this.plugin.settings.rangeMode);
          this.plugin.refreshAllViews();
        }));

    const fold = page.createEl("details", {cls:"hr-storage"});
    const summary = fold.createEl("summary", {text: tr("settings.storage")});
    const path = summary.createSpan({cls:"hr-path"});
    const showPath = () => {
      const s = this.plugin.settings;
      const name = recordFileNameFor(formatDate(new Date()), s.archivePeriod, I18N_LANG);
      path.setText(tr(s.archivePeriod === "year" ? "settings.period.year" : "settings.period.month", { name: (s.storageFolder ? s.storageFolder + "/" : "") + name }));
    };
    showPath();
    const storageEl = fold.createDiv({cls:"hr-storage-controls"});
    new import_obsidian.Setting(storageEl)
      .setName(tr("settings.period.name"))
      .setDesc(tr("settings.period.desc"))
      .addDropdown((drop) => drop
        .addOption("month", tr("settings.period.month", { name: "" }).replace(/\s*[（(][）)]$/, ""))
        .addOption("year", tr("settings.period.year", { name: "" }).replace(/\s*[（(][）)]$/, ""))
        .setValue(this.plugin.settings.archivePeriod)
        .onChange(async (value) => {
          this.plugin.settings.archivePeriod = value;
          if (!await this.plugin.saveSettings()) drop.setValue(this.plugin.settings.archivePeriod);
          showPath();
          this.plugin.refreshAllViews();
        }));

    let lastHits = [];
    let folderDrop = null;
    const renderFolderOptions = (hits) => {
      if (!folderDrop) return;
      const groups = this.plugin.groupFolders(hits || []);
      const current = this.plugin.settings.storageFolder || "";
      folderDrop.selectEl.empty();
      let hasCurrent = false;
      for (const entry of groups) {
        folderDrop.addOption(entry.folder, entry.folder || tr("settings.root"));
        if (entry.folder === current) hasCurrent = true;
      }
      if (!hasCurrent) {
        folderDrop.addOption(current, (current || tr("settings.root")) + tr("settings.currentAuto"));
      }
      folderDrop.setValue(current);
      showPath();
    };
    new import_obsidian.Setting(storageEl)
      .setName(tr("settings.folder.name"))
      .setDesc(tr("settings.folder.desc"))
      .addDropdown((drop) => {
        folderDrop = drop;
        drop.onChange(async (value) => {
          this.plugin.settings.storageFolder = value;
          this.plugin.settings.folderPicked = true;
          if (!await this.plugin.saveSettings()) drop.setValue(this.plugin.settings.storageFolder);
          showPath();
          this.plugin.refreshAllViews();
        });
      })
      .addButton((btn) => {
        btn.setButtonText(tr("settings.rescan"));
        btn.onClick(async () => {
          btn.setButtonText(tr("settings.scanning"));
          btn.setDisabled(true);
          try {
            lastHits = await this.plugin.scanRecordFiles();
            if (await this.plugin.adoptScannedFolder(lastHits)) {
              new import_obsidian.Notice(tr("settings.adopted"));
            }
            renderFolderOptions(lastHits);
          } catch (e) {
            console.error(LOG + "扫描失败:", e);
            new import_obsidian.Notice(LOG + tr("settings.scanFail"));
          }
          btn.setButtonText(tr("settings.rescan"));
          btn.setDisabled(false);
        });
      });
    renderFolderOptions(lastHits);
    fold.addEventListener("toggle", async () => {
      if (!fold.open) return;
      try { lastHits = await this.plugin.scanRecordFiles(); } catch { return; }
      if (fold.isConnected) renderFolderOptions(lastHits);
    });
    this.plugin.repaintSettings = () => {
      if (!containerEl.isConnected) {
        this.plugin.repaintSettings = null;
        return;
      }
      void (async () => {
        try { lastHits = await this.plugin.scanRecordFiles(); } catch { return; }
        renderFolderOptions(lastHits);
      })();
    };

  }
};

var HealthRecordPlugin = class extends import_obsidian.Plugin {
  constructor() {
    super(...arguments);
    this.settings = DEFAULT_SETTINGS;
  }

  async onload() {
    applyLanguage();
    await this.loadSettings();
    this.manager = new RecordManager(this.app, this.settings);
    this.manager.blocked = this._settingsReadFailed;
    if (this.manager.blocked) new import_obsidian.Notice(tr("err.read"));
    this.manager.onSelfWrite = (filePath) => {
      this._pendingSelfWrite = filePath;
    };

    this.registerView(VIEW_TYPE_HEALTH, (leaf) => new HealthRecordView(leaf, this));
    this.addRibbonIcon("activity", tr("quick.title"), () => void this.activateView(true));
    this.addCommand({ id: "open-today-quick-log", name: tr("quick.title"), callback: () => void this.activateView(true) });

    this.addCommand({ id: "open-health-record", name: tr("cmd.open"), callback: () => void this.activateView() });
    this.registerTypeCommands();
    this.addCommand({ id: "record-sleep-onset", name: tr("cmd.sleepOnset"), callback: () => void this.recordOnset() });
    this.addCommand({ id: "record-sleep-wake", name: tr("cmd.sleepWake"), callback: () => void this.recordWake() });
    this.addCommand({ id: "record-last-night-sleep", name: tr("cmd.lastNight"), callback: () => this.openSleepMakeup() });
    this.addCommand({ id: "undo-last-record", name: tr("cmd.undo"), callback: () => void this.undoLast() });
    this.addCommand({ id: "add-record-manually", name: tr("cmd.manual"), callback: () => this.openManual() });
    this.addCommand({ id: "open-current-record-file", name: tr("cmd.openFile"), callback: () => void this.openCurrentFile() });

    this.registerEvent(this.app.vault.on("modify", (file) => this.handleFileChange(file, false)));
    this.registerEvent(this.app.vault.on("create", (file) => this.handleFileChange(file, true)));
    this.registerEvent(this.app.vault.on("delete", (file) => this.handleFileChange(file, true)));
    this.registerEvent(this.app.vault.on("rename", (file, oldPath) => {
      if (this.isOurFile(file.path) || this.isOurFile(oldPath)) {
        this.manager.invalidateCache();
        this.scheduleRefresh(200);
      }
    }));

    this.lastDateStr = formatDate(new Date());
    this.registerInterval(window.setInterval(() => {
      const today = formatDate(new Date());
      if (today !== this.lastDateStr) {
        const prev = this.lastDateStr;
        this.lastDateStr = today;
        this.rolloverTo(prev);
      }
    }, 60 * 1000));

    this.addSettingTab(new HealthRecordSettingTab(this.app, this));
  }

  onunload() {
    if (this.manager) this.manager.closed = true;
    this.app.workspace.detachLeavesOfType(VIEW_TYPE_HEALTH);
    if (this._refreshTimer) window.clearTimeout(this._refreshTimer);
  }

  async loadSettings() {
    let loaded = null;
    let readFailed = false;
    try {
      loaded = await this.loadData();
    } catch (e) {
      readFailed = true;
      console.error(LOG + "设置读取失败，改用默认值:", e);
    }
    this.settings = Object.assign({}, DEFAULT_SETTINGS, loaded || {});
    const fresh = !loaded && !readFailed;
    if (fresh) {
      const vault = this.app && this.app.vault;
      const order = [I18N_LANG, ...FILE_LANGS.filter((l) => l !== I18N_LANG)];
      const existing = vault ? order.map((l) => FILE_FORMATS[l].folder).find((f) => vault.getAbstractFileByPath(f) instanceof import_obsidian.TFolder) : null;
      this.settings.storageFolder = existing || FILE_FORMATS[I18N_LANG].folder;
    }
    this.settings.storageFolder = this.sanitizeFolder(this.settings.storageFolder);
    if (!["month", "year"].includes(this.settings.archivePeriod)) this.settings.archivePeriod = "month";
    if (!["rolling", "calendar"].includes(this.settings.rangeMode)) this.settings.rangeMode = "rolling";
    const lastTab = this.settings.lastTab || this.settings.defaultTab;
    this.settings.lastTab = ["today", "week", "month"].includes(lastTab) ? lastTab : "today";
    delete this.settings.defaultTab;
    if (!(this.settings.lastPanels instanceof Object)) this.settings.lastPanels = {};
    if (!Array.isArray(this.settings.types) || !this.settings.types.length) this.settings.types = defaultTypes();
    else if (!this.settings.types.some((t) => t && t.name === T_SLEEP)) this.settings.types = [{ name: T_SLEEP }, ...this.settings.types];
    this.settings.types = this.normalizeTypes(this.settings.types);
    setTypes(this.settings.types);
    if (!trendMetrics().some((m) => m.key === this.settings.trendMetric)) this.settings.trendMetric = "sleep";
    if (fresh && typeof this.saveData === "function") {
      try {
        await this.saveData(this.settings);
      } catch (e) {
        console.error(LOG + "设置保存失败:", e);
      }
    }
    this._settingsReadFailed = readFailed;
    this._committed = JSON.parse(JSON.stringify(this.settings));
    this._requested = this._committed;
  }

  normalizeTypes(list) {
    const out = [];
    const seen = new Set();
    const sleep = (Array.isArray(list) ? list : []).find((t) => t && t.name === T_SLEEP);
    out.push(Object.assign({}, BUILTIN_TYPES[0], { on: sleep ? sleep.on !== false : true }));
    seen.add(T_SLEEP);
    for (const item of Array.isArray(list) ? list : []) {
      if (!item || typeof item.name !== "string") continue;
      const name = sanitizeTypeName(item.name);
      if (!name || seen.has(name)) continue;
      seen.add(name);
      const builtin = BUILTIN_TYPES.find((t) => t.name === name);
      const base = builtin ? Object.assign({}, builtin) : {};
      out.push(Object.assign(base, {
        name,
        icon: item.icon || base.icon || "activity",
        hue: Number.isFinite(item.hue) ? item.hue : base.hue,
        ask: !!item.ask,
        on: item.on !== false
      }));
      if (out.length >= 16) break;
    }
    return out;
  }

  visibleTypes() {
    return pluginCountTypes();
  }

  remember(key, value) {
    if (this.settings[key] === value) return;
    this.settings[key] = value;
    void this.saveSettings();
  }

  registerTypeCommands() {
    if (!this._typeCmdRegistered) this._typeCmdRegistered = new Set();
    const quickCommands = [
      [T_WATER, "record-water", tr("cmd.recordWater")],
      [T_TOILET, "record-toilet", tr("cmd.recordToilet")],
      [T_BREAKFAST, "record-breakfast", tr("cmd.recordBreakfast")],
      [T_LUNCH, "record-lunch", tr("cmd.recordLunch")],
      [T_DINNER, "record-dinner", tr("cmd.recordDinner")],
      [T_SNACK, "record-snack", tr("cmd.recordSnack")]
    ];
    for (const [type, id, name] of quickCommands) {
      if (TYPE_MAP[type] && !this._typeCmdRegistered.has(id)) {
        this._typeCmdRegistered.add(id);
        this.addCommand({ id, name, callback: () => void this.quickRecord(type) });
      }
    }
  }

  async saveSettings() {
    // Queue only the fields changed by this action. Failed edits cannot leak into a later preference save.
    const copy = value => JSON.parse(JSON.stringify(value));
    const next = copy(this.settings);
    const keys = Object.keys(next).filter(k => JSON.stringify(next[k]) !== JSON.stringify(this._requested[k]));
    this._requested = next;
    const storage = keys.some(k => ["storageFolder", "archivePeriod", "types"].includes(k));
    if (storage) {
      this._pendingSettings = (this._pendingSettings || 0) + 1;
      this.manager.blocked = true;
      this.manager.storageEpoch++;
      this.manager.invalidateCache();
      this._lastWrite = null;
    }
    const run = async () => {
      const candidate = copy(this._committed);
      for (const k of keys) candidate[k] = next[k];
      let ok = false;
      try {
        if (this._settingsReadFailed) throw new Error(tr("err.read"));
        await this.saveData(candidate);
        this._committed = candidate;
        ok = true;
      } catch (e) {
        for (const k of keys) {
          if (JSON.stringify(this.settings[k]) === JSON.stringify(next[k])) {
            this.settings[k] = this._committed[k] === undefined ? undefined : copy(this._committed[k]);
          }
        }
        this._requested = copy(this.settings);
        new import_obsidian.Notice(LOG + tr("notice.saveFail"));
      } finally {
        if (storage && --this._pendingSettings === 0) {
          this.manager.blocked = this._settingsReadFailed;
          this.manager.updateSettings(this.settings);
          this.manager.invalidateCache();
          setTypes(this.settings.types);
          if (!this.manager.closed) this.registerTypeCommands();
        }
      }
      return ok;
    };
    this._saveChain = (this._saveChain || Promise.resolve()).then(run, run);
    return this._saveChain;
  }

  async scanRecordFiles() {
    const hits = [];
    for (const file of this.app.vault.getMarkdownFiles()) {
      if (!this.manager.looksLikeRecordName(file.name)) continue;
      try {
        if (await this.manager.looksLikeRecordFile(file)) {
          const at = file.path.lastIndexOf("/");
          hits.push({ path: file.path, folder: at === -1 ? "" : file.path.substring(0, at) });
        }
      } catch {
      }
    }
    return hits;
  }

  async adoptScannedFolder(hits) {
    if (this.settings.folderPicked || !hits.length) return false;
    const folders = new Set(hits.map((h) => h.folder));
    if (folders.size !== 1) return false;
    const only = [...folders][0];
    if (only === (this.settings.storageFolder || "")) return false;
    this.settings.storageFolder = only;
    if (!await this.saveSettings()) return false;
    this.refreshAllViews();
    return true;
  }

  groupFolders(hits) {
    const map = new Map();
    for (const hit of hits) map.set(hit.folder, (map.get(hit.folder) || 0) + 1);
    const current = this.settings.storageFolder || "";
    if (!map.has(current)) map.set(current, 0);
    return [...map.entries()]
      .map(([folder, count]) => ({ folder, count }))
      .sort((a, b) => (b.count - a.count) || a.folder.localeCompare(b.folder));
  }

  sanitizeFolder(raw) {
    if (!raw) return "";
    const v = String(raw).trim().replace(/\\/g, "/").replace(/\/+/g, "/").replace(/\/+$/, "");
    if (v.includes("/../") || v === ".." || v.startsWith("../") || v.endsWith("/..")) {
      new import_obsidian.Notice(LOG + tr("notice.noDotDot"));
      return "";
    }
    return v;
  }

  isOurFile(path) {
    if (!path || !path.endsWith(".md")) return false;
    const folder = this.settings.storageFolder;
    if (folder && !path.startsWith(folder + "/")) return false;
    return this.manager.looksLikeRecordName(path.substring(path.lastIndexOf("/") + 1));
  }

  handleFileChange(file, invalidate) {
    if (!(file instanceof import_obsidian.TFile)) return;
    if (!this.isOurFile(file.path)) return;
    if (invalidate) this.manager.filesCache = null;
    this.manager.dropFileCache(file.path);
    if (this.repaintSettings) this.repaintSettings();
    if (!invalidate && this._pendingSelfWrite === file.path) {
      this._pendingSelfWrite = null;
      return;
    }
    this.scheduleRefresh(300);
  }

  scheduleRefresh(delay) {
    if (this._refreshTimer) window.clearTimeout(this._refreshTimer);
    this._refreshTimer = window.setTimeout(() => {
      this._refreshTimer = null;
      this.refreshAllViews();
    }, delay);
  }

  refreshAllViews() {
    for (const leaf of this.app.workspace.getLeavesOfType(VIEW_TYPE_HEALTH)) {
      if (leaf.view instanceof HealthRecordView) leaf.view.refresh();
    }
  }

  rolloverTo(prevDay) {
    for (const leaf of this.app.workspace.getLeavesOfType(VIEW_TYPE_HEALTH)) {
      if (leaf.view instanceof HealthRecordView) leaf.view.onDayRollover(prevDay);
    }
  }

  async activateView(quick = false) {
    const { workspace } = this.app;
    const existing = workspace.getLeavesOfType(VIEW_TYPE_HEALTH)[0];
    const leaf = existing || workspace.getRightLeaf(false) || workspace.getLeaf(true);
    if (!leaf) {
      new import_obsidian.Notice(LOG + tr("notice.openViewFail"));
      return;
    }
    if (!existing) await leaf.setViewState({ type: VIEW_TYPE_HEALTH, active: true });
    await workspace.revealLeaf(leaf);
    if (quick && leaf.view instanceof HealthRecordView) {
      const view = leaf.view;
      view.tab = "today";
      view.date = formatDate(new Date());
      view.anchor = new Date();
      if (view.currentPanel() !== "log") view.setPanel("log");
      view._renderKey = "";
      if (view.rootEl) view.rootEl.scrollTop = 0;
      await view.render();
    }
  }

  async quickRecord(type) {
    if (!isKnownType(type) || isSleepType(type)) {
      new import_obsidian.Notice(LOG + tr("notice.noType", { type: typeLabel(type) }));
      return;
    }
    const today = formatDate(new Date());
    if (typeMeta(type).ask) {
      new RecordEditModal(this.app, this, { type, date: today, time: nowTimeStr(), askNote: true }).open();
      return;
    }
    const record = { type, time: nowTimeStr(), note: "" };
    try {
      this._lastWrite = await this.manager.addRecord({ date: today, ...record });
      new import_obsidian.Notice(`${typeLabel(type)} ${record.time}`);
      this.refreshAllViews();
    } catch (e) {
      console.error(LOG + "记录失败:", e);
      new import_obsidian.Notice(LOG + tr("notice.recordFail", { msg: e && e.message ? e.message : e }));
    }
  }

  async recordOnset() {
    const now = new Date();
    const key = this.manager.storageKey();
    const onset = nowTimeStr();
    const date = nightDateForOnset(onset, now);
    const today = formatDate(now);
    try {
      const records = await this.manager.loadRange(formatDate(addDays(now, -2)), date);
      if (this.manager.hasOnsetForDate(records, date)) {
        new import_obsidian.Notice(LOG + (date === today ? tr("notice.onsetDoneTonight") : tr("notice.onsetDoneLastNight")));
        return;
      }
      const complete = records.find((r) => isSleepType(r.type) && r.date === date && r.wake && !r.unregistered);
      if (complete) {
        new import_obsidian.Notice(LOG + tr("notice.nightComplete", { onset: complete.onset, wake: complete.wake }));
        return;
      }
      const record = { date, type: T_SLEEP, onset, wake: "" };
      this._lastWrite = await this.manager.addRecord(record, key);
      new import_obsidian.Notice(date === today ? tr("notice.onset", { onset }) : tr("notice.onsetOther", { date: formatDateLabel(date), onset }));
      this.refreshAllViews();
    } catch (e) {
      console.error(LOG + "记录入睡失败:", e);
      new import_obsidian.Notice(LOG + tr("notice.recordFail", { msg: e && e.message ? e.message : e }));
    }
  }

  async recordWake(selected) {
    const today = formatDate(new Date());
    try {
      const pending = selected || await this.manager.findPendingSleep(today);
      if (pending && (pendingAgeHours(pending) < 0 || pendingAgeHours(pending) > PENDING_MAX_HOURS)) {
        new RecordEditModal(this.app, this, { existing: pending }).open();
        return;
      }
      if (!pending) {
        const stale = await this.manager.findStalePending(today);
        if (stale) {
          new import_obsidian.Notice(LOG + tr("notice.staleFirst"));
          new RecordEditModal(this.app, this, { existing: stale }).open();
          return;
        }
        void this.openSleepMakeup();
        return;
      }
      const time = nowTimeStr();
      if (time === pending.onset) {
        new import_obsidian.Notice(LOG + tr("notice.sameMinute", { time }));
        new RecordEditModal(this.app, this, { existing: pending }).open();
        return;
      }
      await this.manager.updateRecord(pending, { type: T_SLEEP, onset: pending.onset, wake: time });
      new import_obsidian.Notice(tr("notice.wake", { time }));
      this.refreshAllViews();
    } catch (e) {
      console.error(LOG + "记录起床失败:", e);
      new import_obsidian.Notice(LOG + tr("notice.recordFail", { msg: e && e.message ? e.message : e }));
    }
  }

  async removeRecord(record) {
    try {
      await this.manager.removeRecord(record);
      new import_obsidian.Notice(tr("notice.deleted"));
      this.refreshAllViews();
    } catch (e) {
      console.error(LOG + "删除失败:", e);
      new import_obsidian.Notice(LOG + (e && e.message ? e.message : tr("notice.deleteFail")));
      this.refreshAllViews();
    }
  }

  async undoLast() {
    const last = this._lastWrite;
    if (!last) {
      new import_obsidian.Notice(LOG + tr("notice.nothingToUndo"));
      return;
    }
    try {
      this._lastWrite = null;
      await this.manager.undo(last);
      new import_obsidian.Notice(tr("notice.undone"));
      this.refreshAllViews();
    } catch (e) {
      console.error(LOG + "撤销失败:", e);
      new import_obsidian.Notice(LOG + (e && e.message ? e.message : tr("notice.undoFail")));
      this.refreshAllViews();
    }
  }

  openManual() {
    new RecordEditModal(this.app, this, { date: formatDate(new Date()) }).open();
  }

  async suggestOnset() {
    try {
      const now = new Date();
      const records = await this.manager.loadRange(formatDate(addDays(now, -10)), formatDate(addDays(now, -1)));
      const done = records.filter((r) => isSleepType(r.type) && r.wake);
      if (!done.length) return "";
      done.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : a.onset < b.onset ? -1 : 1));
      return done[done.length - 1].onset;
    } catch {
      return "";
    }
  }

  async openSleepMakeup() {
    const onset = await this.suggestOnset();
    new RecordEditModal(this.app, this, {
      type: T_SLEEP,
      date: formatDate(addDays(new Date(), -1)),
      wake: nowTimeStr(),
      onset
    }).open();
  }

  async openCurrentFile() {
    try {
      const key = this.manager.storageKey();
      this.manager.checkStorage(key);
      const path = await this.manager.resolveWritePath(formatDate(new Date()));
      this.manager.checkStorage(key);
      const { file } = await this.manager.ensureFile(path, () => fileIntro(fileLangFromPath(path)), () => this.manager.checkStorage(key));
      await this.app.workspace.getLeaf(false).openFile(file);
    } catch (e) {
      console.error(LOG + "打开记录文件失败:", e);
      new import_obsidian.Notice(LOG + tr("notice.openFileFail", { msg: e && e.message ? e.message : e }));
    }
  }
};
