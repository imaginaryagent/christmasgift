// ===== CONTENT HERE =====
const SETTINGS = {
  question: "Do you want to see your surprise?",
  songs: [
    { title: "Need You Now - Lady A", file: "music/song1.mp3" },
    { title: "Alice - GDEE", file: "music/song2.mp3" },
    { title: "Panaginip - Nicole", file: "music/song3.mp3" }
  ],
  photos: [1,2,3,4,5,6,7,8,9,10].map(n => `photos/${n}.jpg`),
  letter: "Dear Amber,\n\nIf you are reading this, I want you to know that I wrote this with all of my heart. I have been thinking about what to say to you for a long time, and I realized that no matter how many words I use, it will never be enough to explain how much you mean to me.\n\nFirst of all, thank you. Thank you from the bottom of my heart for loving me. Thank you for choosing me, even when I was broken, even when I was difficult, even when I didn't know how to love myself. You loved me in a way that I never thought I would experience. You made ordinary days feel special, and you made me feel seen, heard, and valued. Because of you, I learned what it feels like to be truly loved, and for that, I will be forever thankful.\n\nI know things are not easy right now. I know you are carrying a lot, and I know you are facing trials that sometimes feel too heavy. I wish I could take all of your pain away. I wish I could fight your battles for you. But I know I can't, and I know you need to fight them in your own way. What I can do is believe in you. I believe in you more than you believe in yourself. I know you will overcome everything that comes your way, because I have seen your strength, your kindness, and your courage. Even when you are tired, you still try. Even when you are hurting, you still care for others. That is what makes you so special.\n\nPlease don't be afraid. Whatever trials you are facing now, I pray that God will give you the strength to get through them. I pray that you will win every battle, not because life is easy, but because you deserve to be happy. You deserve peace. You deserve all the good things that life can give.\n\nI also want you to know that I am not going anywhere. I am not here to rush you or to pressure you. I understand that you need time, and I respect that. If you need space to heal, take it. If you need time to find yourself again, take it. I will wait for you. I will wait for the day when you are ready again, if that day ever comes. And if it takes months, or even years, I will still be here, loving you quietly from a distance.\n\nI am not waiting because I have no choice. I am waiting because you are worth waiting for. You are worth every second, every prayer, and every tear. I would rather wait for you than start over with someone else, because no one can replace the place you have in my heart.\n\nEven if life takes us in different directions, I want you to remember this: you were loved, deeply and honestly. And that love does not disappear just because we are apart. My love for you stays, even in silence.\n\nSo please, take care of yourself. Eat well. Rest well. Don't be too hard on yourself. You are doing better than you think. And when the world feels heavy, remember that there is someone here who is always rooting for you, praying for you, and loving you.\n\nThank you for loving me. Thank you for being a part of my life. Thank you for every memory, every laugh, every late-night talk, and even every tear. All of it mattered to me.\n\nI will be here, waiting patiently, hoping that one day, when you are ready, our paths will meet again.\n\nWith all my love,\nRenny (I'm forever yours)",
  greeting: "Merry Christmas & Happy New Year!",
  bigMessage: "Thank you so much for your love and effort!"
};
// ==================================

const $ = id => document.getElementById(id);
const page = document.body.dataset.page;

// Menu shown on every page
if (page !== "home") {
  const links = [["index.html#home","Home","home"],["music.html","Vinyl","music"],["collage.html","Film","collage"],["letter.html","Envelope","letter"],["party.html","Popper","party"]];
  document.body.insertAdjacentHTML("afterbegin", "<nav>" + links.map(([url,name,key]) =>
    `<a href="${url}" ${key === page ? 'class="on" aria-current="page"' : ""}>${name}</a>`).join("") + "</nav>");
}

if (page === "home") {
  $("question").textContent = SETTINGS.question;
  const showHome = () => { $("gate").hidden = $("loader").hidden = true; $("home").hidden = false; };
  if (location.hash === "#home") showHome();
  let size = 1;
  $("no").onclick = () => {
    const no = $("no");
    size = Math.min(size + 0.25, 2.5);
    $("yes").style.transform = `scale(${size})`;
    no.style.position = "fixed";
    no.style.left = Math.random() * (innerWidth - no.offsetWidth - 20) + 10 + "px";
    // jump to the top or bottom area so it stays clear of the Yes button
    const band = Math.random() < 0.5 ? 0.05 : 0.75;
    no.style.top = (band + Math.random() * 0.12) * innerHeight + "px";
  };
  $("yes").onclick = () => {
    $("gate").hidden = true;
    $("loader").hidden = false;
    setTimeout(() => { history.replaceState(null, "", "#home"); showHome(); }, 2200);
  };
}

