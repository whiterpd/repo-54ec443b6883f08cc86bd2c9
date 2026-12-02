function f90811(arg0) {
  let diff;
  let num;
  const self = this;
  const _buff = this._buff;
  const items = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  for (let num = 0; num < length; num = num + 1) {
    let tmp = num >> 2;
    items[tmp] = items[tmp] | _buff[num] << (num % 4 << 3);
  }
  self._finish(items, _buff.length);
  const _hash = self._hash;
  let num2 = 0;
  if (0 < _hash.length) {
    let num3 = 0;
    do {
      let text;
      do {
        let tmp5 = closure_1_1;
        let result = 8 * num3;
        text = `${closure_1_1[tmp3 >> tmp6 + 4 & 15] + closure_1_1[tmp3 >> tmp6 & 15]}`;
        num3 = num3 + 1;
        let str = text;
      } while (num3 < 4);
      _hash[num2] = text;
      num2 = num2 + 1;
    } while (num2 < _hash.length);
  }
  const joined = _hash.join("");
  let applyResult = joined;
  if (arg0) {
    const items1 = [];
    let num5 = 0;
    if (0 < joined.length - 1) {
      do {
        let _parseInt = parseInt;
        let arr1 = items1.push(parseInt(joined.substr(num5, 2), 16));
        num5 = num5 + 2;
        diff = length2 - 1;
      } while (num5 < diff);
    }
    const _String = String;
    const _String2 = String;
    applyResult = fromCharCode.apply(String, items1);
  }
  self.reset();
  return applyResult;
}
