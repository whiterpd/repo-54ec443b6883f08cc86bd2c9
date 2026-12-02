function computeVariantConfig(arg0) {
  let tmp = closure_1_6[arg0.variantId];
  if (tmp == null) {
    tmp = closure_1_7;
  }
  if (typeof tmp !== "function") {
    return tmp;
  } else if (null == arg0.config) {
    return closure_1_7;
  } else {
    try {
      return tmp(arg0.config);
    } catch (tmp2) {
      const _HermesInternal = HermesInternal;
      closure_2_4.error("Failed to parse dynamic config for experiment " + closure_1_4, tmp2);
      return null;
    }
  }
}
