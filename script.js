document.getElementById('year').textContent = new Date().getFullYear();

async function loadData(path) {
  try {
    const res = await fetch(path);
    return await res.json();
  } catch (err) {
    console.error('Error loading ' + path, err);
    return null;
  }
}

async function initWebsite() {
  // 1. Lab Info
  const info = await loadData('data/lab-info.json');
  if (info) {
    document.getElementById('lab-short-name').textContent = info.shortName;
    document.getElementById('lab-full-name').textContent = info.fullName;
  document.getElementById('lab-room').textContent = `CSIR-IICB, Kolkata · Principal Investigator: Dr. Nitu R. Singh`;
    document.getElementById('hero-title').textContent = info.fullName;
    document.getElementById('hero-mission').textContent = info.mission;
    document.getElementById('contact-address').textContent = info.address;
    const emailEl = document.getElementById('contact-email');
    emailEl.textContent = info.email;
    emailEl.href = `mailto:${info.email}`;
    document.getElementById('footer-lab-name').textContent = info.fullName;
  }

  // 2. News
  const newsData = await loadData('data/news.json');
  if (newsData && newsData.items) {
    const newsList = document.getElementById('news-list');
    newsList.innerHTML = newsData.items.map(item => `
      <div class="news-item">
        <div class="news-date">${item.date}</div>
        <div>${item.text}</div>
      </div>
    `).join('');
  }

  // 3. Research
  const researchData = await loadData('data/research.json');
  if (researchData && researchData.areas) {
    const grid = document.getElementById('research-grid');
    grid.innerHTML = researchData.areas.map(area => `
      <div class="card">
        <h3>${area.title}</h3>
        <p>${area.description}</p>
      </div>
    `).join('');
  }

  // 4. People (PI + Members)
  const peopleData = await loadData('data/members.json');
  if (peopleData) {
    if (peopleData.pi) {
      const pi = peopleData.pi;
      document.getElementById('pi-container').innerHTML = `
        <img src="${pi.photo || 'https://via.placeholder.com/150?text=PI'}" alt="${pi.name}" class="pi-photo" />
        <div class="pi-info">
          <h4>${pi.name}</h4>
          <span class="role-badge">${pi.role}</span>
          <p>${pi.bio}</p>
          <p style="margin-top:8px; font-size:0.88rem;"><strong>Email:</strong> ${pi.email}</p>
        </div>
      `;
    }
    if (peopleData.members) {
      document.getElementById('members-grid').innerHTML = peopleData.members.map(m => `
        <div class="member-card">
          <img src="${m.photo || 'https://via.placeholder.com/120?text=Member'}" alt="${m.name}" class="member-photo" />
          <h4>${m.name}</h4>
          <span class="role-badge">${m.role}</span>
          <p>${m.topic}</p>
        </div>
      `).join('');
    }
  }

  // 5. Publications
  const pubData = await loadData('data/publications.json');
  if (pubData && pubData.items) {
    document.getElementById('publications-list').innerHTML = pubData.items.map(pub => `
      <div class="pub-item">
        <div class="pub-title">${pub.title}</div>
        <div class="pub-authors">${pub.authors}</div>
        <div class="pub-journal">${pub.journal} (${pub.year})</div>
        ${pub.link ? `<a href="${pub.link}" target="_blank" class="pub-link">View Paper / DOI</a>` : ''}
      </div>
    `).join('');
  }
}

initWebsite();

// Redirect to Admin after Netlify Identity login
if (window.netlifyIdentity) {
  window.netlifyIdentity.on('init', user => {
    if (!user) {
      window.netlifyIdentity.on('login', () => {
        document.location.href = '/admin/';
      });
    }
  });
}