if (page === "music") {
  const audio = $("audio"), songs = SETTINGS.songs;
  let i = 0;
  const load = (n, start) => {
    i = (n + songs.length) % songs.length;
    audio.src = songs[i].file;
    $("song").textContent = songs[i].title;
    $("seek").value = 0;
    [...$("list").children].forEach((li, k) => li.classList.toggle("on", k === i));
    if (start) audio.play().catch(() => {});
  };
  songs.forEach((s, k) => {
    const li = document.createElement("li"), b = document.createElement("button");
    b.textContent = s.title; b.className = "ghost"; b.onclick = () => load(k, true);
    li.append(b); $("list").append(li);
  });
  $("play").onclick = () => audio.paused ? audio.play().catch(() => {}) : audio.pause();
  $("prev").onclick = () => load(i - 1, true);
  $("next").onclick = () => load(i + 1, true);
  audio.onplay = () => { $("play").textContent = "Pause"; $("record").classList.add("spin"); };
  audio.onpause = () => { $("play").textContent = "Play"; $("record").classList.remove("spin"); };
  audio.onended = () => load(i + 1, true);
  audio.onerror = () => $("song").textContent = `Can't find ${songs[i].file}. Add it to the music folder.`;
  audio.ontimeupdate = () => { if (audio.duration) $("seek").value = audio.currentTime / audio.duration * 100; };
  $("seek").oninput = e => { if (audio.duration) audio.currentTime = e.target.value / 100 * audio.duration; };
  load(0);
}

if (page === "collage") {
  let strip;
  SETTINGS.photos.forEach((src, k) => {
    if (k % 5 === 0) { strip = document.createElement("div"); strip.className = "strip"; $("strips").append(strip); }
    const frame = document.createElement("button");
    frame.className = "frame";
    const img = new Image();
    img.alt = `Photo ${k + 1}`;
    img.onerror = () => { frame.textContent = `Photo ${k + 1}`; frame.disabled = true; };
    img.src = src;
    frame.append(img);
    frame.onclick = () => { $("zoom").querySelector("img").src = src; $("zoom").hidden = false; };
    strip.append(frame);
  });
  $("zoom").onclick = () => $("zoom").hidden = true;
  addEventListener("keydown", e => { if (e.key === "Escape") $("zoom").hidden = true; });
}

if (page === "letter") {
  $("message").textContent = SETTINGS.letter;
  $("envelope").onclick = () => {
    $("envelope").classList.add("open");
    $("envelope").disabled = true;
    $("hint").hidden = true;
    setTimeout(() => { $("message").hidden = false; $("message").scrollIntoView({ behavior: "smooth" }); }, 1600);
  };
}

if (page === "party") {
  $("popper").onclick = () => {
    $("greeting").textContent = SETTINGS.greeting;
    $("big").textContent = SETTINGS.bigMessage;
    const bits = ["","","","","","",""];
    for (let k = 0; k < 80; k++) {
      const s = document.createElement("span");
      s.className = "confetti";
      s.textContent = bits[k % bits.length];
      s.style.left = Math.random() * 95 + "vw";
      s.style.animationDelay = Math.random() * 1 + "s";
      s.onanimationend = () => s.remove();
      document.body.append(s);
    }
  };
}

// Background particles
(() => {
  const c = document.createElement("canvas");
  c.id = "particles";
  c.setAttribute("aria-hidden", "true");
  document.body.prepend(c);
  const ctx = c.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let dots = [];
  const draw = () => {
    ctx.clearRect(0, 0, c.width, c.height);
    for (const d of dots) {
      d.y = (d.y - d.v + c.height) % c.height;
      if (!still) d.t += 0.02;
      d.x = (d.x + Math.sin(d.t) * 0.6 + c.width) % c.width;
      ctx.globalAlpha = d.a * (0.65 + 0.35 * Math.sin(d.t * 3));
      ctx.fillStyle = d.color;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fill();
    }
    if (!still) requestAnimationFrame(draw);
  };
  const resize = () => {
    c.width = innerWidth;
    c.height = innerHeight;
    const count = Math.min(Math.round(innerWidth * innerHeight / 9000), 180);
    dots = Array.from({ length: count }, (_, k) => ({
      x: Math.random() * c.width, y: Math.random() * c.height,
      r: Math.random() * 2.5 + 1, v: Math.random() * 1.2 + 0.5, t: Math.random() * 6,
      a: Math.random() * 0.6 + 0.2, color: ["#d9c2ff", "#ffd166", "#ffffff"][k % 3]
    }));
    if (still) draw();
  };
  addEventListener("resize", resize);
  resize();
  if (!still) draw();
})();
