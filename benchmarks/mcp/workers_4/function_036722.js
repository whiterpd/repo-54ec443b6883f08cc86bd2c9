function parseDaveProtocolVersion(arg0) {
  let tmp = null;
  if (typeof arg0 === "number") {
    const _Number = Number;
    tmp = null;
    if (Number.isInteger(arg0)) {
      tmp = null;
      if (arg0 >= 0) {
        tmp = null;
        if (arg0 <= 65535) {
          tmp = arg0;
        }
      }
    }
  }
  return tmp;
}
