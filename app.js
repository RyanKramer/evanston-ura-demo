// Evanston Urban Renewal Agency — Community Service Roster Interactive Prototype
// Built by DynamicDuo LLC (Eagle Mountain, UT) — Aligned with RFP & Addendum No. 1
(function () {
  "use strict";

  const FLAG_LABELS = {
    no_minors: "No contact with minors",
    no_vulnerable: "No vulnerable adults",
    no_cash: "No cash or medications",
    no_driving: "No driving"
  };

  let currentLang = "en";
  let currentLinkedRef = null;
  let videoWatched = false;
  let quizPassed = false;
  let guardianVerified = false;
  let videoTimer = null;

  const i18n = {
    en: {
      skip: "Skip to main content",
      proto_badge: "INTERACTIVE PROTOTYPE",
      proto_desc: "DynamicDuo LLC · Aligned with Evanston URA RFP & Addendum No. 1 (Illustrative sample data)",
      brand_title: "Uinta County Community Service Roster",
      brand_sub: "Evanston Urban Renewal Agency · 1200 Main Street, Evanston, WY",
      btn_verify_top: "Verify Certificate",
      btn_new_ref: "Register Participant",
      hero_eyebrow: "UINTA COUNTY, WYOMING · PILOT TARGET: APRIL 2027",
      hero_title: "Serve your community. Get your hours verified cleanly.",
      hero_lead: "One secure, bilingual portal connecting Uinta County courts, probation, DFS, and schools with approved providers — featuring referral-first registration, 4-flag round-robin routing, orientation checks, guardian verification, and privacy-safe certificate lookup.",
      translation_note: "Bilingual EN/ES interface ready for Agency-supplied official Spanish translations via exportable language files (Addendum No. 1, A8).",
      stat_providers: "Approved Pilot Providers",
      stat_referrals: "Active Referrals",
      stat_pending: "Awaiting / Pending",
      stat_security: "Role-Based & Juvenile Privacy",
      tab_authority: "Referring Authority",
      tab_intake: "Participant Portal",
      tab_providers: "Rotation & Providers",
      tab_supervisor: "Provider Portal",
      tab_admin: "Admin & Security",
      tab_verify: "Public Cert Check",
      p1_title: "Referring Authority Portal — Referral-First Creation & Oversight",
      p1_desc: "Courts, probation, DFS, and schools create referrals first with locked hours, deadlines, and the 4 restriction flags. Each authority sees only its own referrals (MFA-protected).",
      btn_export_csv: "Export CSV",
      ref_create_title: "Create New Referral & Referral Slip",
      ref_create_sub: "Generates a unique referral number. Participants link to this record using Referral # + Date of Birth; hours and restriction flags cannot be edited by the participant.",
      lbl_authority: "Referring Authority",
      lbl_case: "Case / Docket Number",
      lbl_part_name: "Participant Full Name",
      lbl_dob: "Date of Birth (for linking)",
      lbl_hours: "Hours Ordered (Locked)",
      lbl_deadline: "Completion Deadline (Locked)",
      lbl_4flags: "Official Restriction Flags (4 RFP Flags — Locked to Referral)",
      flag_minors: "No contact with minors",
      flag_vulnerable: "No vulnerable adults",
      flag_cash: "No cash or medications",
      flag_driving: "No driving",
      btn_issue_ref: "Issue Referral & Generate Slip",
      ref_list_title: "Your Agency's Referrals",
      multi_ref_note: "Supports multiple active referrals per participant (e.g., Maria Morales has 2 separate referrals tracked independently).",
      p2_title: "Participant Portal — 4-Step Guided Flow",
      p2_desc: "Step 1: Link Referral (# + DOB) → Step 2: Orientation Video & 100% Quiz → Step 3: Questionnaire & Waiver (with Guardian Verification for minors) → Step 4: Matched.",
      quick_samples: "Quick-test scenarios:",
      s1_title: "Step 1: Link Your Referral",
      lbl_ref_num: "Unique Referral Number",
      btn_link_ref: "Verify & Link Referral",
      s2_title: "Step 2: Orientation Video & Comprehension Check",
      s2_sub: "Participant must watch all chapters to the end (fast-forward disabled) and score 100% on the 4-question check. Unlimited retakes allowed.",
      btn_play_video: "Play Orientation Video",
      quiz_title: "Orientation Check (4 Questions — 100% Required, Unlimited Retakes)",
      s3_title: "Step 3: Availability, Preferences & Waiver",
      s3_sub: "Questionnaire details (availability, transportation, ADA/accommodations) are shared with the Admin for manual reassignment if needed — never used to auto-exclude providers.",
      lbl_phone: "Mobile Phone (SMS / Email Alerts)",
      lbl_transport: "Transportation",
      lbl_avail: "Weekly Availability",
      lbl_ada: "Physical Limitations / ADA Notes",
      waiver_ack: "I agree to the Participant Waiver & Release and will contact my assigned provider within 7 days.",
      lbl_esign: "Participant Typed E-Signature",
      btn_submit_match: "Complete Steps 1–2 to Unlock Assignment",
      p3_title: "Approved Providers & 4-Flag Round-Robin Queue",
      p3_desc: "Automatic round-robin screens strictly on the 4 official restriction flags and available capacity (Addendum No. 1, A3). Participants who cannot be placed enter the Awaiting Assignment queue.",
      p4_title: "Provider Portal — Acknowledgments, Shift Verification & Youth Attestation",
      p4_desc: "Named supervisors and backup accounts acknowledge new assignments within 3 business days, log shifts within 48 hours, and never see case numbers or offense details (MFA-protected).",
      p5_title: "Administrator Console — Screening Matrix, Content Editor & Security",
      p5_desc: "No-code screening matrix and form/text editor for the program coordinator, plus MFA, lockout policy, 3-year retention rules, and juvenile-view audit logging.",
      p6_title: "Public Certificate Verification (Privacy-Scoped)",
      p6_desc: "Enter a certificate number to confirm authenticity. Per Addendum No. 1 (A6), adult certificates show first name + last initial, hours, and date; minor certificates show ONLY valid/void status and completion date."
    },
    es: {
      skip: "Saltar al contenido principal",
      proto_badge: "PROTOTIPO INTERACTIVO",
      proto_desc: "DynamicDuo LLC · Alineado con el RFP y Adenda N.º 1 de Evanston URA (Datos de ejemplo)",
      brand_title: "Registro de Servicio Comunitario del Condado de Uinta",
      brand_sub: "Agencia de Renovación Urbana de Evanston · 1200 Main Street, Evanston, WY",
      btn_verify_top: "Verificar Certificado",
      btn_new_ref: "Registrar Participante",
      hero_eyebrow: "CONDADO DE UINTA, WYOMING · PILOTO: ABRIL 2027",
      hero_title: "Sirve a tu comunidad. Verifica tus horas con claridad.",
      hero_lead: "Un portal bilingüe y seguro que conecta a los tribunales, libertad condicional, DFS y escuelas del Condado de Uinta con proveedores aprobados — con registro por referencia, rotación con 4 restricciones, video de orientación y verificación de certificados.",
      translation_note: "Interfaz bilingüe EN/ES lista para las traducciones oficiales en español proporcionadas por la Agencia (Adenda N.º 1, A8).",
      stat_providers: "Proveedores Piloto Aprobados",
      stat_referrals: "Referencias Activas",
      stat_pending: "En Espera / Pendientes",
      stat_security: "Roles y Privacidad Juvenil",
      tab_authority: "Autoridad Remitente",
      tab_intake: "Portal del Participante",
      tab_providers: "Rotación y Proveedores",
      tab_supervisor: "Portal del Proveedor",
      tab_admin: "Admin y Seguridad",
      tab_verify: "Verificar Certificado",
      p1_title: "Portal de Autoridad Remitente — Referencias y Seguimiento",
      p1_desc: "Tribunales, libertad condicional, DFS y escuelas crean la referencia primero con horas, fecha límite y las 4 banderas de restricción bloqueadas.",
      btn_export_csv: "Exportar CSV",
      ref_create_title: "Crear Nueva Referencia y Comprobante",
      ref_create_sub: "Genera un número único de referencia. El participante vincula su registro usando Número de Referencia + Fecha de Nacimiento.",
      lbl_authority: "Autoridad Remitente",
      lbl_case: "Número de Caso",
      lbl_part_name: "Nombre Completo del Participante",
      lbl_dob: "Fecha de Nacimiento",
      lbl_hours: "Horas Ordenadas (Bloqueadas)",
      lbl_deadline: "Fecha Límite (Bloqueada)",
      lbl_4flags: "Banderas Oficiales de Restricción (4 Banderas del RFP)",
      flag_minors: "Sin contacto con menores",
      flag_vulnerable: "Sin adultos vulnerables",
      flag_cash: "Sin efectivo ni medicamentos",
      flag_driving: "Sin conducir",
      btn_issue_ref: "Emitir Referencia y Comprobante",
      ref_list_title: "Referencias de su Agencia",
      multi_ref_note: "Admite múltiples referencias activas por participante con seguimiento independiente de horas.",
      p2_title: "Portal del Participante — Flujo Guiado de 4 Pasos",
      p2_desc: "Paso 1: Vincular Referencia (# + Fecha de Nac.) → Paso 2: Video y Cuestionario 100% → Paso 3: Formulario y Exención (con verificación de tutor para menores) → Paso 4: Asignado.",
      quick_samples: "Escenarios de prueba rápida:",
      s1_title: "Paso 1: Vincular tu Referencia",
      lbl_ref_num: "Número Único de Referencia",
      btn_link_ref: "Verificar y Vincular Referencia",
      s2_title: "Paso 2: Video de Orientación y Evaluación",
      s2_sub: "Debes ver todos los capítulos hasta el final y obtener 100% en las 4 preguntas. Intentos ilimitados.",
      btn_play_video: "Reproducir Video de Orientación",
      quiz_title: "Verificación de Orientación (4 Preguntas — 100% Requerido)",
      s3_title: "Paso 3: Disponibilidad, Preferencias y Exención",
      s3_sub: "Los detalles del cuestionario se muestran al Administrador para reasignación manual si es necesario.",
      lbl_phone: "Teléfono Móvil (Alertas SMS / Correo)",
      lbl_transport: "Transporte",
      lbl_avail: "Disponibilidad Semanal",
      lbl_ada: "Limitaciones Físicas / Acomodaciones ADA",
      waiver_ack: "Acepto la Exención de Participante y contactaré a mi proveedor asignado en un plazo de 7 días.",
      lbl_esign: "Firma Electrónica del Participante",
      btn_submit_match: "Completa los Pasos 1 y 2 para Desbloquear",
      p3_title: "Proveedores Aprobados y Rotación con 4 Restricciones",
      p3_desc: "La rotación automática filtra únicamente por las 4 banderas oficiales de restricción y la capacidad disponible (Adenda N.º 1, A3).",
      p4_title: "Portal del Proveedor — Turnos y Atestación Juvenil",
      p4_desc: "Supervisores nombrados confirman asignaciones en 3 días hábiles y registran horas en 48 horas sin ver números de caso.",
      p5_title: "Consola de Administrador — Matriz, Editor y Seguridad",
      p5_desc: "Matriz de restricciones configurable sin programador, editor de textos, MFA, retención de 3 años y registro de auditoría juvenil.",
      p6_title: "Verificación Pública de Certificados (Privacidad Protegida)",
      p6_desc: "Ingresa un número de certificado. Adultos muestran primer nombre + inicial del apellido, horas y fecha; menores muestran SOLO validez y fecha."
    }
  };

  // Initial approved pilot providers (per RFP page 2)
  const providers = [
    {
      id: "city",
      name: "City of Evanston (Public Works)",
      supervisor: "M. Alvarez (Backup: T. Brooks)",
      phone: "(307) 783-6450",
      capacity: 6,
      assigned: 2,
      queueRank: 1,
      excludes: { no_minors: false, no_vulnerable: false, no_cash: false, no_driving: false }
    },
    {
      id: "parks",
      name: "Evanston Parks & Recreation",
      supervisor: "D. Jensen (Backup: K. Reed)",
      phone: "(307) 789-1770",
      capacity: 6,
      assigned: 3,
      queueRank: 2,
      excludes: { no_minors: true, no_vulnerable: false, no_cash: false, no_driving: false }
    },
    {
      id: "ura",
      name: "Evanston Urban Renewal Agency (URA)",
      supervisor: "L. Porter (Backup: J. Slater)",
      phone: "(307) 783-6300",
      capacity: 4,
      assigned: 1,
      queueRank: 3,
      excludes: { no_minors: false, no_vulnerable: false, no_cash: false, no_driving: false }
    },
    {
      id: "chamber",
      name: "Evanston Chamber of Commerce",
      supervisor: "R. Miller (Backup: S. Hayes)",
      phone: "(307) 783-0370",
      capacity: 3,
      assigned: 1,
      queueRank: 4,
      excludes: { no_minors: false, no_vulnerable: false, no_cash: true, no_driving: false }
    },
    {
      id: "senior",
      name: "Uinta Senior Services",
      supervisor: "B. Olsen (Backup: P. Ward)",
      phone: "(307) 789-9833",
      capacity: 4,
      assigned: 2,
      queueRank: 5,
      excludes: { no_minors: false, no_vulnerable: true, no_cash: false, no_driving: true }
    },
    {
      id: "health",
      name: "Evanston Regional Hospital (Grounds)",
      supervisor: "C. Patel (Backup: M. Diaz)",
      phone: "(307) 789-3636",
      capacity: 3,
      assigned: 2,
      queueRank: 6,
      excludes: { no_minors: false, no_vulnerable: true, no_cash: true, no_driving: false }
    },
    {
      id: "school1",
      name: "Uinta County School District #1 Facilities",
      supervisor: "G. Wallace (Backup: N. Ortiz)",
      phone: "(307) 789-7571",
      capacity: 4,
      assigned: 1,
      queueRank: 7,
      excludes: { no_minors: true, no_vulnerable: false, no_cash: false, no_driving: false }
    }
  ];

  // Referrals (includes multi-referral participant Maria Morales, minor, and restricted queue test)
  const referrals = [
    {
      refNum: "REF-2027-1038",
      caseNum: "CR-2027-0118",
      authority: "Third Judicial District Court",
      participant: "Maria Morales",
      dob: "1994-08-22",
      minor: false,
      hoursOrdered: 30,
      hoursCompleted: 18,
      deadline: "2027-05-30",
      flags: ["no_driving"],
      providerId: "city",
      acknowledged: true,
      status: "On Track",
      questionnaire: { avail: "Weekdays after 4pm", transport: "Walk or bike only", ada: "None" }
    },
    {
      refNum: "REF-2027-1039",
      caseNum: "MC-2027-0084",
      authority: "Evanston Municipal Court",
      participant: "Maria Morales",
      dob: "1994-08-22",
      minor: false,
      hoursOrdered: 16,
      hoursCompleted: 4,
      deadline: "2027-06-15",
      flags: [],
      providerId: "ura",
      acknowledged: false,
      status: "On Track",
      questionnaire: { avail: "Saturdays", transport: "Walk or bike only", ada: "None" }
    },
    {
      refNum: "REF-2027-1040",
      caseNum: "JV-2027-0029",
      authority: "Juvenile Probation — Uinta County",
      participant: "Lucas Navarro",
      dob: "2011-03-11",
      minor: true,
      hoursOrdered: 20,
      hoursCompleted: 8,
      deadline: "2027-06-01",
      flags: ["no_cash"],
      providerId: "parks",
      acknowledged: true,
      status: "On Track",
      questionnaire: { avail: "Tue/Thu 3:30–6pm", transport: "Guardian drop-off/pick-up", ada: "Youth time limit (4h max)" }
    },
    {
      refNum: "REF-2027-1041",
      caseNum: "CR-2027-0205",
      authority: "Third Judicial District Court",
      participant: "Devon Price",
      dob: "1996-11-04",
      minor: false,
      hoursOrdered: 24,
      hoursCompleted: 0,
      deadline: "2027-06-20",
      flags: ["no_minors", "no_cash"],
      providerId: null,
      acknowledged: false,
      status: "Not Registered",
      questionnaire: null
    },
    {
      refNum: "REF-2027-1042",
      caseNum: "JV-2027-0041",
      authority: "Juvenile Probation — Uinta County",
      participant: "Sofia Delgado",
      dob: "2010-09-19",
      minor: true,
      hoursOrdered: 16,
      hoursCompleted: 0,
      deadline: "2027-06-30",
      flags: ["no_driving"],
      providerId: null,
      acknowledged: false,
      status: "Not Registered",
      questionnaire: null
    },
    {
      refNum: "REF-2027-1045",
      caseNum: "CR-2027-0311",
      authority: "Third Judicial District Court",
      participant: "Caleb Stone",
      dob: "1989-02-17",
      minor: false,
      hoursOrdered: 40,
      hoursCompleted: 0,
      deadline: "2027-07-10",
      flags: ["no_minors", "no_vulnerable", "no_cash", "no_driving"],
      providerId: null,
      acknowledged: false,
      status: "Awaiting Assignment",
      questionnaire: { avail: "Weekends", transport: "Own vehicle", ada: "Light duty preferred" }
    }
  ];

  const certificates = {
    "CSR-2027-88412": {
      code: "CSR-2027-88412",
      status: "VALID",
      isMinor: false,
      firstName: "Hannah",
      lastInitial: "R.",
      hours: 32,
      completionDate: "2027-05-14"
    },
    "CSR-2027-90115": {
      code: "CSR-2027-90115",
      status: "VALID",
      isMinor: true,
      completionDate: "2027-05-19"
    },
    "CSR-2027-77004": {
      code: "CSR-2027-77004",
      status: "VOID",
      isMinor: false,
      firstName: "Trevor",
      lastInitial: "K.",
      hours: 16,
      completionDate: "2027-04-28"
    }
  };

  const auditLog = [
    { ts: "2027-04-12 09:14 MST", actor: "J. Slater (Admin · MFA)", action: "VIEW_JUVENILE_RECORD — Viewed REF-2027-1040 (Minor)", juvenile: true },
    { ts: "2027-04-12 08:42 MST", actor: "D. Jensen (Parks & Rec · MFA)", action: "VERIFY_SHIFT — 4.0h certified for REF-2027-1040 w/ Youth Attestation", juvenile: true },
    { ts: "2027-04-11 16:05 MST", actor: "3rd District Court Clerk (MFA)", action: "CREATE_REFERRAL — Issued REF-2027-1041 (24h, locked flags: no_minors, no_cash)", juvenile: false },
    { ts: "2027-04-11 14:22 MST", actor: "System Engine", action: "QUEUE_HOLD — REF-2027-1045 placed in Awaiting Assignment (capacity/flags)", juvenile: false }
  ];

  function addAudit(actor, action, juvenile) {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    auditLog.unshift({ ts: "2027-04-12 " + hh + ":" + mm + " MST", actor, action, juvenile: !!juvenile });
    renderAuditLog();
  }

  function isMinorDob(dobStr) {
    if (!dobStr) return false;
    const dob = new Date(dobStr + "T00:00:00");
    const refDate = new Date("2027-04-15T00:00:00");
    let age = refDate.getFullYear() - dob.getFullYear();
    const m = refDate.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && refDate.getDate() < dob.getDate())) age--;
    return age < 18;
  }

  function getProviderById(id) {
    return providers.find(p => p.id === id) || null;
  }

  // Round-robin strictly on 4 restriction flags + capacity (Addendum No. 1, A3)
  function findEligibleProvider(flags) {
    const eligible = providers
      .filter(p => {
        if (p.assigned >= p.capacity) return false;
        for (const f of flags) {
          if (p.excludes[f]) return false;
        }
        return true;
      })
      .sort((a, b) => a.queueRank - b.queueRank);
    return eligible[0] || null;
  }

  function advanceRotation(provider) {
    const maxRank = Math.max(...providers.map(p => p.queueRank));
    provider.queueRank = maxRank + 1;
    provider.assigned += 1;
    // Normalize ranks 1..N
    providers.slice().sort((a, b) => a.queueRank - b.queueRank).forEach((p, i) => { p.queueRank = i + 1; });
  }

  function tryAutoAssignAwaiting() {
    referrals.filter(r => r.status === "Awaiting Assignment").forEach(r => {
      const p = findEligibleProvider(r.flags);
      if (p) {
        r.providerId = p.id;
        r.status = "On Track";
        advanceRotation(p);
        addAudit("System Engine", "AUTO_ASSIGN — " + r.refNum + " assigned from queue to " + p.name, r.minor);
      }
    });
  }

  function switchTab(panelId) {
    document.querySelectorAll(".tab-btn").forEach(btn => {
      const isMatch = btn.getAttribute("aria-controls") === panelId;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-selected", isMatch ? "true" : "false");
    });
    document.querySelectorAll(".tab-panel").forEach(panel => {
      const isMatch = panel.id === panelId;
      panel.classList.toggle("active", isMatch);
      panel.hidden = !isMatch;
    });
  }

  function applyLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.getElementById("lang-en").classList.toggle("active", lang === "en");
    document.getElementById("lang-es").classList.toggle("active", lang === "es");
    document.getElementById("lang-en").setAttribute("aria-pressed", lang === "en" ? "true" : "false");
    document.getElementById("lang-es").setAttribute("aria-pressed", lang === "es" ? "true" : "false");
    const dict = i18n[lang];
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
  }

  function updateStats() {
    document.getElementById("stat-providers").textContent = String(providers.length);
    document.getElementById("stat-referrals").textContent = String(referrals.length);
    const pendingCount = referrals.filter(r => r.status === "Awaiting Assignment" || r.status === "Pending Match").length;
    document.getElementById("stat-pending").textContent = String(pendingCount);
  }

  function renderAuthorityPanel() {
    const alertsBox = document.getElementById("authority-alerts");
    const awaiting = referrals.filter(r => r.status === "Awaiting Assignment").length;
    const pending = referrals.filter(r => r.status === "Pending Match").length;
    const unack = referrals.filter(r => r.providerId && !r.acknowledged).length;
    alertsBox.innerHTML =
      '<div class="alert-card danger"><strong>Awaiting Assignment Queue (' + awaiting + ')</strong>No provider currently matches flags/capacity — Admin alerted for reassignment or capacity update.</div>' +
      '<div class="alert-card"><strong>Pending Unmatched Registrations (' + pending + ')</strong>Held until referring authority confirms or creates the matching referral.</div>' +
      '<div class="alert-card info"><strong>Provider Acknowledgments (' + unack + ' pending)</strong>Providers must acknowledge assignments within 3 business days; missed 7-day participant check-ins auto-notify here.</div>';

    const authVal = document.getElementById("auth-filter").value;
    const statVal = document.getElementById("status-filter").value;
    const tbody = document.getElementById("authority-tbody");
    const filtered = referrals.filter(r =>
      (authVal === "all" || r.authority === authVal) &&
      (statVal === "all" || r.status === statVal)
    );

    tbody.innerHTML = filtered.map(r => {
      const prov = getProviderById(r.providerId);
      const pillCls = r.status === "Complete" || r.status === "On Track" ? "ok" : (r.status === "Awaiting Assignment" || r.status === "Pending Match" ? "pending" : "info");
      const flagsHtml = r.flags.map(f => '<span class="flag-tag">' + FLAG_LABELS[f] + '</span>').join("");
      const minorTag = r.minor ? ' <span class="status-pill pending">Minor</span>' : "";
      return '<tr>' +
        '<td><strong>' + r.refNum + '</strong><br><span style="color:var(--ink-muted);font-size:12px;">' + r.caseNum + '</span></td>' +
        '<td>' + r.participant + minorTag + '<br>' + flagsHtml + '</td>' +
        '<td>' + (prov ? prov.name : '—') + '</td>' +
        '<td><strong>' + r.hoursCompleted + ' / ' + r.hoursOrdered + 'h</strong><br><span style="font-size:11.5px;color:var(--ink-muted);">Due ' + r.deadline + '</span></td>' +
        '<td><span class="status-pill ' + pillCls + '">' + r.status + '</span></td>' +
        '</tr>';
    }).join("");
  }

  function renderProvidersPanel() {
    const awaiting = referrals.filter(r => r.status === "Awaiting Assignment");
    const qBox = document.getElementById("awaiting-queue-box");
    if (awaiting.length) {
      qBox.innerHTML = '<div class="alert-card danger"><strong>Awaiting Assignment Queue (' + awaiting.length + ')</strong>' +
        awaiting.map(r => r.refNum + ' (' + r.participant + ') — Flags: ' + r.flags.map(f => FLAG_LABELS[f]).join(", ") + '. Auto-assigns as soon as an eligible provider has capacity (try adjusting the Admin Screening Matrix).').join("<br>") +
        '</div>';
    } else {
      qBox.innerHTML = '<div class="alert-card info"><strong>Awaiting Assignment Queue (0)</strong>All active registered participants have been placed with an eligible provider.</div>';
    }

    const grid = document.getElementById("provider-grid");
    const sorted = providers.slice().sort((a, b) => a.queueRank - b.queueRank);
    grid.innerHTML = sorted.map(p => {
      const openSlots = Math.max(0, p.capacity - p.assigned);
      const excl = Object.keys(FLAG_LABELS).filter(k => p.excludes[k]);
      const exclHtml = excl.length
        ? excl.map(k => '<span class="flag-tag">Excludes: ' + FLAG_LABELS[k] + '</span>').join("")
        : '<span class="status-pill ok">Accepts all 4 flag profiles</span>';
      return '<div class="provider-card">' +
        '<div class="provider-top">' +
          '<div><div class="provider-name">' + p.name + '</div><div style="font-size:12.5px;color:var(--ink-muted);">Supervisor: ' + p.supervisor + ' · ' + p.phone + '</div></div>' +
          '<span class="queue-badge">Queue #' + p.queueRank + '</span>' +
        '</div>' +
        '<div style="font-size:13px;margin:6px 0;">Capacity: <strong>' + p.assigned + ' / ' + p.capacity + '</strong> (' + openSlots + ' open)</div>' +
        '<div>' + exclHtml + '</div>' +
      '</div>';
    }).join("");
  }

  function renderProviderPortal() {
    const assigned = referrals.filter(r => r.providerId);
    const listEl = document.getElementById("provider-assignments");
    listEl.innerHTML = assigned.map(r => {
      const prov = getProviderById(r.providerId);
      const ackBtn = r.acknowledged
        ? '<span class="status-pill ok">Acknowledged</span>'
        : '<button type="button" class="btn btn-outline btn-sm ack-btn" data-ref="' + r.refNum + '">Acknowledge (3-Day SLA)</button>';
      return '<div class="assign-item">' +
        '<div class="assign-top"><strong>' + r.participant + (r.minor ? ' (Minor · Guardian Pick-Up)' : '') + '</strong>' + ackBtn + '</div>' +
        '<div style="color:var(--ink-muted);font-size:12.5px;">Site: ' + (prov ? prov.name : '') + ' · Hours: <strong>' + r.hoursCompleted + ' / ' + r.hoursOrdered + '</strong> · Ref: ' + r.refNum + '</div>' +
        '<div style="font-size:12px;color:var(--ink-muted);margin-top:3px;">Case # &amp; offense details hidden from providers by RBAC.</div>' +
      '</div>';
    }).join("");

    listEl.querySelectorAll(".ack-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const ref = referrals.find(x => x.refNum === btn.getAttribute("data-ref"));
        if (ref) {
          ref.acknowledged = true;
          addAudit("Provider Supervisor (MFA)", "ACKNOWLEDGE_ASSIGNMENT — " + ref.refNum + " acknowledged within 3 business days", ref.minor);
          renderAll();
        }
      });
    });

    const sel = document.getElementById("sh-ref");
    sel.innerHTML = assigned.map(r => '<option value="' + r.refNum + '">' + r.participant + ' — ' + r.refNum + ' (' + r.hoursCompleted + '/' + r.hoursOrdered + 'h' + (r.minor ? ', MINOR' : '') + ')</option>').join("");
    toggleYouthAttest();
  }

  function toggleYouthAttest() {
    const sel = document.getElementById("sh-ref");
    const ref = referrals.find(r => r.refNum === sel.value);
    const wrap = document.getElementById("youth-attest-wrap");
    wrap.hidden = !(ref && ref.minor);
  }

  function renderAdminConsole() {
    const tbody = document.getElementById("matrix-tbody");
    tbody.innerHTML = providers.map(p => {
      const cb = (flag) => '<input type="checkbox" aria-label="Exclude ' + FLAG_LABELS[flag] + ' for ' + p.name + '" data-pid="' + p.id + '" data-flag="' + flag + '"' + (p.excludes[flag] ? ' checked' : '') + '>';
      return '<tr>' +
        '<td><strong>' + p.name + '</strong></td>' +
        '<td><input type="number" aria-label="Capacity for ' + p.name + '" min="0" max="20" value="' + p.capacity + '" data-cap-pid="' + p.id + '" style="width:56px;padding:4px;"></td>' +
        '<td>' + cb("no_minors") + '</td>' +
        '<td>' + cb("no_vulnerable") + '</td>' +
        '<td>' + cb("no_cash") + '</td>' +
        '<td>' + cb("no_driving") + '</td>' +
      '</tr>';
    }).join("");

    tbody.querySelectorAll("input[data-flag]").forEach(inp => {
      inp.addEventListener("change", () => {
        const p = getProviderById(inp.getAttribute("data-pid"));
        const flag = inp.getAttribute("data-flag");
        if (p) {
          p.excludes[flag] = inp.checked;
          addAudit("J. Slater (Admin · MFA)", "UPDATE_MATRIX — " + p.name + " " + flag + "=" + inp.checked, false);
          tryAutoAssignAwaiting();
          renderAll();
        }
      });
    });
    tbody.querySelectorAll("input[data-cap-pid]").forEach(inp => {
      inp.addEventListener("change", () => {
        const p = getProviderById(inp.getAttribute("data-cap-pid"));
        if (p) {
          p.capacity = Math.max(0, Number(inp.value) || 0);
          addAudit("J. Slater (Admin · MFA)", "UPDATE_CAPACITY — " + p.name + " capacity=" + p.capacity, false);
          tryAutoAssignAwaiting();
          renderAll();
        }
      });
    });

    const reassignEl = document.getElementById("admin-reassignment-list");
    const withQ = referrals.filter(r => r.questionnaire);
    reassignEl.innerHTML = withQ.map(r => {
      const prov = getProviderById(r.providerId);
      return '<div class="assign-item">' +
        '<div class="assign-top"><strong>' + r.participant + ' (' + r.refNum + ')</strong><span class="status-pill info">' + (prov ? prov.name : r.status) + '</span></div>' +
        '<div style="font-size:12.5px;color:var(--ink-muted);">Avail: ' + r.questionnaire.avail + ' · Transport: ' + r.questionnaire.transport + ' · ADA: ' + (r.questionnaire.ada || 'None') + '</div>' +
        (r.minor ? '<button type="button" class="btn btn-outline btn-sm view-juv-btn" data-ref="' + r.refNum + '" style="margin-top:6px;">Open Juvenile Record (Logs Audit)</button>' : '') +
      '</div>';
    }).join("");

    reassignEl.querySelectorAll(".view-juv-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const rNum = btn.getAttribute("data-ref");
        addAudit("J. Slater (Admin · MFA)", "VIEW_JUVENILE_RECORD — Opened confidential juvenile profile " + rNum, true);
      });
    });

    renderAuditLog();
  }

  function renderAuditLog() {
    const el = document.getElementById("audit-log-list");
    el.innerHTML = auditLog.map(e =>
      '<div class="audit-entry' + (e.juvenile ? ' juvenile' : '') + '">' +
      '<div class="audit-ts">' + e.ts + ' · ' + e.actor + '</div>' +
      '<div>' + e.action + '</div>' +
      '</div>'
    ).join("");
  }

  function renderCertificate(code) {
    const out = document.getElementById("cert-output");
    const c = certificates[(code || "").trim().toUpperCase()];
    if (!c) {
      out.innerHTML = '<div class="alert-card danger"><strong>Certificate Not Found</strong>No certificate matches "' + code + '".</div>';
      return;
    }
    const statusCls = c.status === "VALID" ? "ok" : "danger";
    if (c.isMinor) {
      out.innerHTML = '<div class="cert-frame">' +
        '<div class="cert-header">' +
          '<div><div class="cert-field-label">Public Certificate Verification · Juvenile Privacy Protected</div><h3 class="cert-title">' + c.code + '</h3></div>' +
          '<span class="status-pill ' + statusCls + '" style="font-size:14px;padding:5px 12px;">' + c.status + '</span>' +
        '</div>' +
        '<div class="cert-grid">' +
          '<div><div class="cert-field-label">Certificate Status</div><div class="cert-field-val">' + c.status + '</div></div>' +
          '<div><div class="cert-field-label">Completion Date</div><div class="cert-field-val">' + c.completionDate + '</div></div>' +
          '<div><div class="cert-field-label">Participant Name</div><div class="cert-field-val">Withheld (Minor)</div></div>' +
        '</div>' +
        '<div class="cert-note">Per Addendum No. 1 (A6), public verification for a minor displays <strong>ONLY valid/void status and completion date</strong> — never name, hours, case number, referring authority, or offense.</div>' +
      '</div>';
    } else {
      out.innerHTML = '<div class="cert-frame">' +
        '<div class="cert-header">' +
          '<div><div class="cert-field-label">Public Certificate Verification · Adult Record</div><h3 class="cert-title">' + c.code + '</h3></div>' +
          '<span class="status-pill ' + statusCls + '" style="font-size:14px;padding:5px 12px;">' + c.status + '</span>' +
        '</div>' +
        '<div class="cert-grid">' +
          '<div><div class="cert-field-label">Participant (First + Last Initial)</div><div class="cert-field-val">' + c.firstName + ' ' + c.lastInitial + '</div></div>' +
          '<div><div class="cert-field-label">Hours Completed</div><div class="cert-field-val">' + c.hours + ' Hours</div></div>' +
          '<div><div class="cert-field-label">Completion Date</div><div class="cert-field-val">' + c.completionDate + '</div></div>' +
        '</div>' +
        '<div class="cert-note">Per Addendum No. 1 (A6), adult public verification shows valid/void status, completion date, hours completed, and first name + last initial. Case number, referring authority, and offense are never displayed.</div>' +
      '</div>';
    }
  }

  function updateParticipantUnlock() {
    const btn = document.getElementById("submit-match-btn");
    const needGuardian = currentLinkedRef && currentLinkedRef.minor;
    const ready = currentLinkedRef && currentLinkedRef.matched && videoWatched && quizPassed && (!needGuardian || guardianVerified);
    btn.disabled = !ready;
    if (!currentLinkedRef) {
      btn.textContent = "Complete Step 1 (Link Referral) First";
    } else if (!currentLinkedRef.matched) {
      btn.textContent = "Held Pending Referring Authority Verification";
    } else if (!videoWatched || !quizPassed) {
      btn.textContent = "Complete Step 2 (Video + 100% Quiz) to Unlock";
    } else if (needGuardian && !guardianVerified) {
      btn.textContent = "Awaiting Parent/Guardian Confirmation";
    } else {
      btn.textContent = "Submit Waiver & Run Round-Robin Assignment";
    }

    document.getElementById("step-pill-1").className = "step-pill " + (currentLinkedRef && currentLinkedRef.matched ? "done" : "active");
    document.getElementById("step-pill-2").className = "step-pill " + (videoWatched && quizPassed ? "done" : (currentLinkedRef && currentLinkedRef.matched ? "active" : ""));
    document.getElementById("step-pill-3").className = "step-pill " + (ready ? "active" : "");
  }

  function renderAll() {
    updateStats();
    renderAuthorityPanel();
    renderProvidersPanel();
    renderProviderPortal();
    renderAdminConsole();
  }

  // Event bindings
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.getAttribute("aria-controls")));
  });
  document.getElementById("jump-intake").addEventListener("click", () => switchTab("panel-intake"));
  document.getElementById("jump-verify").addEventListener("click", () => switchTab("panel-verify"));
  document.getElementById("lang-en").addEventListener("click", () => applyLang("en"));
  document.getElementById("lang-es").addEventListener("click", () => applyLang("es"));
  document.getElementById("auth-filter").addEventListener("change", renderAuthorityPanel);
  document.getElementById("status-filter").addEventListener("change", renderAuthorityPanel);

  // Create referral
  document.getElementById("create-referral-form").addEventListener("submit", e => {
    e.preventDefault();
    const authority = document.getElementById("cr-authority").value;
    const caseNum = document.getElementById("cr-case").value.trim() || "CR-2027-0499";
    const name = document.getElementById("cr-name").value.trim() || "Jordan Vance";
    const dob = document.getElementById("cr-dob").value || "1999-05-14";
    const hours = Number(document.getElementById("cr-hours").value) || 24;
    const deadline = document.getElementById("cr-deadline").value || "2027-06-15";
    const flags = [];
    if (document.getElementById("cr-flag-minors").checked) flags.push("no_minors");
    if (document.getElementById("cr-flag-vulnerable").checked) flags.push("no_vulnerable");
    if (document.getElementById("cr-flag-cash").checked) flags.push("no_cash");
    if (document.getElementById("cr-flag-driving").checked) flags.push("no_driving");

    const refNum = "REF-2027-" + String(1050 + referrals.length);
    const minor = isMinorDob(dob);
    referrals.unshift({
      refNum, caseNum, authority, participant: name, dob, minor,
      hoursOrdered: hours, hoursCompleted: 0, deadline, flags,
      providerId: null, acknowledged: false, status: "Not Registered", questionnaire: null
    });
    addAudit(authority + " (MFA)", "CREATE_REFERRAL — Issued " + refNum + " (" + hours + "h)", minor);

    const slip = document.getElementById("referral-slip-preview");
    slip.hidden = false;
    slip.innerHTML = '<strong>Referral Slip Ready (PDF / Print)</strong><br>' +
      'Unique Referral #: <strong>' + refNum + '</strong> · DOB: <strong>' + dob + '</strong><br>' +
      'Participant: ' + name + (minor ? ' (Minor — guardian consent required)' : '') + ' · Hours: ' + hours + ' · Deadline: ' + deadline + '<br>' +
      'Locked Flags: ' + (flags.length ? flags.map(f => FLAG_LABELS[f]).join(", ") : "None") +
      '<div style="margin-top:8px;"><button type="button" class="btn btn-outline btn-sm" id="test-new-ref-btn">Test This Referral in Participant Portal</button></div>';
    document.getElementById("test-new-ref-btn").addEventListener("click", () => {
      document.getElementById("in-ref-num").value = refNum;
      document.getElementById("in-dob").value = dob;
      switchTab("panel-intake");
      document.getElementById("lookup-form").dispatchEvent(new Event("submit"));
    });
    renderAll();
  });

  // CSV Export
  document.getElementById("export-csv-btn").addEventListener("click", () => {
    const rows = [["RefNum", "CaseNum", "Authority", "Participant", "HoursCompleted", "HoursOrdered", "Deadline", "Status"]];
    referrals.forEach(r => rows.push([r.refNum, r.caseNum, r.authority, r.participant, r.hoursCompleted, r.hoursOrdered, r.deadline, r.status]));
    const blob = new Blob([rows.map(r => r.join(",")).join("\n")], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "evanston-ura-referrals.csv";
    a.click();
  });

  // Quick-test sample chips on Participant Portal
  document.querySelectorAll("[data-sample]").forEach(btn => {
    btn.addEventListener("click", () => {
      const s = btn.getAttribute("data-sample");
      if (s === "adult") {
        document.getElementById("in-ref-num").value = "REF-2027-1041";
        document.getElementById("in-dob").value = "1996-11-04";
      } else if (s === "minor") {
        document.getElementById("in-ref-num").value = "REF-2027-1042";
        document.getElementById("in-dob").value = "2010-09-19";
      } else if (s === "no-cap") {
        document.getElementById("in-ref-num").value = "REF-2027-1045";
        document.getElementById("in-dob").value = "1989-02-17";
      } else {
        document.getElementById("in-ref-num").value = "REF-2027-9999";
        document.getElementById("in-dob").value = "1998-07-10";
      }
      document.getElementById("lookup-form").dispatchEvent(new Event("submit"));
    });
  });

  // Step 1: Link Referral (# + DOB)
  document.getElementById("lookup-form").addEventListener("submit", e => {
    e.preventDefault();
    const num = document.getElementById("in-ref-num").value.trim().toUpperCase();
    const dob = document.getElementById("in-dob").value;
    const found = referrals.find(r => r.refNum.toUpperCase() === num && r.dob === dob);
    const box = document.getElementById("linked-referral-box");
    const guardBox = document.getElementById("guardian-section");
    document.getElementById("match-result").hidden = true;
    guardianVerified = false;
    document.getElementById("guardian-status").textContent = "Not Verified";
    document.getElementById("guardian-status").className = "status-pill pending";
    document.getElementById("btn-confirm-guardian").hidden = true;

    box.hidden = false;
    if (!found) {
      box.className = "linked-box warn";
      currentLinkedRef = { matched: false, refNum: num, dob };
      guardBox.hidden = true;
      // Add to pending queue if not already present
      if (!referrals.some(r => r.refNum === num)) {
        referrals.unshift({
          refNum: num || "REF-UNMATCHED",
          caseNum: "PENDING",
          authority: "Pending Authority Verification",
          participant: "Unmatched Registrant",
          dob: dob || "1998-07-10",
          minor: isMinorDob(dob),
          hoursOrdered: 0,
          hoursCompleted: 0,
          deadline: "TBD",
          flags: [],
          providerId: null,
          acknowledged: false,
          status: "Pending Match",
          questionnaire: null
        });
        addAudit("System Engine", "PENDING_REGISTRATION — Unmatched referral " + num + " held; authority & admin alerted", false);
        renderAll();
      }
      box.innerHTML = '<strong>No Matching Referral Found — Held as Pending</strong><br>Per Addendum No. 1 (A19), this registration is placed in the Pending Verification queue and alerts the Referring Authority and Admin. Assignment is blocked until linked.';
    } else {
      box.className = "linked-box";
      currentLinkedRef = { matched: true, ref: found, minor: found.minor };
      guardBox.hidden = !found.minor;
      document.getElementById("q-sig").value = found.participant;
      box.innerHTML = '<strong>Referral Linked (Fields Locked by Referring Authority)</strong>' +
        '<div class="locked-grid">' +
          '<div class="locked-item"><strong>Participant</strong>' + found.participant + (found.minor ? ' (Minor)' : '') + '</div>' +
          '<div class="locked-item"><strong>Referring Authority</strong>' + found.authority + '</div>' +
          '<div class="locked-item"><strong>Hours Ordered (Locked)</strong>' + found.hoursOrdered + ' hours</div>' +
          '<div class="locked-item"><strong>Deadline &amp; Case # (Locked)</strong>' + found.deadline + ' · ' + found.caseNum + '</div>' +
        '</div>' +
        '<div style="margin-top:8px;"><strong>Locked Restriction Flags:</strong> ' +
        (found.flags.length ? found.flags.map(f => '<span class="flag-tag">' + FLAG_LABELS[f] + '</span>').join("") : 'None') + '</div>';
    }
    updateParticipantUnlock();
  });

  // Step 2: Orientation video + quiz
  document.getElementById("play-video-btn").addEventListener("click", () => {
    if (videoTimer) clearInterval(videoTimer);
    let pct = 0;
    const fill = document.getElementById("video-fill");
    const bar = document.getElementById("video-bar");
    const timer = document.getElementById("video-timer");
    const btn = document.getElementById("play-video-btn");
    btn.disabled = true;
    btn.textContent = "Playing Chapters (Fast-Forward Disabled)...";
    videoTimer = setInterval(() => {
      pct += 10;
      fill.style.width = pct + "%";
      bar.setAttribute("aria-valuenow", String(pct));
      const mins = Math.floor((pct / 100) * 15);
      timer.textContent = mins + ":00 / 15:00";
      if (pct >= 100) {
        clearInterval(videoTimer);
        videoWatched = true;
        btn.disabled = false;
        btn.textContent = "Orientation Complete (100%) — Rewatch";
        document.getElementById("quiz-section").hidden = false;
        updateParticipantUnlock();
      }
    }, 350);
  });

  document.getElementById("grade-quiz-btn").addEventListener("click", () => {
    const a1 = (document.querySelector('input[name="q1"]:checked') || {}).value;
    const a2 = (document.querySelector('input[name="q2"]:checked') || {}).value;
    const a3 = (document.querySelector('input[name="q3"]:checked') || {}).value;
    const a4 = (document.querySelector('input[name="q4"]:checked') || {}).value;
    const score = (a1 === "7" ? 1 : 0) + (a2 === "no" ? 1 : 0) + (a3 === "notify" ? 1 : 0) + (a4 === "inperson" ? 1 : 0);
    const fb = document.getElementById("quiz-feedback");
    if (score === 4) {
      quizPassed = true;
      fb.style.color = "var(--green)";
      fb.textContent = "4/4 (100%) — Passed! Step 3 unlocked.";
    } else {
      quizPassed = false;
      fb.style.color = "var(--red)";
      fb.textContent = score + "/4 — 100% required. Review missed chapters and retake (unlimited retakes).";
    }
    updateParticipantUnlock();
  });

  // Guardian verification step
  document.getElementById("btn-send-guardian").addEventListener("click", () => {
    const st = document.getElementById("guardian-status");
    st.textContent = "Verification SMS/Email Sent — Awaiting Guardian Click";
    st.className = "status-pill info";
    document.getElementById("btn-confirm-guardian").hidden = false;
  });

  document.getElementById("btn-confirm-guardian").addEventListener("click", () => {
    guardianVerified = true;
    const st = document.getElementById("guardian-status");
    st.textContent = "Guardian Confirmed & Timestamped";
    st.className = "status-pill ok";
    document.getElementById("btn-confirm-guardian").hidden = true;
    addAudit("Guardian E-Sign", "GUARDIAN_CONFIRMED — Verified minor consent for " + (currentLinkedRef && currentLinkedRef.ref ? currentLinkedRef.ref.refNum : "minor"), true);
    updateParticipantUnlock();
  });

  // Step 3 -> Step 4: Submit Waiver & Run Round-Robin
  document.getElementById("questionnaire-form").addEventListener("submit", e => {
    e.preventDefault();
    if (!currentLinkedRef || !currentLinkedRef.matched) return;
    const ref = currentLinkedRef.ref;
    ref.questionnaire = {
      avail: document.getElementById("q-avail").value,
      transport: document.getElementById("q-transport").value,
      ada: document.getElementById("q-ada").value
    };
    const matchBox = document.getElementById("match-result");
    matchBox.hidden = false;
    const provider = findEligibleProvider(ref.flags);
    document.getElementById("step-pill-3").className = "step-pill done";
    document.getElementById("step-pill-4").className = "step-pill done";

    if (!provider) {
      ref.status = "Awaiting Assignment";
      ref.providerId = null;
      matchBox.className = "match-result warn";
      matchBox.innerHTML = '<strong>Placed in "Awaiting Assignment" Queue</strong><br>No approved provider currently meets all locked restriction flags with available capacity. The Program Coordinator has been alerted and will assign automatically when space opens.';
      addAudit("System Engine", "AWAITING_ASSIGNMENT — " + ref.refNum + " queued (no eligible capacity)", ref.minor);
    } else {
      ref.providerId = provider.id;
      ref.status = "On Track";
      advanceRotation(provider);
      matchBox.className = "match-result success";
      matchBox.innerHTML = '<strong>Step 4 · You\'re Matched: ' + provider.name + '</strong><br>' +
        'Supervisor: ' + provider.supervisor + ' · Phone: ' + provider.phone + '<br>' +
        '7-Day Check-In Deadline: <strong>April 19, 2027</strong> · SMS &amp; Email confirmation sent.<br>' +
        '<span style="font-size:12px;">Matched strictly on the 4 restriction flags + capacity. Availability/ADA notes saved for Admin reference.</span>';
      addAudit("System Engine", "ROUND_ROBIN_MATCH — " + ref.refNum + " assigned to " + provider.name, ref.minor);
    }
    renderAll();
  });

  // Provider shift verification
  document.getElementById("sh-ref").addEventListener("change", toggleYouthAttest);
  document.getElementById("shift-form").addEventListener("submit", e => {
    e.preventDefault();
    const ref = referrals.find(r => r.refNum === document.getElementById("sh-ref").value);
    const fb = document.getElementById("shift-feedback");
    if (!ref) return;
    if (!document.getElementById("sh-cert").checked) {
      fb.style.color = "var(--red)";
      fb.textContent = "Named supervisor certification checkbox is required.";
      return;
    }
    if (ref.minor && !document.getElementById("sh-youth").checked) {
      fb.style.color = "var(--red)";
      fb.textContent = "Minor attestation (youth time limits & no hazardous tasks) is required.";
      return;
    }
    const hrs = Number(document.getElementById("sh-hours").value) || 0;
    ref.hoursCompleted = Math.min(ref.hoursOrdered, +(ref.hoursCompleted + hrs).toFixed(1));
    if (ref.hoursCompleted >= ref.hoursOrdered) ref.status = "Complete";
    fb.style.color = "var(--green)";
    fb.textContent = "Verified " + hrs + "h for " + ref.participant + " (" + ref.hoursCompleted + "/" + ref.hoursOrdered + "h). Audit logged.";
    addAudit("Named Supervisor (MFA)", "VERIFY_SHIFT — " + hrs + "h for " + ref.refNum + (ref.minor ? " (Youth Attested)" : ""), ref.minor);
    renderAll();
  });

  document.getElementById("report-noshow-btn").addEventListener("click", () => {
    const ref = referrals.find(r => r.refNum === document.getElementById("sh-ref").value);
    const fb = document.getElementById("shift-feedback");
    if (!ref) return;
    const noticeTarget = ref.minor ? "Referring Authority, Parent/Guardian, and Juvenile Probation" : "Referring Authority";
    fb.style.color = "var(--amber)";
    fb.textContent = "No-show/incident logged for " + ref.refNum + ". Automatic notice sent to " + noticeTarget + ".";
    addAudit("Named Supervisor (MFA)", "INCIDENT_REPORT — No-show reported for " + ref.refNum + " -> notified " + noticeTarget, ref.minor);
  });

  // Admin live content & retention save
  document.getElementById("save-admin-config").addEventListener("click", () => {
    const newHero = document.getElementById("edit-hero-input").value.trim();
    const yrs = document.getElementById("retention-years").value;
    const youthMax = document.getElementById("youth-max-hours").value;
    if (newHero) document.getElementById("hero-heading").textContent = newHero;
    document.getElementById("admin-save-msg").textContent = "Saved live: Hero updated · Retention = " + yrs + " yrs · Youth shift max = " + youthMax + "h.";
    addAudit("J. Slater (Admin · MFA)", "UPDATE_CONFIG — Content updated; retention=" + yrs + "y; youthMax=" + youthMax + "h", false);
  });

  // Public Certificate Verification
  document.getElementById("verify-form").addEventListener("submit", e => {
    e.preventDefault();
    renderCertificate(document.getElementById("cert-input").value);
  });
  document.querySelectorAll("[data-cert]").forEach(btn => {
    btn.addEventListener("click", () => {
      const code = btn.getAttribute("data-cert");
      document.getElementById("cert-input").value = code;
      renderCertificate(code);
    });
  });

  // Init
  renderAll();
  renderCertificate("CSR-2027-88412");
})();


