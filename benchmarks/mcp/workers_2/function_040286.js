function handleEntitlementCreate(arg0) {
  const entitlement = arg0.entitlement;
  if (null == closure_1_12[entitlement.sku_id]) {
    return false;
  } else {
    const obj = {};
    const merged = Object.assign(closure_1_12);
    closure_1_12 = obj;
    delete obj[entitlement.sku_id];
  }
}
