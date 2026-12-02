function PerformanceMonitor(arg0) {
  let num = arg0.smoothingFrames;
  if (num === undefined) {
    num = 20;
  }
  const obj = { style: closure_1_15.monitor, children: null };
  const items = [, ];
  items[0] = closure_1_5(closure_1_11, { smoothingFrames: num });
  items[1] = closure_1_5(closure_1_14, { smoothingFrames: num });
  obj.children = items;
  return closure_1_6(closure_1_4, obj);
}
