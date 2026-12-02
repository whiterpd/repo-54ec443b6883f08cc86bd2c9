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
