/**
 * Al-Noor Admin – Demo only (no backend)
 */

// ---------- Data ----------
let products = [
  { id: 1, name: "Industrial Circuit Breaker 100A", category: "electrical", image: "https://picsum.photos/seed/breaker1/100/100" },
  { id: 2, name: "LED High-Bay Light 150W", category: "electrical", image: "https://picsum.photos/seed/ledlight2/100/100" },
  { id: 3, name: "Centrifugal Pump 50 m3/h", category: "mechanical", image: "https://picsum.photos/seed/pump3/100/100" },
  { id: 4, name: "Safety Helmet (EN 397)", category: "safety", image: "https://picsum.photos/seed/helmet5/100/100" },
  { id: 5, name: "Cordless Impact Driver Set", category: "tools", image: "https://picsum.photos/seed/tools7/100/100" }
];

let team = [
  { id: 1, name: "Ahmed Al-Farsi", title: "General Manager", photo: "https://picsum.photos/seed/manager1/100/100" },
  { id: 2, name: "Sara Al-Harbi", title: "Sales Director", photo: "https://picsum.photos/seed/salesdir2/100/100" },
  { id: 3, name: "Khalid Al-Otaibi", title: "Technical Manager", photo: "https://picsum.photos/seed/techmgr3/100/100" },
  { id: 4, name: "Fatima Al-Zahrani", title: "Logistics Coordinator", photo: "https://picsum.photos/seed/logistics4/100/100" }
];

let clients = [
  { id: 1, name: "Client One", desc: "Industrial operator – Eastern Province", logo: "https://picsum.photos/seed/client1/100/100" },
  { id: 2, name: "Client Two", desc: "Construction group – Riyadh", logo: "https://picsum.photos/seed/client2/100/100" },
  { id: 3, name: "Client Three", desc: "Petrochemical facility", logo: "https://picsum.photos/seed/client3/100/100" },
  { id: 4, name: "Client Four", desc: "Power sector contractor", logo: "https://picsum.photos/seed/client4/100/100" }
];

let projectsList = [
  { id: 1, title: "Project Alpha – Eastern Province", desc: "Electrical and safety materials supply." },
  { id: 2, title: "Project Beta – Riyadh Region", desc: "Mechanical package for construction site." },
  { id: 3, title: "Project Gamma – Western Region", desc: "PPE and consumables support." }
];

let rfqs = [
  { id: 1, ref: "RFQ-2025-001", date: "2025-12-15", name: "Ahmed M.", company: "Placeholder Co. 1", email: "ahmed@example.com", phone: "+966 50 000 0001", status: "New",
    description: "Need 50x Circuit Breaker 100A and 20x LED High-Bay 150W for warehouse project.\nDelivery to Dammam.\nPreferred lead time: 2 weeks.", file: "BOQ_Warehouse.pdf" },
  { id: 2, ref: "RFQ-2025-002", date: "2025-12-14", name: "Sara K.", company: "Placeholder Co. 2", email: "sara@example.com", phone: "+966 50 000 0002", status: "In progress",
    description: "Safety helmets (EN 397) qty 200, full body harness qty 50.\nUrgent for construction site in Riyadh.\nPlease quote with delivery to site.", file: "PPE_List.xlsx" },
  { id: 3, ref: "RFQ-2025-003", date: "2025-12-12", name: "Khalid R.", company: "Placeholder Co. 3", email: "khalid@example.com", phone: "+966 50 000 0003", status: "Quoted",
    description: "Centrifugal pumps 50 m³/h – 4 units.\nStainless ball valves DN50 – 12 units.\nFor petrochemical maintenance shutdown.", file: "" }
];
let currentRfqId = null;

let nextId = { product: 10, team: 10, client: 10, project: 10 };

