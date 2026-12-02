function _handleReady(arg0, arg1, arg2, arg3, arg4, arg5, arg6) {
  const self = this;
  let items = arg6;
  const _chooseExperiments = this._chooseExperiments;
  if (arg6 == null) {
    items = [];
  }
  _chooseExperiments(items);
  if (0 === arg5.length) {
    const obj = { type: null, rid: "100", ssrc: null, rtxSsrc: null, quality: 100, active: false };
    obj.type = closure_1_31.VIDEO;
    obj.ssrc = arg4 + 1;
    obj.rtxSsrc = arg4 + 2;
    arg5.push(obj);
  }
  const obj1 = { socket: arg0, ssrc: arg4, streamParameters: arg5 };
  self._readyData = obj1;
  let _sfuEndpoint = null;
  if (null != arg1) {
    _sfuEndpoint = null;
    if (null != arg2) {
      _sfuEndpoint = null;
      if (null != arg3) {
        const obj4 = { address: null, port: null, modes: null };
        obj4.address = arg1;
        obj4.port = arg2;
        obj4.modes = arg3;
        _sfuEndpoint = obj4;
      }
    }
  }
  if (_sfuEndpoint == null) {
    _sfuEndpoint = self._sfuEndpoint;
  }
  if (null == _sfuEndpoint) {
    self.port = null;
    const logger = self.logger;
    const _HermesInternal = HermesInternal;
    logger.info("READY did not include an SFU endpoint; waiting for sfu_update. supportsSfuUpdate=" + arg0.supportsSfuUpdate());
    self.setState(closure_1_20.AWAITING_ENDPOINT);
  } else {
    const result = self._connectMediaEngineWithEndpoint(_sfuEndpoint, obj1);
  }
}
