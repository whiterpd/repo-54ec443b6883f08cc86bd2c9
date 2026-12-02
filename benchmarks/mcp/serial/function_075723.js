function BlockedUserInGdmActionSheet(arg0) {
  let substr1;
  const channelId = arg0.channelId;
  closure_0 = channelId;
  const blockedUserIds = arg0.blockedUserIds;
  closure_1 = blockedUserIds;
  const ignoredUserIds = arg0.ignoredUserIds;
  closure_2 = ignoredUserIds;
  closure_3 = undefined;
  const tmp2 = closure_13();
  closure_3 = tmp2;
  const items = [, , ];
  items[0] = channelId;
  items[1] = blockedUserIds;
  items[2] = ignoredUserIds;
  const effect = closure_3.useEffect(function() { /* body not rendered: F118351 */ }, items);
  const channel = closure_5.getChannel(channelId);
  const obj = { icon: closure_10(closure_0(closure_2[17]).CircleCheckIcon, {}), label: null };
  const tmp7 = closure_10;
  const tmp8 = closure_0;
  const tmp9 = closure_2;
  const tmp6 = ignoredUserIds.length > 0;
  const intl = closure_0(closure_2[11]).intl;
  obj.label = intl.string(closure_0(closure_2[11]).t.RIMw54);
  const items1 = [, ];
  items1[0] = obj;
  const obj1 = { icon: closure_10(closure_0(closure_2[18]).CircleInformationIcon, {}), label: null };
  const intl2 = closure_0(closure_2[11]).intl;
  obj1.label = intl2.string(closure_0(closure_2[11]).t.bejNWN);
  items1[1] = obj1;
  if (blockedUserIds.length > 0) {
    if (tmp6) {
      const items2 = [];
      HermesBuiltin.arraySpread(items2, ignoredUserIds, HermesBuiltin.arraySpread(items2, blockedUserIds, 0));
      const substr = items2.slice(0, 2);
      const obj21 = { userIds: null, guildId: null };
      obj21.userIds = substr;
      let guild_id;
      const unshift2 = items1.unshift;
      const tmp29 = closure_15;
      if (channel != null) {
        guild_id = channel.guild_id;
      }
      const obj22 = { icon: null, label: null };
      obj21.guildId = guild_id;
      obj22.icon = tmp7(tmp29, obj21);
      const obj23 = { calledOutUserIds: null, totalUsers: null, channelId: null, guildId: null };
      obj23.calledOutUserIds = substr;
      obj23.totalUsers = items2.length;
      obj23.channelId = channelId;
      let guild_id1;
      const tmp32 = closure_14;
      if (channel != null) {
        guild_id1 = channel.guild_id;
      }
      obj23.guildId = guild_id1;
      obj22.label = tmp32(obj23);
      unshift2(obj22);
    }
    const obj24 = { startExpanded: true, children: null };
    const obj25 = { style: null, children: null };
    obj25.style = tmp2.container;
    const ActionSheet = tmp8(tmp9[20]).ActionSheet;
    const obj26 = { source: null, style: null };
    const tmp38 = closure_1(tmp9[21]);
    obj26.source = closure_1(tmp9[22]);
    obj26.style = tmp2.headerImage;
    const items3 = [, , , ];
    items3[0] = tmp7(tmp38, obj26);
    const obj27 = { children: null };
    const obj28 = { variant: "heading-xl/semibold", color: "mobile-text-heading-primary", style: null, children: null };
    obj28.style = tmp2.title;
    const Text = tmp8(tmp9[9]).Text;
    const intl3 = tmp8(tmp9[11]).intl;
    obj28.children = intl3.string(tmp8(tmp9[11]).t["mwJJ+f"]);
    const items4 = [, ];
    items4[0] = tmp7(Text, obj28);
    const obj29 = { variant: "body-md/medium", color: "text-default", style: null, children: null };
    obj29.style = tmp2.description;
    const obj30 = { numOfBlockedUsers: null, numOfIgnoredUsers: null };
    obj30.numOfBlockedUsers = blockedUserIds.length;
    obj30.numOfIgnoredUsers = ignoredUserIds.length;
    const Text2 = tmp8(tmp9[9]).Text;
    obj29.children = tmp7(closure_16, obj30);
    items4[1] = tmp7(Text2, obj29);
    obj27.children = items4;
    items3[1] = closure_12(closure_4, obj27);
    const obj31 = { style: null, children: null };
    obj31.style = tmp2.tableGroup;
    const obj32 = { hasIcons: true, children: null };
    const TableRowGroup = tmp8(tmp9[23]).TableRowGroup;
    obj32.children = items1.map(function() { /* body not rendered: F118352 */ });
    obj31.children = tmp7(TableRowGroup, obj32);
    items3[2] = tmp7(closure_4, obj31);
    const obj33 = { style: null, children: null };
    obj33.style = tmp2.buttons;
    const obj34 = { size: "lg", onPress: null, text: null };
    obj34.onPress = function handleDismissAndLeave() { /* body not rendered: F118353 */ };
    const Button = tmp8(tmp9[25]).Button;
    const intl4 = tmp8(tmp9[11]).intl;
    obj34.text = intl4.string(tmp8(tmp9[11]).t.I4q1kA);
    const items5 = [, ];
    items5[0] = tmp7(Button, obj34);
    const obj35 = { size: "lg", variant: "secondary", onPress: null, text: null };
    obj35.onPress = function handleDismissAndStay() { /* body not rendered: F118354 */ };
    const Button2 = tmp8(tmp9[25]).Button;
    const intl5 = tmp8(tmp9[11]).intl;
    obj35.text = intl5.string(tmp8(tmp9[11]).t.DRJhmT);
    items5[1] = tmp7(Button2, obj35);
    obj33.children = items5;
    items3[3] = closure_12(closure_4, obj33);
    obj25.children = items3;
    obj24.children = closure_12(closure_4, obj25);
    return tmp7(ActionSheet, obj24);
  }
  const items6 = [];
  if (blockedUserIds.length > 0) {
    HermesBuiltin.arraySpread(items6, blockedUserIds, 0);
    substr1 = items6.slice(0, 2);
  } else {
    HermesBuiltin.arraySpread(items6, ignoredUserIds, 0);
    substr1 = items6.slice(0, 2);
  }
  const obj36 = { userIds: substr1, guildId: null };
  let guild_id2;
  const unshift = items1.unshift;
  const tmp17 = blockedUserIds.length > 0 ? blockedUserIds.length : ignoredUserIds.length;
  const tmp18 = closure_15;
  if (channel != null) {
    guild_id2 = channel.guild_id;
  }
  const obj37 = { icon: tmp7(tmp18, obj36), label: null };
  obj36.guildId = guild_id2;
  const obj38 = { calledOutUserIds: substr1, totalUsers: tmp17, channelId, guildId: null };
  let guild_id3;
  const tmp20 = closure_14;
  if (channel != null) {
    guild_id3 = channel.guild_id;
  }
  obj38.guildId = guild_id3;
  obj37.label = tmp20(obj38);
  unshift(obj37);
}