// ---------- Helpers ----------
function esc(s) {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function toast(msg) {
  const el = document.getElementById("toast");
  const body = document.getElementById("toastMsg");
  if (body) body.textContent = msg || "Saved (demo only).";
  if (el && window.bootstrap) {
    bootstrap.Toast.getOrCreateInstance(el).show();
  }
}

function updateStats() {
  const set = (id, n) => { const e = document.getElementById(id); if (e) e.textContent = n; };
  set("statProducts", products.length);
  set("statTeam", team.length);
  set("statClients", clients.length);
  set("statRfq", rfqs.length);
}

// ---------- Navigation ----------
function showPage(name) {
  document.querySelectorAll(".admin-page").forEach((p) => p.classList.remove("active"));
  const page = document.getElementById("page-" + name);
  if (page) page.classList.add("active");

  document.querySelectorAll(".sidebar-link[data-page]").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("data-page") === name);
  });

  closeSidebar();
}

function openSidebar() {
  document.getElementById("sidebar")?.classList.add("open");
  document.getElementById("sidebarOverlay")?.classList.add("show");
}

function closeSidebar() {
  document.getElementById("sidebar")?.classList.remove("open");
  document.getElementById("sidebarOverlay")?.classList.remove("show");
}

// ---------- Render tables ----------
function renderProducts() {
  const body = document.getElementById("productsBody");
  if (!body) return;
  body.innerHTML = products.map((p) => `
    <tr>
      <td><img class="thumb" src="${esc(p.image)}" alt=""></td>
      <td>${esc(p.name)}</td>
      <td><span class="badge text-bg-secondary">${esc(p.category)}</span></td>
      <td>
        <button type="button" class="btn btn-sm btn-outline-primary me-1" data-edit-product="${p.id}"><i class="bi bi-pencil"></i></button>
        <button type="button" class="btn btn-sm btn-outline-danger" data-del-product="${p.id}"><i class="bi bi-trash"></i></button>
      </td>
    </tr>
  `).join("");
}

function renderTeam() {
  const body = document.getElementById("teamBody");
  if (!body) return;
  body.innerHTML = team.map((t) => `
    <tr>
      <td><img class="thumb-circle" src="${esc(t.photo)}" alt=""></td>
      <td>${esc(t.name)}</td>
      <td>${esc(t.title)}</td>
      <td>
        <button type="button" class="btn btn-sm btn-outline-primary me-1" data-edit-team="${t.id}"><i class="bi bi-pencil"></i></button>
        <button type="button" class="btn btn-sm btn-outline-danger" data-del-team="${t.id}"><i class="bi bi-trash"></i></button>
      </td>
    </tr>
  `).join("");
}

function renderClients() {
  const body = document.getElementById("clientsBody");
  if (!body) return;
  body.innerHTML = clients.map((c) => `
    <tr>
      <td><img class="thumb" src="${esc(c.logo)}" alt=""></td>
      <td>${esc(c.name)}</td>
      <td class="small text-muted">${esc(c.desc)}</td>
      <td>
        <button type="button" class="btn btn-sm btn-outline-primary me-1" data-edit-client="${c.id}"><i class="bi bi-pencil"></i></button>
        <button type="button" class="btn btn-sm btn-outline-danger" data-del-client="${c.id}"><i class="bi bi-trash"></i></button>
      </td>
    </tr>
  `).join("");
}

function renderProjects() {
  const body = document.getElementById("projectsBody");
  if (!body) return;
  body.innerHTML = projectsList.map((p) => `
    <tr>
      <td>${esc(p.title)}</td>
      <td class="small text-muted">${esc(p.desc)}</td>
      <td>
        <button type="button" class="btn btn-sm btn-outline-primary me-1" data-edit-project="${p.id}"><i class="bi bi-pencil"></i></button>
        <button type="button" class="btn btn-sm btn-outline-danger" data-del-project="${p.id}"><i class="bi bi-trash"></i></button>
      </td>
    </tr>
  `).join("");
}

function rfqBadge(s) {
  if (s === "New") return "text-bg-warning";
  if (s === "In progress") return "text-bg-info";
  return "text-bg-success";
}

