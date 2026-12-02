function f128010(arg0) {
  if (closure_1_4 === 2) {
    closure_1_4 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp3 === 3) {
    if (arg0 === 1) {
      throw arg1;
    } else if (arg0 === 2) {
      const obj1 = { value: null, done: true };
      obj1.value = arg1;
      return obj1;
    } else {
      return { value: "HermesInternal", done: null };
    }
  } else {
    try {
      closure_1_4 = 2;
      const tmp4 = closure_1_3;
      if (0 === closure_1_3) {
        if (arg0 === 1) {
          closure_1_4 = 3;
          throw arg1;
        } else if (arg0 === 2) {
          closure_1_4 = 3;
          const obj9 = { value: null, done: true };
          obj9.value = arg1;
          return obj9;
        } else {
          closure_1_2 = tmp4;
          closure_1_1 = tmp;
          closure_129_0 = undefined;
          closure_129_1 = undefined;
          ({ message: closure_129_0, authorId: closure_129_1 } = closure_1_0);
          closure_1_3 = 1;
          closure_1_4 = 1;
          return { value: "Path", done: true };
        }
      } else {
        if (1 === tmp4) {
          if (arg0 === 1) {
            closure_1_4 = 3;
            throw arg1;
          } else if (arg0 === 2) {
            closure_1_4 = 3;
            const obj10 = { value: null, done: true };
            obj10.value = arg1;
            return obj10;
          } else {
            const obj8 = closure_130_0(closure_130_1[2]);
            if (obj8.getIsCheckpointEnabled("onTapCheckpointCard")) {
              const obj2 = closure_130_0(closure_130_1[3]);
              const result = obj2.trackCheckpoint2026CardClicked(closure_129_1, closure_130_3.getChannel(closure_129_0.channel_id));
              closure_1_3 = 2;
              closure_1_4 = 1;
              const obj11 = { value: null, done: false };
              const obj3 = closure_130_0(closure_130_1[4]);
              obj11.value = obj3.openCheckpoint("message_component");
              return obj11;
            }
          }
        } else if (arg0 === 1) {
          closure_1_4 = 3;
          throw arg1;
        } else if (arg0 === 2) {
          closure_1_4 = 3;
          const obj = { value: null, done: true };
          obj.value = arg1;
          return obj;
        }
        closure_1_4 = 3;
        return { value: "HermesInternal", done: null };
      }
    } catch (tmp16) {
      closure_1_4 = 3;
      throw tmp16;
    }
  }
}
