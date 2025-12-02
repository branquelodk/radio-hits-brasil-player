const CONFIG = {
  STREAM_URL: "https://ssl.voxcast.com.br:6828/1",
  NOW_PLAYING_API: "http://m.painelvox.xyz/api-json/VG1wbmVVOUJQVDA9KzM=",
  STATUS_API: "http://m.painelvox.xyz/api-json/VG1wbmVVOUJQVDA9KzM=",
  SITE_URL: "https://xat.com/rhb",
  POLL_INTERVAL_MS: 15000,
  DEFAULT_COVER: "cover-default.jpg",
};

document.getElementById("siteLink").href = CONFIG.SITE_URL;
const shareBtn = document.getElementById("shareBtn");

shareBtn.addEventListener("click", () => {
  const musica = document.getElementById("trackTitle").textContent;
  const msg = `Estou ouvindo agora: ${musica} na Rádio Hits Brasil! ${CONFIG.SITE_URL}`;
  window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`);
});

// ... (resto do código igual ao anterior, com updateNowPlaying e updateStatus)