function updateRfqCounts() {
  const set = (id, n) => { const e = document.getElementById(id); if (e) e.textContent = n; };
  set("rfqCountAll", rfqs.length);
  set("rfqCountNew", rfqs.filter((r) => r.status === "New").length);
  set("rfqCountProgress", rfqs.filter((r) => r.status === "In progress").length);
  set("rfqCountQuoted", rfqs.filter((r) => r.status === "Quoted").length);
}

function renderRfq() {
  const body = document.getElementById("rfqBody");
  if (!body) return;
  const filter = document.getElementById("rfqStatusFilter")?.value || "all";
  const list = filter === "all" ? rfqs : rfqs.filter((r) => r.status === filter);

  if (list.length === 0) {
    body.innerHTML = `<tr><td colspan="7" class="text-center text-muted py-4">No requests for this filter.</td></tr>`;
    updateRfqCounts();
    return;
  }

  body.innerHTML = list.map((r) => {
    const summary = (r.description || "").split("\\n")[0];
    const short = summary.length > 48 ? summary.slice(0, 48) + "…" : summary;
    return `
    <tr>
      <td class="small fw-semibold text-primary">${esc(r.ref || ("RFQ-" + r.id))}</td>
      <td class="small">${esc(r.date)}</td>
      <td>
        <div class="fw-semibold">${esc(r.company)}</div>
        <div class="small text-muted">${esc(r.name)}</div>
      </td>
      <td class="small">
        <div>${esc(r.email)}</div>
        <div class="text-muted">${esc(r.phone)}</div>
      </td>
      <td class="small text-muted">${esc(short)}</td>
      <td><span class="badge ${rfqBadge(r.status)}">${esc(r.status)}</span></td>
      <td>
        <button type="button" class="btn btn-sm btn-outline-primary" data-view-rfq="${r.id}" title="View details">
          <i class="bi bi-eye"></i> View
        </button>
      </td>
    </tr>`;
  }).join("");
  updateRfqCounts();
}

function viewRfq(id) {
  const r = rfqs.find((x) => x.id === id);
  if (!r) return;
  currentRfqId = id;
  document.getElementById("rfqViewRef").textContent = r.ref || ("RFQ-" + r.id);
  document.getElementById("rfqViewDate").textContent = r.date || "—";
  document.getElementById("rfqViewStatus").innerHTML = `<span class="badge ${rfqBadge(r.status)}">${esc(r.status)}</span>`;
  document.getElementById("rfqViewName").textContent = r.name || "—";
  document.getElementById("rfqViewCompany").textContent = r.company || "—";
  const emailEl = document.getElementById("rfqViewEmail");
  if (emailEl) {
    emailEl.textContent = r.email || "—";
    emailEl.href = r.email ? ("mailto:" + r.email) : "#";
  }
  document.getElementById("rfqViewPhone").textContent = r.phone || "—";
  document.getElementById("rfqViewDesc").textContent = r.description || "No description provided.";
  const fileEl = document.getElementById("rfqViewFile");
  if (fileEl) {
    if (r.file) {
      fileEl.innerHTML = `<i class="bi bi-paperclip"></i> <span>${esc(r.file)}</span> <span class="badge text-bg-light text-dark">Demo file</span>`;
    } else {
      fileEl.innerHTML = `<span class="text-muted">No file attached.</span>`;
    }
  }
  openModal("rfqViewModal");
}

function setRfqStatus(status) {
  if (currentRfqId == null) return;
  const r = rfqs.find((x) => x.id === currentRfqId);
  if (!r) return;
  r.status = status;
  renderRfq();
  document.getElementById("rfqViewStatus").innerHTML = `<span class="badge ${rfqBadge(status)}">${esc(status)}</span>`;
  toast("Status updated to \"" + status + "\" (demo).");
}

