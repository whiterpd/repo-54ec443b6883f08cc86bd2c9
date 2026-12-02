function getIfExists(arg0) {
  let CHANNEL = arg1;
  if (arg1 === undefined) {
    CHANNEL = closure_1_57.CHANNEL;
  }
  const _readStates = closure_1_96._readStates;
  const value = _readStates.get(CHANNEL);
  let value1;
  if (value != null) {
    value1 = value.get(arg0);
  }
  return value1;
}
