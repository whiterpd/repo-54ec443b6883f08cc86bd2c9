function handleAutoUpdaterQuitAndInstall() {
  let tmp = null == closure_1_8;
  if (!tmp) {
    tmp = null == closure_1_10;
  }
  if (!tmp) {
    const _Date = Date;
    closure_1_9 = Date.now();
    const Storage = closure_1_0(closure_1_3[11]).Storage;
    const obj = { selectedChannelId: null, selectedVoiceChannelId: null, lastChannelFollowingDestination: null, lastConnectedTime: null, selectedChannelIds: null, mostRecentSelectedTextChannelIds: null, knownThreadIds: null };
    obj.selectedChannelId = closure_1_6;
    obj.selectedVoiceChannelId = closure_1_8;
    obj.lastChannelFollowingDestination = closure_1_7;
    obj.lastConnectedTime = closure_1_9;
    obj.selectedChannelIds = closure_1_27;
    obj.mostRecentSelectedTextChannelIds = closure_1_29;
    const set = Storage.set;
    const obj2 = closure_1_1(closure_1_3[12])(closure_1_27);
    const values = obj2.values();
    const concat = values.concat;
    const obj3 = closure_1_1(closure_1_3[12]);
    const combined = concat(obj3.values(closure_1_29));
    const found = combined.filter(closure_1_0(closure_1_3[13]).isNotNullish);
    const uniqResult = found.uniq();
    const iter = uniqResult.filter(function() { /* body not rendered: F86555 */ });
    obj.knownThreadIds = iter.value();
    const result = set(closure_1_26, obj);
  }
  return false;
}
