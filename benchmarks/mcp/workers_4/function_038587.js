function isSettled(arg0) {
  const self = this;
  const _sentRequests = this._sentRequests;
  let hasItem = _sentRequests.has(arg0);
  if (hasItem) {
    const _unacknowledgedRequests = self._unacknowledgedRequests;
    hasItem = !_unacknowledgedRequests.has(arg0);
  }
  if (hasItem) {
    const _pendingRequests = self._pendingRequests;
    hasItem = !_pendingRequests.has(arg0);
  }
  return hasItem;
}
