enum weekDays {
  Monday = "Thứ Hai",
  Tuesday = "Thứ Ba",
  Wednesday = "Thứ Tư",
  Thursday = "Thứ Năm",
  Friday = "Thứ Sáu",
  Saturday = "Thứ Bảy",
  Sunday = "Chủ Nhật",
}

for (const key in weekDays) {
  console.log(weekDays[key as keyof typeof weekDays]);
}
