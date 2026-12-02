function appendTurnStep(arg0, arg1) {
  const obj = closure_1_1(closure_1_2[0]);
  const obj1 = { type: "CONJURE_CHAT_STEP_APPEND", projectId: arg0, turnId: arg1.turn_id, step: arg1 };
  obj.dispatch(obj1);
}
