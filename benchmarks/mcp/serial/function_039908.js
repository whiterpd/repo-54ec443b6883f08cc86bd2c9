function shouldRemoveSelfMention(arg0, arg1) {
  const SELF_MENTIONABLE_SYSTEM = closure_1_0.SELF_MENTIONABLE_SYSTEM;
  const hasItem = SELF_MENTIONABLE_SYSTEM.has(arg0.type);
  let tmp2 = !hasItem;
  if (tmp2) {
    const author = arg0.author;
    let id;
    if (author != null) {
      id = author.id;
    }
    tmp2 = id === arg1;
  }
  return tmp2;
}