// --- Quality-bar polish: keyboard tabs, accessible bilingual form errors, dialog focus trap ---
(function initEvanstonPolish() {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tablist"] [role="tab"]'));
  tabs.forEach(function (tab, idx) {
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight') next = tabs[(idx + 1) % tabs.length];
      else if (e.key === 'ArrowLeft') next = tabs[(idx - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') next = tabs[0];
      else if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); next.click(); next.focus(); }
    });
  });

  document.querySelectorAll('form').forEach(function (form) {
    if (form.querySelector('[required]')) {
      form.setAttribute('novalidate', '');
      var sum = document.createElement('div');
      sum.className = 'form-error-summary';
      sum.setAttribute('role', 'alert');
      sum.setAttribute('tabindex', '-1');
      sum.hidden = true;
      form.insertBefore(sum, form.firstChild);
      form.addEventListener('submit', function (e) {
        var isEs = document.documentElement.lang === 'es';
        var req = Array.prototype.slice.call(form.querySelectorAll('[required]'));
        var errs = [];
        form.querySelectorAll('.field-error-msg').forEach(function (el) { el.remove(); });
        req.forEach(function (field) {
          field.removeAttribute('aria-invalid');
          var val = (field.value || '').trim();
          var invalid = !val || (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val));
          if (invalid) {
            field.setAttribute('aria-invalid', 'true');
            var errId = (field.id || 'f') + '-err';
            var lbl = field.id ? form.querySelector('label[for="' + field.id + '"]') : null;
            var name = lbl ? lbl.textContent.replace(/\*/g, '').trim() : (field.name || (isEs ? 'Este campo' : 'This field'));
            var msg = isEs ? (name + ' es obligatorio.') : (name + ' is required.');
            var sp = document.createElement('span');
            sp.id = errId; sp.className = 'field-error-msg'; sp.textContent = msg;
            field.setAttribute('aria-describedby', errId);
            field.insertAdjacentElement('afterend', sp);
            errs.push({ id: field.id, msg: msg });
          }
        });
        if (errs.length) {
          e.preventDefault(); e.stopImmediatePropagation();
          var head = isEs ? ('Por favor complete ' + errs.length + ' campo(s) obligatorio(s):') : ('Please fix ' + errs.length + ' required field(s):');
          sum.innerHTML = '<strong>' + head + '</strong><ul>' + errs.map(function (er) { return '<li><a href="#' + er.id + '">' + er.msg + '</a></li>'; }).join('') + '</ul>';
          sum.hidden = false; sum.focus();
        } else { sum.hidden = true; sum.innerHTML = ''; }
      }, true);
    }
  });

  document.addEventListener('keydown', function (e) {
    var dlg = document.querySelector('[role="dialog"]:not([hidden])');
    if (!dlg || getComputedStyle(dlg).display === 'none') return;
    if (e.key === 'Tab') {
      var focusables = Array.prototype.slice.call(dlg.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
        .filter(function (el) { return el.offsetParent !== null; });
      if (!focusables.length) return;
      var first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
