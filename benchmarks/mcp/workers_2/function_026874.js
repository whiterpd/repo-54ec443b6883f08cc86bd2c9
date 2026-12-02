function getSafeAreaInsets() {
  let DEFAULT_APP_ENTRY_KEY = arg0;
  if (arg0 === undefined) {
    DEFAULT_APP_ENTRY_KEY = closure_1_0(closure_1_2[0]).DEFAULT_APP_ENTRY_KEY;
  }
  const obj = closure_1_1(closure_1_2[1]);
  return obj.getState().byAppEntry[DEFAULT_APP_ENTRY_KEY].safeAreaInsets;
}
