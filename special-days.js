// ===== NRS Lab Auto Festival & Live Science "On This Day" Engine =====
(function () {
  const today = new Date();
  const month = today.getMonth() + 1; // 1-12
  const day = today.getDate();         // 1-31
  const year = today.getFullYear();

  // 1. त्योहारों की लिस्ट (1 दिन पहले से लेकर त्योहार के दिन तक अपने-आप चलेगा)
  const festivals = [
    { name: "Merry Christmas! 🎄✨", msg: "Season's Greetings & Warm Wishes from NRS Lab, CSIR-IICB!", color: "#14532d", effect: "snow", start: [12, 24], end: [12, 25] },
    { name: "Happy New Year! 🎉✨", msg: `Wishing you a breakthrough ${year} ahead from NRS Lab!`, color: "#1e3a8a", effect: "sparkle", start: [12, 31], end: [1, 1] },
    { name: "Happy Republic Day! 🇮🇳", msg: "Celebrating Science, Innovation & India — NRS Lab", color: "#7c2d12", effect: "", start: [1, 25], end: [1, 26] },
    { name: "National Science Day! 🔬", msg: "Celebrating the Raman Effect & Scientific Spirit in India", color: "#4c1d95", effect: "sparkle", start: [2, 27], end: [2, 28] },
    { name: "Happy Independence Day! 🇮🇳", msg: "Warm Independence Day wishes from NRS Lab, Kolkata", color: "#166534", effect: "", start: [8, 14], end: [8, 15] },
    // 2026–2027 के प्रमुख भारतीय त्योहार (तिथि के अनुसार)
    { name: "Happy Holi! 🎨", msg: "Wishing everyone a joyful and colorful Holi from NRS Lab!", color: "#9d174d", effect: "sparkle", exactYears: { 2027: [[3, 21], [3, 22]] } },
    { name: "Shubho Durga Puja! 🌺", msg: "Warm Sharadiya wishes from NRS Lab, CSIR-IICB Kolkata!", color: "#7a1e2c", effect: "sparkle", exactYears: { 2027: [[10, 6], [10, 10]] } },
    { name: "Happy Diwali! 🪔✨", msg: "May the festival of lights bring clarity, health & discovery!", color: "#78350f", effect: "sparkle", exactYears: { 2027: [[10, 28], [10, 29]] } }
  ];

  function isDateInRange(m, d, start, end) {
    if (start[0] === end[0]) return m === start[0] && d >= start[1] && d <= end[1];
    if (start[0] > end[0]) return (m === start[0] && d >= start[1]) || (m === end[0] && d <= end[1]);
    return (m === start[0] && d >= start[1]) || (m === end[0] && d <= end[1]) || (m > start[0] && m < end[0]);
  }

  let activeFestival = festivals.find(f => {
    if (f.exactYears && f.exactYears[year]) {
      return isDateInRange(month, day, f.exactYears[year][0], f.exactYears[year][1]);
    }
    if (f.start && f.end) {
      return isDateInRange(month, day, f.start, f.end);
    }
    return false;
  });

  // फेस्टिवल बैनर दिखाएँ
  if (activeFestival) {
    const banner = document.createElement("div");
    banner.id = "festival-banner";
    banner.style.cssText = `
      background: ${activeFestival.color}; color: #fff; text-align: center;
      padding: 10px 40px 10px 15px; font-size: 14px; font-weight: 500;
      position: relative; z-index: 10000; box-shadow: 0 2px 8px rgba(0,0,0,0.2);
    `;
    banner.innerHTML = `<strong>${activeFestival.name}</strong> &nbsp;|&nbsp; ${activeFestival.msg}
      <span onclick="this.parentElement.remove()" style="position:absolute;right:15px;top:50%;transform:translateY(-50%);cursor:pointer;font-size:18px;">&times;</span>`;
    document.body.prepend(banner);

    // हल्का स्नोफ़ॉल एनिमेशन (क्रिसमस पर)
    if (activeFestival.effect === "snow") {
      const style = document.createElement("style");
      style.innerHTML = `@keyframes nrsFall { 0% { transform: translateY(-10vh); opacity: 1; } 100% { transform: translateY(100vh); opacity: 0.2; } }`;
      document.head.appendChild(style);
      for (let i = 0; i < 20; i++) {
        const flake = document.createElement("div");
        flake.textContent = "❄";
        flake.style.cssText = `position:fixed;top:-10px;left:${Math.random()*100}vw;font-size:${12+Math.random()*12}px;color:rgba(255,255,255,0.8);pointer-events:none;z-index:9998;animation:nrsFall ${5+Math.random()*6}s linear infinite;animation-delay:${Math.random()*5}s;`;
        document.body.appendChild(flake);
      }
    }
  }

  // 2. इंटरनेट से लाइव "On This Day in Science" (Wikipedia Public API - 100% Free)
  async function loadScienceDay() {
    const mm = String(month).padStart(2, "0");
    const dd = String(day).padStart(2, "0");
    try {
      const res = await fetch(`https://en.wikipedia.org/api/rest_v1/feed/onthisday/selected/${mm}/${dd}`);
      if (!res.ok) return;
      const data = await res.json();
      const keywords = /science|scientist|medicine|medical|nobel|dna|gene|cell|brain|neuro|atom|chemistry|physics|biology|vaccine|disease|protein|molecule|discover|university|enzyme|drug/i;
      const pool = (data.selected || []).filter(e => keywords.test(e.text));
      const chosen = pool.length > 0 ? pool[0] : (data.selected && data.selected[0]);
      if (!chosen) return;

      const box = document.createElement("div");
      box.style.cssText = `
        max-width: 900px; margin: 20px auto; padding: 14px 20px;
        background: #faf7f7; border-left: 4px solid #7a1e2c; border-radius: 8px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.06); font-size: 14px; color: #1f2937;
      `;
      box.innerHTML = `<strong style="color:#7a1e2c;">🔬 On This Day (${day} ${today.toLocaleString('en-US',{month:'short'})}, ${chosen.year}):</strong> ${chosen.text}`;

      const footer = document.querySelector("footer");
      if (footer) footer.parentNode.insertBefore(box, footer);
      else document.body.appendChild(box);
    } catch (e) {
      // अगर इंटरनेट न हो तो साइट बिना किसी एरर के सामान्य चलती रहेगी
    }
  }
  loadScienceDay();
})();
