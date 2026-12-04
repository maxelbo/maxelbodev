function japanEmojiSwap() {
  const japanEmoji = document.getElementById("japan-emoji");
  const emojiList = [
    "🇯🇵",
    "🗼",
    "🗻",
    "🍣",
    "🍙",
    "🍱",
    "🍢",
    "🍲",
    "🍛",
    "🍜",
    "🍥",
    "🐡",
    "🍵",
    "🍡",
    "🍘",
    "🍶",
    "🍮",
    "🍧",
    "🍦",
    "🎍",
    "🎎",
    "🎏",
    "🎋",
    "🎌",
    "⛩️",
    "👺",
    "👹",
    "👘",
    "🙇",
    "🏣",
    "🏯",
    "🎴",
    "♨️",
    "🌸",
    "🚅",
    "🥷",
  ];
  if (!japanEmoji) return;

  let i = 0;
  emojiInterval = setInterval(() => {
    i = (i + 1) % emojiList.length;
    japanEmoji.textContent = emojiList[i];
  }, 1000);
}

let emojiInterval;

document.addEventListener("astro:page-load", () => {
  clearInterval(emojiInterval);
  japanEmojiSwap();
});
