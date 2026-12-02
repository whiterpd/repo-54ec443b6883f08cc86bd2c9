// === Module 2: ? ===

// Module 2
const set = new Set();

export function clear() {
  set.clear();
}
export function size() {
  return set.size;
}
export function fileFinishedImporting(arg0) {
  set.add(arg0);
}
// === Module 5: _asyncToGenerator ===

// Module 5 (_asyncToGenerator)
let _self;

function asyncGeneratorStep(arg0, fn, fn2, arg3, arg4, arg5, arg6) {
  try {
    const iter = arg0[arg5](arg6);
    const value = iter.value;
    if (iter.done) {
      fn(value);
    } else {
      const resolved = Promise.resolve(value);
      resolved.then(arg3, arg4);
    }
  } catch (tmp12) {
    fn2(tmp12);
  }
}

export default function _asyncToGenerator(arg0) {
  let closure_0 = arg0;
  return function() {
    const self = this;
    let closure_1 = arguments;
    const promise = new Promise((arg0, arg1) => {
      _self = arg0;
      closure_1 = arg1;
      function _next(arg0) {
        _self(applyResult, closure_0, closure_1, _next, _throw, "next", arg0);
      }
      function _throw(arg0) {
        _self(applyResult, closure_0, closure_1, _next, _throw, "throw", arg0);
      }
      const applyResult = _self.apply(self, closure_1);
      asyncGeneratorStep(applyResult, arg0, arg1, _next, _throw, "next", undefined);
    });
    return promise;
  };
};
// === Module 6: LoggerPIIRestrictedObjects ===

// Module 6 (LoggerPIIRestrictedObjects)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/logger/LoggerPIIRestrictedObjects.tsx");

export function checkLogForPII(arg0) {
  const substr = [...arguments].slice();
}
// === Module 4: logger/Logger ===

// Module 4 (logger/Logger)
import LoggerPIIRestrictedObjects from "LoggerPIIRestrictedObjects" /* 6 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

function log() {

}
function nativeLog() {

}
const result = size.fileFinishedImporting("../discord_common/js/packages/logger/Logger.tsx");
class Logger {
  constructor(Flux) {
    let str = Flux;
    if (Flux === undefined) {
      str = "default";
    }
    const obj = Object.create(new.target.prototype);
    obj.logDangerously = function logDangerously(arg0) {
      const substr = [...arguments].slice();
      log("log", arg0, ...substr);
      const tmp3 = obj;
      if (obj.nativeLoggerEnabled) {
        if (nativeLog != null) {
          const items = [tmp3.name, "log", arg0];
          HermesBuiltin.arraySpread(items, substr, 3);
          HermesBuiltin.apply(nativeLog, items, undefined);
        }
      }
    };
    obj.log = function log(arg0) {
      const substr = [...arguments].slice();
      const items = [arg0, ...substr];
      const tmp3 = LoggerPIIRestrictedObjects;
      tmp3.checkLogForPII.apply(items);
      log("log", arg0, ...substr);
      const tmp5 = obj;
      if (obj.nativeLoggerEnabled) {
        if (nativeLog != null) {
          const items1 = [tmp5.name, "log", arg0];
          HermesBuiltin.arraySpread(items1, substr, 3);
          HermesBuiltin.apply(nativeLog, items1, undefined);
        }
      }
    };
    obj.verboseDangerously = function verboseDangerously(arg0) {
      const substr = [...arguments].slice();
      log("debug", arg0, ...substr);
      const tmp3 = obj;
      if (obj.nativeLoggerEnabled) {
        if (nativeLog != null) {
          const items = [tmp3.name, "debug", arg0];
          HermesBuiltin.arraySpread(items, substr, 3);
          HermesBuiltin.apply(nativeLog, items, undefined);
        }
      }
    };
    obj.verbose = function verbose(combined) {
      const substr = [...arguments].slice();
      const items = [combined, ...substr];
      const tmp3 = LoggerPIIRestrictedObjects;
      tmp3.checkLogForPII.apply(items);
      log("debug", combined, ...substr);
      const tmp5 = obj;
      if (obj.nativeLoggerEnabled) {
        if (nativeLog != null) {
          const items1 = [tmp5.name, "debug", combined];
          HermesBuiltin.arraySpread(items1, substr, 3);
          HermesBuiltin.apply(nativeLog, items1, undefined);
        }
      }
    };
    obj.info = function info(arg0) {
      const substr = [...arguments].slice();
      const items = [arg0, ...substr];
      const tmp3 = LoggerPIIRestrictedObjects;
      tmp3.checkLogForPII.apply(items);
      log("info", arg0, ...substr);
      const tmp5 = obj;
      if (obj.nativeLoggerEnabled) {
        if (nativeLog != null) {
          const items1 = [tmp5.name, "info", arg0];
          HermesBuiltin.arraySpread(items1, substr, 3);
          HermesBuiltin.apply(nativeLog, items1, undefined);
        }
      }
    };
    obj.warn = function warn(arg0) {
      const substr = [...arguments].slice();
      const items = [arg0, ...substr];
      const tmp3 = LoggerPIIRestrictedObjects;
      tmp3.checkLogForPII.apply(items);
      log("warn", arg0, ...substr);
      const tmp5 = obj;
      if (obj.nativeLoggerEnabled) {
        if (nativeLog != null) {
          const items1 = [tmp5.name, "warn", arg0];
          HermesBuiltin.arraySpread(items1, substr, 3);
          HermesBuiltin.apply(nativeLog, items1, undefined);
        }
      }
    };
    obj.error = function error(arg0) {
      const substr = [...arguments].slice();
      const items = [arg0, ...substr];
      const tmp3 = LoggerPIIRestrictedObjects;
      tmp3.checkLogForPII.apply(items);
      log("error", arg0, ...substr);
      const tmp5 = obj;
      if (obj.nativeLoggerEnabled) {
        if (nativeLog != null) {
          const items1 = [tmp5.name, "error", arg0];
          HermesBuiltin.arraySpread(items1, substr, 3);
          HermesBuiltin.apply(nativeLog, items1, undefined);
        }
      }
    };
    obj.trace = function trace(arg0) {
      const substr = [...arguments].slice();
      log("trace", arg0, ...substr);
      const tmp3 = obj;
      if (obj.nativeLoggerEnabled) {
        if (nativeLog != null) {
          const items = [tmp3.name, "trace", arg0];
          HermesBuiltin.arraySpread(items, substr, 3);
          HermesBuiltin.apply(nativeLog, items, undefined);
        }
      }
    };
    obj.time = function time(arg0, fn) {
      const timestamp = Date.now();
      const tmp2 = fn();
      obj.log(arg0, Date.now() - timestamp);
      return tmp2;
    };
    let closure_0 = _asyncToGenerator(async (arg0, arg1) => {
      let c4;
      let c5;
      let closure_3;
      closure_0 = arg0;
      const _Date2 = Date;
      let closure_1 = Date.now();
      const value = await closure_1();
      const _Date = Date;
      closure_131_1.log(closure_0, Date.now() - closure_1 + "ms");
      return value;
    });
    obj.timeAsync = function() {
      return closure_0(...arguments);
    };
    obj.fileOnly = function fileOnly(syncChannels) {
      const substr = [...arguments].slice();
      log("file-only", syncChannels, ...substr);
      const tmp3 = obj;
      if (obj.nativeLoggerEnabled) {
        if (nativeLog != null) {
          const items = [tmp3.name, "file-only", syncChannels];
          HermesBuiltin.arraySpread(items, substr, 3);
          HermesBuiltin.apply(nativeLog, items, undefined);
        }
      }
    };
    obj.name = str;
    obj.nativeLoggerEnabled = false;
    return obj;
  }
  enableNativeLogger(nativeLoggerEnabled) {
    this.nativeLoggerEnabled = nativeLoggerEnabled;
  }
}
const prototype = Logger.prototype;

export function setLogFn(arg0) {
  log = arg0;
}
export function setNativeLogFn(arg0) {
  nativeLog = arg0;
}
export function defaultLogFn(arg0, arg1, arg2) {
  const substr = [...arguments].slice();
}
export { Logger };
// === Module 8: Deque ===

// Module 8 (Deque)
class Deque {
  constructor(num) {
    let num8;
    const obj = { _capacity: num8, _length: 0, _front: 0 };
    let length = num;
    if (typeof num === "number") {
      const _Math = Math;
      const _Math2 = Math;
      const diff = (Math.min(Math.max(16, length), 1073741824) >>> 0) - 1;
      num8 = 1 + (tmp6 | tmp6 >> 16);
    } else {
      num8 = 16;
      if (isArray(num)) {
        length = num.length;
      }
    }
    obj._makeCapacity();
    if (isArray(num)) {
      let num10;
      for (let num10 = 0; num10 < length2; num10 = num10 + 1) {
        obj[num10] = num[num10];
      }
      obj._length = num.length;
    }
  }
  toArray() {
    let num;
    const _length = this._length;
    const array = new Array(_length);
    for (let num = 0; num < _length; num = num + 1) {
      array[num] = this[this._front + num & tmp2 - 1];
    }
    return array;
  }
  push(arg0) {
    const self = this;
    const length = arguments.length;
    const _length = this._length;
    if (length > 1) {
      const _capacity = self._capacity;
      if (_length + length > _capacity) {
        let num3 = 0;
        let tmp4 = _length;
        let tmp5 = _length;
        if (0 < length) {
          do {
            let _checkCapacityResult = self._checkCapacity(tmp4 + 1);
            self[self._front + tmp4 & self._capacity - 1] = arguments[num3];
            let sum = tmp4 + 1;
            self._length = sum;
            num3 = num3 + 1;
            tmp4 = sum;
            tmp5 = sum;
          } while (num3 < length);
        }
        return tmp5;
      } else {
        let num2;
        let _front = self._front;
        for (let num2 = 0; num2 < length; num2 = num2 + 1) {
          self[_front + _length & _capacity - 1] = arguments[num2];
          _front = _front + 1;
        }
        self._length = _length + length;
        return _length + length;
      }
    } else {
      let sum1 = _length;
      if (0 !== length) {
        self._checkCapacity(_length + 1);
        self[self._front + _length & self._capacity - 1] = arg0;
        self._length = _length + 1;
        sum1 = _length + 1;
      }
      return sum1;
    }
  }
  pop() {
    const self = this;
    const _length = this._length;
    if (0 !== _length) {
      self[self._front + _length - 1 & self._capacity - 1] = undefined;
      self._length = _length - 1;
      return self[self._front + _length - 1 & self._capacity - 1];
    }
  }
  shift() {
    const self = this;
    const _length = this._length;
    if (0 !== _length) {
      const _front = self._front;
      self[_front] = undefined;
      self._front = _front + 1 & self._capacity - 1;
      self._length = _length - 1;
      return self[_front];
    }
  }
  unshift(arg0) {
    const self = this;
    const _length = this._length;
    const length = arguments.length;
    if (length > 1) {
      const _capacity2 = self._capacity;
      if (_length + length > _capacity2) {
        let diff = length - 1;
        let tmp8 = _length;
        let tmp9 = _length;
        if (0 <= diff) {
          do {
            let _checkCapacityResult = self._checkCapacity(tmp8 + 1);
            let _capacity3 = self._capacity;
            let diff1 = (self._front - 1 & _capacity3 - 1 ^ _capacity3) - _capacity3;
            self[diff1] = arguments[diff];
            let sum = tmp8 + 1;
            self._length = sum;
            self._front = diff1;
            diff = diff - 1;
            tmp8 = sum;
            tmp9 = sum;
          } while (0 <= diff);
        }
        return tmp9;
      } else {
        let _front = self._front;
        let diff2 = length - 1;
        let tmp5 = _front;
        if (0 <= diff2) {
          do {
            let diff3 = (_front - 1 & _capacity2 - 1 ^ _capacity2) - _capacity2;
            self[diff3] = arguments[diff2];
            diff2 = diff2 - 1;
            _front = diff3;
            tmp5 = diff3;
          } while (0 <= diff2);
        }
        self._front = tmp5;
        self._length = _length + length;
        return _length + length;
      }
    } else if (0 === length) {
      return _length;
    } else {
      self._checkCapacity(_length + 1);
      const _capacity = self._capacity;
      const diff4 = (self._front - 1 & _capacity - 1 ^ _capacity) - _capacity;
      self[diff4] = arg0;
      self._length = _length + 1;
      self._front = diff4;
      return _length + 1;
    }
  }
  peekBack() {
    const self = this;
    const _length = this._length;
    if (0 !== _length) {
      return self[self._front + _length - 1 & self._capacity - 1];
    }
  }
  peekFront() {
    const self = this;
    return 0 !== this._length ? self[self._front] : undefined;
  }
  get(arg0) {
    if (arg0 === (arg0 | 0)) {
      const self = this;
      const _length = this._length;
      let sum = arg0;
      if (arg0 < 0) {
        sum = arg0 + _length;
      }
      if (sum >= 0) {
        if (sum < _length) {
          return self[self._front + sum & self._capacity - 1];
        }
      }
    }
  }
  isEmpty() {
    return 0 === this._length;
  }
  clear() {
    const obj = { _length: 0, _front: 0 };
    obj._makeCapacity();
  }
  toString() {
    const str = this.toArray();
    return str.toString();
  }
  _makeCapacity() {
    let num;
    const _capacity = this._capacity;
    for (let num = 0; num < _capacity; num = num + 1) {
      this[num] = undefined;
    }
  }
  _checkCapacity(arg0) {
    const self = this;
    if (this._capacity < arg0) {
      let num7;
      const sum = 1.5 * self._capacity + 16;
      let length = sum;
      const _resizeTo = self._resizeTo;
      if (typeof sum === "number") {
        const _Math = Math;
        const _Math2 = Math;
        const diff = (Math.min(Math.max(16, length), 1073741824) >>> 0) - 1;
        num7 = 1 + (tmp6 | tmp6 >> 16);
      } else {
        num7 = 16;
        if (isArray(sum)) {
          length = sum.length;
        }
      }
      _resizeTo(num7);
    }
  }
  _resizeTo(_capacity) {
    let _front;
    let num;
    const self = this;
    ({ _front, _capacity } = this);
    const array = new Array(_capacity);
    const _length = this._length;
    for (let num = 0; num < _capacity; num = num + 1) {
      let tmp2 = num;
      array[tmp2] = self[tmp2];
    }
    self._capacity = _capacity;
    self._makeCapacity();
    self._front = 0;
    if (_front + _length <= _capacity) {
      let num4;
      for (let num4 = 0; num4 < _length; num4 = num4 + 1) {
        self[num4] = array[num4 + _front];
      }
    } else {
      const diff = _length - (_front + _length & _capacity - 1);
      let num2 = 0;
      if (0 < diff) {
        do {
          self[num2] = array[num2 + _front];
          num2 = num2 + 1;
        } while (num2 < diff);
      }
      const diff1 = _length - diff;
      let num3 = 0;
      if (0 < diff1) {
        do {
          self[num3 + diff] = array[num3];
          num3 = num3 + 1;
        } while (num3 < diff1);
      }
    }
  }
}
Deque.prototype.valueOf = Deque.prototype.toString;
Deque.prototype.removeFront = Deque.prototype.shift;
Deque.prototype.removeBack = Deque.prototype.pop;
Deque.prototype.insertFront = Deque.prototype.unshift;
Deque.prototype.insertBack = Deque.prototype.push;
Deque.prototype.enqueue = Deque.prototype.push;
Deque.prototype.dequeue = Deque.prototype.shift;
Deque.prototype.toJSON = Deque.prototype.toArray;
let obj = {
  get() {
    return this._length;
  },
  set() {
    const rangeError = new RangeError("");
    throw rangeError;
  }
};
Object.defineProperty(Deque.prototype, "length", obj);

export default Deque;
// === Module 7: LogAggregator ===

// Module 7 (LogAggregator)
import DequeDefault from "Deque" /* 8 */;
import size from "module_2" /* 2 */;

