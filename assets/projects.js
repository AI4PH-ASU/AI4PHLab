/* Project entries live in data/projects.json. Add one object per project. */
(function () {
  var root = document.getElementById('project-list');
  if (!root) return;

  var statusNames = { active: 'Active', published: 'Published', completed: 'Completed', planning: 'In planning' };

  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function listSection(label, values) {
    if (!Array.isArray(values) || !values.length) return '';
    return '<div class="project-detail"><b>' + label + '</b><span>' + values.map(esc).join(', ') + '</span></div>';
  }

  function linkList(links) {
    if (!Array.isArray(links) || !links.length) return '';
    return '<div class="project-detail"><b>Links</b><span class="project-links">' + links.map(function (link) {
      if (!link || !link.label || !link.url || !/^https?:\/\//i.test(link.url)) return '';
      return '<a href="' + esc(link.url) + '">' + esc(link.label) + '</a>';
    }).filter(Boolean).join(' · ') + '</span></div>';
  }

  function render(project) {
    var status = statusNames[project.status] ? project.status : 'active';
    var details = project.description ? '<p class="project-description">' + esc(project.description) + '</p>' : '';
    if (project.period) details += '<div class="project-detail"><b>Period</b><span>' + esc(project.period) + '</span></div>';
    details += listSection('Funders', project.funders);
    details += listSection('Team', project.team);
    details += listSection('Partners', project.partners);
    details += listSection('Outcomes', project.outcomes);
    details += linkList(project.links);
    return '<article class="project-card"><div class="project-heading"><h2>' + esc(project.title || 'Untitled project') + '</h2><span class="tag ' + status + '">' + statusNames[status] + '</span></div>' +
      '<p class="project-summary">' + esc(project.summary || '') + '</p>' + details + '</article>';
  }

  fetch('data/projects.json')
    .then(function (response) { if (!response.ok) throw new Error(response.status); return response.json(); })
    .then(function (projects) {
      root.innerHTML = Array.isArray(projects) && projects.length ? projects.map(render).join('') : '<p class="empty-state">Projects will be listed here soon.</p>';
    })
    .catch(function () { root.innerHTML = '<p class="empty-state">Projects could not be loaded. Please try again later.</p>'; });
})();
