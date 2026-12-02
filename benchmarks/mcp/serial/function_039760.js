function removeHistoryItem(arg0) {
  closure_129_0 = arg0;
  let flag = closure_1_7.delete(arg0);
  if (flag) {
    closure_1_6 = closure_1_6.filter(function() { /* body not rendered: F89519 */ });
    flag = true;
  }
  return flag;
}
