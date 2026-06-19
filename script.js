

const teamMembers = [
  {
    id: 1,
    name: "AAYUSH KUMAR MISHRA",
    role: "Fullstack",
    bio: "Turns design files into interfaces that feel inevitable, not assembled.",
    avatar: "./images/ayush.jpg",
    skills: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/AayushKumarMishra-code"
  },
  {
    id: 2,
    name: "VAISHNAVI JOSHI",
    role: "Fullstack",
    bio: "Builds the APIs and databases everything else quietly depends on.",
    avatar: "./images/vaishnavi.jpg",
    skills: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/vaishnavijoshi-code"
  },
  {
    id: 3,
    name: "Chiru Nayak",
    role: "Fullstack",
    bio: "Equally at home in a database schema and a CSS file.",
    avatar: "./images/chiru.jpg",
    skills: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/chirunayak1257"
  },
  {
    id: 4,
    name: "Srishti Kumari",
    role: "Fullstack",
    bio: "Designs flows that feel obvious only after you have used them.",
    avatar: "./images/srishti.jpg",
    skills: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/srishtik17"
  },
  {
    id: 5,
    name: "Komal Sonwane",
    role: "Fullstack",
    bio: "Keeps every deployment so boring that nobody notices it happened.",
    avatar: "./images/komal.jpg",
    skills: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/komalsonwane06"
  },
  {
    id: 6,
    name: "Sai Aditya Sahani",
    role: "Fullstack",
    bio: "Ships apps that feel native, because they usually are.",
    avatar: "./images/sai_aditya.jpg",
    skills: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/Aditya-S125"
  }
];

const projects = [
  {
    id: 1,
    hash: "#a1c9e3f",
    title: "GIT EXPLORER",
    description: "Git Explorer – Discover and explore GitHub profiles, repositories, and contributions of developers in one place.",
    tags: ["HTML", "CSS", "JavaScript"],
    liveLink: "https://github-exp.vercel.app/"
  },
  {
    id: 2,
    hash: "#6b2d4a1",
    title: "KANBAN",
    description: "Kanban – Organize daily tasks, routines, and goals with a simple drag-and-drop productivity board.",
    tags: ["HTML", "CSS", "JavaScript"],
    liveLink: "https://kanban-task-ojt-vrz2.vercel.app/"
  },
  {
    id: 3,
    hash: "#9e0f12c",
    title: "SPENDWISE EXPENSE TRACKER",
    description: "SpendWise Expense Tracker – Track income, expenses, and savings effortlessly with smart financial insights.",
    tags: ["HTML", "CSS", "JavaScript"],
    liveLink: "https://expense-track-drab.vercel.app/"
  },
  {
    id: 4,
    hash: "#3d8c7b5",
    title: "PLATTINUM EXAM PLATFORM",
    description: "Platinum Live Test Interactive – A real-time online testing platform with interactive exams, instant evaluation, and performance tracking.",
    tags: ["HTML", "CSS", "JavaScript"],
    liveLink: "https://antar-pantar-ao35.vercel.app/"
  },
  {
    id: 5,
    hash: "#7f1e9a2",
    title: "LIVE NEWS ",
    description: "Live News Hub – Stay updated with real-time news headlines from around the world, all in one clean and responsive platform.",
    tags: ["HTML", "CSS", "JavaScript"],
    liveLink: "https://live-news-feed-delta.vercel.app/"
  }
];
const THEME_KEY = "quorum-theme";
const MESSAGES_KEY = "quorum-messages";
function getUniqueTags(projectList) {
  return projectList.reduce((uniqueTagsSoFar, project) => {
    project.tags.forEach((tag) => {
      if (!uniqueTagsSoFar.includes(tag)) {
        uniqueTagsSoFar.push(tag);
      }
    });
    return uniqueTagsSoFar; 
  }, []);
}
function getUniqueSkillCount(memberList) {
  const uniqueSkills = memberList.reduce((skillsSoFar, member) => {
    member.skills.forEach((skill) => {
      if (!skillsSoFar.includes(skill)) {
        skillsSoFar.push(skill);
      }
    });
    return skillsSoFar;
  }, []);
  return uniqueSkills.length;
}

function filterProjectsByTag(projectList, tag) {
  if (tag === "All") {
    return projectList; // no filtering needed, show everything
  }
  return projectList.filter((project) => project.tags.includes(tag));
}

