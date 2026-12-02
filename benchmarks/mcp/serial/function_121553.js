function synchronizableUnpacker(arg0, arg1) {
  closure_0 = arg1;
  closure_1 = arg0;
  closure_2 = globalThis.__workletsModuleProxy;
  arg0.__synchronizableRef = true;
  arg0.getDirty = function getDirty() { /* body not rendered: F135258 */ };
  arg0.getBlocking = function getBlocking() { /* body not rendered: F135259 */ };
  closure_3 = function setBlockingValue() { /* body not rendered: F135260 */ };
  arg0.setBlocking = function setBlocking() { /* body not rendered: F135261 */ };
  arg0.lock = function lock() { /* body not rendered: F135262 */ };
  arg0.unlock = function unlock() { /* body not rendered: F135263 */ };
  if (arg1) {
    arg0.setDirty = function setDirty() { /* body not rendered: F135264 */ };
  }
  return arg0;
}