let tmp2 = new DequeDefault(5000);
let closure_0 = tmp2;
const result = size.fileFinishedImporting("modules/debug/LogAggregator.tsx");

export function report(category) {
  let arr;
  let length;
  function stringifyMessage(arg0) {
    let error;
    let str = "";
    const iter = arg0[Symbol.iterator]();
    const nextResult = iter.next();
    for (; iter !== undefined; str = str + (error + " ")) {
      error = nextResult;
      let tmp2 = typeof nextResult;
      if (typeof nextResult !== "string") {
        if ("number" !== tmp2) {
          if ("boolean" !== tmp2) {
            let _Error = Error;
            if (error instanceof Error) {
              let _HermesInternal = HermesInternal;
              str = `` + error.message + "\n" + error.stack + " ";
            } else {
              let _JSON = JSON;
              str = str + (JSON.stringify(error) + " ");
            }
          }
          continue;
        }
      }
    }
    return str;
  }
  const tmp = stringifyMessage(HermesBuiltin.copyRestArgs());
  if (typeof category === "string") {
    let tmp2 = closure_0;
    let tmp3 = globalThis;
    const _Date = Date;
    const push = closure_0.push;
    const obj = { time: Date.now(), category, message: tmp };
    push(obj);
    arr = closure_0;
  } else {
    arr = closure_0;
    let tmp7 = globalThis;
    const _Date2 = Date;
    const push2 = closure_0.push;
    ({ name: obj2.category, timing: obj2.timing } = category);
    const obj3 = { time: Date.now(), category: null, timing: null, message: tmp };
    push2(obj3);
  }
  if (arr.length > 5000) {
    do {
      let tmp5 = closure_0;
      let arr4 = closure_0.shift();
      length = closure_0.length;
    } while (length > 5000);
  }
}
export function clear() {
  closure_0.clear();
}
export function stringify(arg0) {
  closure_0 = arg0;
  const toArrayResult = closure_0.toArray();
  const found = toArrayResult.filter((category) => {
    let hasItem = null == closure_0;
    const obj = closure_0;
    if (!hasItem) {
      hasItem = obj.includes(category.category);
    }
    return hasItem;
  });
  const mapped = found.map((time) => {
    const items = [];
    const push = items.push;
    const date = new Date(time.time);
    push(date.toISOString());
    if (null != time.timing) {
      items.push(time.timing);
    }
    items.push(time.category, time.message);
    return items.join(" -> ");
  });
  return mapped.join("\n");
}
export function getAllForDebugPanel(arg0) {
  let reversed;
  let flag = arg0;
  if (arg0 === undefined) {
    flag = false;
  }
  const toArrayResult = closure_0.toArray();
  if (flag) {
    reversed = toArrayResult.reverse();
  } else {
    reversed = toArrayResult;
  }
  return reversed;
}
// === Module 3: Logger ===

// Module 3 (Logger)
import LogAggregatorAll from "LogAggregator" /* 7 */;
import Logger from "logger/Logger" /* 4 */;
import size from "module_2" /* 2 */;

let timestamp = Date.now();
Logger.setLogFn((name, arg1, arg2) => {
  const substr = [...arguments].slice();
  timestamp = Date.now();
  const result = (timestamp - timestamp) / 1000;
  const result1 = (timestamp - timestamp) / 1000;
  const toFixedResult = result.toFixed(3);
  const toFixedResult1 = result1.toFixed(3);
  const report = LogAggregatorAll.report;
  LogAggregatorAll;
  const items = [{ name, timing: "\u03A3:" + toFixedResult + "s, \u0394:" + toFixedResult1 + "s" }, arg2, ...substr];
  ({ name, timing: "\u03A3:" + toFixedResult + "s, \u0394:" + toFixedResult1 + "s" });
  report.apply(items);
  const items1 = [name, arg1, arg2, ...substr];
  const tmp7 = Logger;
  tmp7.defaultLogFn.apply(items1);
});
let result = size.fileFinishedImporting("modules/debug/Logger.tsx");

export default Logger.Logger;
// === Module 9: TTITracker ===

