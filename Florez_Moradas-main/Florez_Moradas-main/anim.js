
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

var OFFSET = 0.00; // prueba -0.15 / -0.25 si va tarde

var FINAL_BEFORE_END = 2.0;

var lyricsData = [];

function parseLRC(lrcText) {
  var lines = lrcText.split(/\r?\n/);
  var out = [];

  for (var i = 0; i < lines.length; i++) {
    var line = lines[i].trim();

    var m = line.match(/^\[(\d{2}):(\d{2})(?:\.(\d{1,2}))?\](.*)$/);
    if (!m) continue;

    var mm = parseInt(m[1], 10);
    var ss = parseInt(m[2], 10);
    var cs = m[3] ? parseInt((m[3] + "0").slice(0, 2), 10) : 0;

    var t = mm * 60 + ss + cs / 100;
    var txt = (m[4] || "").trim();
    if (txt) out.push({ text: txt, time: t });
  }

  out.sort(function (a, b) { return a.time - b.time; });
  return out;
}
var lrcText = `
[00:11.00]Georgia, Wrap me up in all your...
[00:17.23]I want ya', In my arms
[00:22.65]Oh, let me hold ya'
[00:27.92]I'll never let you go again, like I did
[00:33.88]Oh I used to say
[00:37.45]"I would never fall in love again until I found her"
[00:44.60]I said, "I would never fall unless it's you I fall into"
[00:51.74]I was lost within the darkness, but then I found her
[00:58.54]I found you

[01:08.09]Georgia, Pulled me in, I asked to...
[01:14.55]Love her, once again
[01:19.71]You fell, I caught ya'
[01:24.91]I'll never let you go again, like I did
[01:30.93]Oh I used to say
[01:34.51]"I would never fall in love again until I found her"
[01:41.60]I said, "I would never fall unless it's you I fall into"
[01:48.71]I was lost within the darkness, but then I found her
[01:55.49]I found you

[02:17.28]"I would never fall in love again until I found her"
[02:24.38]I said, "I would never fall unless it's you I fall into"
[02:31.49]I was lost within the darkness, but then I found her
[02:38.32]I found you
`;

lyricsData = parseLRC(lrcText);
function updateLyrics() {
  if (!audio || !lyrics || !lyricsData.length) return;

  var t = audio.currentTime + OFFSET;
  if (!isNaN(audio.duration) && audio.duration > 0) {
    var finalTime = audio.duration - FINAL_BEFORE_END;
    if (t >= finalTime) {
      lyrics.style.opacity = 1;
      lyrics.style.textAlign = "center";
      lyrics.style.fontSize = "28px";
      lyrics.innerHTML = `
        <span class="glow-pink">🫶</span>
        Siempre hay flores para aquellas que quieren verlas TQM
        <span class="glow-pink">❤️‍🩹</span>
      `;
      return;
    }
  }
  var current = null;
  for (var i = 0; i < lyricsData.length - 1; i++) {
    var a = lyricsData[i];
    var b = lyricsData[i + 1];
    if (t >= a.time && t < b.time) {
      current = a;
      break;
    }
  }

  if (!current && t >= lyricsData[lyricsData.length - 1].time) {
    current = lyricsData[lyricsData.length - 1];
  }

  if (current) {
    lyrics.style.opacity = 1;
    lyrics.style.fontSize = "";
    lyrics.style.textAlign = "";
    lyrics.innerHTML = current.text;
  } else {
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 60);
var style = document.createElement("style");
style.innerHTML = `
.glow-pink{
  display:inline-block;
  margin:0 6px;
  font-size:32px;
  animation:pinkGlow 1.8s ease-in-out infinite;
}
@keyframes pinkGlow{
  0%,100%{
    text-shadow: 0 0 6px rgba(255,105,180,.6),
                 0 0 14px rgba(255,105,180,.4);
    transform: scale(1);
  }
  50%{
    text-shadow: 0 0 12px rgba(255,105,180,.95),
                 0 0 26px rgba(255,105,180,.75);
    transform: scale(1.15);
  }
}
`;
document.head.appendChild(style);
