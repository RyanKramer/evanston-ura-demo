// Evanston Urban Renewal Agency — Community Service Roster Interactive Prototype
// Built by DynamicDuo LLC (Eagle Mountain, UT)
(function () {
  "use strict";
  let currentLang = "en";
  let activeCategory = "all";
  let orientationWatched = false;
  let videoTimerId = null;

  const i18n = {
    en: {
      skip: "Skip to main content",
      proto_badge: "INTERACTIVE PROTOTYPE",
      proto_desc: "Built by DynamicDuo LLC for the Evanston Urban Renewal Agency (URA) RFP — Illustrative Uinta County sample data",
      brand_title: "Uinta County Community Service Roster",
      brand_sub: "Evanston Urban Renewal Agency · 1200 Main Street, Evanston, WY",
      btn_submit_org: "+ Submit / Update Provider",
      btn_new_ref: "Register Participant",
      hero_eyebrow: "UINTA COUNTY, WYOMING · PILOT TARGET: APRIL 2027",
      hero_title: "One accountable portal for community service referrals, hours, and verified completion.",
      hero_lead: "Connecting Uinta County courts, probation, caseworkers, and schools with approved Evanston & Uinta County service providers through fair rotation, restriction screening, bilingual orientation, and instant completion verification.",
      stat_providers: "Approved Host Sites",
      stat_active: "Active Participants",
      stat_hours: "Verified Hours (YTD)",
      stat_bilingual: "Full Bilingual Portal",
      tab_providers: "Approved Providers & Rotation",
      tab_intake: "Participant Intake & Orientation",
      tab_supervisor: "Supervisor Hour Log",
      tab_authority: "Referring Authorities & Alerts",
      tab_verify: "Verify Certificate",
      tab_grants: "Façade Grants & Parcels",
      checkin_title: "Evanston & Uinta County Site Check-In Guide",
      p6_title: "Façade Improvement Grant, TIF Estimator & Redevelopment Parcels",
      p6_desc: "Estimate Evanston URA exterior façade reimbursements and TIF redevelopment incentives, and inspect active downtown, Roundhouse, Depot Square, and Bear River Greenway parcels. All figures are illustrative planning models.",
      badge_illustrative: "Illustrative URA Planning Data",
      est_title: "Façade Improvement Grant & TIF Incentive Estimator",
      est_cost_lbl: "Estimated Eligible Project Cost",
      est_tier_lbl: "URA Match Tier / Incentive Program",
      est_hist_bonus: "Historic Preservation Bonus (+10% match for contributing Historic Downtown / 1912 Roundhouse structures meeting WY SHPO standards)",
      est_street_bonus: "Bear River Greenway / ADA Streetscape Bonus (+$5,000 for accessible entryways, lighting, or trailhead frontage)",
      est_ura_reimb: "Estimated URA Reimbursement",
      est_owner_match: "Property Owner Match",
      est_eff_rate: "Effective Incentive Rate",
      est_checklist_title: "URA Application & Reimbursement Checklist",
      parcels_title: "Priority Redevelopment Parcels (Evanston, WY)",
      parcels_desc: "Click any parcel card to inspect zoning, URA district eligibility, infrastructure readiness, and load it directly into the Grant & TIF Estimator.",
      p1_title: "Approved Community Service Providers & Rotation Queue",
      p1_desc: "Search approved Uinta County host organizations, filter by participant restriction accommodations, and see the live round-robin rotation order.",
      btn_print_roster: "Print Roster",
      restr_all: "All Restriction Profiles",
      restr_youth: "Accepts Youth / Under 18",
      restr_nominors: "No Minor Contact (Adult-Only Site)",
      restr_ada: "ADA / Light-Duty Accessible",
      restr_walk: "Walking Distance to Downtown",
      restr_weekend: "Weekend Shifts Available",
      cat_all: "All Categories",
      cat_civic: "Historic & Civic",
      cat_food: "Food & Basic Needs",
      cat_parks: "Parks & Outdoor",
      cat_senior: "Senior & Community",
      cat_edu: "Library & Culture",
      cat_animals: "Animal & Facilities",
      rot_badge: "FAIR ROTATION ENGINE",
      rot_summary: "Next automatic assignment goes to the lowest-queue eligible provider that satisfies all participant restrictions.",
      p2_title: "Participant Registration, Orientation & Rotation Assignment",
      p2_desc: "Complete referral intake, watch the mandatory bilingual orientation video, screen restrictions, and receive an immediate rotation assignment.",
      intake_step1: "Step 1: Referral & Restriction Screening",
      lbl_part_name: "Participant Full Name",
      lbl_case_num: "Court / Case / School ID",
      lbl_authority: "Referring Authority",
      lbl_req_hours: "Assigned Service Hours",
      lbl_deadline: "Completion Deadline",
      lbl_phone: "Mobile Phone (SMS Reminders)",
      lbl_restrictions: "Restriction & Placement Screening",
      chk_youth: "Participant is Under 18 (Youth-approved site required)",
      chk_nominors: "Court restriction: No contact with minors (Adult-only site)",
      chk_ada: "Requires ADA / light-duty accommodation",
      chk_walk: "No vehicle — walking distance to Downtown Evanston",
      chk_weekend: "Available weekends only (work / school schedule)",
      btn_complete_reg: "Complete Orientation Video First to Unlock Assignment",
      btn_ready_reg: "Complete Registration & Assign by Fair Rotation",
      intake_step2: "Step 2: Mandatory Orientation Video",
      badge_required: "Required",
      badge_completed: "Completed",
      vid_ready: "Press Play to complete the Evanston URA Community Service Orientation (safety, punctuality, supervisor sign-in & verification).",
      btn_play_vid: "Play Orientation Video",
      vid_ack: "I confirm I watched the full orientation video and understand site conduct, check-in, and hour verification rules.",
      assign_placeholder: "After watching the orientation video and submitting the referral, the fair-rotation engine will screen all providers against your restrictions and display the assigned host site here.",
      p3_title: "Provider Supervisor Hour Logging & Verification",
      p3_desc: "Mobile-first workspace for site supervisors to log shifts, verify completed hours with one tap, and automatically notify referring authorities.",
      sup_all_sites: "All Provider Sites (Admin View)",
      sup_log_title: "Log Completed Shift",
      sup_lbl_part: "Assigned Participant",
      sup_lbl_date: "Shift Date",
      sup_lbl_hours: "Hours Worked",
      sup_lbl_notes: "Supervisor Task Notes",
      sup_btn_log: "Log & Verify Hours Immediately",
      sup_queue_title: "Shift Verification Queue",
      p4_title: "Referring Authority Progress Reports & Automated Alerts",
      p4_desc: "Real-time oversight for Uinta County courts, probation officers, caseworkers, and school administrators — zero phone tag or paper timesheets.",
      auth_all: "All Referring Authorities",
      auth_table_title: "Participant Compliance Roster",
      btn_export_csv: "Export CSV Report",
      th_part: "Participant & Case #",
      th_auth: "Referring Authority",
      th_site: "Assigned Provider",
      th_progress: "Verified Hours",
      th_deadline: "Deadline",
      th_status: "Status & Action",
      p5_title: "Verifiable Completion Certificate & Lookup",
      p5_desc: "Courts, probation officers, and schools can verify any certificate instantly by entering its unique URA verification ID or scanning its QR code.",
      btn_verify_id: "Verify Certificate",
      btn_print_cert: "Print Certificate",
      modal_title: "Submit or Update Community Service Provider",
      modal_note: "Uinta County nonprofits, civic departments, and approved organizations can request roster listing or update supervisor contacts and restriction profiles.",
      m_org_name: "Organization Name",
      m_org_cat: "Service Category",
      m_org_slots: "Weekly Participant Capacity",
      m_org_addr: "Evanston / Uinta County Address",
      m_org_tasks: "Typical Service Tasks",
      btn_cancel: "Cancel",
      btn_add_org: "Add to Demo Roster",
      footer_ura: "Evanston Urban Renewal Agency — Community Service Roster",
      footer_addr: "1200 Main Street, Evanston, Wyoming 82930 · Serving Uinta County Courts, Probation, Caseworkers & Schools"
    },
    es: {
      skip: "Saltar al contenido principal",
      proto_badge: "PROTOTIPO INTERACTIVO",
      proto_desc: "Creado por DynamicDuo LLC para la RFP de Evanston Urban Renewal Agency (URA) — Datos ilustrativos del Condado de Uinta",
      brand_title: "Registro de Servicio Comunitario del Condado de Uinta",
      brand_sub: "Evanston Urban Renewal Agency · 1200 Main Street, Evanston, WY",
      btn_submit_org: "+ Registrar / Actualizar Proveedor",
      btn_new_ref: "Registrar Participante",
      hero_eyebrow: "CONDADO DE UINTA, WYOMING · PILOTO PREVISTO: ABRIL 2027",
      hero_title: "Un portal confiable para referencias, horas y certificados verificables de servicio comunitario.",
      hero_lead: "Conectando tribunales, libertad condicional, trabajadores sociales y escuelas del Condado de Uinta con proveedores aprobados mediante rotación justa, filtro de restricciones, orientación bilingüe y verificación instantánea.",
      stat_providers: "Sitios Aprobados",
      stat_active: "Participantes Activos",
      stat_hours: "Horas Verificadas (Año)",
      stat_bilingual: "Portal 100% Bilingüe",
      tab_providers: "Proveedores y Rotación",
      tab_intake: "Registro y Orientación",
      tab_supervisor: "Horas (Supervisor)",
      tab_authority: "Autoridades y Alertas",
      tab_verify: "Verificar Certificado",
      tab_grants: "Subvenciones y Parcelas",
      checkin_title: "Guía de Registro en Sitios de Evanston y Condado de Uinta",
      p6_title: "Subvenciones de Fachada, Estimador TIF y Parcelas de Reurbanización",
      p6_desc: "Estime reembolsos de fachada de Evanston URA e incentivos TIF, e inspeccione parcelas en el Centro Histórico, Roundhouse, Depot Square y Bear River Greenway. Datos ilustrativos de planificación.",
      badge_illustrative: "Datos Ilustrativos de URA",
      est_title: "Estimador de Subvención de Fachada e Incentivo TIF",
      est_cost_lbl: "Costo Elegible Estimado del Proyecto",
      est_tier_lbl: "Nivel de Contrapartida URA / Programa TIF",
      est_hist_bonus: "Bono de Preservación Histórica (+10% para edificios contribuyentes del Centro Histórico / Roundhouse 1912 según normas WY SHPO)",
      est_street_bonus: "Bono Bear River Greenway / Accesibilidad ADA (+$5,000 para entradas accesibles, iluminación o frente peatonal)",
      est_ura_reimb: "Reembolso Estimado de URA",
      est_owner_match: "Aporte del Propietario",
      est_eff_rate: "Tasa Efectiva de Incentivo",
      est_checklist_title: "Lista de Requisitos y Reembolso URA",
      parcels_title: "Parcelas Prioritarias de Reurbanización (Evanston, WY)",
      parcels_desc: "Haga clic en cualquier parcela para revisar zonificación, elegibilidad URA/TIF y cargarla en el Estimador.",
      p1_title: "Proveedores Aprobados y Cola de Rotación",
      p1_desc: "Busque organizaciones aprobadas en el Condado de Uinta, filtre por restricciones del participante y consulte el orden de rotación justa.",
      btn_print_roster: "Imprimir Lista",
      restr_all: "Todos los Perfiles de Restricción",
      restr_youth: "Acepta Menores de 18 Años",
      restr_nominors: "Sin Contacto con Menores (Solo Adultos)",
      restr_ada: "Accesible ADA / Trabajo Ligero",
      restr_walk: "A Pie del Centro de Evanston",
      restr_weekend: "Turnos en Fin de Semana",
      cat_all: "Todas las Categorías",
      cat_civic: "Histórico y Cívico",
      cat_food: "Alimentos y Necesidades",
      cat_parks: "Parques y Aire Libre",
      cat_senior: "Adultos Mayores",
      cat_edu: "Biblioteca y Cultura",
      cat_animals: "Animales e Instalaciones",
      rot_badge: "MOTOR DE ROTACIÓN JUSTA",
      rot_summary: "La siguiente asignación automática corresponde al proveedor elegible con menor turno en la cola que cumpla todas las restricciones.",
      p2_title: "Registro de Participante, Orientación y Asignación por Rotación",
      p2_desc: "Complete el registro, vea el video obligatorio de orientación bilingüe, verifique restricciones y reciba una asignación inmediata.",
      intake_step1: "Paso 1: Referencia y Filtro de Restricciones",
      lbl_part_name: "Nombre Completo del Participante",
      lbl_case_num: "Número de Caso / Tribunal / Escuela",
      lbl_authority: "Autoridad que Refiere",
      lbl_req_hours: "Horas de Servicio Asignadas",
      lbl_deadline: "Fecha Límite de Cumplimiento",
      lbl_phone: "Teléfono Móvil (Recordatorios SMS)",
      lbl_restrictions: "Evaluación de Restricciones y Ubicación",
      chk_youth: "Participante menor de 18 años (Sitio aprobado para jóvenes)",
      chk_nominors: "Restricción judicial: Sin contacto con menores (Solo adultos)",
      chk_ada: "Requiere adaptación ADA / tareas ligeras",
      chk_walk: "Sin vehículo — distancia a pie del centro de Evanston",
      chk_weekend: "Disponible solo fines de semana (trabajo / escuela)",
      btn_complete_reg: "Complete el Video de Orientación para Desbloquear Asignación",
      btn_ready_reg: "Completar Registro y Asignar por Rotación Justa",
      intake_step2: "Paso 2: Video de Orientación Obligatorio",
      badge_required: "Obligatorio",
      badge_completed: "Completado",
      vid_ready: "Presione Reproducir para completar la Orientación de Evanston URA (seguridad, puntualidad, registro con supervisor y verificación).",
      btn_play_vid: "Reproducir Video de Orientación",
      vid_ack: "Confirmo que vi el video completo de orientación y entiendo las normas de conducta, asistencia y verificación de horas.",
      assign_placeholder: "Después de ver el video de orientación y enviar la referencia, el motor de rotación evaluará los proveedores y mostrará aquí el sitio asignado.",
      p3_title: "Registro y Verificación de Horas para Supervisores",
      p3_desc: "Espacio móvil para que los supervisores registren turnos, verifiquen horas con un toque y notifiquen automáticamente a las autoridades.",
      sup_all_sites: "Todos los Sitios Proveedores (Admin)",
      sup_log_title: "Registrar Turno Completado",
      sup_lbl_part: "Participante Asignado",
      sup_lbl_date: "Fecha del Turno",
      sup_lbl_hours: "Horas Trabajadas",
      sup_lbl_notes: "Notas de Tareas del Supervisor",
      sup_btn_log: "Registrar y Verificar Horas Ahora",
      sup_queue_title: "Cola de Verificación de Turnos",
      p4_title: "Reportes de Progreso y Alertas para Autoridades",
      p4_desc: "Supervisión en tiempo real para tribunales, oficiales de libertad condicional, trabajadores sociales y escuelas del Condado de Uinta.",
      auth_all: "Todas las Autoridades",
      auth_table_title: "Lista de Cumplimiento de Participantes",
      btn_export_csv: "Exportar Reporte CSV",
      th_part: "Participante y Caso #",
      th_auth: "Autoridad que Refiere",
      th_site: "Proveedor Asignado",
      th_progress: "Horas Verificadas",
      th_deadline: "Fecha Límite",
      th_status: "Estado y Acción",
      p5_title: "Certificado Verificable de Cumplimiento y Consulta",
      p5_desc: "Tribunales, oficiales y escuelas pueden verificar cualquier certificado ingresando su ID único de Evanston URA o escaneando su código QR.",
      btn_verify_id: "Verificar Certificado",
      btn_print_cert: "Imprimir Certificado",
      modal_title: "Registrar o Actualizar Proveedor de Servicio",
      modal_note: "Organizaciones sin fines de lucro y departamentos cívicos del Condado de Uinta pueden solicitar ingreso o actualizar sus datos.",
      m_org_name: "Nombre de la Organización",
      m_org_cat: "Categoría de Servicio",
      m_org_slots: "Capacidad Semanal",
      m_org_addr: "Dirección en Evanston / Condado de Uinta",
      m_org_tasks: "Tareas Típicas de Servicio",
      btn_cancel: "Cancelar",
      btn_add_org: "Agregar al Prototipo",
      footer_ura: "Evanston Urban Renewal Agency — Registro de Servicio Comunitario",
      footer_addr: "1200 Main Street, Evanston, Wyoming 82930 · Sirviendo al Condado de Uinta"
    }
  };

  const providers = [
    { id: "ura-main", name: "Evanston Urban Renewal Agency & Main Street", category: "civic", address: "1200 Main Street, Evanston, WY 82930", tasks: "Historic downtown beautification, seasonal planters, Renewal Ball & community event setup", weeklyCapacity: 6, openSlots: 4, rotationCount: 1, tags: ["youth_safe", "ada", "downtown_walk", "weekend"], supervisor: "Downtown Coordinator (Demo)" },
    { id: "lords-storehouse", name: "Lord's Storehouse Food Bank", category: "food", address: "234 10th Street, Evanston, WY 82930", tasks: "Donation intake, pantry shelving, family food box assembly, indoor warehouse sorting", weeklyCapacity: 8, openSlots: 5, rotationCount: 2, tags: ["youth_safe", "ada", "downtown_walk"], supervisor: "Pantry Operations Lead (Demo)" },
    { id: "roundhouse", name: "Historic Roundhouse & Railyards", category: "civic", address: "1500 Main Street, Evanston, WY 82930", tasks: "Facility staging, grounds upkeep, brick plaza sweeping, civic exhibition teardown", weeklyCapacity: 6, openSlots: 3, rotationCount: 2, tags: ["no_minors_ok", "downtown_walk", "weekend"], supervisor: "Railyards Site Manager (Demo)" },
    { id: "bear-river", name: "Bear River State Park", category: "parks", address: "601 Bear River Drive, Evanston, WY 82930", tasks: "Trail litter sweep, picnic shelter cleaning, fence maintenance, visitor center grounds", weeklyCapacity: 10, openSlots: 6, rotationCount: 3, tags: ["youth_safe", "no_minors_ok", "weekend"], supervisor: "Park Operations Supervisor (Demo)" },
    { id: "uinta-library", name: "Uinta County Library — Evanston Main", category: "education", address: "701 Main Street, Evanston, WY 82930", tasks: "Book sorting, shelf straightening, book sale prep, light indoor custodial support", weeklyCapacity: 4, openSlots: 2, rotationCount: 3, tags: ["youth_safe", "ada", "downtown_walk"], supervisor: "Branch Operations Lead (Demo)" },
    { id: "uinta-senior", name: "Uinta Senior Citizens, Inc.", category: "senior", address: "1229 Uinta Street, Evanston, WY 82930", tasks: "Dining room setup, kitchen dishwashing, Meals-on-Wheels staging, light indoor cleaning", weeklyCapacity: 5, openSlots: 3, rotationCount: 4, tags: ["youth_safe", "ada", "no_minors_ok"], supervisor: "Center Director (Demo)" },
    { id: "evanston-parks", name: "Evanston Parks & Recreation District", category: "parks", address: "275 Saddle Ridge Road, Evanston, WY 82930", tasks: "Athletic field prep, park grounds maintenance, recreation center equipment setup", weeklyCapacity: 8, openSlots: 5, rotationCount: 4, tags: ["youth_safe", "weekend"], supervisor: "Parks Maintenance Lead (Demo)" },
    { id: "uinta-museum", name: "Uinta County Museum & Depot Square", category: "education", address: "1020 Front Street, Evanston, WY 82930", tasks: "Archive box organization, exhibit prep, walkway sweeping, visitor brochure assembly", weeklyCapacity: 4, openSlots: 2, rotationCount: 5, tags: ["youth_safe", "ada", "downtown_walk", "weekend"], supervisor: "Museum Coordinator (Demo)" },
    { id: "greenway-corridor", name: "Bear River Greenway Trail Corridor", category: "parks", address: "122 Bear River Drive, Evanston, WY 82930", tasks: "Paved riverfront trail sweep, wayfinding kiosk cleaning, pollinator bed mulching, bridge handrail upkeep", weeklyCapacity: 8, openSlots: 5, rotationCount: 2, tags: ["youth_safe", "no_minors_ok", "weekend"], supervisor: "Greenway Trail Lead (Demo)" },
    { id: "depot-market", name: "Depot Square Civic Plaza & Farmers Market", category: "civic", address: "1000 Front Street, Evanston, WY 82930", tasks: "Market canopy setup, pedestrian bridge signage, Depot Square seating layout, event recycling stations", weeklyCapacity: 6, openSlots: 4, rotationCount: 3, tags: ["youth_safe", "ada", "downtown_walk", "weekend"], supervisor: "Depot Square Events Coord. (Demo)" }
  ];

  const participants = [
    { id: "P-101", name: "Elena Morales", caseNum: "CR-2027-0084", authority: "3rd Judicial District Circuit Court", providerId: "lords-storehouse", requiredHours: 20, verifiedHours: 20, deadline: "2027-04-30", orientationDone: true, certId: "URA-2027-0419-EVN", completedDate: "2027-04-12" },
    { id: "P-102", name: "Marcus Bennett", caseNum: "MC-2027-0311", authority: "Evanston Municipal Court", providerId: "roundhouse", requiredHours: 16, verifiedHours: 12, deadline: "2027-04-28", orientationDone: true, certId: null, completedDate: null },
    { id: "P-103", name: "Devon Halvorsen", caseNum: "PR-2027-0192", authority: "WY Dept. of Corrections — Probation & Parole", providerId: "bear-river", requiredHours: 40, verifiedHours: 14, deadline: "2027-04-21", orientationDone: true, certId: null, completedDate: null, alertFlag: "deadline" },
    { id: "P-104", name: "Sofia Delgado", caseNum: "UCSD1-2027-047", authority: "Uinta County School District #1", providerId: "uinta-library", requiredHours: 12, verifiedHours: 12, deadline: "2027-05-05", orientationDone: true, certId: "URA-2027-0422-UIN", completedDate: "2027-04-14" },
    { id: "P-105", name: "Caleb Thornton", caseNum: "YS-2027-0063", authority: "Uinta County Youth Services / Caseworker", providerId: "ura-main", requiredHours: 15, verifiedHours: 6, deadline: "2027-05-18", orientationDone: true, certId: null, completedDate: null },
    { id: "P-106", name: "Hannah Lindholm", caseNum: "MC-2027-0289", authority: "Evanston Municipal Court", providerId: "roundhouse", requiredHours: 16, verifiedHours: 16, deadline: "2027-04-25", orientationDone: true, certId: "URA-2027-0431-RRH", completedDate: "2027-04-15" },
    { id: "P-107", name: "Tomasz Kowalski", caseNum: "CR-2027-0118", authority: "3rd Judicial District Circuit Court", providerId: "greenway-corridor", requiredHours: 24, verifiedHours: 10, deadline: "2027-05-12", orientationDone: true, certId: null, completedDate: null }
  ];

  const shifts = [
    { id: "SH-1", participantId: "P-102", providerId: "roundhouse", date: "2027-04-13", hours: 4, notes: "Railyards plaza cleanup & event chair stacking", verified: false },
    { id: "SH-2", participantId: "P-105", providerId: "ura-main", date: "2027-04-14", hours: 3, notes: "Main Street planter prep and banner staging", verified: false },
    { id: "SH-3", participantId: "P-101", providerId: "lords-storehouse", date: "2027-04-12", hours: 4, notes: "Final shift — pantry box assembly & floor sweep", verified: true },
    { id: "SH-4", participantId: "P-107", providerId: "greenway-corridor", date: "2027-04-14", hours: 4, notes: "Bear River Greenway paved trail sweep & kiosk wash", verified: false },
    { id: "SH-5", participantId: "P-106", providerId: "roundhouse", date: "2027-04-15", hours: 4, notes: "1912 Roundhouse machine shop exhibition teardown", verified: true },
    { id: "SH-6", participantId: "P-105", providerId: "depot-market", date: "2027-04-15", hours: 3, notes: "Depot Square pedestrian bridge banner & market staging", verified: true }
  ];

  const tagLabels = {
    youth_safe: { en: "Youth / <18 OK", es: "Menores <18 OK" },
    no_minors_ok: { en: "Adult-Only Compliant", es: "Solo Adultos OK" },
    ada: { en: "ADA / Light-Duty", es: "ADA / Ligero" },
    downtown_walk: { en: "Downtown Walkable", es: "Centro a Pie" },
    weekend: { en: "Weekend Shifts", es: "Fin de Semana" }
  };

  function getProvider(id) { return providers.find(function (p) { return p.id === id; }) || providers[0]; }
  function getParticipant(id) { return participants.find(function (p) { return p.id === id; }); }
  function announce(msg) { var el = document.getElementById('live-status'); if (el) el.textContent = msg; }

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.getElementById('btn-lang-en').classList.toggle('active', lang === 'en');
    document.getElementById('btn-lang-en').setAttribute('aria-pressed', String(lang === 'en'));
    document.getElementById('btn-lang-es').classList.toggle('active', lang === 'es');
    document.getElementById('btn-lang-es').setAttribute('aria-pressed', String(lang === 'es'));
    var dict = i18n[lang];
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    var searchInput = document.getElementById('provider-search');
    if (searchInput) searchInput.placeholder = lang === 'en' ? 'Search Evanston & Uinta County providers, tasks, or streets...' : 'Buscar proveedores en Evanston y Condado de Uinta, tareas o calles...';
    var vidTag = document.getElementById('video-lang-tag');
    if (vidTag) vidTag.textContent = lang === 'en' ? 'Audio & Captions: English' : 'Audio y Subtítulos: Español';
    updateAssignButtonLabel();
    renderProviders();
    renderSupervisorPanel();
    renderAuthorityPanel();
    renderCertificate(document.getElementById('cert-code-input').value.trim());
  }

  function switchTab(tabName) {
    document.querySelectorAll('.tab-btn').forEach(function (btn) {
      var active = btn.dataset.tab === tabName;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('.tab-panel').forEach(function (panel) {
      var active = panel.id === 'panel-' + tabName;
      panel.hidden = !active;
      panel.classList.toggle('active', active);
    });
  }

  function renderProviders() {
    var query = (document.getElementById('provider-search').value || '').trim().toLowerCase();
    var restr = document.getElementById('restriction-filter').value;
    var sorted = providers.slice().sort(function (a, b) { return a.rotationCount - b.rotationCount; });
    var filtered = sorted.filter(function (p) {
      if (activeCategory !== 'all' && p.category !== activeCategory) return false;
      if (restr !== 'all' && p.tags.indexOf(restr) === -1) return false;
      if (query && (p.name + ' ' + p.address + ' ' + p.tasks).toLowerCase().indexOf(query) === -1) return false;
      return true;
    });
    document.getElementById('stat-providers').textContent = String(providers.length);
    document.getElementById('provider-count').textContent = currentLang === 'en' ? 'Showing ' + filtered.length + ' of ' + providers.length + ' providers' : 'Mostrando ' + filtered.length + ' de ' + providers.length + ' proveedores';
    var grid = document.getElementById('provider-grid');
    if (!filtered.length) {
      grid.innerHTML = '<div class="card"><p>' + (currentLang === 'en' ? 'No approved providers match the current search and restriction filters.' : 'Ningún proveedor aprobado coincide con los filtros actuales.') + '</p></div>';
      return;
    }
    grid.innerHTML = filtered.map(function (p, idx) {
      var isNext = idx === 0;
      var rankLabel = currentLang === 'en' ? (isNext ? 'Next in Rotation (#1)' : 'Queue #' + (idx + 1)) : (isNext ? 'Siguiente en Rotación (#1)' : 'Turno #' + (idx + 1));
      var tagsHtml = p.tags.map(function (t) { return '<span class="tag">' + tagLabels[t][currentLang] + '</span>'; }).join('');
      var slotsText = currentLang === 'en' ? p.openSlots + ' of ' + p.weeklyCapacity + ' weekly slots open · Assigned ' + p.rotationCount + 'x' : p.openSlots + ' de ' + p.weeklyCapacity + ' cupos abiertos · Asignado ' + p.rotationCount + 'x';
      return '<article class="provider-card ' + (isNext ? 'next-up' : '') + '">' +
        '<div class="provider-top"><div><h3 class="provider-name">' + p.name + '</h3><div class="provider-addr">' + p.address + '</div></div>' +
        '<div class="queue-rank"><span class="badge ' + (isNext ? 'badge-blue' : 'badge-brick') + '">' + rankLabel + '</span></div></div>' +
        '<p class="provider-tasks">' + p.tasks + '</p>' +
        '<div class="tag-list">' + tagsHtml + '</div>' +
        '<div class="provider-meta"><span>' + slotsText + '</span><span>' + p.supervisor + '</span></div></article>';
    }).join('');
  }

  function updateAssignButtonLabel() {
    var btn = document.getElementById('btn-assign');
    var ack = document.getElementById('chk-orientation-ack').checked;
    var unlocked = orientationWatched && ack;
    btn.disabled = !unlocked;
    btn.textContent = unlocked ? i18n[currentLang].btn_ready_reg : i18n[currentLang].btn_complete_reg;
  }

  function startOrientationVideo() {
    if (videoTimerId) clearInterval(videoTimerId);
    var btnPlay = document.getElementById('btn-play-video');
    var fill = document.getElementById('video-progress-fill');
    var bar = document.getElementById('video-progressbar');
    var timer = document.getElementById('video-timer');
    var caption = document.getElementById('video-caption');
    btnPlay.disabled = true;
    var captionsEn = [
      '0:01 — Welcome to the Evanston URA Community Service Roster. Arrive 10 minutes early and check in with your site supervisor.',
      '0:03 — Follow all site safety and conduct standards. Your supervisor verifies hours directly in this portal.',
      '0:05 — Once 100% of assigned hours are verified, your referring court, officer, or school receives a verifiable completion certificate.'
    ];
    var captionsEs = [
      '0:01 — Bienvenido al Registro de Servicio Comunitario de Evanston URA. Llegue 10 minutos antes y regístrese con su supervisor.',
      '0:03 — Siga todas las normas de seguridad. Su supervisor verifica sus horas directamente en este portal.',
      '0:05 — Al completar el 100% de sus horas, su tribunal, oficial o escuela recibe un certificado verificable.'
    ];
    var step = 0;
    var totalSteps = 12;
    videoTimerId = setInterval(function () {
      step++;
      var pct = Math.min(100, Math.round((step / totalSteps) * 100));
      fill.style.width = pct + '%';
      bar.setAttribute('aria-valuenow', String(pct));
      var sec = Math.min(6, Math.ceil(step / 2));
      timer.textContent = '0:0' + sec + ' / 0:06 (Demo)';
      var capArr = currentLang === 'en' ? captionsEn : captionsEs;
      caption.textContent = step <= 4 ? capArr[0] : (step <= 8 ? capArr[1] : capArr[2]);
      if (step >= totalSteps) {
        clearInterval(videoTimerId);
        videoTimerId = null;
        orientationWatched = true;
        btnPlay.disabled = false;
        btnPlay.textContent = currentLang === 'en' ? 'Replay Orientation Video' : 'Volver a Ver Video';
        var badge = document.getElementById('orientation-badge');
        badge.className = 'badge badge-green';
        badge.textContent = i18n[currentLang].badge_completed;
        var ack = document.getElementById('chk-orientation-ack');
        ack.disabled = false;
        ack.checked = true;
        updateAssignButtonLabel();
        announce('Orientation video completed. Assignment unlocked.');
      }
    }, 500);
  }

  function handleIntakeSubmit(e) {
    e.preventDefault();
    if (!orientationWatched || !document.getElementById('chk-orientation-ack').checked) return;
    var name = document.getElementById('part-name').value.trim() || 'New Participant';
    var caseNum = document.getElementById('part-case').value.trim() || 'CR-2027-0999';
    var authority = document.getElementById('part-authority').value;
    var reqHours = Number(document.getElementById('part-hours').value) || 16;
    var deadline = document.getElementById('part-deadline').value || '2027-06-15';
    var checkedRestr = Array.from(document.querySelectorAll('input[name="restriction"]:checked')).map(function (el) { return el.value; });
    var eligible = providers.filter(function (p) {
      return p.openSlots > 0 && checkedRestr.every(function (r) { return p.tags.indexOf(r) !== -1; });
    }).sort(function (a, b) { return a.rotationCount - b.rotationCount; });
    var resultBox = document.getElementById('assignment-result');
    if (!eligible.length) {
      resultBox.innerHTML = '<div class="assign-success-box"><span class="badge badge-amber">' + (currentLang === 'en' ? 'Manual Review Flagged' : 'Revisión Manual Requerida') + '</span><h4>' + (currentLang === 'en' ? 'No single site matches every selected restriction simultaneously' : 'Ningún sitio cumple todas las restricciones a la vez') + '</h4><p class="panel-desc">' + (currentLang === 'en' ? 'In production, the URA administrator receives an instant placement alert to authorize a custom accommodation.' : 'En producción, el administrador de URA recibe una alerta inmediata para asignar una adaptación especial.') + '</p></div>';
      return;
    }
    var assigned = eligible[0];
    assigned.rotationCount += 1;
    assigned.openSlots = Math.max(0, assigned.openSlots - 1);
    participants.unshift({ id: 'P-' + (101 + participants.length), name: name, caseNum: caseNum, authority: authority, providerId: assigned.id, requiredHours: reqHours, verifiedHours: 0, deadline: deadline, orientationDone: true, certId: null, completedDate: null });
    var activeCount = Number(document.getElementById('stat-active').textContent) || 42;
    document.getElementById('stat-active').textContent = String(activeCount + 1);
    var restrText = checkedRestr.length ? checkedRestr.map(function (r) { return tagLabels[r][currentLang]; }).join(', ') : (currentLang === 'en' ? 'Standard placement' : 'Ubicación estándar');
    resultBox.innerHTML = '<div class="assign-success-box"><span class="badge badge-green">' + (currentLang === 'en' ? 'Orientation Verified · Assigned by Rotation' : 'Orientación Verificada · Asignado por Rotación') + '</span><h4>' + assigned.name + '</h4><ul class="assign-detail-list">' +
      '<li><strong>' + (currentLang === 'en' ? 'Participant' : 'Participante') + ':</strong> ' + name + ' (' + caseNum + ')</li>' +
      '<li><strong>' + (currentLang === 'en' ? 'Site Address' : 'Dirección') + ':</strong> ' + assigned.address + '</li>' +
      '<li><strong>' + (currentLang === 'en' ? 'Referring Authority' : 'Autoridad') + ':</strong> ' + authority + '</li>' +
      '<li><strong>' + (currentLang === 'en' ? 'Hours / Deadline' : 'Horas / Límite') + ':</strong> ' + reqHours + ' hrs by ' + deadline + '</li>' +
      '<li><strong>' + (currentLang === 'en' ? 'Screening Passed' : 'Restricciones Cumplidas') + ':</strong> ' + restrText + '</li></ul></div>';
    renderProviders();
    renderSupervisorPanel();
    renderAuthorityPanel();
    announce('Assigned ' + name + ' to ' + assigned.name);
  }

  function renderSupervisorPanel() {
    var siteFilter = document.getElementById('sup-site-filter');
    var prevSite = siteFilter.value || 'all';
    siteFilter.innerHTML = '<option value="all">' + i18n[currentLang].sup_all_sites + '</option>' + providers.map(function (p) { return '<option value="' + p.id + '">' + p.name + '</option>'; }).join('');
    siteFilter.value = prevSite;
    var partSelect = document.getElementById('shift-participant');
    partSelect.innerHTML = participants.map(function (p) {
      var prov = getProvider(p.providerId);
      return '<option value="' + p.id + '">' + p.name + ' (' + p.caseNum + ') — ' + prov.name + ' [' + p.verifiedHours + '/' + p.requiredHours + 'h]</option>';
    }).join('');
    var visibleShifts = shifts.filter(function (s) { return prevSite === 'all' || s.providerId === prevSite; });
    var pendingCount = visibleShifts.filter(function (s) { return !s.verified; }).length;
    document.getElementById('pending-count-badge').textContent = currentLang === 'en' ? pendingCount + ' Pending' : pendingCount + ' Pendientes';
    document.getElementById('shift-list').innerHTML = visibleShifts.map(function (s) {
      var part = getParticipant(s.participantId);
      var prov = getProvider(s.providerId);
      if (!part) return '';
      var actionHtml = s.verified ? '<span class="badge badge-green">' + (currentLang === 'en' ? 'Verified' : 'Verificado') + '</span>' : '<button type="button" class="btn btn-green btn-sm verify-shift-btn" data-shift-id="' + s.id + '">' + (currentLang === 'en' ? 'Verify Hours' : 'Verificar Horas') + '</button>';
      return '<div class="shift-item ' + (s.verified ? 'verified' : 'pending') + '"><div class="shift-main"><div class="shift-title">' + part.name + ' · ' + s.hours + ' hrs (' + s.date + ')</div><div class="shift-sub">' + prov.name + ' — ' + s.notes + '</div></div><div>' + actionHtml + '</div></div>';
    }).join('');
  }

  function applyVerifiedHours(part, hrs) {
    part.verifiedHours = Math.min(part.requiredHours, +(part.verifiedHours + hrs).toFixed(1));
    var statHrs = document.getElementById('stat-hours');
    var cur = Number(statHrs.textContent.replace(/,/g, '')) || 1284;
    statHrs.textContent = (cur + hrs).toLocaleString('en-US');
    if (part.verifiedHours >= part.requiredHours && !part.certId) {
      part.certId = 'URA-2027-' + String(Math.floor(1000 + Math.random() * 8999)) + '-EVN';
      part.completedDate = '2027-04-14';
    }
  }

  function renderAuthorityPanel() {
    var authFilter = document.getElementById('auth-filter').value;
    var rows = participants.filter(function (p) { return authFilter === 'all' || p.authority === authFilter; });
    var completed = rows.filter(function (p) { return p.verifiedHours >= p.requiredHours; });
    var atRisk = rows.filter(function (p) { return p.alertFlag === 'deadline' && p.verifiedHours < p.requiredHours; });
    var pendingShifts = shifts.filter(function (s) { return !s.verified; }).length;
    document.getElementById('alerts-grid').innerHTML =
      '<div class="alert-card alert-urgent"><span class="badge badge-red">' + (currentLang === 'en' ? 'Deadline Alert' : 'Alerta de Límite') + '</span><div class="alert-title">' + atRisk.length + ' ' + (currentLang === 'en' ? 'Participant Behind Schedule' : 'Participante con Retraso') + '</div><p class="alert-desc">' + (atRisk.length ? atRisk[0].name + ' (' + atRisk[0].caseNum + ') has ' + (atRisk[0].requiredHours - atRisk[0].verifiedHours) + ' hrs remaining before ' + atRisk[0].deadline + '.' : (currentLang === 'en' ? 'All filtered referrals are on track.' : 'Todas las referencias están al día.')) + '</p></div>' +
      '<div class="alert-card"><span class="badge badge-amber">' + (currentLang === 'en' ? 'Supervisor Queue' : 'Cola de Supervisor') + '</span><div class="alert-title">' + pendingShifts + ' ' + (currentLang === 'en' ? 'Shifts Awaiting Verification' : 'Turnos por Verificar') + '</div><p class="alert-desc">' + (currentLang === 'en' ? 'Site supervisors receive automated daily SMS/email digests for unverified shifts.' : 'Los supervisores reciben resúmenes diarios automáticos de turnos pendientes.') + '</p></div>' +
      '<div class="alert-card alert-done"><span class="badge badge-green">' + (currentLang === 'en' ? 'Certificates Ready' : 'Certificados Listos') + '</span><div class="alert-title">' + completed.length + ' ' + (currentLang === 'en' ? 'Verified Completions' : 'Cumplimientos Verificados') + '</div><p class="alert-desc">' + (currentLang === 'en' ? 'Referring authorities can download or verify tamper-evident certificates anytime.' : 'Las autoridades pueden descargar o verificar certificados al instante.') + '</p></div>';
    document.getElementById('authority-tbody').innerHTML = rows.map(function (p) {
      var prov = getProvider(p.providerId);
      var pct = Math.min(100, Math.round((p.verifiedHours / p.requiredHours) * 100));
      var done = p.verifiedHours >= p.requiredHours;
      var statusHtml = done
        ? '<button type="button" class="btn btn-outline btn-sm view-cert-btn" data-cert="' + p.certId + '">' + (currentLang === 'en' ? 'View Certificate' : 'Ver Certificado') + '</button>'
        : (p.alertFlag === 'deadline' ? '<span class="badge badge-red">' + (currentLang === 'en' ? 'At Risk · Alert Sent' : 'En Riesgo · Alerta') + '</span>' : '<span class="badge badge-blue">' + (currentLang === 'en' ? 'On Track' : 'Al Día') + '</span>');
      return '<tr><td><strong>' + p.name + '</strong><div class="shift-sub">' + p.caseNum + '</div></td><td>' + p.authority + '</td><td>' + prov.name + '</td><td><strong>' + p.verifiedHours + ' / ' + p.requiredHours + ' hrs</strong> (' + pct + '%)<div class="progress-bar-sm ' + (done ? 'done' : '') + '"><span style="width:' + pct + '%"></span></div></td><td>' + p.deadline + '</td><td>' + statusHtml + '</td></tr>';
    }).join('');
  }

  function renderCertificate(code) {
    var completedList = participants.filter(function (p) { return Boolean(p.certId); });
    document.getElementById('verify-samples').innerHTML = '<span>' + (currentLang === 'en' ? 'Try sample certificate IDs:' : 'Pruebe IDs de ejemplo:') + '</span>' + completedList.map(function (p) { return '<button type="button" class="code-chip" data-code="' + p.certId + '">' + p.certId + '</button>'; }).join('');
    var match = completedList.find(function (p) { return p.certId.toLowerCase() === (code || '').toLowerCase(); });
    var box = document.getElementById('certificate-display');
    if (!match) {
      box.innerHTML = '<span class="badge badge-red">' + (currentLang === 'en' ? 'Not Found' : 'No Encontrado') + '</span><h3 class="cert-title">' + (currentLang === 'en' ? 'No matching completion certificate found' : 'No se encontró un certificado con ese código') + '</h3><p class="panel-desc">' + (currentLang === 'en' ? 'Check the verification ID or select one of the verified sample certificates above.' : 'Verifique el código o seleccione uno de los certificados de ejemplo arriba.') + '</p>';
      return;
    }
    var prov = getProvider(match.providerId);
    box.innerHTML =
      '<div class="cert-header"><div><span class="badge badge-green">' + (currentLang === 'en' ? 'VERIFIED OFFICIAL RECORD · EVANSTON URA' : 'REGISTRO OFICIAL VERIFICADO · EVANSTON URA') + '</span><h3 class="cert-title">' + (currentLang === 'en' ? 'Certificate of Community Service Completion' : 'Certificado de Cumplimiento de Servicio Comunitario') + '</h3><div class="brand-sub">Evanston Urban Renewal Agency · 1200 Main Street, Evanston, Wyoming 82930</div></div>' +
      '<div aria-label="Verification QR preview"><svg width="78" height="78" viewBox="0 0 78 78" role="img" aria-label="QR Code for ' + match.certId + '"><rect width="78" height="78" fill="#FFFFFF" stroke="#1E4E79" stroke-width="2" rx="4"/><rect x="8" y="8" width="18" height="18" fill="#1E4E79"/><rect x="12" y="12" width="10" height="10" fill="#FFFFFF"/><rect x="15" y="15" width="4" height="4" fill="#1E4E79"/><rect x="52" y="8" width="18" height="18" fill="#1E4E79"/><rect x="56" y="12" width="10" height="10" fill="#FFFFFF"/><rect x="59" y="15" width="4" height="4" fill="#1E4E79"/><rect x="8" y="52" width="18" height="18" fill="#1E4E79"/><rect x="12" y="56" width="10" height="10" fill="#FFFFFF"/><rect x="15" y="59" width="4" height="4" fill="#1E4E79"/><rect x="33" y="12" width="6" height="6" fill="#0F172A"/><rect x="41" y="20" width="6" height="6" fill="#0F172A"/><rect x="33" y="33" width="12" height="12" fill="#A84A28"/><rect x="52" y="36" width="6" height="6" fill="#0F172A"/><rect x="62" y="44" width="6" height="6" fill="#0F172A"/><rect x="34" y="54" width="8" height="8" fill="#0F172A"/><rect x="48" y="56" width="10" height="10" fill="#1E4E79"/><rect x="62" y="60" width="6" height="6" fill="#0F172A"/></svg></div></div>' +
      '<div class="cert-grid">' +
      '<div><div class="cert-field-label">' + (currentLang === 'en' ? 'Participant Name' : 'Participante') + '</div><div class="cert-field-val">' + match.name + '</div></div>' +
      '<div><div class="cert-field-label">' + (currentLang === 'en' ? 'Case / Referral ID' : 'Caso / Referencia') + '</div><div class="cert-field-val">' + match.caseNum + '</div></div>' +
      '<div><div class="cert-field-label">' + (currentLang === 'en' ? 'Verification Code' : 'Código de Verificación') + '</div><div class="cert-field-val">' + match.certId + '</div></div>' +
      '<div><div class="cert-field-label">' + (currentLang === 'en' ? 'Referring Authority' : 'Autoridad') + '</div><div class="cert-field-val">' + match.authority + '</div></div>' +
      '<div><div class="cert-field-label">' + (currentLang === 'en' ? 'Approved Host Provider' : 'Proveedor Aprobado') + '</div><div class="cert-field-val">' + prov.name + '</div></div>' +
      '<div><div class="cert-field-label">' + (currentLang === 'en' ? 'Total Verified Hours' : 'Horas Verificadas') + '</div><div class="cert-field-val">' + match.verifiedHours + ' / ' + match.requiredHours + ' Hours (100%)</div></div></div>' +
      '<div class="cert-footer"><div><strong>' + (currentLang === 'en' ? 'Date Completed' : 'Fecha de Cumplimiento') + ':</strong> ' + match.completedDate + ' · <strong>' + (currentLang === 'en' ? 'Orientation' : 'Orientación') + ':</strong> Verified</div><div>' + (currentLang === 'en' ? 'Supervisor Audit Hash: SHA-256 Verified (Prototype)' : 'Auditoría de Supervisor: Verificada (Prototipo)') + '</div></div>';
  }

  function openModal() { document.getElementById('provider-modal').hidden = false; document.getElementById('org-name').focus(); }
  function closeModal() { document.getElementById('provider-modal').hidden = true; document.getElementById('open-provider-modal').focus(); }

  document.getElementById('btn-lang-en').addEventListener('click', function () { applyLanguage('en'); });
  document.getElementById('btn-lang-es').addEventListener('click', function () { applyLanguage('es'); });
  document.querySelectorAll('.tab-btn').forEach(function (btn) { btn.addEventListener('click', function () { switchTab(btn.dataset.tab); }); });
  document.getElementById('jump-register').addEventListener('click', function () { switchTab('intake'); document.getElementById('part-name').focus(); });
  document.getElementById('provider-search').addEventListener('input', renderProviders);
  document.getElementById('restriction-filter').addEventListener('change', renderProviders);
  document.getElementById('category-pills').addEventListener('click', function (e) {
    var pill = e.target.closest('.pill');
    if (!pill) return;
    activeCategory = pill.dataset.cat;
    document.querySelectorAll('#category-pills .pill').forEach(function (el) { var act = el === pill; el.classList.toggle('active', act); el.setAttribute('aria-pressed', String(act)); });
    renderProviders();
  });
  document.getElementById('print-roster-btn').addEventListener('click', function () { window.print(); });
  document.getElementById('btn-print-cert').addEventListener('click', function () { window.print(); });
  document.getElementById('btn-play-video').addEventListener('click', startOrientationVideo);
  document.getElementById('chk-orientation-ack').addEventListener('change', updateAssignButtonLabel);
  document.getElementById('intake-form').addEventListener('submit', handleIntakeSubmit);
  document.getElementById('sup-site-filter').addEventListener('change', renderSupervisorPanel);
  document.getElementById('shift-list').addEventListener('click', function (e) {
    var btn = e.target.closest('.verify-shift-btn');
    if (!btn) return;
    var shift = shifts.find(function (s) { return s.id === btn.dataset.shiftId; });
    if (!shift || shift.verified) return;
    shift.verified = true;
    var part = getParticipant(shift.participantId);
    if (part) applyVerifiedHours(part, shift.hours);
    renderSupervisorPanel();
    renderAuthorityPanel();
    renderCertificate(document.getElementById('cert-code-input').value.trim());
    announce('Shift verified and hours updated.');
  });
  document.getElementById('log-shift-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var partId = document.getElementById('shift-participant').value;
    var date = document.getElementById('shift-date').value || '2027-04-14';
    var hours = Number(document.getElementById('shift-hours').value) || 2;
    var notes = document.getElementById('shift-notes').value.trim() || 'Supervised service shift';
    var part = getParticipant(partId);
    if (!part) return;
    shifts.unshift({ id: 'SH-' + (shifts.length + 1), participantId: part.id, providerId: part.providerId, date: date, hours: hours, notes: notes, verified: true });
    applyVerifiedHours(part, hours);
    renderSupervisorPanel();
    renderAuthorityPanel();
    renderCertificate(part.certId || document.getElementById('cert-code-input').value.trim());
    announce('Logged and verified ' + hours + ' hours for ' + part.name + '.');
  });
  document.getElementById('auth-filter').addEventListener('change', renderAuthorityPanel);
  document.getElementById('authority-tbody').addEventListener('click', function (e) {
    var btn = e.target.closest('.view-cert-btn');
    if (!btn) return;
    var cert = btn.dataset.cert;
    document.getElementById('cert-code-input').value = cert;
    switchTab('verify');
    renderCertificate(cert);
  });
  document.getElementById('btn-export-csv').addEventListener('click', function () {
    var header = 'Participant,CaseNum,Authority,Provider,VerifiedHours,RequiredHours,Deadline,CertificateID\n';
    var body = participants.map(function (p) {
      var prov = getProvider(p.providerId).name.replace(/,/g, '');
      return [p.name, p.caseNum, p.authority.replace(/,/g, ''), prov, p.verifiedHours, p.requiredHours, p.deadline, p.certId || 'In Progress'].join(',');
    }).join('\n');
    var blob = new Blob([header + body], { type: 'text/csv;charset=utf-8;' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'evanston-ura-community-service-report.csv';
    a.click();
    URL.revokeObjectURL(url);
  });
  document.getElementById('verify-form').addEventListener('submit', function (e) { e.preventDefault(); renderCertificate(document.getElementById('cert-code-input').value.trim()); });
  document.getElementById('verify-samples').addEventListener('click', function (e) {
    var chip = e.target.closest('.code-chip');
    if (!chip) return;
    document.getElementById('cert-code-input').value = chip.dataset.code;
    renderCertificate(chip.dataset.code);
  });
  document.getElementById('open-provider-modal').addEventListener('click', openModal);
  document.getElementById('close-provider-modal').addEventListener('click', closeModal);
  document.getElementById('cancel-provider-modal').addEventListener('click', closeModal);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !document.getElementById('provider-modal').hidden) closeModal(); });
  document.getElementById('provider-modal-form').addEventListener('submit', function (e) {
    e.preventDefault();
    providers.unshift({ id: 'custom-' + Date.now(), name: document.getElementById('org-name').value.trim(), category: document.getElementById('org-cat').value, address: document.getElementById('org-addr').value.trim(), tasks: document.getElementById('org-tasks').value.trim(), weeklyCapacity: Number(document.getElementById('org-slots').value) || 4, openSlots: Number(document.getElementById('org-slots').value) || 4, rotationCount: 0, tags: ['youth_safe', 'ada'], supervisor: 'Pending URA Approval' });
    e.target.reset();
    closeModal();
    switchTab('providers');
    renderProviders();
    renderSupervisorPanel();
    announce('New provider added to demo roster.');
  });


  // === Wave 3B Depth Upgrade: District Summaries, Façade Grant & TIF Estimator, Redevelopment Parcels ===
  var activeParcelDistrict = 'all';
  var currentModalParcel = null;

  var parcels = [
    {
      id: 'parcel-main-936',
      districtKey: 'main',
      districtLabel: 'Historic Downtown Main Street',
      name: '936–944 Main Street Historic Storefront Block',
      address: '936 Main Street, Evanston, WY 82930',
      acreage: '0.34 acres (7,400 sq ft two-story brick)',
      zoning: 'CBD — Central Business District (Historic Overlay)',
      status: 'URA Façade & Upper-Story Rehabilitation Eligible',
      defaultCost: 85000,
      defaultTier: 'corner',
      historicEligible: true,
      streetscapeEligible: true,
      utilities: 'Municipal water/sewer active, 1 Gbps fiber at curb, rear alley loading',
      landmarks: '2 blocks from Evanston URA Office (1200 Main St) & Uinta County Library',
      summary: 'Contributing 1890s masonry commercial storefronts with vacant second-story residential bays ideal for ground-floor retail + workforce lofts.'
    },
    {
      id: 'parcel-roundhouse-east',
      districtKey: 'roundhouse',
      districtLabel: 'Evanston Roundhouse & Railyards',
      name: 'Roundhouse Machine Shop East Adaptive Reuse Pad',
      address: '1500 Main Street (East Pad), Evanston, WY 82930',
      acreage: '2.80 acres (pad-ready civic & artisan hub)',
      zoning: 'MU-R — Mixed-Use Railyards Redevelopment',
      status: 'TIF Increment & Adaptive Reuse Priority',
      defaultCost: 260000,
      defaultTier: 'tif',
      historicEligible: true,
      streetscapeEligible: true,
      utilities: 'Stubbed municipal water/sewer, 3-phase power, shared brick plaza parking',
      landmarks: 'Adjacent to the 1912 Union Pacific Roundhouse & Turntable Plaza',
      summary: 'Flagship URA railyards infill parcel positioned for a brewpub, regional artisan market, or light-manufacturing makerspace.'
    },
    {
      id: 'parcel-depot-1020',
      districtKey: 'depot',
      districtLabel: 'Depot Square & Front Street',
      name: 'Depot Square 1020 Front Street Market Corner',
      address: '1020 Front Street, Evanston, WY 82930',
      acreage: '0.62 acres (corner hospitality & pavilion site)',
      zoning: 'CBD — Depot Square Civic Subdistrict',
      status: 'URA Façade + Streetscape Bonus Eligible',
      defaultCost: 115000,
      defaultTier: 'corner',
      historicEligible: true,
      streetscapeEligible: true,
      utilities: 'All city utilities on site, direct Depot Square pedestrian bridge access',
      landmarks: 'Steps from the 1900 UP Depot, Uinta County Museum & Farmers Market',
      summary: 'High-visibility Front Street corner anchoring downtown foot traffic between Main Street and the Railyards.'
    },
    {
      id: 'parcel-greenway-gateway',
      districtKey: 'greenway',
      districtLabel: 'Bear River Greenway',
      name: 'Bear River Greenway Riverfront Gateway Parcel',
      address: '615 Bear River Drive, Evanston, WY 82930',
      acreage: '1.45 acres (trailhead commercial & recreation)',
      zoning: 'CR — Commercial Recreation / Greenway Overlay',
      status: 'Greenway Streetscape & TIF Infrastructure Eligible',
      defaultCost: 165000,
      defaultTier: 'tif',
      historicEligible: false,
      streetscapeEligible: true,
      utilities: 'Water/sewer at Bear River Dr, paved trailhead connection to State Park',
      landmarks: 'Direct frontage on Bear River Greenway & Bear River State Park entrance',
      summary: 'Gateway parcel suited for an outdoor outfitter, bike/kayak rental, and trailhead café serving I-80 travelers and local families.'
    },
    {
      id: 'parcel-10th-main',
      districtKey: 'main',
      districtLabel: 'Historic Downtown Main Street',
      name: '10th & Main Historic Corner Bank & Courtyard',
      address: '1001 Main Street, Evanston, WY 82930',
      acreage: '0.41 acres (corner masonry + pocket courtyard)',
      zoning: 'CBD — Central Business District',
      status: 'Standard & Corner Façade Grant Eligible',
      defaultCost: 55000,
      defaultTier: 'standard',
      historicEligible: true,
      streetscapeEligible: false,
      utilities: 'Full downtown municipal utilities, angled Main Street customer parking',
      landmarks: 'Center of Historic Downtown Main Street retail corridor',
      summary: 'Classic corner commercial building needing masonry repointing, historic transom window restoration, and ADA entrance upgrade.'
    }
  ];

  function renderDistrictSummaries() {
    var districtHours = {
      'Historic Main St': 0,
      'Roundhouse & Railyards': 0,
      'Bear River Greenway': 0,
      'Depot Square': 0
    };
    participants.forEach(function (p) {
      if (p.providerId === 'ura-main' || p.providerId === 'lords-storehouse' || p.providerId === 'uinta-library') districtHours['Historic Main St'] += p.verifiedHours;
      else if (p.providerId === 'roundhouse') districtHours['Roundhouse & Railyards'] += p.verifiedHours;
      else if (p.providerId === 'bear-river' || p.providerId === 'greenway-corridor' || p.providerId === 'evanston-parks') districtHours['Bear River Greenway'] += p.verifiedHours;
      else districtHours['Depot Square'] += p.verifiedHours;
    });
    var html = Object.keys(districtHours).map(function (k) {
      return '<div class="district-stat-pill"><span class="ds-name">' + k + '</span><span class="ds-val">' + districtHours[k] + ' hrs</span></div>';
    }).join('');
    var s1 = document.getElementById('district-shift-summary');
    var s2 = document.getElementById('authority-district-bar');
    if (s1) s1.innerHTML = html;
    if (s2) s2.innerHTML = html;
  }

  function fmtCurrency(n) {
    return String.fromCharCode(36) + Math.round(n).toLocaleString('en-US');
  }

  function updateGrantEstimator() {
    var slider = document.getElementById('est-cost-slider');
    if (!slider) return;
    var cost = Number(slider.value) || 65000;
    var tier = document.getElementById('est-tier-select').value;
    var histBonus = document.getElementById('est-historic-bonus').checked;
    var streetBonus = document.getElementById('est-streetscape-bonus').checked;

    var baseRate = tier === 'standard' ? 0.50 : (tier === 'corner' ? 0.60 : 0.75);
    var baseCap = tier === 'standard' ? 25000 : (tier === 'corner' ? 40000 : 150000);
    var effectiveRate = baseRate + (histBonus ? 0.10 : 0);
    var cap = baseCap + (histBonus ? (tier === 'tif' ? 20000 : 5000) : 0);
    var rawGrant = cost * effectiveRate;
    var cappedGrant = Math.min(rawGrant, cap);
    var streetAdd = streetBonus ? 5000 : 0;
    var totalReimb = Math.min(cost * 0.85, cappedGrant + streetAdd);
    var ownerMatch = Math.max(0, cost - totalReimb);
    var effPct = cost > 0 ? ((totalReimb / cost) * 100).toFixed(1) : '0.0';

    document.getElementById('est-cost-display').textContent = fmtCurrency(cost);
    document.getElementById('est-reimbursement').textContent = fmtCurrency(totalReimb);
    document.getElementById('est-owner-cost').textContent = fmtCurrency(ownerMatch);
    document.getElementById('est-effective-pct').textContent = effPct + '%';

    var capNote = document.getElementById('est-cap-note');
    if (rawGrant > cap) {
      capNote.textContent = currentLang === 'en'
        ? 'Program cap applied (' + fmtCurrency(cap) + ' max for selected tier' + (streetBonus ? ' + $5,000 Greenway/ADA bonus' : '') + '). Illustrative URA estimate only.'
        : 'Tope del programa aplicado (' + fmtCurrency(cap) + ' máx. para el nivel seleccionado). Estimación ilustrativa de URA.';
    } else {
      capNote.textContent = currentLang === 'en'
        ? 'Within selected URA match ceiling (' + Math.round(effectiveRate * 100) + '% match rate' + (streetBonus ? ' + $5,000 Greenway/ADA bonus' : '') + '). Subject to URA Board review.'
        : 'Dentro del límite de contrapartida URA (' + Math.round(effectiveRate * 100) + '%). Sujeto a aprobación de la Junta URA.';
    }

    var checklistItems = [
      currentLang === 'en' ? 'Pre-application walk-through with Evanston URA Director (1200 Main St)' : 'Recorrido previo con la Dirección de Evanston URA (1200 Main St)',
      currentLang === 'en' ? 'Two itemized Wyoming-licensed contractor bids & exterior elevation drawings' : 'Dos presupuestos detallados de contratistas con licencia en Wyoming y planos de fachada',
      currentLang === 'en' ? 'Property owner written consent & current Uinta County tax standing verification' : 'Consentimiento escrito del propietario y verificación fiscal del Condado de Uinta'
    ];
    if (histBonus) {
      checklistItems.push(currentLang === 'en'
        ? 'Historic Preservation Packet: Secretary of the Interior Standards & WY SHPO masonry/window review'
        : 'Paquete de Preservación Histórica: revisión de mampostería y ventanas según WY SHPO');
    }
    if (streetBonus) {
      checklistItems.push(currentLang === 'en'
        ? 'ADA Entry / Bear River Greenway Streetscape Spec Sheet (lighting, signage, ramp grades)'
        : 'Especificación ADA / Bear River Greenway (iluminación, señalización y accesibilidad)');
    }
    if (tier === 'tif') {
      checklistItems.push(currentLang === 'en'
        ? 'TIF Pro Forma & Increment Schedule for Evanston URA Board + City Council Resolution'
        : 'Pro forma TIF y cronograma para resolución de la Junta URA y Concejo Municipal');
    }
    checklistItems.push(currentLang === 'en'
      ? 'Paid invoices & final URA inspection prior to reimbursement disbursement'
      : 'Facturas pagadas e inspección final de URA antes del desembolso');

    document.getElementById('est-checklist').innerHTML = checklistItems.map(function (item, idx) {
      return '<li><label><input type="checkbox" ' + (idx === 0 ? 'checked' : '') + '><span>' + item + '</span></label></li>';
    }).join('');
  }

  function renderParcels() {
    var grid = document.getElementById('parcel-grid');
    if (!grid) return;
    var filtered = parcels.filter(function (p) {
      return activeParcelDistrict === 'all' || p.districtKey === activeParcelDistrict;
    });
    var badge = document.getElementById('parcel-count-badge');
    if (badge) badge.textContent = filtered.length + (currentLang === 'en' ? ' Active Sites' : ' Sitios Activos');
    grid.innerHTML = filtered.map(function (p) {
      return '<button type="button" class="parcel-item" data-parcel-id="' + p.id + '">' +
        '<div class="parcel-item-top"><span class="parcel-item-name">' + p.name + '</span><span class="badge badge-blue">' + p.districtLabel + '</span></div>' +
        '<div class="parcel-item-meta">' + p.address + ' · ' + p.acreage + '</div>' +
        '<div class="parcel-item-tags"><span class="tag">' + p.zoning.split('—')[0].trim() + '</span><span class="tag">' + p.status + '</span><span class="tag">Est. ' + fmtCurrency(p.defaultCost) + '</span></div>' +
      '</button>';
    }).join('');
  }

  function openParcelModal(parcelId) {
    var p = parcels.find(function (x) { return x.id === parcelId; });
    if (!p) return;
    currentModalParcel = p;
    document.getElementById('parcel-modal-district').textContent = p.districtLabel;
    document.getElementById('parcel-modal-title').textContent = p.name;
    document.getElementById('parcel-modal-body').innerHTML =
      '<p class="modal-note">' + p.summary + ' <strong>(Illustrative URA redevelopment profile)</strong></p>' +
      '<dl class="parcel-detail-dl">' +
        '<div><dt>Address</dt><dd>' + p.address + '</dd></div>' +
        '<div><dt>Site Size</dt><dd>' + p.acreage + '</dd></div>' +
        '<div><dt>Zoning</dt><dd>' + p.zoning + '</dd></div>' +
        '<div><dt>Incentive Eligibility</dt><dd>' + p.status + '</dd></div>' +
        '<div><dt>Infrastructure &amp; Utilities</dt><dd>' + p.utilities + '</dd></div>' +
        '<div><dt>Nearby Evanston Landmarks</dt><dd>' + p.landmarks + '</dd></div>' +
      '</dl>';
    document.getElementById('parcel-modal').hidden = false;
  }

  function closeParcelModal() {
    var m = document.getElementById('parcel-modal');
    if (m) m.hidden = true;
  }

  // Wire Estimator & Parcel listeners
  var estSlider = document.getElementById('est-cost-slider');
  if (estSlider) {
    estSlider.addEventListener('input', updateGrantEstimator);
    document.getElementById('est-tier-select').addEventListener('change', updateGrantEstimator);
    document.getElementById('est-historic-bonus').addEventListener('change', updateGrantEstimator);
    document.getElementById('est-streetscape-bonus').addEventListener('change', updateGrantEstimator);
  }
  var pFilter = document.getElementById('parcel-filter-pills');
  if (pFilter) {
    pFilter.addEventListener('click', function (e) {
      var btn = e.target.closest('.pill');
      if (!btn) return;
      activeParcelDistrict = btn.dataset.district;
      pFilter.querySelectorAll('.pill').forEach(function (b) { b.classList.toggle('active', b === btn); });
      renderParcels();
    });
  }
  var pGrid = document.getElementById('parcel-grid');
  if (pGrid) {
    pGrid.addEventListener('click', function (e) {
      var card = e.target.closest('.parcel-item');
      if (!card) return;
      openParcelModal(card.dataset.parcelId);
    });
  }
  var closePM = document.getElementById('close-parcel-modal');
  if (closePM) closePM.addEventListener('click', closeParcelModal);
  var cancelPM = document.getElementById('cancel-parcel-modal');
  if (cancelPM) cancelPM.addEventListener('click', closeParcelModal);
  var loadPM = document.getElementById('btn-load-parcel-estimator');
  if (loadPM) {
    loadPM.addEventListener('click', function () {
      if (!currentModalParcel) return;
      document.getElementById('est-cost-slider').value = String(currentModalParcel.defaultCost);
      document.getElementById('est-tier-select').value = currentModalParcel.defaultTier;
      document.getElementById('est-historic-bonus').checked = currentModalParcel.historicEligible;
      document.getElementById('est-streetscape-bonus').checked = currentModalParcel.streetscapeEligible;
      document.getElementById('est-selected-parcel-badge').textContent = currentModalParcel.districtLabel;
      updateGrantEstimator();
      closeParcelModal();
      announce('Loaded ' + currentModalParcel.name + ' into the Façade Grant & TIF Estimator.');
    });
  }
  document.addEventListener('keydown', function (e) {
    var pm = document.getElementById('parcel-modal');
    if (e.key === 'Escape' && pm && !pm.hidden) closeParcelModal();
  });

  // Hook renderDistrictSummaries + estimator + parcels into applyLanguage
  var _origApplyLang = applyLanguage;
  applyLanguage = function (lang) {
    _origApplyLang(lang);
    renderDistrictSummaries();
    updateGrantEstimator();
    renderParcels();
  };

  applyLanguage('en');

  // Mobile polish: Menu drawer with workflow links and header actions
  (function () {
    var toggle = document.getElementById('menu-toggle');
    var drawer = document.getElementById('mobile-drawer');
    var actions = document.querySelector('.header-actions');
    var slot = document.getElementById('mobile-drawer-actions');
    var headerInner = document.querySelector('.header-inner');
    if (!toggle || !drawer || !actions || !slot) return;
    function setOpen(open) {
      toggle.setAttribute('aria-expanded', String(open));
      drawer.hidden = !open;
      drawer.classList.toggle('open', open);
    }
    toggle.addEventListener('click', function () { setOpen(toggle.getAttribute('aria-expanded') !== 'true'); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !drawer.hidden) { setOpen(false); toggle.focus(); }
    });
    drawer.querySelectorAll('[data-goto-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchTab(btn.dataset.gotoTab);
        setOpen(false);
        var panel = document.getElementById('panel-' + btn.dataset.gotoTab);
        if (panel) { panel.setAttribute('tabindex', '-1'); panel.focus({ preventScroll: true }); panel.scrollIntoView({ block: 'start' }); }
      });
    });
    slot.addEventListener('click', function (e) { if (e.target.closest('button')) setOpen(false); });
    var mq = window.matchMedia('(max-width: 760px)');
    function place() {
      if (mq.matches) { if (actions.parentNode !== slot) slot.appendChild(actions); }
      else {
        if (actions.parentNode !== headerInner) headerInner.appendChild(actions);
        setOpen(false);
      }
    }
    place();
    if (mq.addEventListener) mq.addEventListener('change', place); else if (mq.addListener) mq.addListener(place);
  })();
})();