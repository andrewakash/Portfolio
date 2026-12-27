const output = document.getElementById('terminal-output');
const form = document.getElementById('terminal-form');
const input = document.getElementById('terminal-input');
const terminalCard = document.querySelector('.terminal-card');

const commands = {
  help: `<span class="terminal-muted">Available commands</span><br><span class="code-green">whoami</span> · identity<br><span class="code-green">about</span> · background<br><span class="code-green">education</span> · degree &amp; CGPA<br><span class="code-green">experience</span> · internship experience<br><span class="code-green">projects</span> · selected work<br><span class="code-green">skills</span> · technical toolkit<br><span class="code-green">certifications</span> · credentials<br><span class="code-green">achievements</span> · milestones<br><span class="code-green">contact</span> · contact details<br><span class="code-green">resume</span> · open resume PDF<br><span class="code-green">clear</span> · clear terminal`,
  whoami: `Akash S — Java Developer · Cloud &amp; DevOps<br>Computer Science graduate (2026) building backend systems and automated cloud deployments.`,
  about: `B.E. Computer Science and Engineering (Nov 2022 – May 2026) from SRM TRP Engineering College (CGPA: 7.8 / 10).<br>Hands-on in Java, Spring Boot, REST APIs, MySQL, AWS (EC2, IAM, S3, VPC), Docker, Jenkins, and CI/CD automation.`,
  education: `SRM TRP Engineering College<br>B.E. Computer Science and Engineering<br>Nov 2022 – May 2026 · CGPA: 7.8 / 10`,
  experience: `Data Science Intern @ Ezone<br>Jul 2025 — Aug 2025<br>Automation scripts · SQL optimization · Exploratory data analysis · Reporting workflows · Git`,
  projects: `01 WeddingHub — Java, Spring Boot, React, MySQL, JPA, Hibernate, JWT, Docker (2026)<br>02 Online Food Ordering System — Java, SQL, JDBC, MySQL (2025)<br>03 Automated CI/CD &amp; AWS Deployment — Jenkins, GitHub Webhooks, Maven, Docker, EC2, SSH (2026)<br><br>Scroll to #projects for details.`,
  skills: `Languages &amp; Core CS: Java · SQL · OOP · DSA · DBMS · Collections · SDLC · CRUD<br>Backend: Spring Boot · Spring MVC · Spring Data JPA · Hibernate · JDBC · REST APIs · Spring Security · JWT<br>Cloud &amp; DevOps: AWS (EC2, IAM, S3, VPC) · Docker · Docker Hub · Jenkins · GitHub Actions · GitLab CI/CD · GitHub Webhooks · Linux · SSH<br>Databases &amp; Tools: MySQL · H2 · Git/GitHub · Maven · Postman · IntelliJ IDEA · VS Code · JSON`,
  certifications: `Docker Foundations Professional Certificate — Docker, Inc<br>Oracle Java Foundations — Oracle (Dec 2025)<br>Mastering MySQL: Database Creation, Management &amp; SQL Queries<br>Career Essentials in Generative AI — Microsoft &amp; LinkedIn`,
  achievements: `Solved 250+ Data Structures &amp; Algorithms problems on LeetCode<br>Shortlisted for 2nd Stage Evaluation — AICTE Productization Fellowship (YUKTI Innovation Challenge 2025)`,
  contact: `Email: andrewakash07@gmail.com<br>Phone: +91 6383858125<br>LinkedIn: linkedin.com/in/akash-andrew<br>GitHub: github.com/andrewakash`,
  pwd: `/home/visitor/portfolio`,
  ls: `about/  experience/  projects/  skills/  certifications/  achievements/  contact/`,
  date: new Date().toDateString()
};

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
}
function appendCommand(command) {
  const key = command.trim().toLowerCase();
  const line = document.createElement('p');
  line.innerHTML = `<span class="prompt">visitor@web:~$</span> ${escapeHtml(command)}`;
  output.appendChild(line);
  if (key === 'clear') {
    output.innerHTML = '<p class="terminal-muted">Terminal cleared. Type <span class="code-green">help</span> to see commands.</p>';
    output.scrollTop = 0;
    return;
  }
  const result = document.createElement('p');
  result.className = 'terminal-output-line';
  if (key === 'resume') {
    result.textContent = 'Opening resume PDF…';
    output.appendChild(result);
    window.open('assets/AKASH_S_Resume.pdf', '_blank', 'noopener');
  } else if (commands[key]) {
    result.innerHTML = commands[key];
    output.appendChild(result);
    const targetId = key === 'certifications' ? 'writing' : key === 'education' ? 'about' : key;
    const section = document.getElementById(targetId);
    if (section) section.scrollIntoView({behavior:'smooth', block:'start'});
  } else {
    result.innerHTML = `command not found: ${escapeHtml(key)}. Type <span class="code-green">help</span> to list commands.`;
    output.appendChild(result);
  }
  // The shell has a fixed viewport: new output scrolls inside it rather than stretching the page.
  output.scrollTo({top: output.scrollHeight, behavior:'smooth'});
}
form.addEventListener('submit', event => {
  event.preventDefault();
  const value = input.value.trim();
  if (!value) return;
  appendCommand(value);
  input.value = '';
});
document.querySelectorAll('[data-cmd]').forEach(button => button.addEventListener('click', () => appendCommand(button.dataset.cmd)));

// Dark mode is the default; the visitor can switch and the preference persists.
const themeToggle = document.getElementById('theme-toggle');
function setTheme(theme) {
  document.body.dataset.theme = theme;
  const light = theme === 'light';
  themeToggle.innerHTML = `<span class="theme-icon">${light ? '☾' : '☼'}</span><span class="theme-label">${light ? 'Dark mode' : 'Light mode'}</span>`;
  themeToggle.setAttribute('aria-label', `Switch to ${light ? 'dark' : 'light'} mode`);
  document.querySelector('meta[name="theme-color"]').content = light ? '#f3f1e9' : '#11130f';
  try { localStorage.setItem('portfolio-theme', theme); } catch (_) {}
}
let savedTheme = 'dark';
try { savedTheme = localStorage.getItem('portfolio-theme') || 'dark'; } catch (_) {}
setTheme(savedTheme);
themeToggle.addEventListener('click', () => setTheme(document.body.dataset.theme === 'dark' ? 'light' : 'dark'));

document.getElementById('year').textContent = new Date().getFullYear();


// Compact mobile navigation. Close it after a section is selected.
const menuToggle = document.getElementById('menu-toggle');
const siteNavigation = document.getElementById('site-navigation');
function closeMobileMenu() {
  if (!menuToggle || !siteNavigation) return;
  menuToggle.classList.remove('is-open');
  siteNavigation.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation menu');
}
if (menuToggle && siteNavigation) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.classList.toggle('is-open', !isOpen);
    siteNavigation.classList.toggle('is-open', !isOpen);
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
  });
  siteNavigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMobileMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMobileMenu(); });
  window.addEventListener('resize', () => { if (window.innerWidth > 1100) closeMobileMenu(); });
}
