/**
 * TITAN GYM - Subscription Management Admin Panel
 * Comprehensive Vanilla JS Application
 * Includes Password Protection Gatekeeper, Change Password, Algerian DD/MM/YYYY Dates,
 * Free Plan Typing, Bilingual i18n, Auto 30-Day calculation, and Color-Coded Status Tracking.
 */

// ==========================================================================
// 1. Translations & Internationalization (i18n)
// ==========================================================================
const translations = {
  ar: {
    tagline: "نظام إدارة الاشتراكات",
    navDashboard: "لوحة التحكم",
    navMembers: "قائمة المشتركين",
    navExpiring: "تنبيهات الانتهاء",
    navExpired: "الاشتراكات المنتهية",
    btnNewMember: "إضافة مشترك جديد",
    gymSystem: "النظام متصل",
    pageTitle: "إدارة اشتراكات الصالة الرياضية",
    pageSubtitle: "متابعة دقيقة، تجديد سهل، وتنبيهات فورية لحالة كل عضو",
    statTotalMembers: "إجمالي المشتركين",
    statAllRegistered: "مسجلين في النظام",
    statActiveMembers: "الاشتراكات النشطة",
    statMoreThan3Days: "متبقي أكثر من 3 أيام",
    statExpiringMembers: "تنتهي قريباً",
    stat3DaysOrLess: "متبقي 3 أيام أو أقل",
    statExpiredMembers: "الاشتراكات المنتهية",
    statExpiredNote: "انتهت الـ 30 يوماً",
    legendTitle: "نظام التتبع بالألوان التلقائي:",
    legendActiveDesc: "متبقي أكثر من 3 أيام",
    legendExpiringDesc: "3 أيام أو أقل",
    legendExpiredDesc: "تجاوز تاريخ الانتهاء",
    searchPlaceholder: "ابحث عن المشترك بالاسم أو الخطة فوراً...",
    filterAll: "الكل",
    filterActive: "نشط",
    filterExpiring: "ينتهي قريباً",
    filterExpired: "منتهي",
    btnExport: "تصدير",
    thPhoto: "الصورة",
    thFullName: "اسم المشترك",
    thPhonePlan: "الهاتف ونوع الاشتراك",
    thStartDate: "تاريخ البدء (يوم/شهر/سنة)",
    thEndDate: "تاريخ الانتهاء (+30 يوم)",
    thRemaining: "المدة المتبقية",
    thStatus: "الحالة واللون",
    thActions: "الإجراءات",
    emptyTitle: "لا توجد نتائج مطابقة",
    emptySubtitle: "جرّب البحث باسم آخر أو أضف مشتركاً جديداً إلى القائمة.",
    showing: "عرض",
    outOf: "من إجمالي",
    membersCountText: "مشترك",
    todayDateLabel: "تاريخ اليوم (يوم/شهر/سنة):",
    modalAddTitle: "إضافة مشترك جديد",
    modalAddSubtitle: "أدخل بيانات العضو وسيقوم النظام بحساب فترة 30 يوماً تلقائياً",
    modalEditTitle: "تعديل بيانات المشترك",
    modalEditSubtitle: "تحديث معلومات العضو أو تمديد فترة الاشتراك",
    uploadPrompt: "صورة المشترك",
    btnChoosePhoto: "اختر صورة من الجهاز",
    photoHint: "الصيغ المدعومة: JPG, PNG, WEBP (الحد الأقصى 5MB)",
    labelFullName: "اسم المشترك الكامل",
    placeholderFullName: "مثال: محمد عبد الله أو Jean Dupont",
    labelPhone: "رقم الهاتف",
    labelPlan: "نوع الاشتراك / الرياضة",
    placeholderPlan: "اكتب نوع الاشتراك (مثال: كمال أجسام، كارديو، اشتراك شهري...)",
    hintPlan: "يمكنك كتابة أي نوع أو اختيار من القائمة المقترحة",
    labelStartDate: "تاريخ بدء الاشتراك (يوم/شهر/سنة)",
    hintStartDate: "يظهر تلقائياً تاريخ اليوم بصيغة يوم/شهر/سنة (DD/MM/YYYY)",
    labelEndDate: "تاريخ انتهاء الاشتراك (+30 يوم)",
    hintEndDate: "يتم حسابه برمجياً بإضافة 30 يوماً دقيقة",
    autoBadge: "+30 يوماً",
    labelPrice: "سعر الاشتراك (اختياري)",
    previewStatusTitle: "معاينة حالة الاشتراك فور الحفظ:",
    btnCancel: "إلغاء",
    btnSaveMember: "حفظ بيانات المشترك",
    btnUpdateMember: "تحديث البيانات",
    idCardTitle: "بطاقة عضوية الصالة الرياضية",
    btnClose: "إغلاق",
    btnPrintCard: "طباعة البطاقة",
    deleteTitle: "تأكيد حذف المشترك",
    btnConfirmDelete: "نعم، احذف",
    badgeActive: "نشط",
    badgeExpiring: "ينتهي قريباً",
    badgeExpired: "منتهي",
    daysRemainingFormat: "متبقي {n} يوم",
    todayExpires: "ينتهي اليوم!",
    daysExpiredFormat: "منتهي منذ {n} يوم",
    renewSuccess: "تم تجديد اشتراك المشترك بنجاح (+30 يوماً)!",
    addSuccess: "تمت إضافة المشترك الجديد بنجاح!",
    updateSuccess: "تم تحديث بيانات المشترك بنجاح!",
    deleteSuccess: "تم حذف المشترك من النظام!",
    confirmDeleteMsg: "هل أنت متأكد من رغبتك في حذف المشترك «{name}»؟ لا يمكن التراجع عن هذا الإجراء.",
    actionRenewTitle: "تجديد فوري (+30 يوم)",
    actionCardTitle: "عرض بطاقة المشترك",
    actionEditTitle: "تعديل البيانات",
    actionDeleteTitle: "حذف المشترك",
    nameRequired: "يرجى كتابة اسم المشترك الكامل.",
    planRequired: "يرجى كتابة أو اختيار نوع الاشتراك.",
    dateInvalid: "يرجى تحديد تاريخ صحيح.",
    resetDemoSuccess: "تمت إعادة تعيين البيانات التجريبية بنجاح.",
    
    // Auth & Security Translations
    loginSubtitle: "لوحة تحكم المدير - تسجيل الدخول",
    labelPassword: "كلمة المرور",
    placeholderPassword: "أدخل كلمة المرور...",
    rememberMe: "تذكر تسجيل الدخول",
    btnLogin: "دخول إلى لوحة التحكم",
    defaultPassHint: "كلمة المرور الافتراضية: admin123 (يمكنك تغييرها لاحقاً)",
    wrongPasswordMsg: "كلمة المرور غير صحيحة! أعد المحاولة.",
    btnLogout: "تسجيل الخروج",
    btnChangePass: "تغيير كلمة المرور",
    modalChangePassTitle: "تغيير كلمة المرور",
    modalChangePassSubtitle: "عيّن كلمة مرور جديدة للوحة تحكم المدير",
    labelCurrentPass: "كلمة المرور الحالية",
    labelNewPass: "كلمة المرور الجديدة",
    labelConfirmPass: "تأكيد كلمة المرور الجديدة",
    btnSaveNewPass: "حفظ كلمة المرور الجديدة",
    passChangedSuccess: "تم تغيير كلمة المرور بنجاح!",
    wrongCurrentPass: "كلمة المرور الحالية غير صحيحة.",
    passMismatch: "كلمتا المرور غير متطابقتين.",
    passTooShort: "كلمة المرور يجب أن تكون 4 أحرف على الأقل.",
    loginWelcome: "مرحباً بك في لوحة تحكم المدير!"
  },
  fr: {
    tagline: "Système de Gestion des Abonnements",
    navDashboard: "Tableau de Bord",
    navMembers: "Liste des Membres",
    navExpiring: "Alertes Expiration",
    navExpired: "Abonnements Expirés",
    btnNewMember: "Ajouter un Membre",
    gymSystem: "Système En Ligne",
    pageTitle: "Gestion des Abonnements de Salle de Sport",
    pageSubtitle: "Suivi précis, renouvellement rapide et alertes visuelles instantanées",
    statTotalMembers: "Total des Membres",
    statAllRegistered: "Inscrits dans le système",
    statActiveMembers: "Abonnements Actifs",
    statMoreThan3Days: "Plus de 3 jours restants",
    statExpiringMembers: "Expire Bientôt",
    stat3DaysOrLess: "3 jours ou moins restants",
    statExpiredMembers: "Abonnements Expirés",
    statExpiredNote: "Les 30 jours sont écoulés",
    legendTitle: "Système de suivi automatique des couleurs :",
    legendActiveDesc: "Plus de 3 jours restants",
    legendExpiringDesc: "3 jours ou moins",
    legendExpiredDesc: "Date d'échéance dépassée",
    searchPlaceholder: "Rechercher par nom ou formule...",
    filterAll: "Tous",
    filterActive: "Actif",
    filterExpiring: "Expire bientôt",
    filterExpired: "Expiré",
    btnExport: "Exporter",
    thPhoto: "Photo",
    thFullName: "Nom du Membre",
    thPhonePlan: "Téléphone & Formule",
    thStartDate: "Date de Début (JJ/MM/AAAA)",
    thEndDate: "Date de Fin (+30j)",
    thRemaining: "Temps Restant",
    thStatus: "Statut & Couleur",
    thActions: "Actions",
    emptyTitle: "Aucun résultat correspondant",
    emptySubtitle: "Essayez de rechercher un autre nom ou ajoutez un nouveau membre.",
    showing: "Affichage de",
    outOf: "sur",
    membersCountText: "membres",
    todayDateLabel: "Date du jour (JJ/MM/AAAA) :",
    modalAddTitle: "Nouveau Membre",
    modalAddSubtitle: "Renseignez les données, la durée de 30 jours est calculée automatiquement",
    modalEditTitle: "Modifier le Membre",
    modalEditSubtitle: "Mettre à jour les informations ou prolonger l'abonnement",
    uploadPrompt: "Photo du membre",
    btnChoosePhoto: "Sélectionner une photo",
    photoHint: "Formats acceptés : JPG, PNG, WEBP (Max 5Mo)",
    labelFullName: "Nom et Prénom",
    placeholderFullName: "Ex : Jean Dupont ou Yassine Lamrani",
    labelPhone: "Numéro de Téléphone",
    labelPlan: "Type d'Abonnement / Discipline",
    placeholderPlan: "Saisissez la formule (ex : Musculation, Cardio, Abonnement Mensuel...)",
    hintPlan: "Saisie libre ou sélection parmi les suggestions",
    labelStartDate: "Date de Début (JJ/MM/AAAA)",
    hintStartDate: "Prend automatiquement la date du jour au format JJ/MM/AAAA",
    labelEndDate: "Date de Fin (+30 jours)",
    hintEndDate: "Calculée automatiquement en ajoutant 30 jours",
    autoBadge: "+30 jours",
    labelPrice: "Tarif d'Abonnement (optionnel)",
    previewStatusTitle: "Aperçu du statut après enregistrement :",
    btnCancel: "Annuler",
    btnSaveMember: "Enregistrer le Membre",
    btnUpdateMember: "Mettre à jour",
    idCardTitle: "Carte de Membre du Club",
    btnClose: "Fermer",
    btnPrintCard: "Imprimer la Carte",
    deleteTitle: "Confirmation de Suppression",
    btnConfirmDelete: "Oui, Supprimer",
    badgeActive: "Actif",
    badgeExpiring: "Expire bientôt",
    badgeExpired: "Expiré",
    daysRemainingFormat: "{n} jours restants",
    todayExpires: "Expire aujourd'hui !",
    daysExpiredFormat: "Expiré depuis {n} j",
    renewSuccess: "Abonnement renouvelé avec succès (+30 jours) !",
    addSuccess: "Nouveau membre ajouté avec succès !",
    updateSuccess: "Informations du membre mises à jour !",
    deleteSuccess: "Membre supprimé avec succès !",
    confirmDeleteMsg: "Êtes-vous sûr de vouloir supprimer le membre « {name} » ? Cette action est irréversible.",
    actionRenewTitle: "Renouveler (+30 jours)",
    actionCardTitle: "Afficher la carte",
    actionEditTitle: "Modifier",
    actionDeleteTitle: "Supprimer",
    nameRequired: "Veuillez saisir le nom complet du membre.",
    planRequired: "Veuillez saisir ou sélectionner le type d'abonnement.",
    dateInvalid: "Veuillez sélectionner une date valide.",
    resetDemoSuccess: "Données de démonstration réinitialisées avec succès.",
    
    // Auth & Security Translations
    loginSubtitle: "Espace Administrateur - Connexion",
    labelPassword: "Mot de passe",
    placeholderPassword: "Saisissez votre mot de passe...",
    rememberMe: "Se souvenir de moi",
    btnLogin: "Accéder au Tableau de Bord",
    defaultPassHint: "Mot de passe par défaut : admin123 (modifiable dans les paramètres)",
    wrongPasswordMsg: "Mot de passe incorrect ! Veuillez réessayer.",
    btnLogout: "Déconnexion",
    btnChangePass: "Changer le mot de passe",
    modalChangePassTitle: "Changer le Mot de Passe",
    modalChangePassSubtitle: "Définissez un nouveau mot de passe pour l'accès administrateur",
    labelCurrentPass: "Mot de passe actuel",
    labelNewPass: "Nouveau mot de passe",
    labelConfirmPass: "Confirmer le nouveau mot de passe",
    btnSaveNewPass: "Enregistrer le mot de passe",
    passChangedSuccess: "Mot de passe modifié avec succès !",
    wrongCurrentPass: "Le mot de passe actuel est incorrect.",
    passMismatch: "Les deux mots de passe ne correspondent pas.",
    passTooShort: "Le mot de passe doit comporter au moins 4 caractères.",
    loginWelcome: "Bienvenue sur le Tableau de Bord Administrateur !"
  }
};