// Module 9 (TTITracker)
import _modAll2 from "module_2" /* 2 */;
import AppStartPerformanceDefault from "AppStartPerformance" /* 10 */;
import SnowflakeUtils from "SnowflakeUtils" /* 11 */;
import _mod12 from "module_12" /* 12 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;

const size = _modAll2;
let c2, c3, log;

function serialize(arg0, arg1) {
  if (0 !== arg1) {
    if (null != arg1) {
      const diff = arg1 - arg0;
      let tmp4 = null;
      if (diff >= 0) {
        tmp4 = null;
        if (diff <= 1000000) {
          tmp4 = diff;
        }
      }
      return tmp4;
    }
  }
  return null;
}
function loggerCallback() {

}
global.__timingFunction = () => performance.now();
class TTITimer {
  constructor(emoji, name) {
    const merged = Object.assign({ start_: 0, startNumImports: 0, startImportTime: 0, end_: 0, endNumImports: 0, endImportTime: 0 });
    merged.emoji = emoji;
    merged.name = name;
    return merged;
  }
  hasStart() {
    return this.start_ > 0;
  }
  hasData() {
    return this.end_ > 0;
  }
  recordStart() {
    const self = this;
    if (0 === this.start_) {
      self.recordStart_();
    }
    const obj = AppStartPerformanceDefault;
    obj.mark(self.emoji, "Start " + self.name);
    loggerCallback();
  }
  recordStart_() {
    this.start_ = Date.now();
    const obj = _modAll2;
    this.startNumImports = obj.size();
    const __getTotalRequireTime = global.__getTotalRequireTime;
    let num;
    if (__getTotalRequireTime != null) {
      num = __getTotalRequireTime();
    }
    if (num == null) {
      num = 0;
    }
    this.startImportTime = num;
  }
  recordEnd() {
    const self = this;
    if (0 === this.end_) {
      if (0 !== self.start_) {
        self.recordEnd_();
        const _HermesInternal = HermesInternal;
        const obj2 = AppStartPerformanceDefault;
        obj2.mark(self.emoji, "Finish " + self.name, self.end_ - self.start_);
      }
      loggerCallback();
    }
    const obj = AppStartPerformanceDefault;
    obj.mark(self.emoji, "Finish " + self.name);
  }
  recordEnd_() {
    this.end_ = Date.now();
    const obj = _modAll2;
    this.endNumImports = obj.size();
    const __getTotalRequireTime = global.__getTotalRequireTime;
    let num;
    if (__getTotalRequireTime != null) {
      num = __getTotalRequireTime();
    }
    if (num == null) {
      num = 0;
    }
    this.endImportTime = num;
  }
  set(start_, arg1) {
    const self = this;
    if (0 === this.start_) {
      self.start_ = start_;
      self.end_ = start_ + arg1;
      const obj = _modAll2;
      self.endNumImports = obj.size();
      const __getTotalRequireTime = global.__getTotalRequireTime;
      let num;
      if (__getTotalRequireTime != null) {
        num = __getTotalRequireTime();
      }
      if (num == null) {
        num = 0;
      }
      self.endImportTime = num;
    }
    const obj2 = AppStartPerformanceDefault;
    obj2.mark(self.emoji, self.name, arg1);
    loggerCallback();
  }
  serializeStart(startTime) {
    const start_ = this.start_;
    let tmp = null;
    if (0 !== start_) {
      tmp = null;
      if (null != start_) {
        const diff = start_ - startTime;
        let tmp4 = null;
        if (diff >= 0) {
          tmp4 = null;
          if (diff <= 1000000) {
            tmp4 = diff;
          }
        }
        tmp = tmp4;
      }
    }
    return tmp;
  }
  serializeEnd(startTime) {
    const end_ = this.end_;
    let tmp = null;
    if (0 !== end_) {
      tmp = null;
      if (null != end_) {
        const diff = end_ - startTime;
        let tmp4 = null;
        if (diff >= 0) {
          tmp4 = null;
          if (diff <= 1000000) {
            tmp4 = diff;
          }
        }
        tmp = tmp4;
      }
    }
    return tmp;
  }
  measure(arg0) {
    const self = this;
    if (this.start_ > 0) {
      const obj2 = AppStartPerformanceDefault;
      return obj2.time(self.emoji, self.name, arg0);
    } else {
      self.recordStart_();
      const obj = AppStartPerformanceDefault;
      const timeResult = obj.time(self.emoji, self.name, arg0);
      self.recordEnd_();
      loggerCallback();
      return timeResult;
    }
  }
  measureAsync(arg0) {
    let closure_0 = arg0;
    const self = this;
    return (async (arg0, value) => {
      let obj5;
      let v1;
      if (c3 === 2) {
        c3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "HermesInternal", done: null };
        }
      } else {
        try {
          c3 = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              let closure_1 = tmp4;
              value = undefined;
              if (self.start_ > 0) {
                c3 = 3;
                const obj6 = { value: obj5.timeAsync(self.emoji, self.name, value), done: true };
                obj5 = c2(dependencyMap[1]);
                return obj6;
              } else {
                self.recordStart_();
                const obj3 = c2(dependencyMap[1]);
                c2 = 1;
                c3 = 1;
                const obj7 = { value: obj3.timeAsync(self.emoji, self.name, value), done: false };
                return obj7;
              }
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj8 = { value, done: true };
            return obj8;
          } else {
            closure_129_1.recordEnd_();
            loggerCallback();
            c3 = 3;
            const obj = { value, done: true };
            return obj;
          }
        } catch (tmp23) {
          c3 = 3;
          throw tmp23;
        }
      }
    })();
  }
  measureAsyncWithoutNesting(arg0) {
    let closure_0 = arg0;
    const self = this;
    return (async (arg0, value) => {
      let obj4;
      let v1;
      if (c3 === 2) {
        c3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "HermesInternal", done: null };
        }
      } else {
        try {
          let tmp;
          c3 = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              tmp = undefined;
              value = undefined;
              if (self.start_ > 0) {
                c3 = 3;
                const obj5 = { value: obj4.timeAsync(self.emoji, self.name, tmp), done: true };
                obj4 = c2(dependencyMap[1]);
                return obj5;
              } else {
                self.recordStart_();
                const _Date2 = Date;
                tmp = Date.now();
                const _HermesInternal2 = HermesInternal;
                const obj8 = c2(dependencyMap[1]);
                obj8.mark(self.emoji, "Start " + self.name);
                c2 = 1;
                c3 = 1;
                const obj6 = { value: tmp(), done: false };
                return obj6;
              }
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj7 = { value, done: true };
            return obj7;
          } else {
            const _HermesInternal = HermesInternal;
            const mark = c2(dependencyMap[1]).mark;
            const emoji = closure_129_1.emoji;
            const _Date = Date;
            const tmp18 = c2(dependencyMap[1]);
            const combined = "Finish " + closure_129_1.name;
            mark(emoji, combined, Date.now() - tmp);
            closure_129_1.recordEnd_();
            loggerCallback();
            c3 = 3;
            const obj = { value, done: true };
            return obj;
          }
        } catch (tmp10) {
          c3 = 3;
          throw tmp10;
        }
      }
    })();
  }
}
const prototype = TTITimer.prototype;
Object.defineProperty(prototype, "start", {
  get: function start() {
    return this.start_;
  },
  set: undefined
});
Object.defineProperty(prototype, "end", {
  get: function end() {
    return this.end_;
  },
  set: undefined
});
class TTIEvent {
  constructor(emoji, name) {
    let flag = arg2;
    if (arg2 === undefined) {
      flag = false;
    }
    let flag2 = arg3;
    if (arg3 === undefined) {
      flag2 = false;
    }
    const merged = Object.assign({ time_: 0, numImports: null, importTime: 0 });
    merged.emoji = emoji;
    merged.name = name;
    merged.onlyOnce = flag;
    merged.alwaysRecord = flag2;
    return merged;
  }
  record(timestamp) {
    if (timestamp === undefined) {
      const _Date = Date;
      timestamp = Date.now();
    }
    const self = this;
    if (0 === this.time_) {
      self.recordState_(timestamp);
    } else if (!self.onlyOnce) {
      if (self.alwaysRecord) {
        self.recordState_(timestamp);
        loggerCallback();
      } else {
        const obj = AppStartPerformanceDefault;
        obj.mark(self.emoji, self.name);
      }
    }
    loggerCallback();
  }
  recordState_(timestamp) {
    const self = this;
    this.time_ = timestamp;
    const obj = _modAll2;
    this.numImports = obj.size();
    const __getTotalRequireTime = global.__getTotalRequireTime;
    let num;
    if (__getTotalRequireTime != null) {
      num = __getTotalRequireTime();
    }
    if (num == null) {
      num = 0;
    }
    self.importTime = num;
    const obj2 = AppStartPerformanceDefault;
    obj2.mark(self.emoji, self.name);
  }
  hasData() {
    return this.time_ > 0;
  }
  serialize(arg0) {
    const time_ = this.time_;
    let tmp = null;
    if (0 !== time_) {
      tmp = null;
      if (null != time_) {
        const diff = time_ - arg0;
        let tmp4 = null;
        if (diff >= 0) {
          tmp4 = null;
          if (diff <= 1000000) {
            tmp4 = diff;
          }
        }
        tmp = tmp4;
      }
    }
    return tmp;
  }
}
Object.defineProperty(TTIEvent.prototype, "time", {
  get: function time() {
    return this.time_;
  },
  set: undefined
});
class TTIImportEvent {
  constructor() {
    return Object.assign({ time_: 0 });
  }
  record() {
    if (0 === this.time_) {
      const __getTotalRequireTime = global.__getTotalRequireTime;
      let num;
      if (__getTotalRequireTime != null) {
        num = __getTotalRequireTime();
      }
      if (num == null) {
        num = 0;
      }
      tmp.time_ = num;
    }
  }
}
Object.defineProperty(TTIImportEvent.prototype, "time", {
  get: function time() {
    return this.time_;
  },
  set: undefined
});
class TTITrackers {
  constructor() {
    if (typeof TTITimer === "function") {
      const merged = Object.assign({ loadIndex: null, loadFastConnectNativeModule: null, beginFastConnect: null, loadImports: null, init: null, loadStorage: null, parseStorage: null, loadMiniCache: null, fetchGuildCache: null, fetchGuildChannelsCache: null, loadCachedMessages: null, renderApp: null, renderAppEffect: null, firstContentfulPaint: null, renderMessages: null, renderMessagesWithCache: null, firstRowGenerator: null, displayMessagesWithCache: null, firstRenderAfterReadyPayload: null, renderLatestMessages: null, displayLatestMessages: null, initialGuild: null, loadLazyCache: null, fetchLazyCache: null, parseLazyCache: null, fetchStaleChannels: null, deserializeCache: null, dispatchLazyCache: null, parseReady: null, ready: null, hydrateReady: null, dispatchReady: null, parseReadySupplemental: null, readySupplemental: null, hydrateReadySupplemental: null, dispatchReadySupplemental: null, fetchMessages: null, dispatchMessages: null, imports: null });
      const merged1 = Object.assign({ start_: 0, startNumImports: 0, startImportTime: 0, end_: 0, endNumImports: 0, endImportTime: 0 });
      merged1.emoji = "\u2757";
      merged1.name = "Load index.tsx";
      merged[0] = merged1;
      const self = this;
      if (typeof TTITimer === "function") {
        const merged2 = Object.assign({ start_: 0, startNumImports: 0, startImportTime: 0, end_: 0, endNumImports: 0, endImportTime: 0 });
        merged2.emoji = "\u{1F4BE}";
        merged2.name = "Load fast_connect native module";
        merged[1] = merged2;
        const self2 = this;
        if (typeof TTITimer === "function") {
          const merged3 = Object.assign({ start_: 0, startNumImports: 0, startImportTime: 0, end_: 0, endNumImports: 0, endImportTime: 0 });
          merged3.emoji = "\u{1F310}";
          merged3.name = "Fast Connect IDENTIFY";
          merged[2] = merged3;
          const self3 = this;
          if (typeof TTITimer === "function") {
            const merged4 = Object.assign({ start_: 0, startNumImports: 0, startImportTime: 0, end_: 0, endNumImports: 0, endImportTime: 0 });
            merged4.emoji = "\u{1F3C3}";
            merged4.name = "Load Imports";
            merged[3] = merged4;
            const self4 = this;
            if (typeof TTITimer === "function") {
              const merged5 = Object.assign({ start_: 0, startNumImports: 0, startImportTime: 0, end_: 0, endNumImports: 0, endImportTime: 0 });
              merged5.emoji = "\u{1F3C3}";
              merged5.name = "Initial Initialization";
              merged[4] = merged5;
              const self5 = this;
              if (typeof TTITimer === "function") {
                const merged6 = Object.assign({ start_: 0, startNumImports: 0, startImportTime: 0, end_: 0, endNumImports: 0, endImportTime: 0 });
                merged6.emoji = "\u{1F4BE}";
                merged6.name = "Load Storage";
                merged[5] = merged6;
                const self6 = this;
                if (typeof TTITimer === "function") {
                  const merged7 = Object.assign({ start_: 0, startNumImports: 0, startImportTime: 0, end_: 0, endNumImports: 0, endImportTime: 0 });
                  merged7.emoji = "\u{1F4BE}";
                  merged7.name = "Parse Storage";
                  merged[6] = merged7;
                  const self7 = this;
                  if (typeof TTITimer === "function") {
                    const merged8 = Object.assign({ start_: 0, startNumImports: 0, startImportTime: 0, end_: 0, endNumImports: 0, endImportTime: 0 });
                    merged8.emoji = "\u{1F4BE}";
                    merged8.name = "Load Mini Cache";
                    merged[7] = merged8;
                    const self8 = this;
                    if (typeof TTITimer === "function") {
                      const merged9 = Object.assign({ start_: 0, startNumImports: 0, startImportTime: 0, end_: 0, endNumImports: 0, endImportTime: 0 });
                      merged9.emoji = "\u{1F4BE}";
                      merged9.name = "Fetch Guild Cache";
                      merged[8] = merged9;
                      const self9 = this;
                      if (typeof TTITimer === "function") {
                        const merged10 = Object.assign({ start_: 0, startNumImports: 0, startImportTime: 0, end_: 0, endNumImports: 0, endImportTime: 0 });
                        merged10.emoji = "\u{1F4BE}";
                        merged10.name = "Fetch Initial Guild Channels Cache";
                        merged[9] = merged10;
                        const self10 = this;
                        if (typeof TTITimer === "function") {
                          const merged11 = Object.assign({ start_: 0, startNumImports: 0, startImportTime: 0, end_: 0, endNumImports: 0, endImportTime: 0 });
                          merged11.emoji = "\u{1F4BE}";
                          merged11.name = "Load Cached Messages";
                          merged[10] = merged11;
                          const self11 = this;
                          if (typeof TTIEvent === "function") {
                            const merged12 = Object.assign({ time_: 0, numImports: null, importTime: 0 });
                            merged12.emoji = "\u{1F3A8}";
                            merged12.name = "First React Render";
                            merged12.onlyOnce = false;
                            merged12.alwaysRecord = false;
                            merged[11] = merged12;
                            const self12 = this;
                            if (typeof TTIEvent === "function") {
                              const merged13 = Object.assign({ time_: 0, numImports: null, importTime: 0 });
                              merged13.emoji = "\u{1F3A8}";
                              merged13.name = "First React Render useEffect";
                              merged13.onlyOnce = false;
                              merged13.alwaysRecord = false;
                              merged[12] = merged13;
                              const self13 = this;
                              if (typeof TTIEvent === "function") {
                                const merged14 = Object.assign({ time_: 0, numImports: null, importTime: 0 });
                                merged14.emoji = "\u{1F3A8}";
                                merged14.name = "First Contentful Paint";
                                merged14.onlyOnce = false;
                                merged14.alwaysRecord = true;
                                merged[13] = merged14;
                                const self14 = this;
                                if (typeof TTIEvent === "function") {
                                  const merged15 = Object.assign({ time_: 0, numImports: null, importTime: 0 });
                                  merged15.emoji = "\u{1F3A8}";
                                  merged15.name = "React Render Messages";
                                  merged15.onlyOnce = true;
                                  merged15.alwaysRecord = false;
                                  merged[14] = merged15;
                                  const self15 = this;
                                  if (typeof TTIEvent === "function") {
                                    const merged16 = Object.assign({ time_: 0, numImports: null, importTime: 0 });
                                    merged16.emoji = "\u{1F3A8}";
                                    merged16.name = "React Render Cached Messages";
                                    merged16.onlyOnce = true;
                                    merged16.alwaysRecord = false;
                                    merged[15] = merged16;
                                    const self16 = this;
                                    if (typeof TTITimer === "function") {
                                      const merged17 = Object.assign({ start_: 0, startNumImports: 0, startImportTime: 0, end_: 0, endNumImports: 0, endImportTime: 0 });
                                      merged17.emoji = "\u{1F3A8}";
                                      merged17.name = "RowGenerator.generate()";
                                      merged[16] = merged17;
                                      const self17 = this;
                                      if (typeof TTIEvent === "function") {
                                        const merged18 = Object.assign({ time_: 0, numImports: null, importTime: 0 });
                                        merged18.emoji = "\u{1F5A5}\uFE0F";
                                        merged18.name = "Display Cached Messages";
                                        merged18.onlyOnce = false;
                                        merged18.alwaysRecord = true;
                                        merged[17] = merged18;
                                        const self18 = this;
                                        if (typeof TTIEvent === "function") {
                                          const merged19 = Object.assign({ time_: 0, numImports: null, importTime: 0 });
                                          merged19.emoji = "\u{1F3A8}";
                                          merged19.name = "First Render after Ready Payload";
                                          merged19.onlyOnce = true;
                                          merged19.alwaysRecord = false;
                                          merged[18] = merged19;
                                          const self19 = this;
                                          if (typeof TTIEvent === "function") {
                                            const merged20 = Object.assign({ time_: 0, numImports: null, importTime: 0 });
                                            merged20.emoji = "\u{1F3A8}";
                                            merged20.name = "React Render Latest Messages";
                                            merged20.onlyOnce = false;
                                            merged20.alwaysRecord = false;
                                            merged[19] = merged20;
                                            const self20 = this;
                                            if (typeof TTIEvent === "function") {
                                              const merged21 = Object.assign({ time_: 0, numImports: null, importTime: 0 });
                                              merged21.emoji = "\u{1F5A5}\uFE0F";
                                              merged21.name = "Display Latest Messages";
                                              merged21.onlyOnce = false;
                                              merged21.alwaysRecord = false;
                                              merged[20] = merged21;
                                              const self21 = this;
                                              if (typeof TTITimer === "function") {
                                                const merged22 = Object.assign({ start_: 0, startNumImports: 0, startImportTime: 0, end_: 0, endNumImports: 0, endImportTime: 0 });
                                                merged22.emoji = "\u{1F310}";
                                                merged22.name = "Initial Guild";
                                                merged[21] = merged22;
                                                const self22 = this;
                                                if (typeof TTITimer === "function") {
                                                  const merged23 = Object.assign({ start_: 0, startNumImports: 0, startImportTime: 0, end_: 0, endNumImports: 0, endImportTime: 0 });
                                                  merged23.emoji = "\u{1F4BE}";
                                                  merged23.name = "Load Lazy Cache";
                                                  merged[22] = merged23;
                                                  const self23 = this;
                                                  if (typeof TTITimer === "function") {
                                                    const merged24 = Object.assign({ start_: 0, startNumImports: 0, startImportTime: 0, end_: 0, endNumImports: 0, endImportTime: 0 });
                                                    merged24.emoji = "\u{1F4BE}";
                                                    merged24.name = "Fetch Lazy Cache";
                                                    merged[23] = merged24;
                                                    const self24 = this;
                                                    if (typeof TTITimer === "function") {
                                                      const merged25 = Object.assign({ start_: 0, startNumImports: 0, startImportTime: 0, end_: 0, endNumImports: 0, endImportTime: 0 });
                                                      merged25.emoji = "\u{1F4BE}";
                                                      merged25.name = "Parse Lazy Cache";
                                                      merged[24] = merged25;
                                                      const self25 = this;
                                                      if (typeof TTITimer === "function") {
                                                        const merged26 = Object.assign({ start_: 0, startNumImports: 0, startImportTime: 0, end_: 0, endNumImports: 0, endImportTime: 0 });
                                                        merged26.emoji = "\u{1F4BE}";
                                                        merged26.name = "Fetch Stale Channels";
                                                        merged[25] = merged26;
                                                        const self26 = this;
                                                        if (typeof TTITimer === "function") {
                                                          const merged27 = Object.assign({ start_: 0, startNumImports: 0, startImportTime: 0, end_: 0, endNumImports: 0, endImportTime: 0 });
                                                          merged27.emoji = "\u{1F4BE}";
                                                          merged27.name = "Deserialize Cache";
                                                          merged[26] = merged27;
                                                          const self27 = this;
                                                          if (typeof TTITimer === "function") {
                                                            const merged28 = Object.assign({ start_: 0, startNumImports: 0, startImportTime: 0, end_: 0, endNumImports: 0, endImportTime: 0 });
                                                            merged28.emoji = "\u{1F4BE}";
                                                            merged28.name = "Dispatch Lazy Cache";
                                                            merged[27] = merged28;
                                                            const self28 = this;
                                                            if (typeof TTITimer === "function") {
                                                              const merged29 = Object.assign({ start_: 0, startNumImports: 0, startImportTime: 0, end_: 0, endNumImports: 0, endImportTime: 0 });
                                                              merged29.emoji = "\u{1F310}";
                                                              merged29.name = "Parse READY";
                                                              merged[28] = merged29;
                                                              const self29 = this;
                                                              if (typeof TTITimer === "function") {
                                                                const merged30 = Object.assign({ start_: 0, startNumImports: 0, startImportTime: 0, end_: 0, endNumImports: 0, endImportTime: 0 });
                                                                merged30.emoji = "\u{1F310}";
                                                                merged30.name = "READY";
                                                                merged[29] = merged30;
                                                                const self30 = this;
                                                                if (typeof TTITimer === "function") {
                                                                  const merged31 = Object.assign({ start_: 0, startNumImports: 0, startImportTime: 0, end_: 0, endNumImports: 0, endImportTime: 0 });
                                                                  merged31.emoji = "\u{1F310}";
                                                                  merged31.name = "Hydrate READY";
                                                                  merged[30] = merged31;
                                                                  const self31 = this;
                                                                  if (typeof TTITimer === "function") {
                                                                    const merged32 = Object.assign({ start_: 0, startNumImports: 0, startImportTime: 0, end_: 0, endNumImports: 0, endImportTime: 0 });
                                                                    merged32.emoji = "\u{1F310}";
                                                                    merged32.name = "Dispatch READY";
                                                                    merged[31] = merged32;
                                                                    const self32 = this;
                                                                    if (typeof TTITimer === "function") {
                                                                      const merged33 = Object.assign({ start_: 0, startNumImports: 0, startImportTime: 0, end_: 0, endNumImports: 0, endImportTime: 0 });
                                                                      merged33.emoji = "\u{1F310}";
                                                                      merged33.name = "Parse READY Supplemental";
                                                                      merged[32] = merged33;
                                                                      const self33 = this;
                                                                      if (typeof TTITimer === "function") {
                                                                        const merged34 = Object.assign({ start_: 0, startNumImports: 0, startImportTime: 0, end_: 0, endNumImports: 0, endImportTime: 0 });
                                                                        merged34.emoji = "\u{1F310}";
                                                                        merged34.name = "READY Supplemental";
                                                                        merged[33] = merged34;
                                                                        const self34 = this;
                                                                        if (typeof TTITimer === "function") {
                                                                          const merged35 = Object.assign({ start_: 0, startNumImports: 0, startImportTime: 0, end_: 0, endNumImports: 0, endImportTime: 0 });
                                                                          merged35.emoji = "\u{1F310}";
                                                                          merged35.name = "Hydrate READY Supplemental";
                                                                          merged[34] = merged35;
                                                                          const self35 = this;
                                                                          if (typeof TTITimer === "function") {
                                                                            const merged36 = Object.assign({ start_: 0, startNumImports: 0, startImportTime: 0, end_: 0, endNumImports: 0, endImportTime: 0 });
                                                                            merged36.emoji = "\u{1F310}";
                                                                            merged36.name = "Dispatch READY Supplemental";
                                                                            merged[35] = merged36;
                                                                            const self36 = this;
                                                                            if (typeof TTITimer === "function") {
                                                                              const merged37 = Object.assign({ start_: 0, startNumImports: 0, startImportTime: 0, end_: 0, endNumImports: 0, endImportTime: 0 });
                                                                              merged37.emoji = "\u{1F310}";
                                                                              merged37.name = "Fetch messages";
                                                                              merged[36] = merged37;
                                                                              const self37 = this;
                                                                              if (typeof TTITimer === "function") {
                                                                                const merged38 = Object.assign({ start_: 0, startNumImports: 0, startImportTime: 0, end_: 0, endNumImports: 0, endImportTime: 0 });
                                                                                merged38.emoji = "\u{1F310}";
                                                                                merged38.name = "Dispatch messages";
                                                                                merged[37] = merged38;
                                                                                const self38 = this;
                                                                                if (typeof TTIImportEvent === "function") {
                                                                                  const obj = { polyfillsEnd: Object.assign({ time_: 0 }), sentryEnd: null, appStateChangeStart: null, appStateChangeEnd: null, loadMiniCacheStart: null, loadStorageStart: null, loadStorageEnd: null };
                                                                                  const self39 = this;
                                                                                  if (typeof TTIImportEvent === "function") {
                                                                                    obj.sentryEnd = Object.assign({ time_: 0 });
                                                                                    const self40 = this;
                                                                                    if (typeof TTIImportEvent === "function") {
                                                                                      obj.appStateChangeStart = Object.assign({ time_: 0 });
                                                                                      const self41 = this;
                                                                                      if (typeof TTIImportEvent === "function") {
                                                                                        obj.appStateChangeEnd = Object.assign({ time_: 0 });
                                                                                        const self42 = this;
                                                                                        if (typeof TTIImportEvent === "function") {
                                                                                          obj.loadMiniCacheStart = Object.assign({ time_: 0 });
                                                                                          const self43 = this;
                                                                                          if (typeof TTIImportEvent === "function") {
                                                                                            obj.loadStorageStart = Object.assign({ time_: 0 });
                                                                                            const self44 = this;
                                                                                            if (typeof TTIImportEvent === "function") {
                                                                                              obj.loadStorageEnd = Object.assign({ time_: 0 });
                                                                                              merged[38] = obj;
                                                                                              return merged;
                                                                                            } else {
                                                                                              throw new TypeError("Trying to call a non-function");
                                                                                            }
                                                                                          } else {
                                                                                            throw new TypeError("Trying to call a non-function");
                                                                                          }
                                                                                        } else {
                                                                                          throw new TypeError("Trying to call a non-function");
                                                                                        }
                                                                                      } else {
                                                                                        throw new TypeError("Trying to call a non-function");
                                                                                      }
                                                                                    } else {
                                                                                      throw new TypeError("Trying to call a non-function");
                                                                                    }
                                                                                  } else {
                                                                                    throw new TypeError("Trying to call a non-function");
                                                                                  }
                                                                                } else {
                                                                                  throw new TypeError("Trying to call a non-function");
                                                                                }
                                                                              } else {
                                                                                throw new TypeError("Trying to call a non-function");
                                                                              }
                                                                            } else {
                                                                              throw new TypeError("Trying to call a non-function");
                                                                            }
                                                                          } else {
                                                                            throw new TypeError("Trying to call a non-function");
                                                                          }
                                                                        } else {
                                                                          throw new TypeError("Trying to call a non-function");
                                                                        }
                                                                      } else {
                                                                        throw new TypeError("Trying to call a non-function");
                                                                      }
                                                                    } else {
                                                                      throw new TypeError("Trying to call a non-function");
                                                                    }
                                                                  } else {
                                                                    throw new TypeError("Trying to call a non-function");
                                                                  }
                                                                } else {
                                                                  throw new TypeError("Trying to call a non-function");
                                                                }
                                                              } else {
                                                                throw new TypeError("Trying to call a non-function");
                                                              }
                                                            } else {
                                                              throw new TypeError("Trying to call a non-function");
                                                            }
                                                          } else {
                                                            throw new TypeError("Trying to call a non-function");
                                                          }
                                                        } else {
                                                          throw new TypeError("Trying to call a non-function");
                                                        }
                                                      } else {
                                                        throw new TypeError("Trying to call a non-function");
                                                      }
                                                    } else {
                                                      throw new TypeError("Trying to call a non-function");
                                                    }
                                                  } else {
                                                    throw new TypeError("Trying to call a non-function");
                                                  }
                                                } else {
                                                  throw new TypeError("Trying to call a non-function");
                                                }
                                              } else {
                                                throw new TypeError("Trying to call a non-function");
                                              }
                                            } else {
                                              throw new TypeError("Trying to call a non-function");
                                            }
                                          } else {
                                            throw new TypeError("Trying to call a non-function");
                                          }
                                        } else {
                                          throw new TypeError("Trying to call a non-function");
                                        }
                                      } else {
                                        throw new TypeError("Trying to call a non-function");
                                      }
                                    } else {
                                      throw new TypeError("Trying to call a non-function");
                                    }
                                  } else {
                                    throw new TypeError("Trying to call a non-function");
                                  }
                                } else {
                                  throw new TypeError("Trying to call a non-function");
                                }
                              } else {
                                throw new TypeError("Trying to call a non-function");
                              }
                            } else {
                              throw new TypeError("Trying to call a non-function");
                            }
                          } else {
                            throw new TypeError("Trying to call a non-function");
                          }
                        } else {
                          throw new TypeError("Trying to call a non-function");
                        }
                      } else {
                        throw new TypeError("Trying to call a non-function");
                      }
                    } else {
                      throw new TypeError("Trying to call a non-function");
                    }
                  } else {
                    throw new TypeError("Trying to call a non-function");
                  }
                } else {
                  throw new TypeError("Trying to call a non-function");
                }
              } else {
                throw new TypeError("Trying to call a non-function");
              }
            } else {
              throw new TypeError("Trying to call a non-function");
            }
          } else {
            throw new TypeError("Trying to call a non-function");
          }
        } else {
          throw new TypeError("Trying to call a non-function");
        }
      } else {
        throw new TypeError("Trying to call a non-function");
      }
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
class TTITracker extends TTITrackers {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    applyArgumentsResult.readyProperties = {};
    applyArgumentsResult.didBackgroundApp = false;
    applyArgumentsResult.wasEverActive = false;
    applyArgumentsResult.wasAuthenticated = false;
    applyArgumentsResult.interstitial = null;
    applyArgumentsResult.cachedChannelCounts = new Map();
    applyArgumentsResult.cachedChannelId = null;
    applyArgumentsResult.cachedMessageIds = null;
    applyArgumentsResult.messageCacheMissingReason = "never-loaded";
    applyArgumentsResult.messageCacheAgeSeconds = null;
    applyArgumentsResult.messageCacheCount = null;
    applyArgumentsResult.messageCacheHavingCount = null;
    applyArgumentsResult.messageCacheMissingCount = null;
    applyArgumentsResult.messageRenderFullCount = null;
    applyArgumentsResult.messageRenderCachedCount = null;
    applyArgumentsResult.messageRenderHasMoreAfter = null;
    applyArgumentsResult.firstAppActiveTime = null;
    applyArgumentsResult.initialPage = null;
    applyArgumentsResult.initialGuildId = null;
    applyArgumentsResult.earlyCacheInfo = null;
    applyArgumentsResult.lazyCacheInfo = null;
    applyArgumentsResult.extraProperties = {};
    new Map();
    return applyArgumentsResult;
  }
  setTTICallback(arg0) {
    let closure_0 = arg0;
    loggerCallback = function loggerCallback() {
      if (true === closure_0()) {
        loggerCallback = function loggerCallback() {
          return false;
        };
      }
    };
  }
  getInitialPage() {
    return this.initialPage;
  }
  setInitialPage(page) {
    this.initialPage = page;
  }
  setInitialGuildId(initialGuildId) {
    this.initialGuildId = initialGuildId;
  }
  setEarlyCacheInfo(earlyCacheInfo) {
    this.earlyCacheInfo = earlyCacheInfo;
  }
  setLazyCacheInfo(lazyCacheInfo) {
    this.lazyCacheInfo = lazyCacheInfo;
  }
  setInterstitial(EmptyState) {
    this.interstitial = EmptyState;
    loggerCallback();
  }
  addLocalMessages(arg0, length) {
    const self = this;
    const cachedChannelCounts = this.cachedChannelCounts;
    const result = cachedChannelCounts.set(arg0, length);
    if (this.cachedChannelCounts.size > 100) {
      const cachedChannelCounts2 = self.cachedChannelCounts;
      const iter = cachedChannelCounts2.keys();
      const iter2 = iter.next();
      while (!iter2.done) {
        let cachedChannelCounts3 = self.cachedChannelCounts;
        let deleteResult = cachedChannelCounts3.delete(iter2.value);
        if (self.cachedChannelCounts.size <= 100) {
          break;
        }
      }
    }
  }
  attachReadyPayloadProperties(readyProperties) {
    this.readyProperties = readyProperties;
  }
  appStateChanged(state) {
    const self = this;
    if ("active" === state) {
      if (null == self.firstAppActiveTime) {
        const _Date = Date;
        self.firstAppActiveTime = Date.now();
      }
      self.wasEverActive = true;
    }
    if (null == self.readyProperties.num_guilds) {
      self.didBackgroundApp = self.didBackgroundApp || "active" !== state;
    }
  }
  recordRender(length, GatewayConnectionStore) {
    const self = this;
    const renderMessages = this.renderMessages;
    renderMessages.record();
    const tmp2 = GatewayConnectionStore || length > 0;
    if (tmp2) {
      const renderMessagesWithCache = self.renderMessagesWithCache;
      renderMessagesWithCache.record();
    }
    if (GatewayConnectionStore) {
      const renderLatestMessages = self.renderLatestMessages;
      renderLatestMessages.record();
    }
  }
  recordMessageRender(channelId, mapped, hasFetched, hasMoreAfter) {
    const self = this;
    const _default = SnowflakeUtils.default;
    const renderLatestMessages = this.renderLatestMessages;
    if (!renderLatestMessages.hasData()) {
      const renderMessages = self.renderMessages;
      renderMessages.record();
      if (mapped.length > 0) {
        const renderMessagesWithCache = self.renderMessagesWithCache;
        renderMessagesWithCache.record();
      }
      const tmp5 = hasFetched;
      if (tmp5) {
        const renderLatestMessages2 = self.renderLatestMessages;
        renderLatestMessages2.record();
        if (null == self.cachedChannelId) {
          self.messageCacheMissingReason = "no-cache";
        } else if (self.cachedChannelId !== channelId) {
          self.messageCacheMissingReason = "channel-changed";
        } else {
          if (null != self.cachedMessageIds) {
            if (0 !== self.cachedMessageIds.length) {
              if (0 === mapped.length) {
                self.messageCacheMissingReason = "channel-empty";
              } else if (channelId === self.cachedChannelId) {
                let cachedMessageIds = self.cachedMessageIds;
                const sorted = cachedMessageIds.sort(_default.compare);
                const first = sorted.reverse()[0];
                const sorted1 = mapped.sort(_default.compare);
                const _Math = Math;
                const extractTimestampResult = _default.extractTimestamp(sorted1.reverse()[0]);
                self.messageCacheAgeSeconds = floor((extractTimestampResult - _default.extractTimestamp(first)) / 1000);
                const length = mapped.filter((item) => {
                  const cachedMessageIds = self.cachedMessageIds;
                  let hasItem;
                  if (cachedMessageIds != null) {
                    hasItem = cachedMessageIds.includes(item);
                  }
                  return hasItem;
                }).length;
                const cachedChannelCounts = self.cachedChannelCounts;
                let value = cachedChannelCounts.get(channelId);
                if (value == null) {
                  value = null;
                }
                self.messageCacheCount = value;
                self.messageCacheHavingCount = length;
                self.messageCacheMissingCount = mapped.length - length;
                self.messageRenderFullCount = mapped.length;
                self.messageRenderCachedCount = self.cachedMessageIds.length;
                self.messageRenderHasMoreAfter = hasMoreAfter;
              }
            }
          }
          self.messageCacheMissingReason = "no-cache";
        }
      } else {
        const tmp7 = null != self.cachedChannelId && channelId !== self.cachedChannelId;
        if (!tmp7) {
          self.cachedChannelId = channelId;
          self.cachedMessageIds = mapped;
          if (mapped.length > 0) {
            self.messageCacheMissingReason = null;
          }
        }
      }
    }
  }
  getStartTime(arg0) {
    let start;
    const self = this;
    if (this.extraProperties.headless_task_ran) {
      if (null != self.firstAppActiveTime) {
        start = self.firstAppActiveTime;
      }
      return start;
    }
    start = arg0;
    if (null == arg0) {
      start = self.loadIndex.start;
    }
  }
  processNativeLogs(nativeLogs, arg1) {
    const self = this;
    const startTime = this.getStartTime(arg1);
    const iter = nativeLogs[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp3 = nextResult;
      switch (nextResult.label) {
        case "Finish MainApplication.initialize()":
        {
          self.extraProperties.time_main_application_initialize_end = serialize(startTime, tmp3.timestamp);
          continue;
          break;
        }
        case "GET_REACT_INSTANCE_MANAGER_START":
        {
          self.extraProperties.time_get_react_instance_manager_start = serialize(startTime, tmp3.timestamp);
          break;
        }
        case "GET_REACT_INSTANCE_MANAGER_END":
        {
          self.extraProperties.time_get_react_instance_manager_end = serialize(startTime, tmp3.timestamp);
          break;
        }
        case "PROCESS_PACKAGES_START":
        {
          self.extraProperties.time_process_packages_start = serialize(startTime, tmp3.timestamp);
          break;
        }
        case "PROCESS_PACKAGES_END":
        {
          self.extraProperties.time_process_packages_end = serialize(startTime, tmp3.timestamp);
          break;
        }
        case "CREATE_CATALYST_INSTANCE_START":
        {
          self.extraProperties.time_create_catalyst_instance_start = serialize(startTime, tmp3.timestamp);
          break;
        }
        case "CREATE_CATALYST_INSTANCE_END":
        {
          self.extraProperties.time_create_catalyst_instance_end = serialize(startTime, tmp3.timestamp);
          break;
        }
        case "CREATE_UI_MANAGER_MODULE_START":
        {
          self.extraProperties.time_create_ui_manager_module_start = serialize(startTime, tmp3.timestamp);
          break;
        }
        case "CREATE_UI_MANAGER_MODULE_END":
        {
          self.extraProperties.time_create_ui_manager_module_end = serialize(startTime, tmp3.timestamp);
          break;
        }
        case "REACT_BRIDGE_LOADING_START":
        {
          self.extraProperties.time_react_bridge_loading_start = serialize(startTime, tmp3.timestamp);
          break;
        }
        case "REACT_BRIDGE_LOADING_END":
        {
          self.extraProperties.time_react_bridge_loading_end = serialize(startTime, tmp3.timestamp);
          break;
        }
        case "CacheStorage Init Start":
        {
          self.extraProperties.time_init_native_storage_start = serialize(startTime, tmp3.timestamp);
          break;
        }
        case "CacheStorage Init End":
        {
          self.extraProperties.time_init_native_storage_end = serialize(startTime, tmp3.timestamp);
          break;
        }
        case "RUN_JS_BUNDLE_START":
        {
          self.extraProperties.time_before_js_bundle_start = serialize(startTime, tmp3.timestamp);
          break;
        }
        case "ChatModule.updateRows() Start":
        {
          if (null != self.extraProperties.time_first_native_message_render_start) {
            continue;
          } else {
            self.extraProperties.time_first_native_message_render_start = serialize(startTime, tmp3.timestamp);
          }
          break;
        }
        case "ChatModule.updateRows() Finish":
        {
          if (null != self.extraProperties.time_first_native_message_render_end) {
            continue;
          } else {
            self.extraProperties.time_first_native_message_render_end = serialize(startTime, tmp3.timestamp);
          }
          break;
        }
      }
    }
  }
  serializeAppStartupMetrics() {
    return { ready_packing_algorithm: this.readyProperties.packing_algorithm, ready_unpack_duration_ms: this.readyProperties.unpack_duration_ms };
  }
  serializeWebPerfStartupMetrics(arg0) {
    let firstRenderAfterReadyPayload;
    const obj = { time_first_render_after_ready_end: firstRenderAfterReadyPayload.serialize(arg0) };
    const merged = Object.assign(this.serializeAppStartupMetrics());
    ({ wasAuthenticated: obj.was_authenticated, firstRenderAfterReadyPayload } = this);
    return obj;
  }
  serializeTTITracker(appFirstVisibleTime) {
    let basicChannels;
    let basicChannelsStale;
    let beginFastConnect;
    let beginFastConnect2;
    let deserializeCache;
    let deserializeCache2;
    let dispatchLazyCache;
    let dispatchLazyCache2;
    let dispatchMessages;
    let dispatchMessages2;
    let dispatchReady;
    let dispatchReady2;
    let dispatchReadySupplemental;
    let dispatchReadySupplemental2;
    let displayLatestMessages;
    let displayMessagesWithCache;
    let fetchGuildCache;
    let fetchGuildCache2;
    let fetchLazyCache;
    let fetchLazyCache2;
    let fetchMessages;
    let fetchMessages2;
    let fetchStaleChannels;
    let fetchStaleChannels2;
    let firstContentfulPaint;
    let firstRowGenerator;
    let firstRowGenerator2;
    let fullChannelGuilds;
    let fullChannels;
    let hydrateReady;
    let hydrateReady2;
    let hydrateReadySupplemental;
    let hydrateReadySupplemental2;
    let init;
    let init2;
    let initialGuild;
    let initialGuild2;
    let loadCachedMessages;
    let loadCachedMessages2;
    let loadFastConnectNativeModule;
    let loadFastConnectNativeModule2;
    let loadImports;
    let loadImports2;
    let loadIndex;
    let loadIndex2;
    let loadLazyCache;
    let loadLazyCache2;
    let loadMiniCache;
    let loadMiniCache2;
    let loadStorage;
    let loadStorage2;
    let max;
    let num;
    let num2;
    let parseLazyCache;
    let parseLazyCache2;
    let parseReady;
    let parseReady2;
    let parseReadySupplemental;
    let parseReadySupplemental2;
    let parseStorage;
    let parseStorage2;
    let privateChannels;
    let ready;
    let ready2;
    let readySupplemental;
    let readySupplemental2;
    let renderApp;
    let renderAppEffect;
    let renderLatestMessages;
    let renderMessages;
    let renderMessagesWithCache;
    const self = this;
    const startTime = this.getStartTime(appFirstVisibleTime);
    const tmp2 = _mod12;
    const tmp2Result = tmp2(AppStartPerformanceDefault.logGroups[0].logs);
    const found = tmp2Result.filter((log) => {
      log = log.log;
      return log.startsWith("Require ");
    });
    const mapped = found.map((delta) => {
      let num = delta.delta;
      if (num == null) {
        num = 0;
      }
      return num;
    });
    const sumResult = mapped.sum();
    const result = this.serializeAppStartupMetrics();
    const obj = { time_load_index_start: loadIndex.serializeStart(startTime), time_load_index_end: loadIndex2.serializeEnd(startTime), time_begin_fast_connect_start: beginFastConnect.serializeStart(startTime), time_begin_fast_connect_end: beginFastConnect2.serializeEnd(startTime), time_load_imports_start: loadImports.serializeStart(startTime), time_load_imports_end: loadImports2.serializeEnd(startTime), time_init_start: init.serializeStart(startTime), time_init_end: init2.serializeEnd(startTime), time_load_storage_start: loadStorage.serializeStart(startTime), time_load_storage_end: loadStorage2.serializeEnd(startTime), time_parse_storage_start: parseStorage.serializeStart(startTime), time_parse_storage_end: parseStorage2.serializeEnd(startTime), time_load_mini_cache_start: loadMiniCache.serializeStart(startTime), time_load_mini_cache_end: loadMiniCache2.serializeEnd(startTime), time_fetch_initial_guild_start: fetchGuildCache.serializeStart(startTime), time_fetch_initial_guild_end: fetchGuildCache2.serializeEnd(startTime), time_load_cached_messages_start: loadCachedMessages.serializeStart(startTime), time_load_cached_messages_end: loadCachedMessages2.serializeEnd(startTime), time_render_app_start: renderApp.serialize(startTime), time_render_app_effect_start: renderAppEffect.serialize(startTime), time_first_contentful_paint: firstContentfulPaint.serialize(startTime), time_render_messages_end: renderMessages.serialize(startTime), time_render_messages_with_cache_end: renderMessagesWithCache.serialize(startTime), time_render_latest_messages_end: renderLatestMessages.serialize(startTime), time_display_messages_with_cache_end: displayMessagesWithCache.serialize(startTime), time_display_latest_messages_end: displayLatestMessages.serialize(startTime), time_first_row_generator_start: firstRowGenerator.serializeStart(startTime), time_first_row_generator_end: firstRowGenerator2.serializeEnd(startTime), time_initial_guild_start: initialGuild.serializeStart(startTime), time_initial_guild_end: initialGuild2.serializeEnd(startTime), time_load_lazy_cache_start: loadLazyCache.serializeStart(startTime), time_load_lazy_cache_end: loadLazyCache2.serializeEnd(startTime), time_fetch_lazy_cache_start: fetchLazyCache.serializeStart(startTime), time_fetch_lazy_cache_end: fetchLazyCache2.serializeEnd(startTime), time_parse_lazy_cache_start: parseLazyCache.serializeStart(startTime), time_parse_lazy_cache_end: parseLazyCache2.serializeEnd(startTime), time_fetch_stale_channels_start: fetchStaleChannels.serializeStart(startTime), time_fetch_stale_channels_end: fetchStaleChannels2.serializeEnd(startTime), time_deserialize_cache_start: deserializeCache.serializeStart(startTime), time_deserialize_cache_end: deserializeCache2.serializeEnd(startTime), time_dispatch_lazy_cache_start: dispatchLazyCache.serializeStart(startTime), time_dispatch_lazy_cache_end: dispatchLazyCache2.serializeEnd(startTime), time_parse_ready_start: parseReady.serializeStart(startTime), time_parse_ready_end: parseReady2.serializeEnd(startTime), time_ready_start: ready.serializeStart(startTime), time_ready_end: ready2.serializeEnd(startTime), time_hydrate_ready_start: hydrateReady.serializeStart(startTime), time_hydrate_ready_end: hydrateReady2.serializeEnd(startTime), time_dispatch_ready_start: dispatchReady.serializeStart(startTime), time_dispatch_ready_end: dispatchReady2.serializeEnd(startTime), time_parse_ready_supplemental_start: parseReadySupplemental.serializeStart(startTime), time_parse_ready_supplemental_end: parseReadySupplemental2.serializeEnd(startTime), time_ready_supplemental_start: readySupplemental.serializeStart(startTime), time_ready_supplemental_end: readySupplemental2.serializeEnd(startTime), time_hydrate_ready_supplemental_start: hydrateReadySupplemental.serializeStart(startTime), time_hydrate_ready_supplemental_end: hydrateReadySupplemental2.serializeEnd(startTime), time_dispatch_ready_supplemental_start: dispatchReadySupplemental.serializeStart(startTime), time_dispatch_ready_supplemental_end: dispatchReadySupplemental2.serializeEnd(startTime), time_fetch_messages_start: fetchMessages.serializeStart(startTime), time_fetch_messages_end: fetchMessages2.serializeEnd(startTime), time_dispatch_messages_start: dispatchMessages.serializeStart(startTime), time_dispatch_messages_end: dispatchMessages2.serializeEnd(startTime), time_load_fast_connect_native_module_start: loadFastConnectNativeModule.serializeStart(startTime), time_load_fast_connect_native_module_end: loadFastConnectNativeModule2.serializeEnd(startTime), identify_total_server_duration_ms: this.readyProperties.identify_total_server_duration_ms, identify_api_duration_ms: this.readyProperties.identify_api_duration_ms, identify_guilds_duration_ms: this.readyProperties.identify_guilds_duration_ms, ready_compressed_byte_size: this.readyProperties.compressed_byte_size, ready_uncompressed_byte_size: this.readyProperties.uncompressed_byte_size, identify_compressed_byte_size: this.readyProperties.identify_compressed_byte_size, identify_uncompressed_byte_size: this.readyProperties.identify_uncompressed_byte_size, ready_compression_algorithm: this.readyProperties.compression_algorithm, is_reconnect: this.readyProperties.is_reconnect, is_fast_connect: this.readyProperties.is_fast_connect, did_force_clear_guild_hashes: this.readyProperties.did_force_clear_guild_hashes, num_guilds: this.readyProperties.num_guilds, num_changed_guild_channels: this.readyProperties.num_guild_channels, ready_presences_size: this.readyProperties.presences_size, ready_users_size: this.readyProperties.users_size, ready_read_states_size: this.readyProperties.read_states_size, ready_private_channels_size: this.readyProperties.private_channels_size, ready_user_guild_settings_size: this.readyProperties.user_guild_settings_size, ready_relationships_size: this.readyProperties.relationships_size, ready_experiments_size: this.readyProperties.experiments_size, ready_user_settings_size: this.readyProperties.user_settings_size, ready_remaining_data_size: this.readyProperties.remaining_data_size, ready_guild_channels_size: this.readyProperties.guild_channels_size, ready_guild_members_size: this.readyProperties.guild_members_size, ready_guild_presences_size: this.readyProperties.guild_presences_size, ready_guild_roles_size: this.readyProperties.guild_roles_size, ready_guild_emojis_size: this.readyProperties.guild_emojis_size, ready_guild_remaining_data_size: this.readyProperties.guild_remaining_data_size, ready_guild_threads_size: this.readyProperties.guild_threads_size, ready_guild_stickers_size: this.readyProperties.guild_stickers_size, ready_guild_events_size: this.readyProperties.guild_events_size, ready_guild_features_size: this.readyProperties.guild_features_size, ready_size_metrics_duration_ms: this.readyProperties.size_metrics_duration_ms, had_cache_at_startup: this.readyProperties.had_cache_at_startup, used_cache_at_startup: this.readyProperties.used_cache_at_startup, duration_major_js_imports: this.loadImports.end - this.loadIndex.start + sumResult, cache_num_guilds: max(num, num2), cache_num_private_channels: privateChannels, cache_num_basic_channels: basicChannels, cache_num_basic_channels_stale: basicChannelsStale, cache_num_full_channels: fullChannels, cache_num_full_channel_guilds: fullChannelGuilds, num_imports_at_load_index_end: self.loadIndex.endNumImports, num_imports_at_init_end: self.init.endNumImports, num_imports_at_load_mini_cache_end: self.loadMiniCache.endNumImports, num_imports_at_render_app_start: self.renderApp.numImports, num_imports_at_render_app_effect_start: self.renderAppEffect.numImports, num_imports_at_render_messages_end: self.renderMessages.numImports, num_imports_at_render_messages_with_cache_end: self.renderMessagesWithCache.numImports, num_imports_at_render_latest_messages_end: self.renderLatestMessages.numImports, num_imports_at_load_lazy_cache_start: self.loadLazyCache.startNumImports, num_imports_at_load_lazy_cache_end: self.loadLazyCache.endNumImports, num_imports_at_ready_start: self.ready.startNumImports, num_imports_at_ready_end: self.ready.endNumImports, num_imports_at_ready_supplemental_start: self.readySupplemental.startNumImports, num_imports_at_ready_supplemental_end: self.readySupplemental.endNumImports, duration_imports_at_load_index_start: Math.ceil(self.loadIndex.startImportTime), duration_imports_at_load_index_end: Math.ceil(self.loadIndex.endImportTime), duration_imports_at_init_end: Math.ceil(self.init.endImportTime), duration_imports_at_load_mini_cache_end: Math.ceil(self.loadMiniCache.endImportTime), duration_imports_at_render_app_start: Math.ceil(self.renderApp.importTime), duration_imports_at_render_app_effect_start: Math.ceil(self.renderAppEffect.importTime), duration_imports_at_render_messages_end: Math.ceil(self.renderMessages.importTime), duration_imports_at_render_messages_with_cache_end: Math.ceil(self.renderMessagesWithCache.importTime), duration_imports_at_render_latest_messages_end: Math.ceil(self.renderLatestMessages.importTime), duration_imports_at_load_lazy_cache_start: Math.ceil(self.loadLazyCache.startImportTime), duration_imports_at_load_lazy_cache_end: Math.ceil(self.loadLazyCache.endImportTime), duration_imports_at_ready_start: Math.ceil(self.ready.startImportTime), duration_imports_at_ready_end: Math.ceil(self.ready.endImportTime), duration_imports_at_ready_supplemental_start: Math.ceil(self.readySupplemental.startImportTime), duration_imports_at_ready_supplemental_end: Math.ceil(self.readySupplemental.endImportTime), duration_imports_at_polyfills_end: Math.ceil(self.imports.polyfillsEnd.time), duration_imports_at_sentry_end: Math.ceil(self.imports.sentryEnd.time), duration_imports_at_fast_connect_start: Math.ceil(self.beginFastConnect.startImportTime), duration_imports_at_fast_connect_end: Math.ceil(self.beginFastConnect.endImportTime), duration_imports_at_app_state_change_start: Math.ceil(self.imports.appStateChangeStart.time), duration_imports_at_app_state_change_end: Math.ceil(self.imports.appStateChangeEnd.time), duration_imports_at_load_mini_cache_start: Math.ceil(self.imports.loadMiniCacheStart.time), duration_imports_at_load_storage_start: Math.ceil(self.imports.loadStorageStart.time), duration_imports_at_load_storage_end: Math.ceil(self.imports.loadStorageEnd.time) };
    const merged = Object.assign(this.extraProperties);
    const merged1 = Object.assign(result);
    ({ initialPage: obj2.initial_page, initialGuildId: obj2.guild_id, loadIndex } = this);
    loadIndex2 = this.loadIndex;
    beginFastConnect = this.beginFastConnect;
    beginFastConnect2 = this.beginFastConnect;
    loadImports = this.loadImports;
    loadImports2 = this.loadImports;
    init = this.init;
    init2 = this.init;
    loadStorage = this.loadStorage;
    loadStorage2 = this.loadStorage;
    parseStorage = this.parseStorage;
    parseStorage2 = this.parseStorage;
    loadMiniCache = this.loadMiniCache;
    loadMiniCache2 = this.loadMiniCache;
    fetchGuildCache = this.fetchGuildCache;
    fetchGuildCache2 = this.fetchGuildCache;
    loadCachedMessages = this.loadCachedMessages;
    loadCachedMessages2 = this.loadCachedMessages;
    renderApp = this.renderApp;
    renderAppEffect = this.renderAppEffect;
    firstContentfulPaint = this.firstContentfulPaint;
    renderMessages = this.renderMessages;
    renderMessagesWithCache = this.renderMessagesWithCache;
    renderLatestMessages = this.renderLatestMessages;
    displayMessagesWithCache = this.displayMessagesWithCache;
    displayLatestMessages = this.displayLatestMessages;
    firstRowGenerator = this.firstRowGenerator;
    firstRowGenerator2 = this.firstRowGenerator;
    initialGuild = this.initialGuild;
    initialGuild2 = this.initialGuild;
    loadLazyCache = this.loadLazyCache;
    loadLazyCache2 = this.loadLazyCache;
    fetchLazyCache = this.fetchLazyCache;
    fetchLazyCache2 = this.fetchLazyCache;
    parseLazyCache = this.parseLazyCache;
    parseLazyCache2 = this.parseLazyCache;
    fetchStaleChannels = this.fetchStaleChannels;
    fetchStaleChannels2 = this.fetchStaleChannels;
    deserializeCache = this.deserializeCache;
    deserializeCache2 = this.deserializeCache;
    dispatchLazyCache = this.dispatchLazyCache;
    dispatchLazyCache2 = this.dispatchLazyCache;
    parseReady = this.parseReady;
    parseReady2 = this.parseReady;
    ready = this.ready;
    ready2 = this.ready;
    hydrateReady = this.hydrateReady;
    hydrateReady2 = this.hydrateReady;
    dispatchReady = this.dispatchReady;
    dispatchReady2 = this.dispatchReady;
    parseReadySupplemental = this.parseReadySupplemental;
    parseReadySupplemental2 = this.parseReadySupplemental;
    readySupplemental = this.readySupplemental;
    readySupplemental2 = this.readySupplemental;
    hydrateReadySupplemental = this.hydrateReadySupplemental;
    hydrateReadySupplemental2 = this.hydrateReadySupplemental;
    dispatchReadySupplemental = this.dispatchReadySupplemental;
    dispatchReadySupplemental2 = this.dispatchReadySupplemental;
    fetchMessages = this.fetchMessages;
    fetchMessages2 = this.fetchMessages;
    dispatchMessages = this.dispatchMessages;
    dispatchMessages2 = this.dispatchMessages;
    loadFastConnectNativeModule = this.loadFastConnectNativeModule;
    loadFastConnectNativeModule2 = this.loadFastConnectNativeModule;
    ({ wasAuthenticated: obj2.was_authenticated, didBackgroundApp: obj2.did_background_app, interstitial: obj2.interstitial, messageCacheMissingReason: obj2.message_cache_missing_reason, messageCacheAgeSeconds: obj2.message_cache_age_seconds, messageCacheCount: obj2.message_cache_count, messageCacheHavingCount: obj2.message_cache_having_count, messageCacheMissingCount: obj2.message_cache_missing_count, messageRenderFullCount: obj2.message_render_full_count, messageRenderCachedCount: obj2.message_render_cached_count, messageRenderHasMoreAfter: obj2.message_render_has_more_after } = this);
    const earlyCacheInfo = this.earlyCacheInfo;
    num = undefined;
    const _Math = Math;
    max = Math.max;
    if (earlyCacheInfo != null) {
      num = earlyCacheInfo.guilds;
    }
    if (num == null) {
      num = 0;
    }
    const lazyCacheInfo = self.lazyCacheInfo;
    num2 = undefined;
    if (lazyCacheInfo != null) {
      num2 = lazyCacheInfo.guilds;
    }
    if (num2 == null) {
      num2 = 0;
    }
    const lazyCacheInfo2 = self.lazyCacheInfo;
    privateChannels = undefined;
    if (lazyCacheInfo2 != null) {
      privateChannels = lazyCacheInfo2.privateChannels;
    }
    const lazyCacheInfo3 = self.lazyCacheInfo;
    basicChannels = undefined;
    if (lazyCacheInfo3 != null) {
      basicChannels = lazyCacheInfo3.basicChannels;
    }
    const lazyCacheInfo4 = self.lazyCacheInfo;
    basicChannelsStale = undefined;
    if (lazyCacheInfo4 != null) {
      basicChannelsStale = lazyCacheInfo4.basicChannelsStale;
    }
    const lazyCacheInfo5 = self.lazyCacheInfo;
    fullChannels = undefined;
    if (lazyCacheInfo5 != null) {
      fullChannels = lazyCacheInfo5.fullChannels;
    }
    const lazyCacheInfo6 = self.lazyCacheInfo;
    fullChannelGuilds = undefined;
    if (lazyCacheInfo6 != null) {
      fullChannelGuilds = lazyCacheInfo6.fullChannelGuilds;
    }
    return obj;
  }
}
const prototype2 = TTITracker.prototype;
const tTITracker = new TTITracker();
let result = size.fileFinishedImporting("modules/tti_analytics/TTITracker.tsx");

export default tTITracker;
// === Module 1: logAppStart ===

// Module 1 (logAppStart)
import Logger from "Logger" /* 3 */;
import TTITracker from "TTITracker" /* 9 */;
import size_mod from "module_2" /* 2 */;

