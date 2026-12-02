function isCallActive(arg0, arg1) {
  const tmp = closure_1_7[arg0];
  let tmp2 = null != tmp && !tmp.unavailable;
  if (tmp2) {
    let tmp4;
    if (null != arg1) {
      tmp4 = tmp.messageId === arg1;
    } else {
      tmp4 = null != tmp.region;
    }
    tmp2 = tmp4;
  }
  return tmp2;
}
