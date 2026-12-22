const { Solar, Lunar } = require("lunar-javascript");

function correctBirthTime(year, month, day, hour, longitude) {
  const correctionMinutes = Math.round((longitude - 135) * 4);

  const date = new Date(Date.UTC(year, month - 1, day, hour, 0));
  date.setUTCMinutes(date.getUTCMinutes() + correctionMinutes);

  return {
    year: date.getUTCFullYear(),
    month: date.getUTCMonth() + 1,
    day: date.getUTCDate(),
    hour: date.getUTCHours(),
    minute: date.getUTCMinutes()
  };
}


function calculateSaju(year, month, day, hour, minute = 0, calendarType = "solar", isLeap = false, gender = null) {
    const solarBirth = calendarType === "lunar"
  ? Lunar.fromYmd(year, isLeap ? -month : month, day).getSolar()
  : Solar.fromYmd(year, month, day);
  const birthDate = {
  year: solarBirth.getYear(),
  month: solarBirth.getMonth(),
  day: solarBirth.getDay()
};
    if (calendarType === "lunar" && isLeap) {
    const lunar = Lunar.fromYmd(year, -month, day);

    if (lunar.getMonth() !== -month) {
        throw new Error("선택한 연도와 월에는 해당 윤달이 없습니다.");
    }
}
 const calculationHour = hour === null ? 12 : hour;
  const solar = Solar.fromYmdHms(
  birthDate.year,
  birthDate.month,
  birthDate.day,
  calculationHour,
  minute,
  0
);
  const eightChar = solar.getLunar().getEightChar();
let daYun = null;

if ((gender === 1 || gender === 0) && hour !== null) {
  const yun = eightChar.getYun(gender);

  daYun = {
    forward: yun.isForward(),
    startYear: yun.getStartYear(),
    startMonth: yun.getStartMonth(),
    startDay: yun.getStartDay(),
    periods: yun.getDaYun().filter(d => d.getGanZhi()).map(d => ({
      startAge: d.getStartAge(),
      endAge: d.getEndAge(),
      startYear: d.getStartYear(),
      endYear: d.getEndYear(),
      ganZhi: d.getGanZhi()
    }))
  };
}
  return {
    year: eightChar.getYear(),
    month: eightChar.getMonth(),
    day: eightChar.getDay(),
    time: hour === null ? "출생 시간 미상" : eightChar.getTime(),
daYun: daYun
  };
}

window.calculateSaju = calculateSaju;

window.correctBirthTime = correctBirthTime;