function renderTeam(memberList) {
  const teamGrid = document.getElementById("teamGrid");

  const cardsHtml = memberList
    .map((member) => {
      const skillsHtml = member.skills.map((skill) => `<li class="pill">${skill}</li>`).join("");

      return `
        <article class="card team-card">
          <img class="avatar" src="${member.avatar}" alt="${member.name}" loading="lazy" />
          <h3 class="team-name">${member.name}</h3>
          <p class="team-role">${member.role}</p>
          <p class="team-bio">${member.bio}</p>
          <ul class="pill-list">${skillsHtml}</ul>
          <a class="text-link" href="${member.github}" target="_blank" rel="noopener noreferrer">
            GitHub <span class="arrow">↗</span>
          </a>
        </article>`;
    })
    .join(""); 

  teamGrid.innerHTML = cardsHtml;
}

function renderContribGraph(memberList) {
  const graph = document.getElementById("contribGraph");

  const nodesHtml = memberList
    .map((member, index) => {
      const isLast = index === memberList.length - 1;
      const nodeClass = isLast ? "node node-merged" : "node";
      const edge = isLast ? "" : '<span class="edge"></span>';
      return `<span class="${nodeClass}" title="${member.name}"></span>${edge}`;
    })
    .join("");

  graph.innerHTML = `
    <div class="graph-row">${nodesHtml}</div>
    <p class="graph-caption">${memberList.length} branches → 1 team</p>
  `;
}
function renderProjects(projectList) {
  const grid = document.getElementById("projectGrid");

  if (projectList.length === 0) {
    grid.innerHTML = `<p class="empty-state">No projects match this filter yet.</p>`;
    return;
  }

  const cardsHtml = projectList
    .map((project) => {
      const tagsHtml = project.tags.map((tag) => `<li class="pill pill-mono">${tag}</li>`).join("");

      const liveLinkHtml = project.liveLink
        ? `<a class="text-link" href="${project.liveLink}" target="_blank" rel="noopener noreferrer">Live demo <span class="arrow">↗</span></a>`
        : "";

      return `
        <article class="card project-card">
          <p class="project-hash">${project.hash}</p>
          <h3 class="project-title">${project.title}</h3>
          <p class="project-desc">${project.description}</p>
          <ul class="pill-list">${tagsHtml}</ul>
          <div class="card-links">
            ${liveLinkHtml}
            <a class="text-link" href="${project.githubLink}" target="_blank" rel="noopener noreferrer">
              GitHub <span class="arrow">↗</span>
            </a>
          </div>
        </article>`;
    })
    .join("");

  grid.innerHTML = cardsHtml;
}
function renderFilters(projectList) {
  const tags = getUniqueTags(projectList);
  const filterRow = document.getElementById("filterRow");
  const allTags = ["All", ...tags];

  const buttonsHtml = allTags
    .map((tag) => {
      const activeClass = tag === "All" ? "filter-btn active" : "filter-btn";
      return `<button class="${activeClass}" type="button" data-tag="${tag}">${tag}</button>`;
    })
    .join("");

  filterRow.innerHTML = buttonsHtml;
}
function renderStats(memberList, projectList) {
  const stats = [
    { label: "Builders", value: memberList.length },
    { label: "Projects shipped", value: projectList.length },
    { label: "Technologies used", value: getUniqueSkillCount(memberList) }
  ];

  const statsRow = document.getElementById("statsRow");
  statsRow.innerHTML = stats
    .map(
      (stat) => `
      <div class="stat">
        <p class="stat-value">${stat.value}</p>
        <p class="stat-label">${stat.label}</p>
      </div>`
    )
    .join("");
}
function typeWriterEffect(targetId, fullText, speed, onComplete) {
  const target = document.getElementById(targetId);
  let charIndex = 0;

  const intervalId = setInterval(() => {
    target.textContent = fullText.slice(0, charIndex + 1);
    charIndex += 1;

    if (charIndex === fullText.length) {
      clearInterval(intervalId); 
      if (onComplete) {
        onComplete();
      }
    }
  }, speed);
}
function startHeroTypewriter() {
  const line1 = "Six people.";
  const line2 = "One git history.";
  document.getElementById("typewriterLine1").textContent = "";
  document.getElementById("typewriterLine2").textContent = "";

  typeWriterEffect("typewriterLine1", line1, 65, () => {
    typeWriterEffect("typewriterLine2", line2, 65);
  });
}


function getStoredTheme() {
  return localStorage.getItem(THEME_KEY);
}

function getPreferredTheme() {
  const stored = getStoredTheme();
  if (stored) {
    return stored;
  }
  const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  return systemPrefersDark ? "dark" : "light";
}
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);

  const toggleButton = document.getElementById("themeToggle");
  const isDark = theme === "dark";
  toggleButton.setAttribute("aria-pressed", String(isDark));
  toggleButton.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
}

