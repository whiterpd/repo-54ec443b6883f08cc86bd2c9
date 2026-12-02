function WidgetPreview(arg0) {
  const widget = arg0.widget;
  const userId = arg0.userId;
  const tmp = closure_1_6();
  const tmp2 = closure_1_2;
  const tmp4 = closure_1_0;
  const tmp3 = closure_1_1(closure_1_2[5])();
  let tmp5 = null;
  const obj = closure_1_0(closure_1_2[6]);
  if (obj.isGameWidget(widget)) {
    tmp5 = null;
    if (widget.games.length > 0) {
      const obj1 = { userId: null, widget: null, disableInteraction: true, cardStyle: null };
      obj1.userId = userId;
      obj1.widget = widget;
      const items = [, ];
      items[0] = tmp3.card;
      items[1] = tmp.card;
      obj1.cardStyle = items;
      tmp5 = closure_1_4(tmp4(tmp2[7]).WidgetSection, obj1);
    }
  }
  let tmp7 = null;
  if (null !== tmp5) {
    const obj5 = { style: null, children: null };
    obj5.style = tmp.container;
    const obj6 = { style: null, accessibilityRole: "header", variant: "body-sm/medium", children: null };
    obj6.style = tmp.title;
    const Text = tmp4(tmp2[8]).Text;
    const intl = tmp4(tmp2[9]).intl;
    obj6.children = intl.string(tmp4(tmp2[9]).t.SpsnDY);
    const items1 = [, ];
    items1[0] = closure_1_4(Text, obj6);
    items1[1] = tmp5;
    obj5.children = items1;
    tmp7 = closure_1_5(closure_1_3, obj5);
  }
  return tmp7;
}
