function f135290(arg0) {
  let current;
  let current1;
  const AnimatedView = closure_2_0(closure_2_1[5]).AnimatedView;
  const tmp = closure_2_6;
  if (closure_1_0 != null) {
    current1 = closure_1_0.current;
  }
  const obj = { layout: current1, onLayout: arg0.onLayout, style: null, children: null };
  const items = [, ];
  items[0] = arg0.style;
  const obj2 = closure_1_1;
  let current2;
  if (closure_1_1 != null) {
    current2 = obj2.current;
  }
  if (typeof current2 === "function") {
    let currentResult;
    if (obj2 != null) {
      const obj1 = { index: null, item: null };
      ({ index: obj3.index, item: obj3.item } = arg0);
      currentResult = obj2.current(obj1);
    }
    current = currentResult;
  } else if (obj2 != null) {
    current = obj2.current;
  }
  items[1] = current;
  obj.style = items;
  obj.children = arg0.children;
  return tmp(AnimatedView, obj);
}