function setTheme(theme) {
  applyTheme(theme);
  localStorage.setItem(THEME_KEY, theme);
}
function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  const nextTheme = currentTheme === "dark" ? "light" : "dark";
  setTheme(nextTheme);
}

function createIdGenerator() {
  let count = 0; 
  return function () {
    count += 1;
    return count;
  };
}
const nextMessageId = createIdGenerator();

function loadMessages() {
  const stored = localStorage.getItem(MESSAGES_KEY);
  return stored ? JSON.parse(stored) : [];
}

function saveMessages(messageList) {
  localStorage.setItem(MESSAGES_KEY, JSON.stringify(messageList));
}
function updateInboxCount() {
  const messages = loadMessages();
  const inboxCountEl = document.getElementById("inboxCount");
  const count = messages.length;

  inboxCountEl.textContent =
    count === 0
      ? "No messages saved in this browser yet."
      : `${count} message${count === 1 ? "" : "s"} saved in this browser so far.`;
}
function isValidName(value) {
  return value.trim().length >= 2;
}

function isValidEmail(value) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(value.trim());
}

function isValidMessage(value) {
  return value.trim().length >= 10;
}
function showError(fieldId, message) {
  document.getElementById(`${fieldId}Error`).textContent = message;
  document.getElementById(fieldId).setAttribute("aria-invalid", "true");
}

function clearError(fieldId) {
  document.getElementById(`${fieldId}Error`).textContent = "";
  document.getElementById(fieldId).removeAttribute("aria-invalid");
}
function handleContactSubmit(event) {
  event.preventDefault();

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");

  let isFormValid = true;

  if (!isValidName(nameInput.value)) {
    showError("name", "Please enter at least 2 characters.");
    isFormValid = false;
  } else {
    clearError("name");
  }

  if (!isValidEmail(emailInput.value)) {
    showError("email", "Please enter a valid email address.");
    isFormValid = false;
  } else {
    clearError("email");
  }

  if (!isValidMessage(messageInput.value)) {
    showError("message", "Please write at least 10 characters.");
    isFormValid = false;
  } else {
    clearError("message");
  }

  if (!isFormValid) {
    document.getElementById("formSuccess").textContent = "";
    return; 
  }

  
  const newMessage = {
    id: nextMessageId(), 
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    message: messageInput.value.trim(),
    sentAt: new Date().toLocaleString()
  };

  const messages = loadMessages(); 
  messages.push(newMessage);
  saveMessages(messages);
  updateInboxCount();

  const firstName = newMessage.name.split(" ")[0];
  document.getElementById("formSuccess").textContent = `Thanks, ${firstName} — your message is saved locally.`;
  event.target.reset();
}
function setupContactForm() {
  const form = document.getElementById("contactForm");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");

  nameInput.addEventListener("blur", () => {
    isValidName(nameInput.value) ? clearError("name") : showError("name", "Please enter at least 2 characters.");
  });

  emailInput.addEventListener("blur", () => {
    isValidEmail(emailInput.value) ? clearError("email") : showError("email", "Please enter a valid email address.");
  });

  messageInput.addEventListener("blur", () => {
    isValidMessage(messageInput.value)
      ? clearError("message")
      : showError("message", "Please write at least 10 characters.");
  });

  form.addEventListener("submit", handleContactSubmit);
}

function setupProjectFilters(projectList) {
  const filterRow = document.getElementById("filterRow");

  filterRow.addEventListener("click", (event) => {
    const clickedButton = event.target.closest(".filter-btn");
    if (!clickedButton) {
      return; 
    }

    const selectedTag = clickedButton.dataset.tag;

    
    filterRow.querySelectorAll(".filter-btn").forEach((button) => {
      button.classList.toggle("active", button === clickedButton);
    });

    const filteredProjects = filterProjectsByTag(projectList, selectedTag);
    renderProjects(filteredProjects);
  });
}
function setupNavToggle() {
  const navToggle = document.getElementById("navToggle");
  const navList = document.getElementById("navList");

  navToggle.addEventListener("click", () => {
    const isOpen = navList.classList.toggle("nav-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
  navList.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navList.classList.remove("nav-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}
function init() {
  applyTheme(getPreferredTheme());

  renderStats(teamMembers, projects);
  renderContribGraph(teamMembers);
  renderTeam(teamMembers);
  renderFilters(projects);
  renderProjects(projects);
  updateInboxCount();

  setupNavToggle();
  setupProjectFilters(projects);
  setupContactForm();

  document.getElementById("themeToggle").addEventListener("click", toggleTheme);
  document.getElementById("year").textContent = new Date().getFullYear();
}
document.addEventListener("DOMContentLoaded", init);
