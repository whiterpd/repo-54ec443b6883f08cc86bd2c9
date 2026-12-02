function handleGuildScheduledEventDelete(arg0) {
  const id = arg0.guildScheduledEvent.id;
  closure_1_8.delete(id);
  delete closure_1_12[id];
  delete closure_1_13[id];
  closure_1_9 = closure_1_9 + 1;
  return true;
}
