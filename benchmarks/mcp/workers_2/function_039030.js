function GUILD_CREATE(arg0, arg1) {
  if (null == arg0.guild.joined_at) {
    return false;
  } else {
    closure_1_9(arg0.guild.id, arg0.guild.stickers, arg1);
  }
}