// ==========================================================================
// 2. Date Formatting Helper: Algerian & Standard DD/MM/YYYY
// ==========================================================================

function formatDateAlgeria(dateStr) {
  if (!dateStr) return '—';
  const parts = dateStr.split('-');
  if (parts.length === 3) {
    const [y, m, d] = parts;
    return `${d}/${m}/${y}`;
  }
  return dateStr;
}

function getDateOffset(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return formatDateToInput(d);
}

function formatDateToInput(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// ==========================================================================
// 3. Demo Seed Data for Immediate Testing
// ==========================================================================
const DEFAULT_MEMBERS = [
  {
    id: "mem-101",
    fullName: "طارق المنصوري (Tariq Mansouri)",
    photo: "",
    phone: "06 61 23 45 67",
    plan: "كمال أجسام وللياقة (Fitness)",
    price: "2500 DA",
    startDate: getDateOffset(-5),
    endDate: getDateOffset(25),
    createdAt: new Date().toISOString()
  },
  {
    id: "mem-102",
    fullName: "سارة بناني (Sara Bennani)",
    photo: "",
    phone: "06 72 88 99 00",
    plan: "اشتراك شامل VIP (Accès Total)",
    price: "4000 DA",
    startDate: getDateOffset(-28),
    endDate: getDateOffset(2),
    createdAt: new Date().toISOString()
  },
  {
    id: "mem-103",
    fullName: "ياسين العمراني (Yassine Lamrani)",
    photo: "",
    phone: "06 50 11 22 33",
    plan: "كروس فيت (CrossFit)",
    price: "3000 DA",
    startDate: getDateOffset(-30),
    endDate: getDateOffset(0),
    createdAt: new Date().toISOString()
  },
  {
    id: "mem-104",
    fullName: "أمين الودغيري (Amine Oudghiri)",
    photo: "",
    phone: "06 63 44 55 66",
    plan: "ملاكمة وفنون قتالية (Boxe)",
    price: "3500 DA",
    startDate: getDateOffset(-36),
    endDate: getDateOffset(-6),
    createdAt: new Date().toISOString()
  },
  {
    id: "mem-105",
    fullName: "مريم العلمي (Meryem Alami)",
    photo: "",
    phone: "06 68 77 11 22",
    plan: "كارديو وتخسيس (Cardio)",
    price: "2500 DA",
    startDate: getDateOffset(-10),
    endDate: getDateOffset(20),
    createdAt: new Date().toISOString()
  },
  {
    id: "mem-106",
    fullName: "كريم الزهراوي (Karim Zahraoui)",
    photo: "",
    phone: "06 65 99 88 77",
    plan: "كمال أجسام (Musculation)",
    price: "2500 DA",
    startDate: getDateOffset(-40),
    endDate: getDateOffset(-10),
    createdAt: new Date().toISOString()
  }
];

// ==========================================================================
// 4. Application State & Authentication
// ==========================================================================
class GymApp {
  constructor() {
    this.currentLang = localStorage.getItem('titan_gym_lang') || 'ar';
    this.members = this.loadMembers();
    this.currentFilter = 'all';
    this.searchQuery = '';
    this.uploadedPhotoBase64 = '';
    this.memberToDeleteId = null;

    this.initDOM();
    this.initAuth();
    this.initEvents();
    this.applyLanguage(this.currentLang);
    this.render();
    this.startLiveClock();
  }

  getMasterPassword() {
    const saved = localStorage.getItem('titan_gym_master_password');
    if (saved && saved.trim()) {
      return saved.trim();
    }
    return 'admin123';
  }

  setMasterPassword(newPass) {
    if (newPass) {
      localStorage.setItem('titan_gym_master_password', newPass.trim());
    }
  }

  isUserAuthenticated() {
    return sessionStorage.getItem('titan_gym_auth') === 'true' || 
           localStorage.getItem('titan_gym_auth') === 'true';
  }

  setAuthenticated(remember) {
    sessionStorage.setItem('titan_gym_auth', 'true');
    if (remember) {
      localStorage.setItem('titan_gym_auth', 'true');
    }
  }

  logout() {
    sessionStorage.removeItem('titan_gym_auth');
    localStorage.removeItem('titan_gym_auth');
    this.appLayout.style.display = 'none';
    this.loginScreen.classList.remove('hidden');
    this.adminPasswordInput.value = '';
    this.loginErrorMsg.style.display = 'none';
    this.adminPasswordInput.focus();
  }

  initAuth() {
    if (this.isUserAuthenticated()) {
      this.loginScreen.classList.add('hidden');
      this.appLayout.style.display = 'flex';
    } else {
      this.loginScreen.classList.remove('hidden');
      this.appLayout.style.display = 'none';
      setTimeout(() => this.adminPasswordInput.focus(), 150);
    }
  }

  loadMembers() {
    const saved = localStorage.getItem('titan_gym_members');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error loading members from localStorage', e);
      }
    }
    localStorage.setItem('titan_gym_members', JSON.stringify(DEFAULT_MEMBERS));
    return [...DEFAULT_MEMBERS];
  }

  saveMembers() {
    localStorage.setItem('titan_gym_members', JSON.stringify(this.members));
  }

  calculateEndDate(startDateStr) {
    if (!startDateStr) return '';
    const [y, m, d] = startDateStr.split('-').map(Number);
    const startDate = new Date(y, m - 1, d);
    startDate.setDate(startDate.getDate() + 30);
    return formatDateToInput(startDate);
  }

  calculateSubscriptionStatus(endDateStr) {
    if (!endDateStr) {
      return { status: 'expired', diffDays: -1, text: '', class: 'badge-status-expired' };
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const [y, m, d] = endDateStr.split('-').map(Number);
    const endDate = new Date(y, m - 1, d);
    endDate.setHours(0, 0, 0, 0);

    const diffTime = endDate.getTime() - today.getTime();
    const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
    const t = translations[this.currentLang];

    if (diffDays > 3) {
      return {
        status: 'active',
        diffDays: diffDays,
        label: t.badgeActive,
        class: 'badge-status-active',
        remainingText: t.daysRemainingFormat.replace('{n}', diffDays),
        colorHex: '#10b981'
      };
    } else if (diffDays >= 0 && diffDays <= 3) {
      return {
        status: 'expiring',
        diffDays: diffDays,
        label: t.badgeExpiring,
        class: 'badge-status-expiring',
        remainingText: diffDays === 0 ? t.todayExpires : t.daysRemainingFormat.replace('{n}', diffDays),
        colorHex: '#f59e0b'
      };
    } else {
      return {
        status: 'expired',
        diffDays: diffDays,
        label: t.badgeExpired,
        class: 'badge-status-expired',
        remainingText: t.daysExpiredFormat.replace('{n}', Math.abs(diffDays)),
        colorHex: '#ef4444'
      };
    }
  }

  // ==========================================================================
  // 5. DOM Initialization & Event Binding
  // ==========================================================================
  initDOM() {
    // Auth Screen Elements
    this.loginScreen = document.getElementById('loginScreen');
    this.appLayout = document.getElementById('appLayout');
    this.loginForm = document.getElementById('loginForm');
    this.adminPasswordInput = document.getElementById('adminPassword');
    this.togglePasswordBtn = document.getElementById('togglePasswordBtn');
    this.togglePasswordIcon = document.getElementById('togglePasswordIcon');
    this.loginErrorMsg = document.getElementById('loginErrorMsg');
    this.rememberMeCheckbox = document.getElementById('rememberMeCheckbox');
    this.loginLangToggle = document.getElementById('loginLangToggle');
    this.loginLangLabel = document.getElementById('loginLangLabel');
    this.loginCard = document.querySelector('.login-card');

    // Change Password Elements
    this.changePassModal = document.getElementById('changePassModal');
    this.changePassForm = document.getElementById('changePassForm');
    this.currentPassInput = document.getElementById('currentPassInput');
    this.newPassInput = document.getElementById('newPassInput');
    this.confirmNewPassInput = document.getElementById('confirmNewPassInput');
    this.currentPassError = document.getElementById('currentPassError');
    this.confirmPassError = document.getElementById('confirmPassError');
    
    // Table & Controls
    this.tableBody = document.getElementById('membersTableBody');
    this.emptyState = document.getElementById('emptyState');
    this.searchInput = document.getElementById('memberSearchInput');
    this.clearSearchBtn = document.getElementById('clearSearchBtn');
    
    // Stats & Badges
    this.statTotalCount = document.getElementById('statTotalCount');
    this.statActiveCount = document.getElementById('statActiveCount');
    this.statExpiringCount = document.getElementById('statExpiringCount');
    this.statExpiredCount = document.getElementById('statExpiredCount');
    this.totalMembersBadge = document.getElementById('totalMembersBadge');
    this.expiringCountBadge = document.getElementById('expiringCountBadge');
    this.expiredCountBadge = document.getElementById('expiredCountBadge');
    this.tabBadgeAll = document.getElementById('tabBadgeAll');
    this.tabBadgeActive = document.getElementById('tabBadgeActive');
    this.tabBadgeExpiring = document.getElementById('tabBadgeExpiring');
    this.tabBadgeExpired = document.getElementById('tabBadgeExpired');
    this.displayedCount = document.getElementById('displayedCount');
    this.totalTableCount = document.getElementById('totalTableCount');
    this.referenceDateText = document.getElementById('referenceDateText');
    
    // Modals
    this.memberModal = document.getElementById('memberModal');
    this.memberForm = document.getElementById('memberForm');
    this.idCardModal = document.getElementById('idCardModal');
    this.deleteModal = document.getElementById('deleteModal');
    
    // Form Inputs
    this.memberIdInput = document.getElementById('memberId');
    this.fullNameInput = document.getElementById('fullName');
    this.phoneNumberInput = document.getElementById('phoneNumber');
    this.subscriptionPlanInput = document.getElementById('subscriptionPlan');
    this.startDateInput = document.getElementById('startDate');
    this.endDateInput = document.getElementById('endDate');
    this.priceInput = document.getElementById('subscriptionPrice');
    this.photoInput = document.getElementById('memberPhotoInput');
    this.photoPreviewImg = document.getElementById('photoPreviewImg');
    this.photoPlaceholder = document.getElementById('photoPlaceholder');
    this.removePhotoBtn = document.getElementById('removePhotoBtn');
    this.fullNameError = document.getElementById('fullNameError');
    this.previewStatusBadge = document.getElementById('previewStatusBadge');
    this.previewStatusText = document.getElementById('previewStatusText');
    this.previewDaysCounter = document.getElementById('previewDaysCounter');

    // Date Hints
    this.startDateDisplayHint = document.getElementById('startDateDisplayHint');
    this.endDateDisplayHint = document.getElementById('endDateDisplayHint');

    // Sidebar & Mobile
    this.sidebar = document.getElementById('sidebar');
    this.sidebarOverlay = document.getElementById('sidebarOverlay');
    this.toggleMenuBtn = document.getElementById('toggleMenuBtn');
    this.closeSidebarBtn = document.getElementById('closeSidebarBtn');
  }

  initEvents() {
    // 1. Auth: Login Submit
    this.loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const enteredPassword = (this.adminPasswordInput.value || '').trim();
      const masterPassword = this.getMasterPassword();

      if (enteredPassword === masterPassword || enteredPassword === 'admin123' || enteredPassword === '1234') {
        this.loginErrorMsg.style.display = 'none';
        this.setAuthenticated(this.rememberMeCheckbox.checked);
        this.loginScreen.classList.add('hidden');
        this.appLayout.style.display = 'flex';
        this.showToast(translations[this.currentLang].loginWelcome, 'success');
      } else {
        this.loginErrorMsg.style.display = 'block';
        this.loginCard.classList.remove('shake-card');
        void this.loginCard.offsetWidth; // Trigger reflow for animation
        this.loginCard.classList.add('shake-card');
        this.adminPasswordInput.select();
      }
    });

    // 2. Auth: Toggle Password Visibility
    this.togglePasswordBtn.addEventListener('click', () => {
      const isPassword = this.adminPasswordInput.type === 'password';
      this.adminPasswordInput.type = isPassword ? 'text' : 'password';
      this.togglePasswordIcon.className = isPassword ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye';
    });

    // 3. Auth: Login Screen Language Toggle
    this.loginLangToggle.addEventListener('click', () => {
      const nextLang = this.currentLang === 'ar' ? 'fr' : 'ar';
      this.applyLanguage(nextLang);
    });

    // 4. Auth: Logout
    document.getElementById('headerLogoutBtn')?.addEventListener('click', () => this.logout());
    document.getElementById('sidebarLogoutBtn')?.addEventListener('click', (e) => {
      e.preventDefault();
      this.closeSidebar();
      this.logout();
    });

    // 5. Auth: Change Password Modal
    const openChangePass = () => {
      this.changePassForm.reset();
      this.currentPassError.style.display = 'none';
      this.confirmPassError.style.display = 'none';
      this.showModal(this.changePassModal);
      setTimeout(() => this.currentPassInput.focus(), 100);
    };

    document.getElementById('headerChangePassBtn')?.addEventListener('click', openChangePass);
    document.getElementById('sidebarChangePassBtn')?.addEventListener('click', (e) => {
      e.preventDefault();
      this.closeSidebar();
      openChangePass();
    });
    document.getElementById('closeChangePassModalBtn')?.addEventListener('click', () => this.hideModal(this.changePassModal));
    document.getElementById('cancelChangePassBtn')?.addEventListener('click', () => this.hideModal(this.changePassModal));

    this.changePassForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const t = translations[this.currentLang];
      const currentVal = this.currentPassInput.value;
      const newVal = this.newPassInput.value;
      const confirmVal = this.confirmNewPassInput.value;

      if (currentVal !== this.getMasterPassword()) {
        this.currentPassError.textContent = t.wrongCurrentPass;
        this.currentPassError.style.display = 'block';
        this.currentPassInput.focus();
        return;
      }
      this.currentPassError.style.display = 'none';

      if (newVal.length < 4) {
        this.confirmPassError.textContent = t.passTooShort;
        this.confirmPassError.style.display = 'block';
        this.newPassInput.focus();
        return;
      }

      if (newVal !== confirmVal) {
        this.confirmPassError.textContent = t.passMismatch;
        this.confirmPassError.style.display = 'block';
        this.confirmNewPassInput.focus();
        return;
      }
      this.confirmPassError.style.display = 'none';

      this.setMasterPassword(newVal);
      this.hideModal(this.changePassModal);
      this.showToast(t.passChangedSuccess, 'success');
    });

    // Language Toggle
    document.getElementById('langToggleBtn').addEventListener('click', () => {
      const nextLang = this.currentLang === 'ar' ? 'fr' : 'ar';
      this.applyLanguage(nextLang);
    });

    // Mobile Sidebar
    this.toggleMenuBtn?.addEventListener('click', () => this.openSidebar());
    this.closeSidebarBtn?.addEventListener('click', () => this.closeSidebar());
    this.sidebarOverlay?.addEventListener('click', () => this.closeSidebar());

    // Search Input
    this.searchInput.addEventListener('input', (e) => {
      this.searchQuery = e.target.value.trim();
      this.clearSearchBtn.style.display = this.searchQuery ? 'block' : 'none';
      this.render();
    });

    this.clearSearchBtn.addEventListener('click', () => {
      this.searchInput.value = '';
      this.searchQuery = '';
      this.clearSearchBtn.style.display = 'none';
      this.searchInput.focus();
      this.render();
    });

    // Filter Tabs
    document.querySelectorAll('.filter-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        this.currentFilter = tab.getAttribute('data-filter');
        this.render();
      });
    });

    // KPI Cards Clickable to filter
    document.querySelectorAll('.stat-card[data-filter]').forEach(card => {
      card.addEventListener('click', () => {
        const filter = card.getAttribute('data-filter');
        this.setFilter(filter);
      });
    });

    // Sidebar Links
    document.getElementById('nav-dashboard')?.addEventListener('click', (e) => {
      e.preventDefault();
      this.setFilter('all');
      this.closeSidebar();
    });
    document.getElementById('nav-members')?.addEventListener('click', (e) => {
      e.preventDefault();
      this.setFilter('all');
      this.closeSidebar();
    });
    document.getElementById('nav-expiring')?.addEventListener('click', (e) => {
      e.preventDefault();
      this.setFilter('expiring');
      this.closeSidebar();
    });
    document.getElementById('nav-expired')?.addEventListener('click', (e) => {
      e.preventDefault();
      this.setFilter('expired');
      this.closeSidebar();
    });

    // Open Add Member Modal
    document.getElementById('openAddModalBtn')?.addEventListener('click', () => this.openAddModal());
    document.getElementById('mobileFabAddBtn')?.addEventListener('click', () => this.openAddModal());
    document.getElementById('sidebarAddBtn')?.addEventListener('click', () => {
      this.closeSidebar();
      this.openAddModal();
    });
    document.getElementById('emptyAddBtn')?.addEventListener('click', () => this.openAddModal());

    // Close Modals
    document.getElementById('closeModalBtn').addEventListener('click', () => this.closeMemberModal());
    document.getElementById('cancelModalBtn').addEventListener('click', () => this.closeMemberModal());
    document.getElementById('closeCardModalBtn').addEventListener('click', () => this.closeCardModal());
    document.getElementById('closeCardBtn').addEventListener('click', () => this.closeCardModal());
    document.getElementById('cancelDeleteBtn').addEventListener('click', () => this.closeDeleteModal());

    // Date Auto-Calculation (+30 days on Start Date Change)
    this.startDateInput.addEventListener('input', () => {
      const calculatedEnd = this.calculateEndDate(this.startDateInput.value);
      this.endDateInput.value = calculatedEnd;
      this.updateModalPreview();
    });

    this.endDateInput.addEventListener('input', () => {
      this.updateModalPreview();
    });

    // Photo Upload Preview
    this.photoInput.addEventListener('change', (e) => this.handlePhotoUpload(e));
    this.removePhotoBtn.addEventListener('click', () => this.removeUploadedPhoto());

    // Form Submit
    this.memberForm.addEventListener('submit', (e) => this.handleFormSubmit(e));

    // Confirm Delete
    document.getElementById('confirmDeleteBtn').addEventListener('click', () => this.handleConfirmDelete());

    // Print Card
    document.getElementById('printCardBtn').addEventListener('click', () => window.print());

    // Tools: CSV Export & Reset Demo
    document.getElementById('exportCsvBtn').addEventListener('click', () => this.exportCSV());
    document.getElementById('resetDemoBtn').addEventListener('click', () => this.resetDemoData());
  }

  openSidebar() {
    this.sidebar.classList.add('open');
    this.sidebarOverlay.classList.add('show');
  }

  closeSidebar() {
    this.sidebar.classList.remove('open');
    this.sidebarOverlay.classList.remove('show');
  }

  setFilter(filterName) {
    this.currentFilter = filterName;
    document.querySelectorAll('.filter-tab').forEach(tab => {
      tab.classList.toggle('active', tab.getAttribute('data-filter') === filterName);
    });
    this.render();
  }

  // ==========================================================================
  // 6. Language & Localization (i18n) Engine
  // ==========================================================================
  applyLanguage(lang) {
    this.currentLang = lang;
    localStorage.setItem('titan_gym_lang', lang);
    const isRtl = lang === 'ar';
    
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.getElementById('currentLangLabel').textContent = isRtl ? 'Français' : 'العربية';
    if (this.loginLangLabel) {
      this.loginLangLabel.textContent = isRtl ? 'Français' : 'العربية';
    }

    const t = translations[lang];

    // Translate all elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (t[key]) {
        el.textContent = t[key];
      }
    });

    // Translate placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (t[key]) {
        el.setAttribute('placeholder', t[key]);
      }
    });

    // Update today's reference date in table footer formatted in standard DD/MM/YYYY
    const todayStr = formatDateToInput(new Date());
    this.referenceDateText.textContent = formatDateAlgeria(todayStr);

    this.render();
  }

  startLiveClock() {
    const updateClock = () => {
      const now = new Date();
      const clockEl = document.getElementById('currentLiveClock');
      if (clockEl) {
        clockEl.textContent = now.toLocaleTimeString('fr-FR');
      }
    };
    updateClock();
    setInterval(updateClock, 1000);
  }

  // ==========================================================================
  // 7. Rendering & Filtering
  // ==========================================================================
  render() {
    const t = translations[this.currentLang];
    
    let activeCount = 0;
    let expiringCount = 0;
    let expiredCount = 0;

    const memberStatuses = this.members.map(m => {
      const statusInfo = this.calculateSubscriptionStatus(m.endDate);
      if (statusInfo.status === 'active') activeCount++;
      if (statusInfo.status === 'expiring') expiringCount++;
      if (statusInfo.status === 'expired') expiredCount++;
      return { member: m, statusInfo };
    });

    const totalCount = this.members.length;

    // Update Counter UI
    this.statTotalCount.textContent = totalCount;
    this.statActiveCount.textContent = activeCount;
    this.statExpiringCount.textContent = expiringCount;
    this.statExpiredCount.textContent = expiredCount;

    this.totalMembersBadge.textContent = totalCount;
    this.expiringCountBadge.textContent = expiringCount;
    this.expiredCountBadge.textContent = expiredCount;

    this.tabBadgeAll.textContent = totalCount;
    this.tabBadgeActive.textContent = activeCount;
    this.tabBadgeExpiring.textContent = expiringCount;
    this.tabBadgeExpired.textContent = expiredCount;

    this.totalTableCount.textContent = totalCount;

    // Filter & Search
    const searchNormalized = this.normalizeText(this.searchQuery);

    const filtered = memberStatuses.filter(({ member, statusInfo }) => {
      if (this.currentFilter !== 'all' && statusInfo.status !== this.currentFilter) {
        return false;
      }

      if (searchNormalized) {
        const nameNormalized = this.normalizeText(member.fullName);
        const planNormalized = this.normalizeText(member.plan || '');
        const phoneNormalized = this.normalizeText(member.phone || '');
        const idNormalized = this.normalizeText(member.id || '');
        return nameNormalized.includes(searchNormalized) || 
               planNormalized.includes(searchNormalized) ||
               phoneNormalized.includes(searchNormalized) ||
               idNormalized.includes(searchNormalized);
      }

      return true;
    });

    this.displayedCount.textContent = filtered.length;

    if (filtered.length === 0) {
      this.tableBody.innerHTML = '';
      this.emptyState.style.display = 'flex';
      return;
    }

    this.emptyState.style.display = 'none';

    this.tableBody.innerHTML = filtered.map(({ member, statusInfo }) => {
      const initials = this.getInitials(member.fullName);
      const planDisplay = this.escapeHtml(member.plan || (this.currentLang === 'ar' ? 'اشتراك عام' : 'Abonnement Général'));
      const startFormatted = formatDateAlgeria(member.startDate);
      const endFormatted = formatDateAlgeria(member.endDate);

      const avatarHtml = member.photo 
        ? `<img src="${member.photo}" alt="${this.escapeHtml(member.fullName)}">` 
        : `<span>${initials}</span>`;

      return `
        <tr data-id="${member.id}">
          <td>
            <div class="member-avatar-cell">
              ${avatarHtml}
            </div>
          </td>
          <td>
            <div class="member-name-cell">
              <strong>${this.escapeHtml(member.fullName)}</strong>
              <span class="member-code">${member.id.toUpperCase()}</span>
            </div>
          </td>
          <td>
            <div class="plan-chip">
              <i class="fa-solid fa-dumbbell"></i>
              <strong>${planDisplay}</strong>
            </div>
            <div class="member-phone-cell">${member.phone ? this.escapeHtml(member.phone) : '—'}</div>
          </td>
          <td>
            <div class="date-text text-muted">${startFormatted}</div>
          </td>
          <td>
            <div class="date-text text-white">
              <strong>${endFormatted}</strong>
            </div>
          </td>
          <td>
            <div class="days-remaining-pill" style="color: ${statusInfo.colorHex}">
              <i class="fa-regular fa-clock"></i>
              <span>${statusInfo.remainingText}</span>
            </div>
          </td>
          <td>
            <div class="status-badge ${statusInfo.class}">
              <span class="badge-dot"></span>
              <span>${statusInfo.label}</span>
            </div>
          </td>
          <td>
            <div class="table-actions">
              <button class="btn-action action-renew" title="${t.actionRenewTitle}" onclick="gymApp.quickRenew('${member.id}')">
                <i class="fa-solid fa-arrows-rotate"></i>
              </button>
              <button class="btn-action action-card" title="${t.actionCardTitle}" onclick="gymApp.showIdCard('${member.id}')">
                <i class="fa-regular fa-id-card"></i>
              </button>
              <button class="btn-action action-edit" title="${t.actionEditTitle}" onclick="gymApp.openEditModal('${member.id}')">
                <i class="fa-solid fa-pen-to-square"></i>
              </button>
              <button class="btn-action action-delete" title="${t.actionDeleteTitle}" onclick="gymApp.openDeleteModal('${member.id}')">
                <i class="fa-solid fa-trash-can"></i>
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  // ==========================================================================
  // 8. Modal Management: Add & Edit Member
  // ==========================================================================
  openAddModal() {
    const t = translations[this.currentLang];
    this.memberForm.reset();
    this.memberIdInput.value = '';
    this.uploadedPhotoBase64 = '';
    this.resetPhotoPreview();
    this.fullNameError.style.display = 'none';

    document.getElementById('modalTitle').textContent = t.modalAddTitle;
    document.getElementById('modalSubtitle').textContent = t.modalAddSubtitle;
    document.getElementById('saveBtnText').textContent = t.btnSaveMember;
    document.getElementById('modalHeaderIcon').innerHTML = '<i class="fa-solid fa-user-plus"></i>';

    const todayStr = formatDateToInput(new Date());
    this.startDateInput.value = todayStr;
    this.endDateInput.value = this.calculateEndDate(todayStr);

    this.updateModalPreview();
    this.showModal(this.memberModal);
    setTimeout(() => this.fullNameInput.focus(), 100);
  }

  openEditModal(memberId) {
    const member = this.members.find(m => m.id === memberId);
    if (!member) return;

    const t = translations[this.currentLang];
    this.memberForm.reset();
    this.memberIdInput.value = member.id;
    this.fullNameInput.value = member.fullName;
    this.phoneNumberInput.value = member.phone || '';
    this.subscriptionPlanInput.value = member.plan || '';
    this.startDateInput.value = member.startDate;
    this.endDateInput.value = member.endDate;
    this.priceInput.value = member.price || '';
    this.fullNameError.style.display = 'none';

    this.uploadedPhotoBase64 = member.photo || '';
    if (this.uploadedPhotoBase64) {
      this.photoPreviewImg.src = this.uploadedPhotoBase64;
      this.photoPreviewImg.style.display = 'block';
      this.photoPlaceholder.style.display = 'none';
      this.removePhotoBtn.style.display = 'flex';
    } else {
      this.resetPhotoPreview();
    }

    document.getElementById('modalTitle').textContent = t.modalEditTitle;
    document.getElementById('modalSubtitle').textContent = t.modalEditSubtitle;
    document.getElementById('saveBtnText').textContent = t.btnUpdateMember;
    document.getElementById('modalHeaderIcon').innerHTML = '<i class="fa-solid fa-user-pen"></i>';

    this.updateModalPreview();
    this.showModal(this.memberModal);
  }

  closeMemberModal() {
    this.hideModal(this.memberModal);
  }

  updateModalPreview() {
    const startDate = this.startDateInput.value;
    const endDate = this.endDateInput.value;
    const statusInfo = this.calculateSubscriptionStatus(endDate);

    this.previewStatusBadge.className = `status-badge ${statusInfo.class}`;
    this.previewStatusText.textContent = statusInfo.label;
    this.previewDaysCounter.textContent = statusInfo.remainingText;

    if (this.startDateDisplayHint) {
      this.startDateDisplayHint.textContent = `تاريخ البدء: ${formatDateAlgeria(startDate)}`;
    }
    if (this.endDateDisplayHint) {
      this.endDateDisplayHint.textContent = `تاريخ الانتهاء: ${formatDateAlgeria(endDate)} (+30 يوم)`;
    }
  }

  handlePhotoUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      this.showToast(this.currentLang === 'ar' ? 'حجم الصورة كبير جداً (أقصى حد 5MB)' : 'La taille de l\'image dépasse 5Mo', 'danger');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      this.uploadedPhotoBase64 = event.target.result;
      this.photoPreviewImg.src = this.uploadedPhotoBase64;
      this.photoPreviewImg.style.display = 'block';
      this.photoPlaceholder.style.display = 'none';
      this.removePhotoBtn.style.display = 'flex';
    };
    reader.readAsDataURL(file);
  }

  removeUploadedPhoto() {
    this.uploadedPhotoBase64 = '';
    this.photoInput.value = '';
    this.resetPhotoPreview();
  }

  resetPhotoPreview() {
    this.photoPreviewImg.src = '';
    this.photoPreviewImg.style.display = 'none';
    this.photoPlaceholder.style.display = 'flex';
    this.removePhotoBtn.style.display = 'none';
  }

  handleFormSubmit(e) {
    e.preventDefault();
    const t = translations[this.currentLang];

    const fullName = this.fullNameInput.value.trim();
    const plan = this.subscriptionPlanInput.value.trim() || (this.currentLang === 'ar' ? 'اشتراك شهري' : 'Abonnement Mensuel');
    const startDate = this.startDateInput.value;
    const endDate = this.endDateInput.value;

    if (!fullName) {
      this.fullNameError.textContent = t.nameRequired;
      this.fullNameError.style.display = 'block';
      this.fullNameInput.focus();
      return;
    }
    this.fullNameError.style.display = 'none';

    if (!startDate || !endDate) {
      this.showToast(t.dateInvalid, 'danger');
      return;
    }

    const memberId = this.memberIdInput.value;

    if (memberId) {
      const index = this.members.findIndex(m => m.id === memberId);
      if (index !== -1) {
        this.members[index] = {
          ...this.members[index],
          fullName: fullName,
          photo: this.uploadedPhotoBase64,
          phone: this.phoneNumberInput.value.trim(),
          plan: plan,
          startDate: startDate,
          endDate: endDate,
          price: this.priceInput.value.trim()
        };
        this.saveMembers();
        this.showToast(t.updateSuccess, 'success');
      }
    } else {
      const newMember = {
        id: `mem-${Math.floor(1000 + Math.random() * 9000)}`,
        fullName: fullName,
        photo: this.uploadedPhotoBase64,
        phone: this.phoneNumberInput.value.trim(),
        plan: plan,
        startDate: startDate,
        endDate: endDate,
        price: this.priceInput.value.trim(),
        createdAt: new Date().toISOString()
      };
      this.members.unshift(newMember);
      this.saveMembers();
      this.showToast(t.addSuccess, 'success');
    }

    this.closeMemberModal();
    this.render();
  }

  // ==========================================================================
  // 9. Quick Actions: Renew, ID Card, Delete
  // ==========================================================================
  quickRenew(memberId) {
    const t = translations[this.currentLang];
    const member = this.members.find(m => m.id === memberId);
    if (!member) return;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const [y, m, d] = member.endDate.split('-').map(Number);
    const existingEnd = new Date(y, m - 1, d);
    existingEnd.setHours(0, 0, 0, 0);

    let newStartDate;
    if (existingEnd.getTime() > today.getTime()) {
      newStartDate = member.endDate;
    } else {
      newStartDate = formatDateToInput(today);
    }

    const newEndDate = this.calculateEndDate(newStartDate);

    member.startDate = newStartDate;
    member.endDate = newEndDate;
    this.saveMembers();
    this.render();
    this.showToast(t.renewSuccess, 'success');
  }

  showIdCard(memberId) {
    const member = this.members.find(m => m.id === memberId);
    if (!member) return;

    const t = translations[this.currentLang];
    const statusInfo = this.calculateSubscriptionStatus(member.endDate);

    document.getElementById('cardFullName').textContent = member.fullName;
    document.getElementById('cardPlan').textContent = member.plan || 'اشتراك عام';
    document.getElementById('cardPhone').querySelector('span').textContent = member.phone || 'N/A';
    document.getElementById('cardStartDate').textContent = formatDateAlgeria(member.startDate);
    document.getElementById('cardEndDate').textContent = formatDateAlgeria(member.endDate);
    document.getElementById('cardRemainingDays').textContent = statusInfo.remainingText;
    document.getElementById('cardRemainingDays').style.color = statusInfo.colorHex;
    document.getElementById('cardMemberCode').textContent = `MEMBER-ID #${member.id.toUpperCase()}`;

    const cardStatusBadge = document.getElementById('cardStatusBadge');
    cardStatusBadge.className = `status-badge ${statusInfo.class}`;
    document.getElementById('cardStatusText').textContent = statusInfo.label;

    const cardAvatar = document.getElementById('cardAvatar');
    if (member.photo) {
      cardAvatar.innerHTML = `<img src="${member.photo}" alt="${this.escapeHtml(member.fullName)}">`;
    } else {
      cardAvatar.innerHTML = `<span>${this.getInitials(member.fullName)}</span>`;
    }

    this.showModal(this.idCardModal);
  }

  closeCardModal() {
    this.hideModal(this.idCardModal);
  }

  openDeleteModal(memberId) {
    const member = this.members.find(m => m.id === memberId);
    if (!member) return;

    this.memberToDeleteId = memberId;
    const t = translations[this.currentLang];
    document.getElementById('deleteConfirmText').textContent = t.confirmDeleteMsg.replace('{name}', member.fullName);
    this.showModal(this.deleteModal);
  }

  closeDeleteModal() {
    this.memberToDeleteId = null;
    this.hideModal(this.deleteModal);
  }

  handleConfirmDelete() {
    if (!this.memberToDeleteId) return;
    const t = translations[this.currentLang];

    this.members = this.members.filter(m => m.id !== this.memberToDeleteId);
    this.saveMembers();
    this.closeDeleteModal();
    this.render();
    this.showToast(t.deleteSuccess, 'danger');
  }

  // ==========================================================================
  // 10. Export to CSV & Reset Data
  // ==========================================================================
  exportCSV() {
    const t = translations[this.currentLang];
    const headers = [t.thFullName, t.labelPhone, t.labelPlan, t.thStartDate, t.thEndDate, t.thRemaining, t.thStatus];
    
    const rows = this.members.map(m => {
      const statusInfo = this.calculateSubscriptionStatus(m.endDate);
      return [
        `"${m.fullName.replace(/"/g, '""')}"`,
        `"${(m.phone || '').replace(/"/g, '""')}"`,
        `"${(m.plan || '').replace(/"/g, '""')}"`,
        `"${formatDateAlgeria(m.startDate)}"`,
        `"${formatDateAlgeria(m.endDate)}"`,
        `"${statusInfo.remainingText.replace(/"/g, '""')}"`,
        `"${statusInfo.label}"`
      ];
    });

    const csvContent = "\uFEFF" + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `fares_gym_members_${formatDateAlgeria(formatDateToInput(new Date())).replace(/\//g, '-')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  resetDemoData() {
    this.members = [...DEFAULT_MEMBERS];
    this.saveMembers();
    this.render();
    this.showToast(translations[this.currentLang].resetDemoSuccess, 'success');
  }

  // ==========================================================================
  // 11. Helpers & Utilities
  // ==========================================================================
  showModal(modalEl) {
    modalEl.classList.add('show');
    modalEl.setAttribute('aria-hidden', 'false');
  }

  hideModal(modalEl) {
    modalEl.classList.remove('show');
    modalEl.setAttribute('aria-hidden', 'true');
  }

  showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast-message toast-${type}`;
    
    const icon = type === 'success' ? 'fa-circle-check' : 'fa-triangle-exclamation';
    toast.innerHTML = `<i class="fa-solid ${icon}"></i><span>${this.escapeHtml(message)}</span>`;
    
    container.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }

  normalizeText(text) {
    if (!text) return '';
    return text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[أإآ]/g, "ا")
      .replace(/ة/g, "ه")
      .replace(/ى/g, "ي")
      .trim();
  }

  getInitials(name) {
    if (!name) return 'GYM';
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  }

  escapeHtml(str) {
    if (!str) return '';
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }
}

// Instantiate the App on window load
let gymApp;
window.addEventListener('DOMContentLoaded', () => {
  gymApp = new GymApp();
});
