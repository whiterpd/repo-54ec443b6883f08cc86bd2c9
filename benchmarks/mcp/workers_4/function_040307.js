function handleSocialLayerStorefrontEntriesLoadFailure(arg0) {
  const obj = {};
  const applicationId = arg0.applicationId;
  const merged = Object.assign(closure_1_6);
  obj[applicationId] = { state: "error", fetchedAt: Date.now() };
  closure_1_6 = obj;
  const obj1 = { state: "error", fetchedAt: Date.now() };
}