let size = size_mod;
size.clear();
const _default = new Logger.default("app");
_default.log("Initializing app");
const loadIndex = TTITracker.default.loadIndex;
loadIndex.recordStart();
const loadImports = TTITracker.default.loadImports;
loadImports.recordStart();
size = size_mod;
const result = size.fileFinishedImporting("modules/debug/logAppStart.tsx");

export default null;
// === Module 0: Discord ===

// Module 0 (Discord)
import TTITracker from "TTITracker" /* 9 */;
import react_native from "react-native" /* 17 */;
import isTTITest from "isTTITest" /* 15643 */;
import installSystrace from "installSystrace" /* 15644 */;
import logAppStart from "logAppStart" /* 1 */;
import fast_connect from "fast_connect" /* 15 */;
import polyfills from "polyfills" /* 15449 */;
import checkEnv from "checkEnv" /* 16 */;
import SentryUtils from "SentryUtils" /* 1241 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f77111 = () => {
  let closure_0 = GenerateInvite(f20278[12]).default;
  return (arg0) => closure_0(GenerateInvite, f20278, arg0);
};
const polyfillsEnd = TTITracker.default.imports.polyfillsEnd;
polyfillsEnd.record();
const sentryEnd = TTITracker.default.imports.sentryEnd;
sentryEnd.record();
if (isTTITest.isTTITest) {
  installSystrace.installSystrace();
}
const AppRegistry = react_native.AppRegistry;
AppRegistry.registerComponent("Discord", () => require("App").default);
const runnable = AppRegistry.getRunnable("Discord");
AppRegistry.registerRunnable("Discord", () => {
  let args;
  _require = [...arguments];
  return require("executeRunnable").default("Main", () => {
    closure_2(...closure_0);
  });
});
AppRegistry.registerComponent("Share", () => require("AppShare").default);
const runnable2 = AppRegistry.getRunnable("Share");
AppRegistry.registerRunnable("Share", () => {
  let args;
  _require = [...arguments];
  return require("executeRunnable").default("Share", () => closure_3(...closure_0));
});
const BackgroundSync = "BackgroundSync";
const f20268 = () => BackgroundSync(f20268[13]);
AppRegistry.registerHeadlessTask("BackgroundSync", f77111);
if (isTTITest.isTTITest) {
  const TTITestAction = "TTITestAction";
  const f20269 = () => TTITestAction(f20269[14]);
  AppRegistry.registerHeadlessTask("TTITestAction", f77111);
}
const Disconnect = "Disconnect";
const f20270 = () => Disconnect(f20270[15]);
AppRegistry.registerHeadlessTask("Disconnect", f77111);
const MarkAsRead = "MarkAsRead";
const f20271 = () => MarkAsRead(f20271[16]);
AppRegistry.registerHeadlessTask("MarkAsRead", f77111);
const MuteAction = "MuteAction";
const f20272 = () => MuteAction(f20272[17]);
AppRegistry.registerHeadlessTask("MuteAction", f77111);
const ToggleDeafen = "ToggleDeafen";
const f20273 = () => ToggleDeafen(f20273[18]);
AppRegistry.registerHeadlessTask("ToggleDeafen", f77111);
const ToggleSelfMute = "ToggleSelfMute";
const f20274 = () => ToggleSelfMute(f20274[19]);
AppRegistry.registerHeadlessTask("ToggleSelfMute", f77111);
const DismissCallAction = "DismissCallAction";
const f20275 = () => DismissCallAction(f20275[20]);
AppRegistry.registerHeadlessTask("DismissCallAction", f77111);
const DirectReply = "DirectReply";
const f20276 = () => DirectReply(f20276[21]);
AppRegistry.registerHeadlessTask("DirectReply", f77111);
const SelectVoiceChannel = "SelectVoiceChannel";
const f20277 = () => SelectVoiceChannel(f20277[22]);
AppRegistry.registerHeadlessTask("SelectVoiceChannel", f77111);
const GenerateInvite = "GenerateInvite";
const f20278 = () => GenerateInvite(f20278[23]);
AppRegistry.registerHeadlessTask("GenerateInvite", f77111);
const result = size.fileFinishedImporting("index.native.tsx");
