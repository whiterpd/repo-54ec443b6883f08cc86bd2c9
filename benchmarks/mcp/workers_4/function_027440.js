function f27440(arg0) {
  const self = this;
  const tmp = arg0;
  if (tmp) {
    if ("messageFormatPattern" === arg0.type) {
      const elements = arg0.elements;
      const items = [];
      let num = 0;
      if (0 < elements.length) {
        while (true) {
          let tmp2 = elements[num];
          let type = tmp2.type;
          let tmp3 = num;
          if ("messageTextElement" === type) {
            let arr1 = items.push(self.compileMessageText(tmp2));
          } else if ("argumentElement" !== type) {
            break;
          } else {
            let arr3 = items.push(self.compileArgument(tmp2));
          }
          num = num + 1;
        }
        const _Error = Error;
        const self2 = this;
        const self3 = this;
        const error = new Error("Message element does not have a valid type");
        throw error;
      }
      return items;
    }
  }
  const error1 = new Error("Message AST is not of type: \"messageFormatPattern\"");
  throw error1;
}
