function useConjureContextSwitchRow(arg0, arg1) {
  let error;
  let status;
  let tmp6;
  closure_0 = arg0;
  closure_1 = arg1;
  const id = arg1.id;
  closure_2 = id;
  ({ status, error } = arg1);
  const tmp = closure_0;
  const tmp2 = closure_2;
  const items = [];
  items[0] = closure_6;
  const items1 = [];
  items1[0] = arg0;
  const obj = closure_0(closure_2[5]);
  const stateFromStores = obj.useStateFromStores(items, function() { /* body not rendered: F114412 */ }, items1);
  const items2 = [];
  items2[0] = closure_5;
  const items3 = [];
  items3[0] = arg0;
  const obj2 = closure_0(closure_2[5]);
  const stateFromStores1 = obj2.useStateFromStores(items2, function() { /* body not rendered: F114413 */ }, items3);
  [tmp6, closure_3] = closure_3(closure_4.useState(null), 2);
  const items4 = [, , ];
  items4[0] = arg1;
  items4[1] = arg0;
  items4[2] = id;
  let frame;
  const tmp5 = closure_3(closure_4.useState(null), 2);
  const callback = closure_4.useCallback(function() { /* body not rendered: F114414 */ }, items4);
  if (tmp6 != null) {
    frame = tmp6.frame;
  }
  let tmp9 = null;
  if (frame === arg1) {
    tmp9 = tmp6;
  }
  let ok;
  if (tmp9 != null) {
    ok = tmp9.ok;
  }
  const tmp11 = true === ok && stateFromStores;
  if ("undone" === status) {
    return null;
  } else if ("reverted" === status) {
    const obj1 = { label: null, body: null, note: null, action: null };
    const intl5 = tmp(tmp2[7]).intl;
    obj1.label = intl5.string(closure_1(tmp2[8]).uQRAzS);
    const intl6 = tmp(tmp2[7]).intl;
    obj1.body = intl6.string(closure_1(tmp2[8])["24OcbD"]);
    return obj1;
  } else {
    let stringResult;
    let tmp13 = "failed" === error;
    if (!tmp13) {
      let ok1;
      if (tmp9 != null) {
        ok1 = tmp9.ok;
      }
      tmp13 = false === ok1;
    }
    const obj6 = { label: null, body: null, note: null, action: null };
    const intl = tmp(tmp2[7]).intl;
    const tmp14 = closure_1;
    obj6.label = intl.string(closure_1(tmp2[8]).iBrh0c);
    const intl2 = tmp(tmp2[7]).intl;
    obj6.body = intl2.string(closure_1(tmp2[8]).sRY8wn);
    if ("busy" === error) {
      const intl4 = tmp(tmp2[7]).intl;
      stringResult = intl4.string(tmp14(tmp2[8]).QoixaY);
    } else {
      stringResult = null;
      if (tmp13) {
        const intl3 = tmp(tmp2[7]).intl;
        stringResult = intl3.string(tmp14(tmp2[8])["9fvHNe"]);
      }
    }
    obj6.note = stringResult;
    let tmp16 = null;
    if ("expired" !== status) {
      let FzX9h8;
      const intl7 = tmp(tmp2[7]).intl;
      const string = intl7.string;
      if ("active" === status) {
        FzX9h8 = tmp14(tmp2[8])["7q2YyD"];
      } else {
        FzX9h8 = tmp14(tmp2[8]).FzX9h8;
      }
      const obj7 = { text: null, confirm: null, disabled: null, onPress: null };
      obj7.text = string(FzX9h8);
      let tmp17 = "committed" === status;
      obj7.confirm = tmp17;
      let tmp18 = !stateFromStores;
      if (stateFromStores) {
        tmp18 = tmp11;
      }
      if (!tmp18) {
        if (tmp17) {
          tmp17 = !stateFromStores1;
        }
        tmp18 = tmp17;
      }
      obj7.disabled = tmp18;
      obj7.onPress = callback;
      tmp16 = obj7;
    }
    obj6.action = tmp16;
    return obj6;
  }
}
