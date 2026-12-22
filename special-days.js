// ===== NRS Lab Auto Festival & Live Science/Medicine Discovery Spotlight =====
(function () {
  const today = new Date();
  const month = today.getMonth() + 1;
  const day = today.getDate();
  const year = today.getFullYear();

  // 1. त्योहारों का बैनर (1 दिन पहले से त्योहार के दिन तक अपने-आप चलेगा)
  const festivals = [
    { name: "Merry Christmas! 🎄✨", msg: "Season's Greetings & Warm Wishes from NRS Lab, CSIR-IICB!", color: "#14532d", effect: "snow", start: [12, 24], end: [12, 25] },
    { name: "Happy New Year! 🎉✨", msg: `Wishing you a breakthrough ${year} ahead from NRS Lab!`, color: "#1e3a8a", effect: "sparkle", start: [12, 31], end: [1, 1] },
    { name: "Happy Republic Day! 🇮🇳", msg: "Celebrating Science, Innovation & India — NRS Lab", color: "#7c2d12", effect: "", start: [1, 25], end: [1, 26] },
    { name: "National Science Day! 🔬", msg: "Celebrating the Raman Effect & Scientific Spirit in India", color: "#4c1d95", effect: "sparkle", start: [2, 27], end: [2, 28] },
    { name: "Happy Independence Day! 🇮🇳", msg: "Warm Independence Day wishes from NRS Lab, Kolkata", color: "#166534", effect: "", start: [8, 14], end: [8, 15] },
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
    if (f.exactYears && f.exactYears[year]) return isDateInRange(month, day, f.exactYears[year][0], f.exactYears[year][1]);
    if (f.start && f.end) return isDateInRange(month, day, f.start, f.end);
    return false;
  });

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

  // 2. सिर्फ़ मेडिसिन, न्यूरोसाइंस और बायोलॉजी की असली खोजों का क्यूरेटेड बैकअप
  const labScienceFacts = [
    { tag: "Neurodegeneration", text: "1997: Alpha-synuclein (SNCA) mutation was linked to familial Parkinson's disease — a cornerstone discovery in modern neurodegeneration research." },
    { tag: "Structural Biology", text: "1953: Rosalind Franklin, Watson & Crick revealed the double-helix structure of DNA, transforming molecular medicine forever." },
    { tag: "Neuroscience", text: "1906: Santiago Ramón y Cajal & Camillo Golgi won the Nobel Prize for uncovering the architecture of neurons and the nervous system." },
    { tag: "Drug Discovery", text: "1989: Heavy-chain-only antibodies (Nanobodies) were discovered in camelids, unlocking compact, high-affinity therapeutic engineering." },
    { tag: "Alzheimer's Research", text: "1906: Dr. Alois Alzheimer first described the hallmark amyloid plaques and neurofibrillary tangles of Alzheimer's disease." },
    { tag: "Proteomics", text: "2002: John Fenn & Koichi Tanaka won the Nobel Prize for developing soft desorption ionization methods in mass spectrometry of biological macromolecules." },
    { tag: "Medicine", text: "1928: Alexander Fleming discovered penicillin, ushering in the era of modern antibiotics and targeted therapeutics." },
    { tag: "Parkinson's Research", text: "1817: James Parkinson published 'An Essay on the Shaking Palsy', giving the first clinical description of Parkinson's disease." }
  ];

  // 3. इंटरनेट से सख्त साइंस/मेडिसिन फ़िल्टर के साथ "On This Day" (बैनर के ठीक नीचे दिखेगा)
  async function loadScienceDay() {
    const mm = String(month).padStart(2, "0");
    const dd = String(day).padStart(2, "0");
    let displayTitle = "Science & Medicine Spotlight";
    let displayText = "";

    try {
      const res = await fetch(`https://en.wikipedia.org/api/rest_v1/feed/onthisday/selected/${mm}/${dd}`);
      if (res.ok) {
        const data = await res.json();
        // सिर्फ़ असली साइंस, मेडिसिन, न्यूरो, बायो, केमिस्ट्री (इतिहास/युद्ध/आर्कियोलॉजी बाहर!)
        const scienceOnly = /\b(nobel prize|medicine|medical|vaccine|neuron|brain|neuro|dna|rna|protein|enzyme|chromosome|insulin|antibiotic|penicillin|molecule|atom|electron|chemistry|chemical|biology|biological|genetics|genetic|alzheimer|parkinson|cell|virus|bacteria|pathology|pharmacology)\b/i;
        const exclude = /\b(helmet|war|battle|king|queen|soldier|army|ship|airplane|football|election|treaty|church|museum|film|album)\b/i;
        const pool = (data.selected || []).filter(e => scienceOnly.test(e.text) && !exclude.test(e.text));

        if (pool.length > 0) {
          displayTitle = `On This Day in Science (${day} ${today.toLocaleString('en-US', { month: 'short' })}, ${pool[0].year})`;
          displayText = pool[0].text;
        }
      }
    } catch (e) {}

    // अगर Wikipedia पर आज की तारीख़ में कोई असली मेडिसिन/साइंस इवेंट न हो, तो लैब वाला मस्त फ़ैक्ट दिखाओ
    if (!displayText) {
      const pick = labScienceFacts[day % labScienceFacts.length];
      displayTitle = `Science Spotlight · ${pick.tag}`;
      displayText = pick.text;
    }

    const box = document.createElement("div");
    box.style.cssText = `
      max-width: 1100px; margin: 18px auto 10px; padding: 14px 20px;
      background: #fdf8f8; border-left: 5px solid #7a1e2c; border-radius: 10px;
      box-shadow: 0 4px 14px rgba(122,30,44,0.08); font-size: 14.5px; color: #1f2937;
      display: flex; align-items: center; gap: 12px;
    `;
    box.innerHTML = `
      <span style="font-size:22px;">🧬</span>
      <div><strong style="color:#7a1e2c;">${displayTitle}:</strong> ${displayText}</div>
    `;

    // सबसे ऊपर (Hero बैनर के ठीक नीचे) लगाओ ताकि हर विज़िटर की पहली नज़र पड़े!
    const hero = document.querySelector(".hero, section, header");
    if (hero && hero.nextSibling) {
      hero.parentNode.insertBefore(box, hero.nextSibling);
    } else {
      document.body.prepend(box);
    }
  }
  loadScienceDay();
})();