/** Read selected image file as data URL; show size in pixels */
function bindImageUpload(fileInputId, hiddenId, previewId, infoId, recW, recH) {
  const fileInput = document.getElementById(fileInputId);
  const hidden = document.getElementById(hiddenId);
  const preview = document.getElementById(previewId);
  const info = infoId ? document.getElementById(infoId) : null;
  if (!fileInput) return;
  fileInput.addEventListener("change", () => {
    const file = fileInput.files && fileInput.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alert("Please select an image file (JPG or PNG).");
      fileInput.value = "";
      return;
    }
    const maxBytes = 2 * 1024 * 1024;
    if (file.size > maxBytes) {
      alert("File is larger than 2 MB. Please use a smaller image.");
      fileInput.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (hidden) hidden.value = reader.result;
      if (preview) {
        preview.src = reader.result;
        preview.style.display = "block";
      }
      // Read pixel size
      const img = new Image();
      img.onload = () => {
        if (info) {
          const ok = img.width >= (recW * 0.75) && img.height >= (recH * 0.75);
          const note = ok
            ? `<span class="text-success">Size: ${img.width} × ${img.height} px</span>`
            : `<span class="text-warning">Size: ${img.width} × ${img.height} px — recommended ${recW} × ${recH} px</span>`;
          const kb = (file.size / 1024).toFixed(0);
          info.innerHTML = `${note} · ${kb} KB`;
        }
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function setPreview(previewId, src) {
  const preview = document.getElementById(previewId);
  if (!preview) return;
  if (src) {
    preview.src = src;
    preview.style.display = "block";
  } else {
    preview.src = "";
    preview.style.display = "none";
  }
}

// ---------- Modal helpers ----------
function openModal(id) {
  const el = document.getElementById(id);
  if (el && window.bootstrap) bootstrap.Modal.getOrCreateInstance(el).show();
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el && window.bootstrap) {
    const m = bootstrap.Modal.getInstance(el);
    if (m) m.hide();
  }
}

// ---------- Init ----------
document.addEventListener("DOMContentLoaded", () => {
  // Sidebar nav
  document.querySelectorAll(".sidebar-link[data-page]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      showPage(link.getAttribute("data-page"));
    });
  });

  // Mobile menu
  document.getElementById("menuBtn")?.addEventListener("click", () => {
    const sidebar = document.getElementById("sidebar");
    if (sidebar?.classList.contains("open")) closeSidebar();
    else openSidebar();
  });
  document.getElementById("sidebarOverlay")?.addEventListener("click", closeSidebar);

  // Render
  renderProducts();
  renderTeam();
  renderClients();
  renderProjects();
  renderRfq();
  updateStats();

  // ----- Products -----
  document.getElementById("btnAddProduct")?.addEventListener("click", () => {
    document.getElementById("productModalTitle").textContent = "Add Product";
    document.getElementById("productId").value = "";
    document.getElementById("productNameEn").value = "";
    document.getElementById("productCategory").value = "electrical";
    document.getElementById("productImage").value = "";
    const pf = document.getElementById("productImageFile");
    if (pf) pf.value = "";
    setPreview("productImagePreview", "");
    openModal("productModal");
  });

  document.getElementById("productsBody")?.addEventListener("click", (e) => {
    const editBtn = e.target.closest("[data-edit-product]");
    const delBtn = e.target.closest("[data-del-product]");
    if (editBtn) {
      const id = Number(editBtn.getAttribute("data-edit-product"));
      const item = products.find((p) => p.id === id);
      if (!item) return;
      document.getElementById("productModalTitle").textContent = "Edit Product";
      document.getElementById("productId").value = item.id;
      document.getElementById("productNameEn").value = item.name;
      document.getElementById("productCategory").value = item.category;
      document.getElementById("productImage").value = item.image || "";
      const pf = document.getElementById("productImageFile");
      if (pf) pf.value = "";
      setPreview("productImagePreview", item.image || "");
      openModal("productModal");
    }
    if (delBtn) {
      const id = Number(delBtn.getAttribute("data-del-product"));
      if (!confirm("Delete this product? (Demo)")) return;
      products = products.filter((p) => p.id !== id);
      renderProducts();
      updateStats();
      toast("Product deleted (demo).");
    }
  });

  document.getElementById("productForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("productId").value;
    const data = {
      name: document.getElementById("productNameEn").value.trim(),
      category: document.getElementById("productCategory").value,
      image: document.getElementById("productImage").value.trim() || "https://placehold.co/100x100"
    };
    if (id) {
      const i = products.findIndex((p) => p.id === Number(id));
      if (i >= 0) products[i] = { ...products[i], ...data };
    } else {
      products.push({ id: nextId.product++, ...data });
    }
    renderProducts();
    updateStats();
    closeModal("productModal");
    toast("Product saved (demo).");
  });

  // ----- Team -----
  document.getElementById("btnAddTeam")?.addEventListener("click", () => {
    document.getElementById("teamModalTitle").textContent = "Add Team Member";
    document.getElementById("teamId").value = "";
    document.getElementById("teamName").value = "";
    document.getElementById("teamTitle").value = "";
    document.getElementById("teamPhoto").value = "";
    const tf = document.getElementById("teamPhotoFile");
    if (tf) tf.value = "";
    setPreview("teamPhotoPreview", "");
    openModal("teamModal");
  });

  document.getElementById("teamBody")?.addEventListener("click", (e) => {
    const editBtn = e.target.closest("[data-edit-team]");
    const delBtn = e.target.closest("[data-del-team]");
    if (editBtn) {
      const id = Number(editBtn.getAttribute("data-edit-team"));
      const item = team.find((t) => t.id === id);
      if (!item) return;
      document.getElementById("teamModalTitle").textContent = "Edit Team Member";
      document.getElementById("teamId").value = item.id;
      document.getElementById("teamName").value = item.name;
      document.getElementById("teamTitle").value = item.title;
      document.getElementById("teamPhoto").value = item.photo || "";
      const tf = document.getElementById("teamPhotoFile");
      if (tf) tf.value = "";
      setPreview("teamPhotoPreview", item.photo || "");
      openModal("teamModal");
    }
    if (delBtn) {
      const id = Number(delBtn.getAttribute("data-del-team"));
      if (!confirm("Delete this member? (Demo)")) return;
      team = team.filter((t) => t.id !== id);
      renderTeam();
      updateStats();
      toast("Member deleted (demo).");
    }
  });

  document.getElementById("teamForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("teamId").value;
    const data = {
      name: document.getElementById("teamName").value.trim(),
      title: document.getElementById("teamTitle").value.trim(),
      photo: document.getElementById("teamPhoto").value.trim() || "https://placehold.co/100x100"
    };
    if (id) {
      const i = team.findIndex((t) => t.id === Number(id));
      if (i >= 0) team[i] = { ...team[i], ...data };
    } else {
      team.push({ id: nextId.team++, ...data });
    }
    renderTeam();
    updateStats();
    closeModal("teamModal");
    toast("Member saved (demo).");
  });

  // ----- Clients -----
  document.getElementById("btnAddClient")?.addEventListener("click", () => {
    document.getElementById("clientModalTitle").textContent = "Add Client";
    document.getElementById("clientId").value = "";
    document.getElementById("clientName").value = "";
    document.getElementById("clientDesc").value = "";
    document.getElementById("clientLogo").value = "";
    const cf = document.getElementById("clientLogoFile");
    if (cf) cf.value = "";
    setPreview("clientLogoPreview", "");
    openModal("clientModal");
  });

  document.getElementById("clientsBody")?.addEventListener("click", (e) => {
    const editBtn = e.target.closest("[data-edit-client]");
    const delBtn = e.target.closest("[data-del-client]");
    if (editBtn) {
      const id = Number(editBtn.getAttribute("data-edit-client"));
      const item = clients.find((c) => c.id === id);
      if (!item) return;
      document.getElementById("clientModalTitle").textContent = "Edit Client";
      document.getElementById("clientId").value = item.id;
      document.getElementById("clientName").value = item.name;
      document.getElementById("clientDesc").value = item.desc || "";
      document.getElementById("clientLogo").value = item.logo || "";
      const cf = document.getElementById("clientLogoFile");
      if (cf) cf.value = "";
      setPreview("clientLogoPreview", item.logo || "");
      openModal("clientModal");
    }
    if (delBtn) {
      const id = Number(delBtn.getAttribute("data-del-client"));
      if (!confirm("Delete this client? (Demo)")) return;
      clients = clients.filter((c) => c.id !== id);
      renderClients();
      updateStats();
      toast("Client deleted (demo).");
    }
  });

  document.getElementById("clientForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("clientId").value;
    const data = {
      name: document.getElementById("clientName").value.trim(),
      desc: document.getElementById("clientDesc").value.trim(),
      logo: document.getElementById("clientLogo").value.trim() || "https://placehold.co/100x100"
    };
    if (id) {
      const i = clients.findIndex((c) => c.id === Number(id));
      if (i >= 0) clients[i] = { ...clients[i], ...data };
    } else {
      clients.push({ id: nextId.client++, ...data });
    }
    renderClients();
    updateStats();
    closeModal("clientModal");
    toast("Client saved (demo).");
  });

  // ----- Projects -----
  document.getElementById("btnAddProject")?.addEventListener("click", () => {
    document.getElementById("projectModalTitle").textContent = "Add Project";
    document.getElementById("projectId").value = "";
    document.getElementById("projectTitle").value = "";
    document.getElementById("projectDesc").value = "";
    openModal("projectModal");
  });

  document.getElementById("projectsBody")?.addEventListener("click", (e) => {
    const editBtn = e.target.closest("[data-edit-project]");
    const delBtn = e.target.closest("[data-del-project]");
    if (editBtn) {
      const id = Number(editBtn.getAttribute("data-edit-project"));
      const item = projectsList.find((p) => p.id === id);
      if (!item) return;
      document.getElementById("projectModalTitle").textContent = "Edit Project";
      document.getElementById("projectId").value = item.id;
      document.getElementById("projectTitle").value = item.title;
      document.getElementById("projectDesc").value = item.desc || "";
      openModal("projectModal");
    }
    if (delBtn) {
      const id = Number(delBtn.getAttribute("data-del-project"));
      if (!confirm("Delete this project? (Demo)")) return;
      projectsList = projectsList.filter((p) => p.id !== id);
      renderProjects();
      toast("Project deleted (demo).");
    }
  });

  document.getElementById("projectForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("projectId").value;
    const data = {
      title: document.getElementById("projectTitle").value.trim(),
      desc: document.getElementById("projectDesc").value.trim()
    };
    if (id) {
      const i = projectsList.findIndex((p) => p.id === Number(id));
      if (i >= 0) projectsList[i] = { ...projectsList[i], ...data };
    } else {
      projectsList.push({ id: nextId.project++, ...data });
    }
    renderProjects();
    closeModal("projectModal");
    toast("Project saved (demo).");
  });

  // Settings
  document.getElementById("settingsForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    toast("Settings saved (demo).");
  });

  // Image file uploads (preview + pixel size info)
  bindImageUpload("productImageFile", "productImage", "productImagePreview", "productImageInfo", 800, 600);
  bindImageUpload("teamPhotoFile", "teamPhoto", "teamPhotoPreview", "teamPhotoInfo", 400, 400);
  bindImageUpload("clientLogoFile", "clientLogo", "clientLogoPreview", "clientLogoInfo", 300, 200);

  // RFQ View + filter + status actions
  document.getElementById("rfqBody")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-view-rfq]");
    if (!btn) return;
    viewRfq(Number(btn.getAttribute("data-view-rfq")));
  });
  document.getElementById("rfqStatusFilter")?.addEventListener("change", renderRfq);
  document.getElementById("rfqMarkProgress")?.addEventListener("click", () => setRfqStatus("In progress"));
  document.getElementById("rfqMarkQuoted")?.addEventListener("click", () => setRfqStatus("Quoted"));
});
