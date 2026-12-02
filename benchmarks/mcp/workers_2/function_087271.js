function f87271(arg0) {
  if (typeof closure_2_0 === "function") {
    const obj = { identifier: null, locationX: null, locationY: null, pageX: null, pageY: null, target: 0, timestamp: null, touches: null, changedTouches: null };
    ({ id: obj.identifier, x: obj.locationX, y: obj.locationY, absoluteX: obj.pageX, absoluteY: obj.pageY } = arg0);
    obj.timestamp = tmp;
    obj.touches = [];
    obj.changedTouches = [];
    return obj;
  } else {
    throw new TypeError("Trying to call a non-function");
  }
}
