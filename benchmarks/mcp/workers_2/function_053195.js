function f53195(arg0, arg1, arg2, arg3) {
  closure_0 = arg1;
  closure_1 = arg3;
  const def = arg0._zod.def;
  closure_2 = false === def.inclusive;
  const options = def.options;
  const mapped = options.map(function() { /* body not rendered: F97386 */ });
  if (false === def.inclusive) {
    arg2.oneOf = mapped;
  } else {
    arg2.anyOf = mapped;
  }
}
