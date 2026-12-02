function isCustomBackgroundOption(arg0) {
  let tmp = null != arg0 && typeof arg0 === "object";
  if (tmp) {
    tmp = "id" in arg0;
  }
  if (tmp) {
    let flag = arg0.type === closure_1_6.BACKGROUND;
    if (!flag) {
      const type = arg0.type;
      flag = false;
    }
    tmp = flag;
  }
  return tmp;
}
