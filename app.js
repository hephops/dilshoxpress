const loginScreen = document.getElementById('loginScreen');
const app = document.getElementById('app');
const pageTitle = document.getElementById('pageTitle');
const activityLog = document.getElementById('activityLog');
const activityUserFilter = document.getElementById('activityUserFilter');
const activityActionFilter = document.getElementById('activityActionFilter');
const activityObjectFilter = document.getElementById('activityObjectFilter');
const activitySearchInput = document.getElementById('activitySearch');
const activityFromInput = document.getElementById('activityFrom');
const activityToInput = document.getElementById('activityTo');
const activityPageSizeSelect = document.getElementById('activityPageSize');
const activityResetFiltersBtn = document.getElementById('activityResetFilters');
const activityPrevPageBtn = document.getElementById('activityPrevPage');
const activityNextPageBtn = document.getElementById('activityNextPage');
const activityPageInfo = document.getElementById('activityPageInfo');
const atxotBody = document.getElementById('atxotBody');
const mijozTableBody = document.getElementById('mijozTableBody');
const profileName = document.getElementById('profileName');
const clockTime = document.getElementById('clockTime');
const clockDate = document.getElementById('clockDate');
const weatherTemp = document.getElementById('weatherTemp');
const weatherIconUse = document.getElementById('weatherIconUse');
const themeToggle = document.getElementById('themeToggle');
const themeToggleIcon = document.getElementById('themeToggleIcon');
const themeToggleLabel = document.getElementById('themeToggleLabel');
const loginPassword = document.getElementById('loginPassword');
const toggleLoginPassword = document.getElementById('toggleLoginPassword');
const sidebarToggle = document.getElementById('sidebarToggle');
const miniTabs = [...document.querySelectorAll('.dashboard-mini-tabs .mini-tab')];
const mijozModal = document.getElementById('mijozModal');
const openAddMijozModalBtn = document.getElementById('openAddMijozModal');
const closeAddMijozModalBtn = document.getElementById('closeAddMijozModal');
const mijozModalBackdrop = document.getElementById('mijozModalBackdrop');
const mijozForm = document.getElementById('mijozForm');
const mijozTgPhone = document.getElementById('mijozTgPhone');
const mijozAloqaPhone = document.getElementById('mijozAloqaPhone');
const mijozViloyatSelect = document.getElementById('mijozViloyat');
const mijozHududSelect = document.getElementById('mijozHudud');
const mijozDetailsModal = document.getElementById('mijozDetailsModal');
const mijozDetailsBackdrop = document.getElementById('mijozDetailsBackdrop');
const closeMijozDetailsModalBtn = document.getElementById('closeMijozDetailsModal');
const mijozDetailsTabs = [...document.querySelectorAll('#mijozDetailsTabs .mijoz-tab-btn')];
const mijozDetailsPanes = [...document.querySelectorAll('.mijoz-tab-pane')];
const mijozDetailsFio = document.getElementById('mijozDetailsFio');
const mijozDetailsPhone = document.getElementById('mijozDetailsPhone');
const mijozDetailsAddress = document.getElementById('mijozDetailsAddress');
const mijozDetailsTelegram = document.getElementById('mijozDetailsTelegram');
const mijozDetailsContact = document.getElementById('mijozDetailsContact');
const mijozDetailsViloyat = document.getElementById('mijozDetailsViloyat');
const mijozDetailsHudud = document.getElementById('mijozDetailsHudud');
const mijozDetailsDate = document.getElementById('mijozDetailsDate');
const mijozBalanceWrap = document.getElementById('mijozBalanceWrap');
const mijozBalanceBody = document.getElementById('mijozBalanceBody');
const mijozBalanceEmpty = document.getElementById('mijozBalanceEmpty');
const mijozOrdersWrap = document.getElementById('mijozOrdersWrap');
const mijozOrdersBody = document.getElementById('mijozOrdersBody');
const mijozOrdersEmpty = document.getElementById('mijozOrdersEmpty');
const mijozSearchInput = document.getElementById('mijozSearch');
const mijozRegionFilter = document.getElementById('mijozRegionFilter');
const mijozDateFilter = document.getElementById('mijozDateFilter');
const mijozResetFiltersBtn = document.getElementById('mijozResetFilters');
const toggleMijozArchiveBtn = document.getElementById('toggleMijozArchive');
const mijozListLabel = document.getElementById('mijozListLabel');
const mijozSortButtons = [...document.querySelectorAll('.mijoz-sort')];
const balansForm = document.getElementById('balansForm');
const balansClientSelect = document.getElementById('balansClientSelect');
const openBalansNewPaymentBtn = document.getElementById('openBalansNewPayment');
const cancelBalansNewPaymentBtn = document.getElementById('cancelBalansNewPayment');
const balansModal = document.getElementById('balansModal');
const balansModalBackdrop = document.getElementById('balansModalBackdrop');
const closeBalansNewPaymentBtn = document.getElementById('closeBalansNewPayment');
const balansModalTitle = document.getElementById('balansModalTitle');
const balansDetailsModal = document.getElementById('balansDetailsModal');
const balansDetailsBackdrop = document.getElementById('balansDetailsBackdrop');
const closeBalansDetailsModalBtn = document.getElementById('closeBalansDetailsModal');
const balansDetailsDate = document.getElementById('balansDetailsDate');
const balansDetailsType = document.getElementById('balansDetailsType');
const balansDetailsClient = document.getElementById('balansDetailsClient');
const balansDetailsAmount = document.getElementById('balansDetailsAmount');
const balansDetailsMethod = document.getElementById('balansDetailsMethod');
const balansDetailsPayer = document.getElementById('balansDetailsPayer');
const balansDetailsNote = document.getElementById('balansDetailsNote');
const balansTableBody = document.getElementById('balansTableBody');
const balansKirimTotal = document.getElementById('balansKirimTotal');
const balansChiqimTotal = document.getElementById('balansChiqimTotal');
const balansQoldiqTotal = document.getElementById('balansQoldiqTotal');
const balansTransactionsTotal = document.getElementById('balansTransactionsTotal');
const balansTypeFilter = document.getElementById('balansTypeFilter');
const balansClientFilter = document.getElementById('balansClientFilter');
const balansFromFilter = document.getElementById('balansFromFilter');
const balansToFilter = document.getElementById('balansToFilter');
const balansSearchFilter = document.getElementById('balansSearchFilter');
const balansResetFiltersBtn = document.getElementById('balansResetFilters');
const balansTabButtons = [...document.querySelectorAll('.balans-mini-tabs .balans-tab-btn')];
const ordersForm = document.getElementById('ordersForm');
const ordersClientSelect = document.getElementById('ordersClientSelect');
const openOrdersNewModalBtn = document.getElementById('openOrdersNewModal');
const cancelOrdersNewModalBtn = document.getElementById('cancelOrdersNewModal');
const ordersModal = document.getElementById('ordersModal');
const ordersModalBackdrop = document.getElementById('ordersModalBackdrop');
const closeOrdersNewModalBtn = document.getElementById('closeOrdersNewModal');
const ordersTableBody = document.getElementById('ordersTableBody');
const ordersTabButtons = [...document.querySelectorAll('.orders-mini-tabs .orders-tab-btn')];
const kirimForm = document.getElementById('kirimForm');
const kirimRasmInput = document.getElementById('kirimRasmInput');
const kirimRasmName = document.getElementById('kirimRasmName');
const kirimModalTitle = document.getElementById('kirimModalTitle');
const kirimSubmitBtn = document.getElementById('kirimSubmitBtn');
const kirimDetailsModal = document.getElementById('kirimDetailsModal');
const kirimDetailsBackdrop = document.getElementById('kirimDetailsBackdrop');
const closeKirimDetailsModalBtn = document.getElementById('closeKirimDetailsModal');
const kirimDetailsDate = document.getElementById('kirimDetailsDate');
const kirimDetailsSize = document.getElementById('kirimDetailsSize');
const kirimDetailsTonna = document.getElementById('kirimDetailsTonna');
const kirimDetailsPrice = document.getElementById('kirimDetailsPrice');
const kirimDetailsLogistics = document.getElementById('kirimDetailsLogistics');
const kirimDetailsTotal = document.getElementById('kirimDetailsTotal');
const kirimDetailsFrom = document.getElementById('kirimDetailsFrom');
const kirimDetailsImage = document.getElementById('kirimDetailsImage');
const kirimDetailsImageEmpty = document.getElementById('kirimDetailsImageEmpty');
const kirimDetailsNumber = document.getElementById('kirimDetailsNumber');
const kirimDetailsUsed = document.getElementById('kirimDetailsUsed');
const kirimDetailsRemain = document.getElementById('kirimDetailsRemain');
const yarimDetailsModal = document.getElementById('yarimDetailsModal');
const yarimDetailsBackdrop = document.getElementById('yarimDetailsBackdrop');
const closeYarimDetailsModalBtn = document.getElementById('closeYarimDetailsModal');
const yarimDetailsNumber = document.getElementById('yarimDetailsNumber');
const yarimDetailsProduct = document.getElementById('yarimDetailsProduct');
const yarimDetailsSize = document.getElementById('yarimDetailsSize');
const yarimDetailsCount = document.getElementById('yarimDetailsCount');
const yarimDetailsUsed = document.getElementById('yarimDetailsUsed');
const yarimDetailsAtxot = document.getElementById('yarimDetailsAtxot');
const yarimDetailsDate = document.getElementById('yarimDetailsDate');
const yarimTovarSelect = document.getElementById('yarimTovarSelect');
const yarimModalTovarSelect = document.getElementById('yarimModalTovarSelect');
const confirmModal = document.getElementById('confirmModal');
const confirmBackdrop = document.getElementById('confirmBackdrop');
const confirmTitle = document.getElementById('confirmTitle');
const confirmMessage = document.getElementById('confirmMessage');
const confirmOkBtn = document.getElementById('confirmOk');
const confirmCancelBtn = document.getElementById('confirmCancel');
const accessTabButtons = [...document.querySelectorAll('.access-tab-btn')];
const accessUsersPane = document.getElementById('accessUsersPane');
const accessRolesPane = document.getElementById('accessRolesPane');
const accessUsersSearch = document.getElementById('accessUsersSearch');
const accessUsersRoleFilter = document.getElementById('accessUsersRoleFilter');
const accessUsersReset = document.getElementById('accessUsersReset');
const accessOpenCreateUser = document.getElementById('accessOpenCreateUser');
const accessCreateUserWrap = document.getElementById('accessCreateUserWrap');
const accessCreateUserBackdrop = document.getElementById('accessCreateUserBackdrop');
const accessCreateUserForm = document.getElementById('accessCreateUserForm');
const accessCreateUserRoleSelect = document.getElementById('accessCreateUserRoleSelect');
const accessCreateUserPassword = document.getElementById('accessCreateUserPassword');
const accessCreateUserPasswordLabel = document.getElementById('accessCreateUserPasswordLabel');
const accessCancelCreateUser = document.getElementById('accessCancelCreateUser');
const closeAccessCreateUser = document.getElementById('closeAccessCreateUser');
const accessUserDetailsModal = document.getElementById('accessUserDetailsModal');
const accessUserDetailsBackdrop = document.getElementById('accessUserDetailsBackdrop');
const closeAccessUserDetails = document.getElementById('closeAccessUserDetails');
const accessUserDetailsId = document.getElementById('accessUserDetailsId');
const accessUserDetailsRole = document.getElementById('accessUserDetailsRole');
const accessUserDetailsFirstName = document.getElementById('accessUserDetailsFirstName');
const accessUserDetailsLastName = document.getElementById('accessUserDetailsLastName');
const accessUserDetailsPhone = document.getElementById('accessUserDetailsPhone');
const accessUserDetailsCreatedAt = document.getElementById('accessUserDetailsCreatedAt');
const accessUsersTableBody = document.getElementById('accessUsersTableBody');
const accessRoleList = document.getElementById('accessRoleList');
const accessNewRoleInput = document.getElementById('accessNewRoleInput');
const accessAddRoleBtn = document.getElementById('accessAddRoleBtn');
const accessRoleTitle = document.getElementById('accessRoleTitle');
const accessRoleUsersCount = document.getElementById('accessRoleUsersCount');
const accessPermissionsMatrix = document.getElementById('accessPermissionsMatrix');
const accessPermissionsEmpty = document.getElementById('accessPermissionsEmpty');
const accessSaveRolePerms = document.getElementById('accessSaveRolePerms');

const ACCESS_PERMISSION_GROUPS = [
  {
    key: 'dashboard',
    title: 'Dashboard',
    items: [
      { key: 'dashboard.view', label: 'Ko\'rish' },
    ],
  },
  {
    key: 'balans',
    title: 'Balans',
    items: [
      { key: 'balans.view', label: 'Ko\'rish' },
      { key: 'balans.create', label: 'Yangi qo\'shish' },
      { key: 'balans.edit', label: 'Izminit' },
      { key: 'balans.delete', label: 'Udalit' },
      { key: 'balans.archive', label: 'Arxivga yuborish' },
      { key: 'balans.restore', label: 'Arxivdan qaytarish' },
      { key: 'balans.delete_permanent', label: 'Butunlay o\'chirish' },
    ],
  },
  {
    key: 'mijoz',
    title: 'Mijoz',
    items: [
      { key: 'mijoz.view', label: 'Prasmotri' },
      { key: 'mijoz.create', label: 'Yangi qo\'shish' },
      { key: 'mijoz.edit', label: 'Izminit' },
      { key: 'mijoz.delete', label: 'Udalit' },
      { key: 'mijoz.archive', label: 'Arxivga yuborish' },
      { key: 'mijoz.restore', label: 'Arxivdan qaytarish' },
      { key: 'mijoz.delete_permanent', label: 'Butunlay o\'chirish' },
    ],
  },
  {
    key: 'buyurtmalar',
    title: 'Buyurtmalar',
    items: [
      { key: 'buyurtmalar.view', label: 'Prasmotri' },
      { key: 'buyurtmalar.create', label: 'Yangi qo\'shish' },
      { key: 'buyurtmalar.edit', label: 'Izminit' },
      { key: 'buyurtmalar.delete', label: 'Udalit' },
      { key: 'buyurtmalar.archive', label: 'Arxivga yuborish' },
      { key: 'buyurtmalar.restore', label: 'Arxivdan qaytarish' },
      { key: 'buyurtmalar.delete_permanent', label: 'Butunlay o\'chirish' },
    ],
  },
  {
    key: 'sklad-kirim',
    title: 'Sklad — Kirgan tovar',
    items: [
      { key: 'sklad.kirim.view', label: 'Ko\'rish' },
      { key: 'sklad.kirim.create', label: 'Yangi qo\'shish' },
      { key: 'sklad.kirim.edit', label: 'Izminit' },
      { key: 'sklad.kirim.delete', label: 'Udalit' },
      { key: 'sklad.kirim.archive', label: 'Arxivga yuborish' },
      { key: 'sklad.kirim.restore', label: 'Arxivdan qaytarish' },
      { key: 'sklad.kirim.delete_permanent', label: 'Butunlay o\'chirish' },
    ],
  },
  {
    key: 'sklad-yarim',
    title: 'Sklad — Yarim tayyor',
    items: [
      { key: 'sklad.yarim.view', label: 'Prasmotri' },
      { key: 'sklad.yarim.create', label: 'Yangi qo\'shish' },
      { key: 'sklad.yarim.edit', label: 'Izminit' },
      { key: 'sklad.yarim.delete', label: 'Udalit' },
      { key: 'sklad.yarim.archive', label: 'Arxivga yuborish' },
      { key: 'sklad.yarim.restore', label: 'Arxivdan qaytarish' },
      { key: 'sklad.yarim.delete_permanent', label: 'Butunlay o\'chirish' },
    ],
  },
  {
    key: 'sklad-tayyor',
    title: 'Sklad — Tayyor mahsulot',
    items: [
      { key: 'sklad.tayyor.view', label: 'Ko\'rish' },
      { key: 'sklad.tayyor.create', label: 'Yangi qo\'shish' },
      { key: 'sklad.tayyor.edit', label: 'Izminit' },
      { key: 'sklad.tayyor.delete', label: 'Udalit' },
    ],
  },
  {
    key: 'faollik',
    title: 'Faollik jurnali',
    items: [
      { key: 'faollik.view', label: 'Ko\'rish' },
    ],
  },
  {
    key: 'access-users',
    title: 'Foydalanuvchilar — Users',
    items: [
      { key: 'foydalanuvchilar.users.view', label: 'Ko\'rish' },
      { key: 'foydalanuvchilar.users.create', label: 'Yangi qo\'shish' },
    ],
  },
  {
    key: 'access-roles',
    title: 'Foydalanuvchilar — Role ruxsatlari',
    items: [
      { key: 'foydalanuvchilar.roles.view', label: 'Ko\'rish' },
      { key: 'foydalanuvchilar.roles.create', label: 'Yangi role qo\'shish' },
      { key: 'foydalanuvchilar.roles.edit', label: 'Ruxsatlarni tahrirlash' },
    ],
  },
];

const menuButtons = [...document.querySelectorAll('.menu-btn[data-section]')];
const sections = [...document.querySelectorAll('.panel')];
const SIDEBAR_COLLAPSED_STORAGE_KEY = 'dilshoxpress_sidebar_collapsed';
const THEME_STORAGE_KEY = 'dilshoxpress_theme';
const ACTIVE_SECTION_STORAGE_KEY = 'dilshoxpress_active_section';

menuButtons.forEach((button) => {
  const label = button.querySelector('span')?.textContent?.trim();
  if (label) {
    button.dataset.tooltip = label;
  }
});

const logoutBtnTooltip = document.getElementById('logoutBtn');
if (logoutBtnTooltip) {
  const label = logoutBtnTooltip.querySelector('span')?.textContent?.trim() || 'Chiqish';
  logoutBtnTooltip.dataset.tooltip = label;
}

let currentUser = null;
let currentUserRole = '';
let currentUserPermissions = {};
const AUTH_STORAGE_KEY = 'dilshoxpress_current_user';
let activityRows = [];
let loginRows = [];
let accessUsersRows = [];
let accessRolesRows = [];
let accessPermissionCatalog = [];
let editingAccessUserId = null;

// Cookie helpers (fallback if local/sessionStorage unavailable)
function setAuthCookie(value) {
  try {
    const maxAge = 7 * 24 * 60 * 60; // 7 days
    document.cookie = `${AUTH_STORAGE_KEY}=${encodeURIComponent(value)}; path=/; max-age=${maxAge}`;
  } catch (e) { /* ignore */ }
}
function getAuthCookie() {
  try {
    const match = document.cookie.match(new RegExp('(?:^|; )' + AUTH_STORAGE_KEY + '=([^;]*)'));
    return match ? decodeURIComponent(match[1]) : null;
  } catch (e) { return null; }
}
function deleteAuthCookie() {
  try { document.cookie = `${AUTH_STORAGE_KEY}=; path=/; max-age=0`; } catch (e) { /* ignore */ }
}
let balansRows = [];
let ordersRows = [];
let editingBalansId = null;
let editingOrdersId = null;
let mijozRows = [];
let editingMijozId = null;
let editingKirimId = null;
let editingYarimId = null;
let balansViewState = {
  type: 'all',
  client: '',
  from: '',
  to: '',
  search: '',
  showArchive: false,
};
let mijozViewState = {
  search: '',
  region: 'all',
  dateRange: 'all',
  sortBy: 'id',
  sortDir: 'desc',
  showArchive: false,
};
let ordersViewState = {
  showArchive: false,
};
let activityViewState = {
  user: 'all',
  action: 'all',
  object: 'all',
  search: '',
  from: '',
  to: '',
  page: 1,
  pageSize: 20,
};
let accessViewState = {
  view: 'users',
  search: '',
  role: 'all',
  selectedRole: '',
};

const UZ_REGION_DISTRICTS = {
  'Qoraqalpog‘iston Respublikasi': ['Nukus shahri', 'Amudaryo', 'Beruniy', 'Chimboy', 'Ellikqal’a', 'Kegeyli', 'Qo‘ng‘irot', 'Mo‘ynoq', 'Taxiatosh', 'To‘rtko‘l'],
  Andijon: ['Andijon shahri', 'Asaka', 'Baliqchi', 'Bo‘z', 'Izboskan', 'Jalaquduq', 'Marhamat', 'Shahrixon', 'Xo‘jaobod', 'Xonobod shahri'],
  Buxoro: ['Buxoro shahri', 'G‘ijduvon', 'Jondor', 'Kogon shahri', 'Olot', 'Peshku', 'Qorako‘l', 'Romitan', 'Shofirkon', 'Vobkent'],
  'Farg‘ona': ['Farg‘ona shahri', 'Qo‘qon shahri', 'Marg‘ilon shahri', 'Beshariq', 'Dang‘ara', 'Oltiariq', 'Quva', 'Rishton', 'Toshloq', 'Yozyovon'],
  Jizzax: ['Jizzax shahri', 'Arnasoy', 'Baxmal', 'Do‘stlik', 'Forish', 'G‘allaorol', 'Mirzacho‘l', 'Paxtakor', 'Yangiobod', 'Zomin'],
  Xorazm: ['Urganch shahri', 'Xiva shahri', 'Bog‘ot', 'Gurlan', 'Hazorasp', 'Xonqa', 'Qo‘shko‘pir', 'Shovot', 'Yangiariq', 'Yangibozor'],
  Namangan: ['Namangan shahri', 'Chortoq', 'Chust', 'Kosonsoy', 'Mingbuloq', 'Norin', 'Pop', 'To‘raqo‘rg‘on', 'Uychi', 'Yangiqo‘rg‘on'],
  Navoiy: ['Navoiy shahri', 'Zarafshon shahri', 'Karmana', 'Konimex', 'Navbahor', 'Nurota', 'Qiziltepa', 'Tomdi', 'Uchquduq', 'Xatirchi'],
  Qashqadaryo: ['Qarshi shahri', 'Shahrisabz shahri', 'Chiroqchi', 'Dehqonobod', 'G‘uzor', 'Kasbi', 'Kitob', 'Koson', 'Muborak', 'Yakkabog‘'],
  Samarqand: ['Samarqand shahri', 'Kattaqo‘rg‘on shahri', 'Bulung‘ur', 'Ishtixon', 'Jomboy', 'Narpay', 'Nurobod', 'Payariq', 'Pastdarg‘om', 'Urgut'],
  Sirdaryo: ['Guliston shahri', 'Shirin shahri', 'Yangiyer shahri', 'Boyovut', 'Mirzaobod', 'Oqoltin', 'Sayxunobod', 'Sardoba', 'Sirdaryo', 'Xovos'],
  Surxondaryo: ['Termiz shahri', 'Angor', 'Bandixon', 'Boysun', 'Denov', 'Jarqo‘rg‘on', 'Muzrabot', 'Qiziriq', 'Sherobod', 'Sariosiyo'],
  'Toshkent viloyati': ['Nurafshon shahri', 'Bekobod shahri', 'Angren shahri', 'Olmaliq shahri', 'Chirchiq shahri', 'Bo‘ka', 'Parkent', 'Piskent', 'Qibray', 'Zangiota'],
  'Toshkent shahri': ['Bektemir', 'Chilonzor', 'Mirobod', 'Mirzo Ulug‘bek', 'Olmazor', 'Sergeli', 'Shayxontohur', 'Uchtepa', 'Yakkasaroy', 'Yunusobod'],
};

async function api(path, options = {}) {
  const response = await fetch(path, options);
  const contentType = response.headers.get('content-type') || '';
  let data;

  if (contentType.includes('application/json')) {
    data = await response.json();
  } else {
    const text = await response.text();
    const looksLikeHtml = text.trimStart().startsWith('<');
    if (looksLikeHtml) {
      throw new Error('Server JSON o‘rniga HTML qaytardi. Serverni qayta ishga tushiring (npm start).');
    }
    throw new Error('Server noto‘g‘ri formatda javob qaytardi.');
  }

  if (!response.ok || !data.ok) {
    throw new Error(data.error || 'Server xatoligi');
  }
  return data;
}

function getDefaultPermissions() {
  const permissions = {};
  ACCESS_PERMISSION_GROUPS.forEach((group) => {
    group.items.forEach((item) => {
      permissions[item.key] = false;
    });
  });
  return permissions;
}

function setCurrentUserAccess(role, permissions) {
  currentUserRole = String(role || '').trim();
  const merged = { ...getDefaultPermissions() };
  if (permissions && typeof permissions === 'object') {
    Object.keys(permissions).forEach((key) => {
      merged[key] = Boolean(permissions[key]);
    });
  }
  currentUserPermissions = merged;
}

function hasPermission(key) {
  if (!key) return true;
  if (currentUserRole === 'admin') return true;
  return Boolean(currentUserPermissions[key]);
}

function toPermissionKey(moduleKey, action) {
  const normalizedAction = String(action || '').trim();
  const actionMap = {
    'view': 'view',
    'create': 'create',
    'edit': 'edit',
    'delete': 'delete',
    'archive': 'archive',
    'restore': 'restore',
    'delete-permanent': 'delete_permanent',
  };

  if (moduleKey === 'foydalanuvchilar.users') {
    if (normalizedAction === 'view') return 'foydalanuvchilar.users.view';
    return 'foydalanuvchilar.users.create';
  }

  const suffix = actionMap[normalizedAction];
  return suffix ? `${moduleKey}.${suffix}` : '';
}

function hasModulePermission(moduleKey, action) {
  return hasPermission(toPermissionKey(moduleKey, action));
}

function canUseArchiveView(moduleKey) {
  return hasModulePermission(moduleKey, 'archive')
    || hasModulePermission(moduleKey, 'restore')
    || hasModulePermission(moduleKey, 'delete-permanent');
}

function canUseAction(moduleKey, action, isArchiveView = false) {
  const normalizedAction = String(action || '').trim();
  if (normalizedAction === 'view') {
    return hasModulePermission(moduleKey, 'view');
  }
  if (normalizedAction === 'edit') {
    return hasModulePermission(moduleKey, 'edit');
  }
  if (normalizedAction === 'create') {
    return hasModulePermission(moduleKey, 'create');
  }
  if (normalizedAction === 'delete') {
    return isArchiveView
      ? hasModulePermission(moduleKey, 'delete-permanent')
      : (hasModulePermission(moduleKey, 'archive') || hasModulePermission(moduleKey, 'delete'));
  }
  if (normalizedAction === 'restore') {
    return hasModulePermission(moduleKey, 'restore');
  }
  if (normalizedAction === 'delete-permanent') {
    return hasModulePermission(moduleKey, 'delete-permanent');
  }
  return false;
}

function enforceTableActionPermissions(container, moduleKey, isArchiveView) {
  if (!container) return;
  container.querySelectorAll('button[data-action]').forEach((button) => {
    const action = String(button.dataset.action || '').trim();
    const allowed = canUseAction(moduleKey, action, isArchiveView);
    button.classList.toggle('hidden', !allowed);
    button.disabled = !allowed;
  });
}

function canOpenSection(sectionId) {
  switch (sectionId) {
    case 'dashboard':
      return true;
    case 'balans':
      return hasPermission('balans.view');
    case 'mijoz':
      return hasPermission('mijoz.view');
    case 'buyurtmalar':
      return hasPermission('buyurtmalar.view');
    case 'sklad':
      return hasPermission('sklad.kirim.view') || hasPermission('sklad.yarim.view') || hasPermission('sklad.tayyor.view');
    case 'sklad-kirim':
      return hasPermission('sklad.kirim.view');
    case 'sklad-yarim':
      return hasPermission('sklad.yarim.view');
    case 'sklad-atxot':
      return hasPermission('sklad.yarim.view') || hasPermission('sklad.kirim.view');
    case 'sklad-tayyor':
      return hasPermission('sklad.tayyor.view');
    case 'faollik':
      return hasPermission('faollik.view');
    case 'foydalanuvchilar':
      return hasPermission('foydalanuvchilar.users.view') || hasPermission('foydalanuvchilar.roles.view');
    case 'foydalanuvchilar-users':
      return hasPermission('foydalanuvchilar.users.view');
    case 'foydalanuvchilar-roles':
      return hasPermission('foydalanuvchilar.roles.view');
    default:
      return true;
  }
}

function getFirstAllowedSection() {
  const preferred = ['dashboard', 'balans', 'mijoz', 'buyurtmalar', 'sklad', 'faollik', 'foydalanuvchilar'];
  return preferred.find((id) => canOpenSection(id)) || 'dashboard';
}

function applyAccessControlUI() {
  menuButtons.forEach((button) => {
    const sectionId = String(button.dataset.section || '').trim();
    const allowed = canOpenSection(sectionId);
    button.classList.toggle('hidden', !allowed);
  });

  const mijozArchiveToggle = document.getElementById('toggleMijozArchive');
  if (mijozArchiveToggle) {
    mijozArchiveToggle.classList.toggle('hidden', !canUseArchiveView('mijoz'));
  }

  const balansArchiveTab = document.querySelector('#balans .balans-tab-btn[data-view="archive"]');
  if (balansArchiveTab) {
    balansArchiveTab.classList.toggle('hidden', !canUseArchiveView('balans'));
  }

  const ordersArchiveTab = document.querySelector('#buyurtmalar .orders-tab-btn[data-view="archive"]');
  if (ordersArchiveTab) {
    ordersArchiveTab.classList.toggle('hidden', !canUseArchiveView('buyurtmalar'));
  }

  const kirimArchiveTab = document.querySelector('#sklad-kirim .orders-tab-btn[data-view="archive"]');
  if (kirimArchiveTab) {
    kirimArchiveTab.classList.toggle('hidden', !canUseArchiveView('sklad.kirim'));
  }

  const yarimArchiveTab = document.querySelector('#sklad-yarim .orders-tab-btn[data-view="archive"]');
  if (yarimArchiveTab) {
    yarimArchiveTab.classList.toggle('hidden', !canUseArchiveView('sklad.yarim'));
  }

  if (accessOpenCreateUser) {
    accessOpenCreateUser.classList.toggle('hidden', !hasModulePermission('foydalanuvchilar.users', 'create'));
  }
  if (accessSaveRolePerms) {
    accessSaveRolePerms.classList.toggle('hidden', !hasModulePermission('foydalanuvchilar.roles', 'edit'));
  }
  if (accessAddRoleBtn) {
    accessAddRoleBtn.classList.toggle('hidden', !hasModulePermission('foydalanuvchilar.roles', 'create'));
  }

  syncMijozArchiveUI();
  syncBalansArchiveUI();
  syncOrdersArchiveUI();
  updateSkladKirimAddButton();
  updateYarimAddButton();

  const tayyorAddBtn = document.getElementById('openTayyorFormBtn');
  if (tayyorAddBtn) {
    tayyorAddBtn.classList.toggle('hidden', !hasModulePermission('sklad.tayyor', 'create'));
  }

  renderMijozTable();
  renderBalansTable();
  renderOrdersTable();
  renderSkladKirimTable();
  if (typeof loadYarimRows === 'function') {
    loadYarimRows().catch((error) => console.error(error));
  }
  renderAccessUsersTable();
}

function showToast(message, tone = 'error') {
  const oldToasts = document.querySelectorAll('.toast');
  oldToasts.forEach((toast) => toast.remove());

  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container';
    document.body.append(container);
  }

  const toast = document.createElement('div');
  const safeTone = tone === 'success' ? 'success' : 'error';
  toast.className = `toast toast-${safeTone}`;
  toast.innerHTML = `
    <div class="toast-icon">${safeTone === 'success' ? '✓' : '!'}</div>
    <div class="toast-content">
      <strong>${safeTone === 'success' ? 'Muvaffaqiyat' : 'Xatolik'}</strong>
      <span>${message}</span>
    </div>
    <button class="toast-close" type="button" aria-label="Yopish">×</button>
  `;

  const closeToast = () => {
    toast.classList.add('hide');
    setTimeout(() => toast.remove(), 220);
  };

  const closeBtn = toast.querySelector('.toast-close');
  if (closeBtn) closeBtn.addEventListener('click', closeToast);
  container.append(toast);

  setTimeout(closeToast, 3200);
}

// Global error handlers: keep UI responsive on unexpected errors and show a toast instead of stopping script
window.addEventListener('error', (ev) => {
  try {
    console.error('Uncaught error:', ev.error || ev.message);
    showToast('Xatolik yuz berdi — iltimos konsolni tekshiring');
  } catch (e) {
    /* ignore */
  }
});

window.addEventListener('unhandledrejection', (ev) => {
  try {
    console.error('Unhandled promise rejection:', ev.reason);
    showToast('Vazifa bajarishda xatolik yuz berdi');
  } catch (e) {
    /* ignore */
  }
});
function openConfirmModal(title, message) {
  if (!confirmModal) {
    return Promise.resolve(window.confirm(message));
  }

  if (confirmTitle) confirmTitle.textContent = title || 'Tasdiqlang';
  if (confirmMessage) confirmMessage.textContent = message || 'Davom etilsinmi?';

  confirmModal.classList.remove('hidden');
  confirmModal.setAttribute('aria-hidden', 'false');

  return new Promise((resolve) => {
    const cleanup = () => {
      confirmModal.classList.add('hidden');
      confirmModal.setAttribute('aria-hidden', 'true');
      if (confirmOkBtn) confirmOkBtn.removeEventListener('click', onConfirm);
      if (confirmCancelBtn) confirmCancelBtn.removeEventListener('click', onCancel);
      if (confirmBackdrop) confirmBackdrop.removeEventListener('click', onCancel);
      document.removeEventListener('keydown', onKeydown);
    };

    const onConfirm = () => {
      cleanup();
      resolve(true);
    };

    const onCancel = () => {
      cleanup();
      resolve(false);
    };

    const onKeydown = (event) => {
      if (event.key === 'Escape') {
        onCancel();
      }
    };

    if (confirmOkBtn) confirmOkBtn.addEventListener('click', onConfirm, { once: true });
    if (confirmCancelBtn) confirmCancelBtn.addEventListener('click', onCancel, { once: true });
    if (confirmBackdrop) confirmBackdrop.addEventListener('click', onCancel, { once: true });
    document.addEventListener('keydown', onKeydown);
  });
}

function formatDate(dateText) {
  const date = new Date(dateText);
  if (Number.isNaN(date.getTime())) return dateText;
  return date.toLocaleString('uz-UZ');
}

function formatDisplayName(username) {
  if (!username) return 'Foydalanuvchi';
  return String(username)
    .replace(/[._-]+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function updateProfileName() {
  if (!profileName) return;
  profileName.textContent = formatDisplayName(currentUser);
}

function updateClock() {
  const now = new Date();
  if (clockTime) {
    clockTime.textContent = now.toLocaleTimeString('uz-UZ', {
      hour: '2-digit',
      minute: '2-digit',
    });
  }
  if (clockDate) {
    const weekdayNames = ['Yakshanba', 'Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba'];
    const monthNames = ['yan', 'fev', 'mar', 'apr', 'may', 'iyn', 'iyl', 'avg', 'sen', 'okt', 'noy', 'dek'];
    const weekday = weekdayNames[now.getDay()];
    const day = String(now.getDate()).padStart(2, '0');
    const month = monthNames[now.getMonth()];
    const year = now.getFullYear();
    clockDate.textContent = `${weekday}, ${day}-${month}-${year}`;
  }
}

function getWeatherIconId(weatherCode, isDay) {
  if (weatherCode === 0) {
    return isDay ? '#i-sun' : '#i-moon';
  }

  if ([1, 2, 3, 45, 48].includes(weatherCode)) {
    return '#i-cloud';
  }

  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99].includes(weatherCode)) {
    return '#i-rain';
  }

  return '#i-cloud';
}

async function updateWeather() {
  if (!weatherTemp) return;

  try {
    const tashkentLat = 41.3111;
    const tashkentLon = 69.2797;
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${tashkentLat}&longitude=${tashkentLon}&current=temperature_2m,weather_code,is_day&timezone=auto`;
    const response = await fetch(url, { cache: 'no-store' });
    if (!response.ok) {
      throw new Error('Ob-havo servisi javob bermadi');
    }

    const data = await response.json();
    const temperature = data?.current?.temperature_2m;
    const weatherCode = Number(data?.current?.weather_code);
    const isDay = Number(data?.current?.is_day) === 1;
    if (typeof temperature !== 'number') {
      throw new Error('Harorat maʼlumoti topilmadi');
    }

    weatherTemp.textContent = `${Math.round(temperature)}°`;
    if (weatherIconUse) {
      weatherIconUse.setAttribute('href', getWeatherIconId(weatherCode, isDay));
    }
  } catch (error) {
    console.error(error);
    weatherTemp.textContent = '--°';
    if (weatherIconUse) {
      weatherIconUse.setAttribute('href', '#i-cloud');
    }
  }
}

async function loadLoginLogs() {
  const data = await api('/api/login-logs');
  loginRows = Array.isArray(data.rows) ? data.rows : [];
  renderActivityLog();
}

async function loadActivityLogs() {
  const data = await api('/api/activity-logs');
  activityRows = Array.isArray(data.rows) ? data.rows : [];
  renderActivityLog();
}

function normalizeText(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/[ʻʼ‘’`´]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function toActivityClass(value) {
  return normalizeText(value)
    .replace(/'/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function detectAction(message, loginStatus = '') {
  const text = normalizeText(message);
  const status = normalizeText(loginStatus);

  if (status.includes('muvaffaqiyat')) return 'Kirish';
  if (status.includes('xato')) return 'Xato';

  if (text.includes('kirdi') || text.includes('kirish')) return 'Kirish';
  if (text.includes('chiqdi') || text.includes('chiqish')) return 'Chiqish';
  if (text.includes('qoshildi') || text.includes("qo'shildi") || text.includes('saqlandi') || text.includes('yaratildi')) return 'Yaratish';
  if (text.includes('yangilandi') || text.includes("o'zgart") || text.includes('ozgart')) return "O'zgartirish";
  if (text.includes("o'chir") || text.includes('ochir') || text.includes('arxiv')) return "O'chirish";
  if (text.includes("bo'limiga o'tildi") || text.includes('bolimiga otildi')) return "Ko'rish";

  return 'Boshqa';
}

function detectObject(message, isLogin = false) {
  if (isLogin) return 'Tizim';
  const text = normalizeText(message);

  if (text.includes('balans')) return 'Balans';
  if (text.includes('mijoz')) return 'Mijoz';
  if (text.includes('buyurtma')) return 'Buyurtma';
  if (text.includes('sklad')) return 'Sklad';
  if (text.includes('tizim') || text.includes('login')) return 'Tizim';

  return 'Boshqa';
}

function extractAdminFromMessage(message) {
  const text = String(message || '').trim();
  const quoted = normalizeText(text).match(/^"([^"]+)"\s+bo'limiga o'tildi/i);
  if (quoted) {
    return currentUser || '-';
  }
  const first = text.split(/\s+/)[0] || '';
  if (!first || first.startsWith('"')) return '-';
  return first;
}

function getUnifiedActivityRows() {
  const fromActivity = activityRows.map((row) => {
    const message = row.message || '';
    return {
      created_at: row.created_at,
      admin: extractAdminFromMessage(message),
      action: detectAction(message),
      object: detectObject(message, false),
      description: message,
      ip: row.ip || '-',
    };
  });

  const fromLogin = loginRows.map((row) => ({
    created_at: row.created_at,
    admin: row.username || '-',
    action: detectAction('', row.status || ''),
    object: detectObject('', true),
    description: row.status === 'Muvaffaqiyatli' ? 'Tizimga kirdi' : 'Login urinish xato',
    ip: row.ip || '-',
  }));

  return [...fromActivity, ...fromLogin].sort((a, b) => {
    const ta = new Date(a.created_at).getTime() || 0;
    const tb = new Date(b.created_at).getTime() || 0;
    return tb - ta;
  });
}

function hydrateActivityUserFilter(rows) {
  if (!activityUserFilter) return;
  const selected = activityViewState.user || 'all';
  const values = [...new Set(rows.map((row) => String(row.admin || '').trim()).filter((name) => name && name !== '-'))];

  activityUserFilter.innerHTML = '<option value="all">Hammasi</option>';
  values.forEach((name) => {
    const option = document.createElement('option');
    option.value = name;
    option.textContent = name;
    activityUserFilter.append(option);
  });

  const hasSelected = values.includes(selected);
  activityUserFilter.value = hasSelected ? selected : 'all';
  activityViewState.user = activityUserFilter.value;
}

function getFilteredActivityRows() {
  const unifiedRows = getUnifiedActivityRows();
  hydrateActivityUserFilter(unifiedRows);

  const selectedUser = normalizeText(activityViewState.user || 'all');
  const selectedAction = normalizeText(activityViewState.action || 'all');
  const selectedObject = normalizeText(activityViewState.object || 'all');
  const search = activityViewState.search.trim().toLowerCase();
  const from = activityViewState.from;
  const to = activityViewState.to;

  return unifiedRows.filter((row) => {
    const admin = String(row.admin || '');
    const action = String(row.action || '');
    const object = String(row.object || '');
    const description = String(row.description || '');

    if (selectedUser !== 'all' && normalizeText(admin) !== selectedUser) {
      return false;
    }

    if (selectedAction !== 'all' && normalizeText(action) !== selectedAction) {
      return false;
    }

    if (selectedObject !== 'all' && normalizeText(object) !== selectedObject) {
      return false;
    }

    const haystack = `${admin} ${action} ${object} ${description}`.toLowerCase();
    if (search && !haystack.includes(search)) {
      return false;
    }

    if (!from && !to) {
      return true;
    }

    const date = new Date(row.created_at);
    if (Number.isNaN(date.getTime())) {
      return false;
    }

    if (from) {
      const fromDate = new Date(`${from}T00:00:00`);
      if (date < fromDate) {
        return false;
      }
    }

    if (to) {
      const toDate = new Date(`${to}T23:59:59`);
      if (date > toDate) {
        return false;
      }
    }

    return true;
  });
}

function renderActivityLog() {
  if (!activityLog) return;

  const filtered = getFilteredActivityRows();
  const pageSize = Math.max(1, Number(activityViewState.pageSize) || 20);
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(Math.max(1, activityViewState.page), totalPages);
  const start = (currentPage - 1) * pageSize;
  const pageRows = filtered.slice(start, start + pageSize);

  activityViewState.page = currentPage;
  activityViewState.pageSize = pageSize;

  activityLog.innerHTML = '';

  if (!pageRows.length) {
    const emptyRow = document.createElement('tr');
    emptyRow.innerHTML = '<td class="activity-empty" colspan="7">Mos yozuv topilmadi</td>';
    activityLog.append(emptyRow);
  }

  pageRows.forEach((row, index) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${start + index + 1}</td>
      <td>${formatDate(row.created_at)}</td>
      <td>${escapeHtml(row.admin || '-')}</td>
      <td><span class="activity-badge activity-${toActivityClass(row.action)}">${escapeHtml(row.action || 'Boshqa')}</span></td>
      <td>${escapeHtml(row.object || 'Boshqa')}</td>
      <td>${escapeHtml(row.description || '-')}</td>
      <td>${escapeHtml(row.ip || '-')}</td>
    `;
    activityLog.append(tr);
  });

  if (activityPageInfo) {
    activityPageInfo.textContent = `${currentPage} / ${totalPages}`;
  }
  if (activityPrevPageBtn) {
    activityPrevPageBtn.disabled = currentPage <= 1;
  }
  if (activityNextPageBtn) {
    activityNextPageBtn.disabled = currentPage >= totalPages;
  }
}

function setAccessView(view) {
  const safeView = view === 'roles' ? 'roles' : 'users';
  accessViewState.view = safeView;
  accessTabButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.view === safeView);
  });
  if (accessUsersPane && accessUsersPane.classList.contains('access-pane')) {
    accessUsersPane.classList.toggle('active', safeView === 'users');
  }
  if (accessRolesPane && accessRolesPane.classList.contains('access-pane')) {
    accessRolesPane.classList.toggle('active', safeView === 'roles');
  }
  if (safeView !== 'users') setAccessCreateUserVisible(false);
}

function setAccessCreateUserVisible(visible) {
  if (!accessCreateUserWrap) return;
  accessCreateUserWrap.classList.toggle('hidden', !visible);
  accessCreateUserWrap.setAttribute('aria-hidden', visible ? 'false' : 'true');
}

function setAccessUserDetailsVisible(visible) {
  if (!accessUserDetailsModal) return;
  accessUserDetailsModal.classList.toggle('hidden', !visible);
  accessUserDetailsModal.setAttribute('aria-hidden', visible ? 'false' : 'true');
}

function fillAccessUserDetails(userRow) {
  if (!userRow) return;
  if (accessUserDetailsId) accessUserDetailsId.textContent = String(userRow.id || '-');
  if (accessUserDetailsRole) accessUserDetailsRole.textContent = String(userRow.role || '-');
  if (accessUserDetailsFirstName) accessUserDetailsFirstName.textContent = String(userRow.first_name || '-');
  if (accessUserDetailsLastName) accessUserDetailsLastName.textContent = String(userRow.last_name || '-');
  if (accessUserDetailsPhone) accessUserDetailsPhone.textContent = String(userRow.phone || '-');
  if (accessUserDetailsCreatedAt) accessUserDetailsCreatedAt.textContent = formatDate(userRow.created_at || '');
}

function setAccessCreateUserMode(isEdit) {
  const title = document.getElementById('accessCreateUserTitle');
  const submitBtn = accessCreateUserForm?.querySelector('button[type="submit"]');
  if (title) title.textContent = isEdit ? 'Foydalanuvchini tahrirlash' : 'Yangi foydalanuvchi';
  if (submitBtn) submitBtn.textContent = isEdit ? 'Yangilash' : 'Saqlash';
  if (accessCreateUserPasswordLabel) {
    accessCreateUserPasswordLabel.classList.toggle('hidden', isEdit);
  }
  if (accessCreateUserPassword) {
    accessCreateUserPassword.required = !isEdit;
    if (isEdit) accessCreateUserPassword.value = '';
  }
}

async function loadAccessUsers() {
  const data = await api('/api/users');
  accessUsersRows = Array.isArray(data.rows) ? data.rows : [];
  hydrateAccessRoleFilter();
  renderAccessUsersTable();
}

async function loadAccessRoles() {
  const data = await api('/api/users/roles');
  accessRolesRows = Array.isArray(data.rows) ? data.rows : [];
  accessPermissionCatalog = Array.isArray(data.catalog) ? data.catalog : [];
  hydrateAccessRoleOptions();
  renderAccessRoleList();
}

function hydrateAccessRoleOptions() {
  const roles = accessRolesRows.map((row) => String(row.role || '').trim()).filter(Boolean);

  if (accessUsersRoleFilter) {
    const selected = accessViewState.role || 'all';
    accessUsersRoleFilter.innerHTML = '<option value="all">Barcha rollar</option>';
    roles.forEach((role) => {
      const option = document.createElement('option');
      option.value = role;
      option.textContent = role;
      accessUsersRoleFilter.append(option);
    });
    accessUsersRoleFilter.value = roles.includes(selected) ? selected : 'all';
    accessViewState.role = accessUsersRoleFilter.value;
  }

  if (accessCreateUserRoleSelect) {
    const selected = accessCreateUserRoleSelect.value;
    accessCreateUserRoleSelect.innerHTML = '<option value="">Tanlang</option>';
    roles.forEach((role) => {
      const option = document.createElement('option');
      option.value = role;
      option.textContent = role;
      accessCreateUserRoleSelect.append(option);
    });
    if (selected && roles.includes(selected)) {
      accessCreateUserRoleSelect.value = selected;
    }
  }
}

function hydrateAccessRoleFilter() {
  if (!accessUsersRoleFilter) return;
  const selected = accessViewState.role || 'all';
  const rolesFromUsers = [...new Set(accessUsersRows.map((row) => String(row.role || '').trim()).filter(Boolean))];
  const rolesFromDefinitions = accessRolesRows.map((row) => String(row.role || '').trim()).filter(Boolean);
  const roles = [...new Set([...rolesFromDefinitions, ...rolesFromUsers])];
  accessUsersRoleFilter.innerHTML = '<option value="all">Barcha rollar</option>';
  roles.forEach((role) => {
    const option = document.createElement('option');
    option.value = role;
    option.textContent = role;
    accessUsersRoleFilter.append(option);
  });
  accessUsersRoleFilter.value = roles.includes(selected) ? selected : 'all';
  accessViewState.role = accessUsersRoleFilter.value;
}

function getFilteredAccessUsers() {
  const search = normalizeText(accessViewState.search);
  const role = normalizeText(accessViewState.role);

  return accessUsersRows.filter((row) => {
    if (role !== 'all' && normalizeText(row.role) !== role) return false;
    if (!search) return true;
    const haystack = normalizeText(`${row.first_name} ${row.last_name} ${row.phone} ${row.username} ${row.role}`);
    return haystack.includes(search);
  });
}

function renderAccessUsersTable() {
  if (!accessUsersTableBody) return;
  const rows = getFilteredAccessUsers();
  accessUsersTableBody.innerHTML = '';

  if (!rows.length) {
    const tr = document.createElement('tr');
    tr.innerHTML = '<td class="activity-empty" colspan="8">Foydalanuvchi topilmadi</td>';
    accessUsersTableBody.append(tr);
    return;
  }

  rows.forEach((row) => {
    const firstName = String(row.first_name || '').trim() || '-';
    const lastName = String(row.last_name || '').trim() || '-';
    const phone = String(row.phone || '').trim() || '-';
    const username = String(row.username || '').trim() || '-';

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${row.id}</td>
      <td>${escapeHtml(firstName)}</td>
      <td>${escapeHtml(lastName)}</td>
      <td>${escapeHtml(phone)}</td>
      <td>${escapeHtml(row.role || '-')}</td>
      <td>${escapeHtml(username)}</td>
      <td>${formatDate(row.created_at)}</td>
      <td>
        <div class="mijoz-actions">
          <button type="button" class="mijoz-action-btn view" data-action="view" data-id="${row.id}" aria-label="Prasmotri" title="Prasmotri">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6Z"></path>
              <circle cx="12" cy="12" r="2.7"></circle>
            </svg>
          </button>
          <button type="button" class="mijoz-action-btn edit" data-action="edit" data-id="${row.id}" aria-label="Izminiti" title="Izminiti">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M3 21h4.1l11-11a1.9 1.9 0 0 0 0-2.7l-1.4-1.4a1.9 1.9 0 0 0-2.7 0L3 16.9V21Z"></path>
              <path d="m12.7 7.3 4 4"></path>
            </svg>
          </button>
          <button type="button" class="mijoz-action-btn delete" data-action="delete" data-id="${row.id}" aria-label="Udaliti" title="Udaliti">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M4.5 7h15"></path>
              <path d="M9 7V5.7A1.7 1.7 0 0 1 10.7 4h2.6A1.7 1.7 0 0 1 15 5.7V7"></path>
              <path d="M7.3 7l.9 12a1.8 1.8 0 0 0 1.8 1.6h4a1.8 1.8 0 0 0 1.8-1.6l.9-12"></path>
              <path d="M10.2 10.4v6"></path>
              <path d="M13.8 10.4v6"></path>
            </svg>
          </button>
        </div>
      </td>
    `;
    accessUsersTableBody.append(tr);
  });

  enforceTableActionPermissions(accessUsersTableBody, 'foydalanuvchilar.users', false);
}

function renderAccessRoleList() {
  if (!accessRoleList) return;
  accessRoleList.innerHTML = '';

  if (!accessRolesRows.length) {
    accessRoleList.innerHTML = '<p class="activity-empty">Role topilmadi</p>';
    applyAccessRoleDetails(null);
    return;
  }

  if (!accessViewState.selectedRole || !accessRolesRows.some((row) => row.role === accessViewState.selectedRole)) {
    accessViewState.selectedRole = accessRolesRows[0].role;
  }

  accessRolesRows.forEach((row) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'access-role-item';
    if (row.role === accessViewState.selectedRole) {
      button.classList.add('active');
    }
    button.dataset.role = row.role;
    button.innerHTML = `
      <strong>${escapeHtml(row.role)}</strong>
      <small>${Number(row.users_count || 0)} users</small>
    `;
    accessRoleList.append(button);
  });

  const active = accessRolesRows.find((row) => row.role === accessViewState.selectedRole) || null;
  applyAccessRoleDetails(active);
}

function normalizeAccessPermissions(permissions = {}) {
  const safe = {};
  const knownKeys = accessPermissionCatalog.length
    ? accessPermissionCatalog
    : ACCESS_PERMISSION_GROUPS.flatMap((group) => group.items.map((item) => item.key));

  knownKeys.forEach((key) => {
    safe[key] = Boolean(permissions[key]);
  });
  return safe;
}

function renderAccessPermissionsMatrix(permissions = {}, enabled = false) {
  if (!accessPermissionsMatrix) return;
  accessPermissionsMatrix.innerHTML = '';

  ACCESS_PERMISSION_GROUPS.forEach((group) => {
    const block = document.createElement('section');
    block.className = 'access-perm-group';

    const title = document.createElement('h4');
    title.textContent = group.title;
    block.append(title);

    const grid = document.createElement('div');
    grid.className = 'access-perm-items';

    group.items.forEach((item) => {
      if (accessPermissionCatalog.length && !accessPermissionCatalog.includes(item.key)) {
        return;
      }
      const label = document.createElement('label');
      label.className = 'access-perm-item';
      label.innerHTML = `
        <input type="checkbox" data-permission-key="${item.key}" ${permissions[item.key] ? 'checked' : ''} ${enabled ? '' : 'disabled'} />
        <span>${escapeHtml(item.label)}</span>
      `;
      grid.append(label);
    });

    block.append(grid);
    accessPermissionsMatrix.append(block);
  });
}

function applyAccessRoleDetails(roleRow) {
  if (accessRoleTitle) accessRoleTitle.textContent = roleRow?.role || 'Role tanlang';
  if (accessRoleUsersCount) accessRoleUsersCount.textContent = `${Number(roleRow?.users_count || 0)} users`;
  const enabled = Boolean(roleRow?.role);
  if (accessPermissionsMatrix) {
    accessPermissionsMatrix.classList.toggle('disabled', !enabled);
  }
  if (accessPermissionsEmpty) {
    accessPermissionsEmpty.classList.toggle('hidden', enabled);
  }

  const normalized = normalizeAccessPermissions(roleRow?.permissions || {});
  renderAccessPermissionsMatrix(normalized, enabled);
}

async function loadAtxot() {
  const data = await api('/api/sklad/atxot');
  atxotBody.innerHTML = '';
  data.rows.forEach((row) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${row.id}</td><td>${row.product_name}</td><td>${row.size}</td><td>${row.quantity}</td><td>${row.date}</td>`;
    atxotBody.append(tr);
  });
}

function formatMoney(value) {
  const amount = Number(value || 0);
  return `${amount.toLocaleString('ru-RU')} so'm`;
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatRemainingTonna(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) {
    return { text: '-', status: 'unknown' };
  }
  if (num <= 0) {
    return { text: 'tugadi', status: 'empty' };
  }
  return { text: num, status: 'ok' };
}

// -- Sklad: Yarim / Tayyor rows
let yarimRows = [];
const yarimViewState = {
  showArchive: false,
};

function updateYarimAddButton() {
  if (!openYarimFormBtn) return;
  const canCreate = hasModulePermission('sklad.yarim', 'create');
  openYarimFormBtn.classList.toggle('hidden', yarimViewState.showArchive || !canCreate);
}

async function loadYarimRows() {
  const body = document.getElementById('yarimTableBody');
  if (!body) return;
  updateYarimAddButton();
  const archived = yarimViewState.showArchive ? '1' : '0';
  const data = await api(`/api/sklad/yarim?archived=${archived}`);
  yarimRows = Array.isArray(data.rows) ? data.rows : [];
  body.innerHTML = '';

  if (!yarimRows.length) {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td class="mijoz-empty" colspan="7">${yarimViewState.showArchive ? 'Arxivda mahsulot topilmadi' : 'Mahsulotlar topilmadi'}</td>`;
    body.append(tr);
    return;
  }

  yarimRows.forEach((row) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${row.id}</td>
      <td>${escapeHtml(row.product_name)}</td>
      <td>${escapeHtml(row.list_size)}</td>
      <td>${row.list_count}</td>
      <td>${escapeHtml(row.atxot_rulon_mt || '')}</td>
      <td>${formatDate(row.created_at)}</td>
      <td>
        <div class="mijoz-actions">
          <button type="button" class="mijoz-action-btn view" data-action="view" data-id="${row.id}" aria-label="Prasmotir" title="Prasmotir">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6Z"></path>
              <circle cx="12" cy="12" r="2.7"></circle>
            </svg>
          </button>
          ${yarimViewState.showArchive ? `
            <button type="button" class="mijoz-action-btn restore" data-action="restore" data-id="${row.id}" title="Qaytarish" aria-label="Qaytarish">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M9 8H4v5"></path>
                <path d="M4.5 12a7.5 7.5 0 1 0 2.1-5.2"></path>
              </svg>
            </button>
            <button type="button" class="mijoz-action-btn delete" data-action="delete-permanent" data-id="${row.id}" title="Udalit" aria-label="Udalit">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M4.5 7h15"></path>
                <path d="M9 7V5.7A1.7 1.7 0 0 1 10.7 4h2.6A1.7 1.7 0 0 1 15 5.7V7"></path>
                <path d="M7.3 7l.9 12a1.8 1.8 0 0 0 1.8 1.6h4a1.8 1.8 0 0 0 1.8-1.6l.9-12"></path>
                <path d="M10.2 10.4v6"></path>
                <path d="M13.8 10.4v6"></path>
              </svg>
            </button>
          ` : `
            <button type="button" class="mijoz-action-btn edit" data-action="edit" data-id="${row.id}" aria-label="Izminit" title="Izminit">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M3 21h4.1l11-11a1.9 1.9 0 0 0 0-2.7l-1.4-1.4a1.9 1.9 0 0 0-2.7 0L3 16.9V21Z"></path>
                <path d="m12.7 7.3 4 4"></path>
              </svg>
            </button>
            <button type="button" class="mijoz-action-btn delete" data-action="delete" data-id="${row.id}" aria-label="Udalit" title="Udalit">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M4.5 7h15"></path>
                <path d="M9 7V5.7A1.7 1.7 0 0 1 10.7 4h2.6A1.7 1.7 0 0 1 15 5.7V7"></path>
                <path d="M7.3 7l.9 12a1.8 1.8 0 0 0 1.8 1.6h4a1.8 1.8 0 0 0 1.8-1.6l.9-12"></path>
                <path d="M10.2 10.4v6"></path>
                <path d="M13.8 10.4v6"></path>
              </svg>
            </button>
          `}
        </div>
      </td>
    `;
    body.append(tr);
  });
}

async function loadTayyorRows() {
  const data = await api('/api/sklad/tayyor');
  const body = document.getElementById('tayyorTableBody');
  if (!body) return;
  body.innerHTML = '';
  data.rows.forEach((row) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${row.id}</td>
      <td>${escapeHtml(row.shtamp_no)}</td>
      <td>${escapeHtml(row.razmer)}</td>
      <td>${escapeHtml(row.qalinlik)}</td>
      <td>${row.dona}</td>
      <td>${Number(row.narx_usd).toFixed(2)}</td>
      <td>${Number(row.umumiy_narx_usd).toFixed(2)}</td>
      <td>${escapeHtml(row.sana)}</td>
    `;
    body.append(tr);
  });
}
function setBalansFormVisible(visible) {
  if (!balansModal) return;
  balansModal.classList.toggle('hidden', !visible);
  balansModal.setAttribute('aria-hidden', visible ? 'false' : 'true');
}

function setOrdersFormVisible(visible) {
  if (!ordersModal) return;
  ordersModal.classList.toggle('hidden', !visible);
  ordersModal.setAttribute('aria-hidden', visible ? 'false' : 'true');
}

function setOrdersFormMode(isEdit) {
  if (ordersModalTitle) {
    ordersModalTitle.textContent = isEdit ? 'Buyurtmani tahrirlash' : 'Yangi buyurtma';
  }
  if (ordersForm) {
    const submitBtn = ordersForm.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.textContent = isEdit ? 'Saqlash' : "Qo'shish";
    }
  }
}

function fillOrdersFormForEdit(row) {
  if (!ordersForm || !row) return;
  if (ordersForm.elements.clientId) ordersForm.elements.clientId.value = String(row.client_id || '');
  if (ordersForm.elements.orderDate) ordersForm.elements.orderDate.value = row.order_date || '';
  if (ordersForm.elements.nomer) ordersForm.elements.nomer.value = row.nomer || '';
  if (ordersForm.elements.razmer) ordersForm.elements.razmer.value = row.razmer || '';
  if (ordersForm.elements.qalinligi) ordersForm.elements.qalinligi.value = row.qalinligi || '';
  if (ordersForm.elements.soni) ordersForm.elements.soni.value = row.soni == null ? '' : Number(row.soni);
  if (ordersForm.elements.turi) ordersForm.elements.turi.value = row.turi || '';
}

function syncOrdersArchiveUI() {
  const isArchive = Boolean(ordersViewState.showArchive);
  const canCreate = hasModulePermission('buyurtmalar', 'create');
  if (openOrdersNewModalBtn) {
    openOrdersNewModalBtn.classList.toggle('hidden', isArchive || !canCreate);
  }
}

function syncBalansArchiveUI() {
  const isArchive = Boolean(balansViewState.showArchive);
  const canCreate = hasModulePermission('balans', 'create');
  if (openBalansNewPaymentBtn) {
    openBalansNewPaymentBtn.classList.toggle('hidden', isArchive || !canCreate);
  }

  const badge = document.getElementById('balansViewBadge');
  if (badge) {
    if (isArchive) {
      badge.textContent = 'Arxiv';
      badge.classList.remove('hidden');
      badge.style.background = '#fff7ea';
      badge.style.color = '#cc8a1f';
      badge.style.borderColor = '#ffe8c9';
    } else {
      badge.textContent = 'Faol';
      badge.classList.remove('hidden');
      badge.style.background = '#eef4ff';
      badge.style.color = '#2f57b2';
      badge.style.borderColor = '#d7e6ff';
    }
  }
}

function closeBalansDetailsModal() {
  if (!balansDetailsModal) return;
  balansDetailsModal.classList.add('hidden');
  balansDetailsModal.setAttribute('aria-hidden', 'true');
}

function setBalansFormMode(isEdit) {
  if (!balansForm) return;
  const submitBtn = balansForm.querySelector('button[type="submit"]');
  if (balansModalTitle) {
    balansModalTitle.textContent = isEdit ? "To'lovni tahrirlash" : "Yangi to'lov";
  }
  if (submitBtn) {
    submitBtn.textContent = isEdit ? "O'zgarishni saqlash" : 'Saqlash';
  }
}

function fillBalansFormForEdit(row) {
  if (!balansForm || !row) return;
  balansForm.elements.tolovTuri.value = row.payment_type || '';
  balansForm.elements.summa.value = row.amount || '';
  balansForm.elements.sana.value = row.payment_date || '';
  balansForm.elements.usul.value = row.payment_method || '';
  if (balansClientSelect) {
    const hasOption = [...balansClientSelect.options].some((opt) => opt.value === (row.client_name || ''));
    if (!hasOption && row.client_name) {
      const option = document.createElement('option');
      option.value = row.client_name;
      option.textContent = row.client_name;
      balansClientSelect.append(option);
    }
  }
  balansForm.elements.mijoz.value = row.client_name || '';
  balansForm.elements.tolovchi.value = row.payer_name || '';
  balansForm.elements.izoh.value = row.note || '';
}

function openBalansDetailsModal(row) {
  if (!balansDetailsModal || !row) return;
  if (balansDetailsDate) balansDetailsDate.textContent = row.payment_date || '-';
  if (balansDetailsType) balansDetailsType.textContent = row.payment_type || '-';
  if (balansDetailsClient) balansDetailsClient.textContent = row.client_name || '-';
  if (balansDetailsAmount) balansDetailsAmount.textContent = formatMoney(row.amount || 0);
  if (balansDetailsMethod) balansDetailsMethod.textContent = row.payment_method || '-';
  if (balansDetailsPayer) balansDetailsPayer.textContent = row.payer_name || '-';
  if (balansDetailsNote) balansDetailsNote.textContent = row.note || '-';

  balansDetailsModal.classList.remove('hidden');
  balansDetailsModal.setAttribute('aria-hidden', 'false');
}

async function loadBalansStats() {
  if (!balansKirimTotal) return;
  const archived = balansViewState.showArchive ? '1' : '0';
  const data = await api(`/api/balans/stats?archived=${archived}`);
  const kirim = Number(data.kirim || 0);
  const chiqim = Number(data.chiqim || 0);
  const qoldiq = Number(data.qoldiq || 0);
  const tranzaksiyalar = Number(data.tranzaksiyalar || 0);

  balansKirimTotal.textContent = formatMoney(kirim);
  balansChiqimTotal.textContent = formatMoney(chiqim);
  balansQoldiqTotal.textContent = formatMoney(qoldiq);
  balansTransactionsTotal.textContent = tranzaksiyalar.toLocaleString('ru-RU');
}

function renderBalansTable() {
  if (!balansTableBody) return;
  balansTableBody.innerHTML = '';
  const isArchive = Boolean(balansViewState.showArchive);

  if (!balansRows.length) {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td class="mijoz-empty" colspan="9">${isArchive ? 'Arxivda to‘lov topilmadi' : 'To‘lov yozuvlari topilmadi'}</td>`;
    balansTableBody.append(tr);
    return;
  }

  balansRows.forEach((row, index) => {
    const tr = document.createElement('tr');
    const isKirim = row.payment_type === 'Kirim';
    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${row.payment_date || '-'}</td>
      <td><span class="balans-type ${isKirim ? 'kirim' : 'chiqim'}">${row.payment_type || '-'}</span></td>
      <td>${row.client_name || '-'}</td>
      <td class="balans-amount ${isKirim ? 'kirim' : 'chiqim'}">${isKirim ? '+' : '-'}${formatMoney(row.amount)}</td>
      <td>${row.payment_method || '-'}</td>
      <td>${row.payer_name || '-'}</td>
      <td>${row.note || '-'}</td>
      <td>
        <div class="mijoz-actions">
          <button type="button" class="mijoz-action-btn view" data-action="view" data-id="${row.id}" aria-label="Prasmotir" title="Prasmotir">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6Z"></path>
              <circle cx="12" cy="12" r="2.7"></circle>
            </svg>
          </button>
          ${isArchive ? `
          <button type="button" class="mijoz-action-btn restore" data-action="restore" data-id="${row.id}" aria-label="Qaytarish" title="Qaytarish">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M9 8H4v5"></path>
              <path d="M4.5 12a7.5 7.5 0 1 0 2.1-5.2"></path>
            </svg>
          </button>
          <button type="button" class="mijoz-action-btn delete" data-action="delete-permanent" data-id="${row.id}" aria-label="Udalit" title="Udalit">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M4.5 7h15"></path>
              <path d="M9 7V5.7A1.7 1.7 0 0 1 10.7 4h2.6A1.7 1.7 0 0 1 15 5.7V7"></path>
              <path d="M7.3 7l.9 12a1.8 1.8 0 0 0 1.8 1.6h4a1.8 1.8 0 0 0 1.8-1.6l.9-12"></path>
              <path d="M10.2 10.4v6"></path>
              <path d="M13.8 10.4v6"></path>
            </svg>
          </button>
          ` : `
          <button type="button" class="mijoz-action-btn edit" data-action="edit" data-id="${row.id}" aria-label="Izminit" title="Izminit">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M3 21h4.1l11-11a1.9 1.9 0 0 0 0-2.7l-1.4-1.4a1.9 1.9 0 0 0-2.7 0L3 16.9V21Z"></path>
              <path d="m12.7 7.3 4 4"></path>
            </svg>
          </button>
          <button type="button" class="mijoz-action-btn delete" data-action="delete" data-id="${row.id}" aria-label="Udalit" title="Udalit">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M4.5 7h15"></path>
              <path d="M9 7V5.7A1.7 1.7 0 0 1 10.7 4h2.6A1.7 1.7 0 0 1 15 5.7V7"></path>
              <path d="M7.3 7l.9 12a1.8 1.8 0 0 0 1.8 1.6h4a1.8 1.8 0 0 0 1.8-1.6l.9-12"></path>
              <path d="M10.2 10.4v6"></path>
              <path d="M13.8 10.4v6"></path>
            </svg>
          </button>
          `}
        </div>
      </td>
    `;
    balansTableBody.append(tr);
  });
}

function renderOrdersTable() {
  if (!ordersTableBody) return;
  ordersTableBody.innerHTML = '';
  const isArchive = Boolean(ordersViewState.showArchive);

  if (!ordersRows.length) {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td class="mijoz-empty" colspan="9">${isArchive ? 'Arxivda buyurtma topilmadi' : 'Buyurtmalar hozircha mavjud emas'}</td>`;
    ordersTableBody.append(tr);
    return;
  }

  ordersRows.forEach((row, index) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${row.client_name || '-'}</td>
      <td>${row.order_date || '-'}</td>
      <td>${escapeHtml(row.nomer || '-')}</td>
      <td>${escapeHtml(row.razmer || '-')}</td>
      <td>${escapeHtml(row.qalinligi || '-')}</td>
      <td>${row.soni == null ? '-' : Number(row.soni)}</td>
      <td>${escapeHtml(row.turi || '-')}</td>
      <td>
        <div class="mijoz-actions">
          <button type="button" class="mijoz-action-btn view" data-action="view" data-id="${row.id}" aria-label="Prasmotir" title="Prasmotir">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6Z"></path>
              <circle cx="12" cy="12" r="2.7"></circle>
            </svg>
          </button>
          ${isArchive ? `
          <button type="button" class="mijoz-action-btn restore" data-action="restore" data-id="${row.id}" aria-label="Qaytarish" title="Qaytarish">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M9 8H4v5"></path>
              <path d="M4.5 12a7.5 7.5 0 1 0 2.1-5.2"></path>
            </svg>
          </button>
          <button type="button" class="mijoz-action-btn delete" data-action="delete-permanent" data-id="${row.id}" aria-label="Udalit" title="Udalit">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M4.5 7h15"></path>
              <path d="M9 7V5.7A1.7 1.7 0 0 1 10.7 4h2.6A1.7 1.7 0 0 1 15 5.7V7"></path>
              <path d="M7.3 7l.9 12a1.8 1.8 0 0 0 1.8 1.6h4a1.8 1.8 0 0 0 1.8-1.6l.9-12"></path>
              <path d="M10.2 10.4v6"></path>
              <path d="M13.8 10.4v6"></path>
            </svg>
          </button>
          ` : `
          <button type="button" class="mijoz-action-btn edit" data-action="edit" data-id="${row.id}" aria-label="Izminit" title="Izminit">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M3 21h4.1l11-11a1.9 1.9 0 0 0 0-2.7l-1.4-1.4a1.9 1.9 0 0 0-2.7 0L3 16.9V21Z"></path>
              <path d="m12.7 7.3 4 4"></path>
            </svg>
          </button>
          <button type="button" class="mijoz-action-btn delete" data-action="delete" data-id="${row.id}" aria-label="Udalit" title="Udalit">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M4.5 7h15"></path>
              <path d="M9 7V5.7A1.7 1.7 0 0 1 10.7 4h2.6A1.7 1.7 0 0 1 15 5.7V7"></path>
              <path d="M7.3 7l.9 12a1.8 1.8 0 0 0 1.8 1.6h4a1.8 1.8 0 0 0 1.8-1.6l.9-12"></path>
              <path d="M10.2 10.4v6"></path>
              <path d="M13.8 10.4v6"></path>
            </svg>
          </button>
          `}
        </div>
      </td>
    `;
    ordersTableBody.append(tr);
  });
}

async function loadOrdersRows() {
  if (!ordersTableBody) return;
  const archived = ordersViewState.showArchive ? '1' : '0';
  const data = await api(`/api/orders?archived=${archived}`);
  ordersRows = Array.isArray(data.rows) ? data.rows : [];
  renderOrdersTable();
}

async function loadOrdersClientOptions() {
  if (!ordersClientSelect) return;
  const data = await api('/api/mijoz?archived=0');
  const rows = Array.isArray(data.rows) ? data.rows : [];
  const currentValue = ordersClientSelect.value;

  ordersClientSelect.innerHTML = '<option value="">Mijozni tanlang</option>';
  rows
    .sort((left, right) => String(left.fio || '').localeCompare(String(right.fio || ''), 'uz'))
    .forEach((row) => {
      const option = document.createElement('option');
      option.value = String(row.id);
      option.textContent = row.fio || `Mijoz #${row.id}`;
      ordersClientSelect.append(option);
    });

  if (currentValue && [...ordersClientSelect.options].some((option) => option.value === currentValue)) {
    ordersClientSelect.value = currentValue;
  }
}

async function loadBalansRows() {
  if (!balansTableBody) return;

  const params = new URLSearchParams();
  params.set('archived', balansViewState.showArchive ? '1' : '0');
  params.set('type', balansViewState.type);
  if (balansViewState.client.trim()) params.set('client', balansViewState.client.trim());
  if (balansViewState.from) params.set('from', balansViewState.from);
  if (balansViewState.to) params.set('to', balansViewState.to);
  if (balansViewState.search.trim()) params.set('search', balansViewState.search.trim());

  const data = await api(`/api/balans?${params.toString()}`);
  balansRows = Array.isArray(data.rows) ? data.rows : [];
  renderBalansTable();
}

// ---------- Sklad / Kirgan Tovar: frontend table + modal handlers ----------
const openKirimModalBtn = document.getElementById('openKirimModal');
const kirimModal = document.getElementById('kirimModal');
const kirimModalBackdrop = document.getElementById('kirimModalBackdrop');
const closeKirimModalBtn = document.getElementById('closeKirimModal');
const cancelKirimModalBtn = document.getElementById('cancelKirimModal');
const skladKirimTableBody = document.getElementById('skladKirimTableBody');
const skladKirimSearch = document.getElementById('skladKirimSearch');
const skladKirimFromFilter = document.getElementById('skladKirimFrom');
const skladKirimToFilter = document.getElementById('skladKirimTo');
const skladKirimRemainingFilter = document.getElementById('skladKirimRemaining');
const skladKirimResetFiltersBtn = document.getElementById('skladKirimReset');
const skladKirimSortButtons = [...document.querySelectorAll('.sklad-kirim-sort')];

let skladKirimRows = [];

function setKirimModalVisible(visible) {
  if (!kirimModal) return;
  kirimModal.classList.toggle('hidden', !visible);
  kirimModal.setAttribute('aria-hidden', visible ? 'false' : 'true');
}

function setKirimDetailsVisible(visible) {
  if (!kirimDetailsModal) return;
  kirimDetailsModal.classList.toggle('hidden', !visible);
  kirimDetailsModal.setAttribute('aria-hidden', visible ? 'false' : 'true');
}

function setKirimFormMode(isEdit) {
  if (kirimModalTitle) {
    kirimModalTitle.textContent = isEdit ? "Kirimni tahrirlash" : "Yangi kirim — tovar qo'shish";
  }
  if (kirimSubmitBtn) {
    kirimSubmitBtn.textContent = isEdit ? "O'zgarishni saqlash" : 'Kirimni saqlash';
  }
}

function resetKirimRasmName() {
  if (kirimRasmName) kirimRasmName.textContent = 'Fayl tanlanmadi';
}

function setKirimRasmNameFromPath(imagePath) {
  if (!kirimRasmName) return;
  if (!imagePath) {
    kirimRasmName.textContent = 'Fayl tanlanmadi';
    return;
  }
  const cleanName = String(imagePath).split('/').pop();
  kirimRasmName.textContent = cleanName || 'Fayl tanlanmadi';
}

if (kirimRasmInput) {
  kirimRasmInput.addEventListener('change', () => {
    const file = kirimRasmInput.files && kirimRasmInput.files[0];
    if (kirimRasmName) {
      kirimRasmName.textContent = file ? file.name : 'Fayl tanlanmadi';
    }
  });
}

function normalizeImagePath(value) {
  const raw = String(value ?? '').trim();
  if (!raw || raw === 'null' || raw === 'undefined') return '';
  return raw;
}

function renderKirimImageCell(cell, imagePath) {
  if (!cell) return;
  const safePath = normalizeImagePath(imagePath);
  const placeholder = document.createElement('span');
  placeholder.className = 'kirim-image-placeholder';
  placeholder.textContent = '-';
  cell.append(placeholder);

  if (!safePath) return;

  const img = document.createElement('img');
  img.alt = 'Kirim rasmi';
  img.loading = 'lazy';
  img.style.display = 'none';
  img.addEventListener('load', () => {
    placeholder.style.display = 'none';
    img.style.display = 'block';
  });
  img.addEventListener('error', () => {
    img.remove();
    placeholder.style.display = 'inline';
  });
  img.src = safePath;
  cell.append(img);
}

function getSkladKirimDateValue(value) {
  const date = new Date(value);
  return Number.isFinite(date.getTime()) ? date.getTime() : null;
}

function applySkladKirimFilters(rows) {
  const search = skladKirimViewState.search.trim().toLowerCase();
  const fromDate = skladKirimViewState.from ? getSkladKirimDateValue(skladKirimViewState.from) : null;
  const toDate = skladKirimViewState.to ? getSkladKirimDateValue(skladKirimViewState.to) : null;
  const remainingFilter = skladKirimViewState.remaining;
  const isAtxotRulonView = skladKirimViewState.view === 'atxot-rulon';
  const isAtxotMtView = skladKirimViewState.view === 'atxot-mt';

  return rows.filter((row) => {
    if (search) {
      const haystack = [row.tovar_number, row.thickness_size, row.from_person]
        .map((item) => String(item ?? '').toLowerCase())
        .join(' ');
      if (!haystack.includes(search)) return false;
    }

    if (fromDate || toDate) {
      const rowDate = getSkladKirimDateValue(row.kirim_date);
      if (rowDate === null) return false;
      if (fromDate && rowDate < fromDate) return false;
      if (toDate && rowDate > toDate) return false;
    }

    if (remainingFilter !== 'all') {
      const remainingValue = Number(row.remaining_tonna);
      if (!Number.isFinite(remainingValue)) return false;
      if (remainingFilter === 'ok' && remainingValue <= 0) return false;
      if (remainingFilter === 'empty' && remainingValue > 0) return false;
    }

    if (isAtxotRulonView) {
      const hasAtxot = Number(row.atxot_rulon) > 0;
      if (!hasAtxot) return false;
    }

    if (isAtxotMtView) {
      const hasAtxot = Number(row.atxot_mt) > 0;
      if (!hasAtxot) return false;
    }

    return true;
  });
}

function compareSkladKirimRows(left, right) {
  const sortBy = skladKirimViewState.sortBy;
  const dir = skladKirimViewState.sortDir === 'asc' ? 1 : -1;

  const asNumber = (value) => {
    const num = Number(value);
    return Number.isFinite(num) ? num : null;
  };

  let leftValue;
  let rightValue;

  if (sortBy === 'kirim_date') {
    leftValue = getSkladKirimDateValue(left.kirim_date);
    rightValue = getSkladKirimDateValue(right.kirim_date);
  } else if (['tonna', 'remaining_tonna', 'price_usd', 'logistics_usd', 'total_usd'].includes(sortBy)) {
    leftValue = asNumber(left[sortBy]);
    rightValue = asNumber(right[sortBy]);
  } else {
    leftValue = String(left[sortBy] ?? '').toLowerCase();
    rightValue = String(right[sortBy] ?? '').toLowerCase();
  }

  if (leftValue === null && rightValue === null) return 0;
  if (leftValue === null) return 1;
  if (rightValue === null) return -1;

  if (typeof leftValue === 'number' && typeof rightValue === 'number') {
    return (leftValue - rightValue) * dir;
  }

  return leftValue.localeCompare(rightValue, 'uz') * dir;
}

function updateSkladKirimSortUI() {
  if (!skladKirimSortButtons.length) return;
  skladKirimSortButtons.forEach((button) => {
    const isActive = button.dataset.sort === skladKirimViewState.sortBy;
    button.classList.toggle('is-active', isActive);
    button.classList.toggle('is-asc', isActive && skladKirimViewState.sortDir === 'asc');
    button.classList.toggle('is-desc', isActive && skladKirimViewState.sortDir === 'desc');
  });
}

function renderSkladKirimTable() {
  if (!skladKirimTableBody) return;
  skladKirimTableBody.innerHTML = '';
  const isArchive = Boolean(skladKirimViewState?.showArchive);
  const isAtxotView = ['atxot-rulon', 'atxot-mt'].includes(skladKirimViewState?.view);
  const skladKirimTable = document.getElementById('skladKirimTable');
  if (skladKirimTable) {
    skladKirimTable.classList.toggle('is-atxot-view', isAtxotView);
  }

  if (!skladKirimRows.length) {
    const tr = document.createElement('tr');
    const emptyText = isArchive
      ? 'Arxivda kirim topilmadi'
      : (isAtxotView ? 'Atxot kirimlar topilmadi' : 'Kirim yozuvlari topilmadi');
    tr.innerHTML = `<td class="mijoz-empty" colspan="15">${emptyText}</td>`;
    skladKirimTableBody.append(tr);
    return;
  }

  const filteredRows = applySkladKirimFilters(skladKirimRows);
  const sortedRows = filteredRows.slice().sort(compareSkladKirimRows);

  if (!sortedRows.length) {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td class="mijoz-empty" colspan="15">Mos keladigan kirim topilmadi</td>`;
    skladKirimTableBody.append(tr);
    return;
  }

  updateSkladKirimSortUI();

  sortedRows.forEach((row, index) => {
    const atxotRulon = Number(row.atxot_rulon);
    const atxotMt = Number(row.atxot_mt);
    let atxotLabel = '-';
    let atxotValue = '-';
    if (Number.isFinite(atxotRulon) && atxotRulon > 0) {
      atxotLabel = 'rulon';
      atxotValue = atxotRulon;
    } else if (Number.isFinite(atxotMt) && atxotMt > 0) {
      atxotLabel = 'mt';
      atxotValue = atxotMt;
    }

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${row.kirim_date || '-'}</td>
      <td>${row.tovar_number || '-'}</td>
      <td>${row.thickness_size || '-'}</td>
      <td>${atxotLabel}</td>
      <td>${atxotValue}</td>
      <td>${row.tonna || '-'}</td>
      <td>${row.used_tonna ?? '-'}</td>
      <td>
        <span class="remaining-pill remaining-${formatRemainingTonna(row.remaining_tonna).status}">
          ${formatRemainingTonna(row.remaining_tonna).text}
        </span>
      </td>
      <td>${row.price_usd || '-'}</td>
      <td>${row.logistics_usd ?? '-'}</td>
      <td>${row.total_usd || '-'}</td>
      <td>${row.from_person || '-'}</td>
      <td class="kirim-image-cell"></td>
      <td>
        <div class="mijoz-actions sklad-kirim-actions">
          <button type="button" class="mijoz-action-btn view" data-action="view" data-id="${row.id}" aria-label="Prasmotir" title="Prasmotir">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6Z"></path>
              <circle cx="12" cy="12" r="2.7"></circle>
            </svg>
          </button>
          ${isArchive ? `
            <button type="button" class="mijoz-action-btn restore" data-action="restore" data-id="${row.id}" title="Qaytarish" aria-label="Qaytarish">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M9 8H4v5"></path>
                <path d="M4.5 12a7.5 7.5 0 1 0 2.1-5.2"></path>
              </svg>
            </button>
            <button type="button" class="mijoz-action-btn delete" data-action="delete-permanent" data-id="${row.id}" title="Udalit" aria-label="Udalit">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M4.5 7h15"></path>
                <path d="M9 7V5.7A1.7 1.7 0 0 1 10.7 4h2.6A1.7 1.7 0 0 1 15 5.7V7"></path>
                <path d="M7.3 7l.9 12a1.8 1.8 0 0 0 1.8 1.6h4a1.8 1.8 0 0 0 1.8-1.6l.9-12"></path>
                <path d="M10.2 10.4v6"></path>
                <path d="M13.8 10.4v6"></path>
              </svg>
            </button>
          ` : `
            <button type="button" class="mijoz-action-btn edit" data-action="edit" data-id="${row.id}" aria-label="Izminit" title="Izminit">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M3 21h4.1l11-11a1.9 1.9 0 0 0 0-2.7l-1.4-1.4a1.9 1.9 0 0 0-2.7 0L3 16.9V21Z"></path>
                <path d="m12.7 7.3 4 4"></path>
              </svg>
            </button>
            <button type="button" class="mijoz-action-btn delete" data-action="delete" data-id="${row.id}" title="Udalit" aria-label="Udalit">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M4.5 7h15"></path>
                <path d="M9 7V5.7A1.7 1.7 0 0 1 10.7 4h2.6A1.7 1.7 0 0 1 15 5.7V7"></path>
                <path d="M7.3 7l.9 12a1.8 1.8 0 0 0 1.8 1.6h4a1.8 1.8 0 0 0 1.8-1.6l.9-12"></path>
                <path d="M10.2 10.4v6"></path>
                <path d="M13.8 10.4v6"></path>
              </svg>
            </button>
          `}
        </div>
      </td>
    `;
    const imageCell = tr.querySelector('.kirim-image-cell');
    renderKirimImageCell(imageCell, row.image_path);
    skladKirimTableBody.append(tr);
  });
}

const skladKirimViewState = {
  view: 'list',
  showArchive: false,
  search: '',
  from: '',
  to: '',
  remaining: 'all',
  sortBy: 'kirim_date',
  sortDir: 'desc',
};

function updateSkladKirimAddButton() {
  if (!openKirimModalBtn) return;
  const isListView = skladKirimViewState.view === 'list';
  const canCreate = hasModulePermission('sklad.kirim', 'create');
  openKirimModalBtn.classList.toggle('hidden', !isListView || !canCreate);
}

async function loadSkladKirimRows() {
  if (!skladKirimTableBody) return;
  const archived = skladKirimViewState.showArchive ? '1' : '0';
  const data = await api(`/api/sklad/kirim?archived=${archived}`);
  skladKirimRows = Array.isArray(data.rows) ? data.rows : [];
  renderSkladKirimTable();
}

if (skladKirimSearch) {
  skladKirimSearch.addEventListener('input', () => {
    skladKirimViewState.search = skladKirimSearch.value;
    renderSkladKirimTable();
  });
}

if (skladKirimFromFilter) {
  skladKirimFromFilter.addEventListener('change', () => {
    skladKirimViewState.from = skladKirimFromFilter.value;
    renderSkladKirimTable();
  });
}

if (skladKirimToFilter) {
  skladKirimToFilter.addEventListener('change', () => {
    skladKirimViewState.to = skladKirimToFilter.value;
    renderSkladKirimTable();
  });
}

if (skladKirimRemainingFilter) {
  skladKirimRemainingFilter.addEventListener('change', () => {
    skladKirimViewState.remaining = skladKirimRemainingFilter.value;
    renderSkladKirimTable();
  });
}

if (skladKirimResetFiltersBtn) {
  skladKirimResetFiltersBtn.addEventListener('click', () => {
    skladKirimViewState.search = '';
    skladKirimViewState.from = '';
    skladKirimViewState.to = '';
    skladKirimViewState.remaining = 'all';
    if (skladKirimSearch) skladKirimSearch.value = '';
    if (skladKirimFromFilter) skladKirimFromFilter.value = '';
    if (skladKirimToFilter) skladKirimToFilter.value = '';
    if (skladKirimRemainingFilter) skladKirimRemainingFilter.value = 'all';
    renderSkladKirimTable();
  });
}

if (skladKirimSortButtons.length) {
  skladKirimSortButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const sortBy = button.dataset.sort;
      if (!sortBy) return;
      if (skladKirimViewState.sortBy === sortBy) {
        skladKirimViewState.sortDir = skladKirimViewState.sortDir === 'asc' ? 'desc' : 'asc';
      } else {
        skladKirimViewState.sortBy = sortBy;
        skladKirimViewState.sortDir = 'desc';
      }
      renderSkladKirimTable();
    });
  });
}

// open/close modal handlers
if (openKirimModalBtn) {
  openKirimModalBtn.addEventListener('click', () => {
    if (!hasModulePermission('sklad.kirim', 'create')) {
      showToast('Sizda yangi kirim qo‘shish ruxsati yo‘q');
      return;
    }

    if (kirimForm) kirimForm.reset();
    editingKirimId = null;
    setKirimFormMode(false);
    resetKirimRasmName();
    if (kirimForm?.elements?.kirimSana) kirimForm.elements.kirimSana.value = new Date().toISOString().slice(0, 10);
    updateKirimTotal();
    setKirimModalVisible(true);
  });
}
if (closeKirimModalBtn) closeKirimModalBtn.addEventListener('click', () => setKirimModalVisible(false));
if (cancelKirimModalBtn) cancelKirimModalBtn.addEventListener('click', () => setKirimModalVisible(false));
if (kirimModalBackdrop) kirimModalBackdrop.addEventListener('click', () => setKirimModalVisible(false));

// Sklad / Kirim mini-tabs (list / archive)
const skladKirimTabButtons = [...document.querySelectorAll('#sklad-kirim .orders-tab-btn')];
if (skladKirimTabButtons.length) {
  skladKirimTabButtons.forEach((button) => {
    button.addEventListener('click', async () => {
      if (button.dataset.view === 'archive' && !canUseArchiveView('sklad.kirim')) {
        showToast('Sizda arxivni ko‘rish ruxsati yo‘q');
        return;
      }

      skladKirimTabButtons.forEach((item) => item.classList.toggle('active', item === button));
      const view = button.dataset.view || 'list';
      const prevView = skladKirimViewState.view;
      skladKirimViewState.view = view;
      skladKirimViewState.showArchive = view === 'archive';
      const isPrevAtxot = ['atxot-rulon', 'atxot-mt'].includes(prevView);
      const isAtxot = ['atxot-rulon', 'atxot-mt'].includes(view);
      if (isAtxot || isPrevAtxot) {
        skladKirimViewState.remaining = 'all';
        if (skladKirimRemainingFilter) skladKirimRemainingFilter.value = 'all';
      }
      updateSkladKirimAddButton();
      try {
        await loadSkladKirimRows();
      } catch (err) {
        showToast(err.message);
      }
    });
  });
}

// Ensure kirimForm (modal) submits -> POST /api/sklad/kirim and refresh table
if (typeof kirimForm !== 'undefined' && kirimForm) {
  const bindKirimTotalHandlers = () => {
    if (!kirimForm.elements?.tonna || !kirimForm.elements?.narx) return;
    kirimForm.elements.tonna.addEventListener('input', updateKirimTotal);
    kirimForm.elements.narx.addEventListener('input', updateKirimTotal);
  };

  bindKirimTotalHandlers();

  kirimForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const requiredAction = editingKirimId ? 'edit' : 'create';
      if (!hasModulePermission('sklad.kirim', requiredAction)) {
        showToast('Sizda bu amal uchun ruxsat yo‘q');
        return;
      }

      const formData = new FormData(kirimForm);
      const isEdit = Boolean(editingKirimId);
      const url = isEdit ? `/api/sklad/kirim/${editingKirimId}` : '/api/sklad/kirim';
      const method = isEdit ? 'PUT' : 'POST';
      await fetch(url, { method, body: formData });
      setKirimModalVisible(false);
      if (kirimForm) kirimForm.reset();
      editingKirimId = null;
      setKirimFormMode(false);
      resetKirimRasmName();
      await loadSkladKirimRows();
      showToast(isEdit ? "Kirim yangilandi" : 'Kirim saqlandi', 'success');
    } catch (error) {
      console.error(error);
      showToast('Kirimni saqlashda xatolik');
    }
  });
}

// handle table actions (archive/restore)
if (skladKirimTableBody) {
  skladKirimTableBody.addEventListener('click', async (ev) => {
    const btn = ev.target.closest('button[data-action][data-id]');
    if (!btn) return;
    const action = btn.dataset.action;
    const id = Number(btn.dataset.id);
    if (!canUseAction('sklad.kirim', action, Boolean(skladKirimViewState.showArchive))) {
      showToast('Sizda bu amal uchun ruxsat yo‘q');
      return;
    }

    if (action === 'view') {
      const row = skladKirimRows.find((item) => Number(item.id) === id);
      if (row) {
        if (kirimDetailsDate) kirimDetailsDate.textContent = row.kirim_date || '-';
        if (kirimDetailsNumber) kirimDetailsNumber.textContent = row.tovar_number || '-';
        if (kirimDetailsSize) kirimDetailsSize.textContent = row.thickness_size || '-';
        if (kirimDetailsTonna) kirimDetailsTonna.textContent = row.tonna || '-';
        if (kirimDetailsUsed) kirimDetailsUsed.textContent = row.used_tonna ?? '-';
        if (kirimDetailsRemain) {
          const remain = formatRemainingTonna(row.remaining_tonna);
          kirimDetailsRemain.textContent = remain.text;
          kirimDetailsRemain.className = `remaining-text remaining-${remain.status}`;
        }
        if (kirimDetailsPrice) kirimDetailsPrice.textContent = row.price_usd || '-';
        if (kirimDetailsLogistics) kirimDetailsLogistics.textContent = row.logistics_usd ?? '-';
        if (kirimDetailsTotal) kirimDetailsTotal.textContent = row.total_usd || '-';
        if (kirimDetailsFrom) kirimDetailsFrom.textContent = row.from_person || '-';
        if (kirimDetailsImage && kirimDetailsImageEmpty) {
          const imagePath = normalizeImagePath(row.image_path);
          if (imagePath) {
            kirimDetailsImage.onload = () => {
              kirimDetailsImage.style.display = 'block';
              kirimDetailsImageEmpty.style.display = 'none';
            };
            kirimDetailsImage.onerror = () => {
              kirimDetailsImage.removeAttribute('src');
              kirimDetailsImage.style.display = 'none';
              kirimDetailsImageEmpty.style.display = 'block';
            };
            kirimDetailsImage.style.display = 'none';
            kirimDetailsImageEmpty.style.display = 'block';
            kirimDetailsImage.src = imagePath;
          } else {
            kirimDetailsImage.removeAttribute('src');
            kirimDetailsImage.style.display = 'none';
            kirimDetailsImageEmpty.style.display = 'block';
          }
        }
        setKirimDetailsVisible(true);
      }
      return;
    }
    if (action === 'edit') {
      const row = skladKirimRows.find((item) => Number(item.id) === id);
      if (!row || !kirimForm) return;
      editingKirimId = id;
      setKirimFormMode(true);
      kirimForm.reset();
      if (kirimForm.elements.kirimSana) kirimForm.elements.kirimSana.value = row.kirim_date || '';
      if (kirimForm.elements.tovarRaqami) kirimForm.elements.tovarRaqami.value = row.tovar_number || '';
      if (kirimForm.elements.olcham) kirimForm.elements.olcham.value = row.thickness_size || '';
      if (kirimForm.elements.tonna) kirimForm.elements.tonna.value = row.tonna || '';
      if (kirimForm.elements.narx) kirimForm.elements.narx.value = row.price_usd || '';
      if (kirimForm.elements.logistika) kirimForm.elements.logistika.value = row.logistics_usd ?? '';
      if (kirimForm.elements.jami) kirimForm.elements.jami.value = row.total_usd || '';
      if (kirimForm.elements.kimdan) kirimForm.elements.kimdan.value = row.from_person || '';
      setKirimRasmNameFromPath(row.image_path);
      updateKirimTotal();
      setKirimModalVisible(true);
      return;
    }
    if (action === 'delete') {
      await api(`/api/sklad/kirim/${id}`, { method: 'DELETE' });
      await loadSkladKirimRows();
      return;
    }
    if (action === 'restore') {
      await api(`/api/sklad/kirim/${id}/restore`, { method: 'POST' });
      await loadSkladKirimRows();
      return;
    }
    if (action === 'delete-permanent') {
      await runInBackgroundDeleteSkladKirim(id);
      await loadSkladKirimRows();
      return;
    }
  });
}

if (closeKirimDetailsModalBtn) closeKirimDetailsModalBtn.addEventListener('click', () => setKirimDetailsVisible(false));
if (kirimDetailsBackdrop) kirimDetailsBackdrop.addEventListener('click', () => setKirimDetailsVisible(false));

async function runInBackgroundDeleteSkladKirim(id) {
  // permanent delete not implemented server-side for safety; fallback to archiving
  try {
    await api(`/api/sklad/kirim/${id}`, { method: 'DELETE' });
  } catch (e) {
    console.error(e);
  }
}

function updateKirimTotal() {
  if (!kirimForm?.elements?.tonna || !kirimForm?.elements?.narx || !kirimForm?.elements?.jami) return;
  const tonna = Number(kirimForm.elements.tonna.value);
  const narx = Number(kirimForm.elements.narx.value);
  if (!Number.isFinite(tonna) || !Number.isFinite(narx)) {
    kirimForm.elements.jami.value = '';
    return;
  }
  const total = tonna * narx;
  kirimForm.elements.jami.value = Number.isFinite(total) ? total.toFixed(2) : '';
}


async function loadBalansClientOptions() {
  if (!balansClientSelect) return;
  const data = await api('/api/mijoz?archived=0');
  const rows = Array.isArray(data.rows) ? data.rows : [];
  const currentValue = balansClientSelect.value;

  const uniqueNames = [...new Set(rows.map((row) => String(row.fio || '').trim()).filter(Boolean))]
    .sort((left, right) => left.localeCompare(right, 'uz'));

  balansClientSelect.innerHTML = '<option value="">Mijozni tanlang</option>';
  uniqueNames.forEach((name) => {
    const option = document.createElement('option');
    option.value = name;
    option.textContent = name;
    balansClientSelect.append(option);
  });

  if (currentValue && uniqueNames.includes(currentValue)) {
    balansClientSelect.value = currentValue;
  }
}

async function loadMijozlar() {
  if (!mijozTableBody) return;
  const query = mijozViewState.showArchive ? '?archived=1' : '?archived=0';
  const data = await api(`/api/mijoz${query}`);
  mijozRows = (Array.isArray(data.rows) ? data.rows : []).map((row) => {
    const location = parseMijozLocation(row.region_city);
    return {
      ...row,
      viloyat: location.viloyat,
      hudud: location.hudud,
    };
  });
  hydrateMijozRegionFilter(mijozRows);
  renderMijozTable();
}

function syncMijozArchiveUI() {
  const isArchive = Boolean(mijozViewState.showArchive);
  const canCreate = hasModulePermission('mijoz', 'create');
  const canArchive = canUseArchiveView('mijoz');
  if (mijozListLabel) {
    mijozListLabel.textContent = isArchive ? 'Mijozlar arxivi' : 'Mijozlar ro‘yxati';
  }
  if (toggleMijozArchiveBtn) {
    toggleMijozArchiveBtn.textContent = isArchive ? 'Ro‘yxat' : 'Arxiv';
    toggleMijozArchiveBtn.classList.toggle('hidden', !canArchive);
  }
  if (openAddMijozModalBtn) {
    openAddMijozModalBtn.classList.toggle('hidden', isArchive || !canCreate);
  }
}

function normalizeText(value) {
  return String(value || '').toLowerCase().trim();
}

function parseDateValue(value) {
  const date = new Date(value);
  const time = date.getTime();
  return Number.isFinite(time) ? time : 0;
}

function parseMijozLocation(value) {
  const text = String(value || '');
  if (text.includes(' | ')) {
    const [viloyat, hudud] = text.split(' | ');
    return { viloyat: viloyat || '', hudud: hudud || '' };
  }
  return { viloyat: '', hudud: text };
}

function formatUzPhoneInput(value) {
  let digits = String(value || '').replace(/\D/g, '');
  if (digits.startsWith('998')) {
    digits = digits.slice(3);
  }
  digits = digits.slice(0, 9);

  const part1 = digits.slice(0, 2);
  const part2 = digits.slice(2, 5);
  const part3 = digits.slice(5, 7);
  const part4 = digits.slice(7, 9);
  const parts = [part1, part2, part3, part4].filter(Boolean);

  return `+998${parts.length ? ` ${parts.join(' ')}` : ' '}`;
}

function isUzPhoneComplete(value) {
  const digits = String(value || '').replace(/\D/g, '');
  return digits.length === 12 && digits.startsWith('998');
}

function hydrateMijozViloyatSelect() {
  if (!mijozViloyatSelect) return;
  const regions = Object.keys(UZ_REGION_DISTRICTS).sort((left, right) => left.localeCompare(right, 'uz'));
  mijozViloyatSelect.innerHTML = '<option value="">Viloyat tanlang</option>';

  regions.forEach((region) => {
    const option = document.createElement('option');
    option.value = region;
    option.textContent = region;
    mijozViloyatSelect.append(option);
  });
}

function hydrateMijozHududSelect(region, selected = '') {
  if (!mijozHududSelect) return;
  const districts = UZ_REGION_DISTRICTS[region] || [];
  mijozHududSelect.innerHTML = '';

  const placeholder = document.createElement('option');
  placeholder.value = '';
  placeholder.textContent = region ? 'Tuman/Shahar tanlang' : 'Avval viloyat tanlang';
  mijozHududSelect.append(placeholder);

  districts.forEach((district) => {
    const option = document.createElement('option');
    option.value = district;
    option.textContent = district;
    mijozHududSelect.append(option);
  });

  mijozHududSelect.disabled = !region;
  if (selected && districts.includes(selected)) {
    mijozHududSelect.value = selected;
  }
}

function applyMijozPhonePrefix() {
  if (mijozTgPhone) {
    mijozTgPhone.value = formatUzPhoneInput(mijozTgPhone.value || '');
  }
  if (mijozAloqaPhone) {
    mijozAloqaPhone.value = formatUzPhoneInput(mijozAloqaPhone.value || '');
  }
}

function hydrateMijozRegionFilter(rows) {
  if (!mijozRegionFilter) return;
  const selected = mijozViewState.region;
  const regions = [...new Set(rows.map((row) => String(row.viloyat || '').trim()).filter(Boolean))]
    .sort((left, right) => left.localeCompare(right, 'uz'));

  mijozRegionFilter.innerHTML = '<option value="all">Barcha viloyatlar</option>';
  regions.forEach((region) => {
    const option = document.createElement('option');
    option.value = region;
    option.textContent = region;
    mijozRegionFilter.append(option);
  });

  const hasSelected = selected === 'all' || regions.includes(selected);
  mijozRegionFilter.value = hasSelected ? selected : 'all';
  mijozViewState.region = mijozRegionFilter.value;
}

function updateMijozSortButtons() {
  mijozSortButtons.forEach((button) => {
    const isActive = button.dataset.sort === mijozViewState.sortBy;
    button.classList.toggle('active', isActive);
    button.classList.toggle('asc', isActive && mijozViewState.sortDir === 'asc');
    button.classList.toggle('desc', isActive && mijozViewState.sortDir === 'desc');
  });
}

function getFilteredMijozRows() {
  const query = normalizeText(mijozViewState.search);
  const now = Date.now();
  const rangeDays = Number(mijozViewState.dateRange);

  return mijozRows
    .filter((row) => {
      if (mijozViewState.region !== 'all' && String(row.viloyat || '') !== mijozViewState.region) {
        return false;
      }

      if (Number.isFinite(rangeDays) && rangeDays > 0) {
        const registeredAt = parseDateValue(row.registered_date);
        if (!registeredAt) return false;
        const maxAge = rangeDays * 24 * 60 * 60 * 1000;
        if (now - registeredAt > maxAge) return false;
      }

      if (!query) return true;
      const haystack = [
        row.fio,
        row.telegram_phone,
        row.contact_phone,
        row.viloyat,
        row.hudud,
        row.address,
        row.registered_date,
      ]
        .map((item) => normalizeText(item))
        .join(' ');

      return haystack.includes(query);
    })
    .sort((left, right) => {
      const key = mijozViewState.sortBy;
      const dir = mijozViewState.sortDir === 'asc' ? 1 : -1;

      if (key === 'id') {
        return ((Number(left.id) || 0) - (Number(right.id) || 0)) * dir;
      }

      if (key === 'registered_date') {
        return (parseDateValue(left.registered_date) - parseDateValue(right.registered_date)) * dir;
      }

      const leftValue = String(left[key] || '').toLowerCase();
      const rightValue = String(right[key] || '').toLowerCase();
      return leftValue.localeCompare(rightValue, 'uz') * dir;
    });
}

function renderMijozTable() {
  mijozTableBody.innerHTML = '';
  const rows = getFilteredMijozRows();
  const isArchive = Boolean(mijozViewState.showArchive);

  if (!rows.length) {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td class="mijoz-empty" colspan="9">${isArchive ? 'Arxivda mijoz topilmadi' : 'Mijoz topilmadi'}</td>`;
    mijozTableBody.append(tr);
    updateMijozSortButtons();
    return;
  }

  rows.forEach((row, index) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${row.fio || ''}</td>
      <td>${row.telegram_phone || ''}</td>
      <td>${row.contact_phone || ''}</td>
      <td>${row.viloyat || ''}</td>
      <td>${row.hudud || ''}</td>
      <td>${row.address || ''}</td>
      <td>${row.registered_date || ''}</td>
      <td>
        <div class="mijoz-actions">
          ${isArchive ? `
          <button type="button" class="mijoz-action-btn restore" data-action="restore" data-id="${row.id}" aria-label="Qaytarish" title="Qaytarish">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M9 8H4v5"></path>
              <path d="M4.5 12a7.5 7.5 0 1 0 2.1-5.2"></path>
            </svg>
          </button>
          <button type="button" class="mijoz-action-btn delete" data-action="delete-permanent" data-id="${row.id}" aria-label="Udalit" title="Udalit">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M4.5 7h15"></path>
              <path d="M9 7V5.7A1.7 1.7 0 0 1 10.7 4h2.6A1.7 1.7 0 0 1 15 5.7V7"></path>
              <path d="M7.3 7l.9 12a1.8 1.8 0 0 0 1.8 1.6h4a1.8 1.8 0 0 0 1.8-1.6l.9-12"></path>
              <path d="M10.2 10.4v6"></path>
              <path d="M13.8 10.4v6"></path>
            </svg>
          </button>
          ` : `
          <button type="button" class="mijoz-action-btn view" data-action="view" data-id="${row.id}" aria-label="Prasmotir" title="Prasmotir">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6Z"></path>
              <circle cx="12" cy="12" r="2.7"></circle>
            </svg>
          </button>
          <button type="button" class="mijoz-action-btn edit" data-action="edit" data-id="${row.id}" aria-label="Izmenit" title="Izmenit">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M3 21h4.1l11-11a1.9 1.9 0 0 0 0-2.7l-1.4-1.4a1.9 1.9 0 0 0-2.7 0L3 16.9V21Z"></path>
              <path d="m12.7 7.3 4 4"></path>
            </svg>
          </button>
          <button type="button" class="mijoz-action-btn delete" data-action="delete" data-id="${row.id}" aria-label="Udalit" title="Udalit">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M4.5 7h15"></path>
              <path d="M9 7V5.7A1.7 1.7 0 0 1 10.7 4h2.6A1.7 1.7 0 0 1 15 5.7V7"></path>
              <path d="M7.3 7l.9 12a1.8 1.8 0 0 0 1.8 1.6h4a1.8 1.8 0 0 0 1.8-1.6l.9-12"></path>
              <path d="M10.2 10.4v6"></path>
              <path d="M13.8 10.4v6"></path>
            </svg>
          </button>
          `}
        </div>
      </td>
    `;
    mijozTableBody.append(tr);
  });

  updateMijozSortButtons();
}

async function refreshAll() {
  const results = await Promise.allSettled([
    loadLoginLogs(),
    loadActivityLogs(),
    loadAtxot(),
    loadMijozlar(),
    loadBalansRows(),
    loadBalansStats(),
    loadBalansClientOptions(),
    loadOrdersRows(),
    loadOrdersClientOptions(),
    loadSkladKirimRows(),
    loadYarimRows(),
    loadTayyorRows(),
    loadAccessUsers(),
    loadAccessRoles(),
  ]);
  results.forEach((result) => {
    if (result.status === 'rejected') {
      console.error(result.reason);
    }
  });
}

function openMijozModal() {
  if (!mijozModal) return;
  applyMijozPhonePrefix();
  mijozModal.classList.remove('hidden');
  mijozModal.setAttribute('aria-hidden', 'false');
}

function closeMijozModal() {
  if (!mijozModal) return;
  mijozModal.classList.add('hidden');
  mijozModal.setAttribute('aria-hidden', 'true');
  editingMijozId = null;
  setMijozFormMode(false);
}

function setMijozFormMode(isEdit) {
  if (!mijozForm) return;
  const title = document.getElementById('mijozModalTitle');
  const submitButton = mijozForm.querySelector('button[type="submit"]');
  if (title) {
    title.textContent = isEdit ? 'Mijozni tahrirlash' : 'Yangi mijoz qo‘shish';
  }
  if (submitButton) {
    submitButton.textContent = isEdit ? 'O‘zgarishni saqlash' : 'Mijoz qo‘shish';
  }
}

function setMijozDetailsTab(tabName = 'info') {
  if (!mijozDetailsTabs.length || !mijozDetailsPanes.length) return;
  mijozDetailsTabs.forEach((tab) => {
    const isActive = tab.dataset.tab === tabName;
    tab.classList.toggle('active', isActive);
  });
  mijozDetailsPanes.forEach((pane) => {
    const isActive = pane.dataset.pane === tabName;
    pane.classList.toggle('active', isActive);
  });
}

function renderMijozBalanceHistory(rows) {
  if (!mijozBalanceBody || !mijozBalanceEmpty || !mijozBalanceWrap) return;

  mijozBalanceBody.innerHTML = '';
  if (!rows.length) {
    mijozBalanceWrap.classList.add('hidden');
    mijozBalanceEmpty.classList.remove('hidden');
    return;
  }

  rows.forEach((row) => {
    const tr = document.createElement('tr');
    const isKirim = row.payment_type === 'Kirim';
    tr.innerHTML = `
      <td>${row.payment_date || '-'}</td>
      <td><span class="balans-type ${isKirim ? 'kirim' : 'chiqim'}">${row.payment_type || '-'}</span></td>
      <td class="balans-amount ${isKirim ? 'kirim' : 'chiqim'}">${isKirim ? '+' : '-'}${formatMoney(row.amount)}</td>
      <td>${row.payment_method || '-'}</td>
    `;
    mijozBalanceBody.append(tr);
  });

  mijozBalanceEmpty.classList.add('hidden');
  mijozBalanceWrap.classList.remove('hidden');
}

function renderMijozOrdersHistory(rows) {
  if (!mijozOrdersBody || !mijozOrdersEmpty || !mijozOrdersWrap) return;

  mijozOrdersBody.innerHTML = '';
  if (!rows.length) {
    mijozOrdersWrap.classList.add('hidden');
    mijozOrdersEmpty.classList.remove('hidden');
    return;
  }

  rows.forEach((row, index) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${row.order_date || '-'}</td>
    `;
    mijozOrdersBody.append(tr);
  });

  mijozOrdersEmpty.classList.add('hidden');
  mijozOrdersWrap.classList.remove('hidden');
}

async function loadMijozBalanceHistory(fio) {
  if (!mijozBalanceBody || !mijozBalanceEmpty || !mijozBalanceWrap) return;

  mijozBalanceWrap.classList.add('hidden');
  mijozBalanceEmpty.classList.remove('hidden');
  mijozBalanceEmpty.textContent = 'Yuklanmoqda...';

  try {
    const params = new URLSearchParams();
    params.set('archived', '0');
    params.set('type', 'all');
    params.set('client', String(fio || '').trim());

    const data = await api(`/api/balans?${params.toString()}`);
    const list = Array.isArray(data.rows) ? data.rows : [];
    const normalizedFio = normalizeText(fio);
    const exactRows = list.filter((row) => normalizeText(row.client_name) === normalizedFio);

    renderMijozBalanceHistory(exactRows);
    if (!exactRows.length) {
      mijozBalanceEmpty.textContent = 'Balans tarixi hozircha mavjud emas.';
    }
  } catch (error) {
    mijozBalanceWrap.classList.add('hidden');
    mijozBalanceEmpty.classList.remove('hidden');
    mijozBalanceEmpty.textContent = 'Balans tarixini yuklashda xatolik.';
    console.error(error);
  }
}

async function loadMijozOrdersHistory(clientId) {
  if (!mijozOrdersBody || !mijozOrdersEmpty || !mijozOrdersWrap) return;

  mijozOrdersWrap.classList.add('hidden');
  mijozOrdersEmpty.classList.remove('hidden');
  mijozOrdersEmpty.textContent = 'Yuklanmoqda...';

  try {
    const params = new URLSearchParams();
    params.set('archived', '0');
    params.set('clientId', String(clientId || ''));
    const data = await api(`/api/orders?${params.toString()}`);
    const list = Array.isArray(data.rows) ? data.rows : [];

    renderMijozOrdersHistory(list);
    if (!list.length) {
      mijozOrdersEmpty.textContent = 'Buyurtmalar hozircha mavjud emas.';
    }
  } catch (error) {
    mijozOrdersWrap.classList.add('hidden');
    mijozOrdersEmpty.classList.remove('hidden');
    mijozOrdersEmpty.textContent = 'Buyurtmalarni yuklashda xatolik.';
    console.error(error);
  }
}

function openMijozDetailsModal(row) {
  if (!mijozDetailsModal || !row) return;
  if (mijozDetailsFio) mijozDetailsFio.textContent = row.fio || '-';
  if (mijozDetailsPhone) mijozDetailsPhone.textContent = row.contact_phone || row.telegram_phone || '-';
  if (mijozDetailsAddress) mijozDetailsAddress.textContent = row.address || '-';
  if (mijozDetailsTelegram) mijozDetailsTelegram.textContent = row.telegram_phone || '-';
  if (mijozDetailsContact) mijozDetailsContact.textContent = row.contact_phone || '-';
  if (mijozDetailsViloyat) mijozDetailsViloyat.textContent = row.viloyat || '-';
  if (mijozDetailsHudud) mijozDetailsHudud.textContent = row.hudud || '-';
  if (mijozDetailsDate) mijozDetailsDate.textContent = row.registered_date || '-';
  setMijozDetailsTab('info');
  loadMijozBalanceHistory(row.fio || '');
  loadMijozOrdersHistory(row.id);

  mijozDetailsModal.classList.remove('hidden');
  mijozDetailsModal.setAttribute('aria-hidden', 'false');
}

function closeMijozDetailsModal() {
  if (!mijozDetailsModal) return;
  mijozDetailsModal.classList.add('hidden');
  mijozDetailsModal.setAttribute('aria-hidden', 'true');
}

function fillMijozFormForEdit(row) {
  if (!mijozForm || !row) return;
  mijozForm.elements.fio.value = row.fio || '';
  mijozForm.elements.tg.value = formatUzPhoneInput(row.telegram_phone || '');
  mijozForm.elements.aloqa.value = formatUzPhoneInput(row.contact_phone || '');
  mijozForm.elements.manzil.value = row.address || '';
  mijozForm.elements.royxat.value = row.registered_date || '';
  if (mijozViloyatSelect) {
    mijozViloyatSelect.value = row.viloyat || '';
    hydrateMijozHududSelect(mijozViloyatSelect.value, row.hudud || '');
  }
}

async function logSectionActivity(message) {
  try {
    await api('/api/activity', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message }),
    });
  } catch (error) {
    console.error(error);
  }
}

function showSection(id) {
  if (!id) return;

  const hasSection = sections.some((section) => section.id === id);
  const safeId = hasSection ? id : 'dashboard';
  if (!canOpenSection(safeId)) {
    const fallback = getFirstAllowedSection();
    if (fallback !== safeId) {
      showToast('Sizda bu bo‘limni ko‘rish ruxsati yo‘q');
      showSection(fallback);
    }
    return;
  }

  // Toggle sections visibility
  sections.forEach((section) => section.classList.toggle('active', section.id === safeId));

  // Toggle menu buttons active state (exact matches)
  menuButtons.forEach((btn) => btn.classList.toggle('active', btn.dataset.section === safeId));

  // Ensure Sklad parent is marked active when viewing any sklad child
  const skladParentBtnLocal = document.querySelector('.menu-btn[data-section="sklad"]');
  if (safeId && safeId.startsWith('sklad-')) {
    if (skladParentBtnLocal) skladParentBtnLocal.classList.add('active');
  } else if (safeId === 'sklad') {
    if (skladParentBtnLocal) skladParentBtnLocal.classList.add('active');
  } else {
    if (skladParentBtnLocal) skladParentBtnLocal.classList.remove('active');
  }

  // Compute page title: prefer matching menu label, otherwise fallback to section heading
  const activeButton = menuButtons.find((btn) => btn.dataset.section === safeId);
  let activeText = activeButton?.querySelector('span:last-child')?.textContent;
  if (!activeText) {
    const sectionEl = document.getElementById(safeId);
    activeText = sectionEl?.querySelector('h2, h1, h3')?.textContent || 'Dashboard';
  }

  pageTitle.textContent = activeText;

  // autofocus first input for Sklad child pages for quicker data entry
  setTimeout(() => {
    if (safeId === 'sklad-yarim') {
      const el = document.querySelector('#yarimForm select[name="tovar"]');
      if (el) el.focus();
    } else if (safeId === 'sklad-tayyor') {
      const el = document.querySelector('#tayyorForm input[name="shtamp"]');
      if (el) el.focus();
    }
  }, 120);

  if (safeId === 'sklad-yarim') {
    loadKirimProductOptions().catch((error) => showToast(error.message));
  }

  try {
    localStorage.setItem(ACTIVE_SECTION_STORAGE_KEY, safeId);
    sessionStorage.setItem(ACTIVE_SECTION_STORAGE_KEY, safeId);
  } catch (error) {
    console.error(error);
  }

  if (currentUser) {
    logSectionActivity(`${currentUser} "${activeText}" bo‘limiga o‘tildi`)
      .then(loadActivityLogs)
      .catch((error) => console.error(error));
  }
}

function getSavedSectionId() {
  let savedSection = null;
  try {
    savedSection = localStorage.getItem(ACTIVE_SECTION_STORAGE_KEY)
      || sessionStorage.getItem(ACTIVE_SECTION_STORAGE_KEY);
  } catch (error) {
    savedSection = null;
  }

  const hasSection = sections.some((section) => section.id === savedSection);
  return hasSection ? savedSection : 'dashboard';
}

function setSidebarCollapsed(collapsed, persist = true) {
  if (!app) return;
  const isCollapsed = Boolean(collapsed);
  app.classList.toggle('sidebar-collapsed', isCollapsed);
  if (sidebarToggle) {
    sidebarToggle.setAttribute('aria-pressed', String(isCollapsed));
    sidebarToggle.setAttribute('aria-label', isCollapsed ? 'Menyuni kengaytirish' : 'Menyuni yig‘ish');
    sidebarToggle.title = isCollapsed ? 'Menyuni kengaytirish' : 'Menyuni yig‘ish';
  }
  if (persist) {
    try {
      localStorage.setItem(SIDEBAR_COLLAPSED_STORAGE_KEY, isCollapsed ? '1' : '0');
    } catch (error) {
      console.error(error);
    }
  }
}

function initSidebarState() {
  let collapsed = false;
  try {
    collapsed = localStorage.getItem(SIDEBAR_COLLAPSED_STORAGE_KEY) === '1';
  } catch (error) {
    collapsed = false;
  }
  setSidebarCollapsed(collapsed, false);
}

function setTheme(theme, persist = true) {
  const safeTheme = theme === 'light' ? 'light' : 'dark';
  document.body.setAttribute('data-theme', safeTheme);

  if (themeToggle) {
    themeToggle.setAttribute('aria-pressed', String(safeTheme === 'dark'));
    themeToggle.title = safeTheme === 'dark' ? 'Dark mode yoqilgan' : 'Light mode yoqilgan';
  }
  if (themeToggleLabel) {
    themeToggleLabel.textContent = safeTheme === 'dark' ? 'Dark' : 'Light';
  }
  if (themeToggleIcon) {
    themeToggleIcon.setAttribute('href', safeTheme === 'dark' ? '#i-moon' : '#i-sun');
  }

  if (persist) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, safeTheme);
    } catch (error) {
      console.error(error);
    }
  }
}

function initThemeState() {
  let savedTheme = 'dark';
  try {
    savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || 'dark';
  } catch (error) {
    savedTheme = 'dark';
  }
  setTheme(savedTheme, false);
}

menuButtons.forEach((btn) => {
  btn.addEventListener('click', () => showSection(btn.dataset.section));
});

// --- Sklad submenu toggle + card wiring ---
const skladParentBtn = document.querySelector('.menu-btn[data-section="sklad"]');
const skladSubmenu = document.querySelector('.submenu');
if (skladParentBtn) {
  skladParentBtn.addEventListener('click', (e) => {
    // Do NOT expand left submenu when user clicks parent — only show overview panel
    if (skladSubmenu) {
      skladParentBtn.classList.remove('open');
      skladSubmenu.classList.remove('open');
    }
    showSection('sklad');
  });
}

// ensure parent expands when a submenu child is activated
document.addEventListener('click', (e) => {
  const b = e.target.closest('.menu-btn[data-section]');
  if (!b) return;
  const s = b.dataset.section;
  if (s && ['sklad-kirim','sklad-yarim','sklad-atxot','sklad-tayyor'].includes(s)) {
    if (skladParentBtn && skladSubmenu) {
      skladParentBtn.classList.add('open');
      skladSubmenu.classList.add('open');
    }
  }
});

// Make Sklad overview cards clickable (whole card navigates to target section)
document.querySelectorAll('.section-card.clickable').forEach((card) => {
  card.addEventListener('click', () => {
    const target = card.dataset.target;
    if (!target) return;
    showSection(target);
  });

  card.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter' || ev.key === ' ') {
      ev.preventDefault();
      const target = card.dataset.target;
      if (!target) return;
      showSection(target);
    }
  });
});

// Back button in panel headers (delegated)
document.addEventListener('click', (ev) => {
  const b = ev.target.closest('.back-btn');
  if (!b) return;
  const target = b.dataset.target || 'dashboard';
  showSection(target);
});

// Close buttons inside inline panels (delegated)
document.addEventListener('click', (ev) => {
  const close = ev.target.closest('.panel-close-btn');
  if (!close) return;
  const panel = close.closest('.balans-form-panel');
  if (panel) {
    panel.classList.add('collapsed');
    panel.setAttribute('aria-hidden', 'true');
  }
});

miniTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    miniTabs.forEach((item) => item.classList.toggle('active', item === tab));
  });
});

accessTabButtons.forEach((button) => {
  button.addEventListener('click', () => {
    setAccessView(button.dataset.view || 'users');
  });
});

if (accessOpenCreateUser) {
  accessOpenCreateUser.addEventListener('click', () => {
    if (!hasModulePermission('foydalanuvchilar.users', 'create')) {
      showToast('Sizda foydalanuvchi qo‘shish ruxsati yo‘q');
      return;
    }

    editingAccessUserId = null;
    setAccessCreateUserMode(false);
    if (accessCreateUserForm) accessCreateUserForm.reset();
    setAccessCreateUserVisible(true);
  });
}

if (accessCancelCreateUser) {
  accessCancelCreateUser.addEventListener('click', () => {
    editingAccessUserId = null;
    setAccessCreateUserMode(false);
    if (accessCreateUserForm) accessCreateUserForm.reset();
    setAccessCreateUserVisible(false);
  });
}

if (closeAccessCreateUser) {
  closeAccessCreateUser.addEventListener('click', () => {
    editingAccessUserId = null;
    setAccessCreateUserMode(false);
    if (accessCreateUserForm) accessCreateUserForm.reset();
    setAccessCreateUserVisible(false);
  });
}

if (accessCreateUserBackdrop) {
  accessCreateUserBackdrop.addEventListener('click', () => {
    editingAccessUserId = null;
    setAccessCreateUserMode(false);
    if (accessCreateUserForm) accessCreateUserForm.reset();
    setAccessCreateUserVisible(false);
  });
}

if (closeAccessUserDetails) {
  closeAccessUserDetails.addEventListener('click', () => {
    setAccessUserDetailsVisible(false);
  });
}

if (accessUserDetailsBackdrop) {
  accessUserDetailsBackdrop.addEventListener('click', () => {
    setAccessUserDetailsVisible(false);
  });
}

if (accessCreateUserForm) {
  accessCreateUserForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    try {
      if (!hasModulePermission('foydalanuvchilar.users', 'create')) {
        showToast('Sizda foydalanuvchi boshqarish ruxsati yo‘q');
        return;
      }

      const payloadRaw = formToObject(accessCreateUserForm);
      const username = String(payloadRaw.username || '').trim();
      const firstName = String(payloadRaw.firstName || '').trim();
      const lastName = String(payloadRaw.lastName || '').trim();
      const phone = String(payloadRaw.phone || '').trim();
      const password = String(payloadRaw.password || '').trim();
      const payload = {
        username,
        firstName,
        lastName,
        phone,
        role: payloadRaw.role,
      };
      if (password) payload.password = password;
      const isEdit = Boolean(editingAccessUserId);
      await api(isEdit ? `/api/users/${editingAccessUserId}` : '/api/users', {
        method: isEdit ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      accessCreateUserForm.reset();
      editingAccessUserId = null;
      setAccessCreateUserMode(false);
      setAccessCreateUserVisible(false);
      await Promise.all([loadAccessUsers(), loadAccessRoles(), loadActivityLogs()]);
      showToast(isEdit ? 'Foydalanuvchi yangilandi' : 'Foydalanuvchi yaratildi', 'success');
    } catch (error) {
      showToast(error.message);
    }
  });
}

if (accessUsersTableBody) {
  accessUsersTableBody.addEventListener('click', async (event) => {
    const button = event.target.closest('button[data-action][data-id]');
    if (!button) return;

    const action = button.dataset.action;
    const id = Number(button.dataset.id);
    const userRow = accessUsersRows.find((row) => Number(row.id) === id);
    if (!id || !userRow) return;

    if (!canUseAction('foydalanuvchilar.users', action, false)) {
      showToast('Sizda bu amal uchun ruxsat yo‘q');
      return;
    }

    if (action === 'view') {
      fillAccessUserDetails(userRow);
      setAccessUserDetailsVisible(true);
      return;
    }

    if (action === 'edit') {
      editingAccessUserId = id;
      setAccessCreateUserMode(true);
      if (accessCreateUserForm) {
        accessCreateUserForm.username.value = userRow.username || '';
        accessCreateUserForm.firstName.value = userRow.first_name || '';
        accessCreateUserForm.lastName.value = userRow.last_name || '';
        accessCreateUserForm.phone.value = userRow.phone || '';
        accessCreateUserForm.role.value = userRow.role || '';
      }
      setAccessCreateUserVisible(true);
      return;
    }

    if (action === 'delete') {
      const ok = await openConfirmModal('Foydalanuvchini o\'chirish', 'Rostdan ham bu foydalanuvchini o\'chirasizmi?');
      if (!ok) return;
      try {
        await api(`/api/users/${id}`, { method: 'DELETE' });
        await Promise.all([loadAccessUsers(), loadAccessRoles(), loadActivityLogs()]);
        showToast('Foydalanuvchi o\'chirildi', 'success');
      } catch (error) {
        showToast(error.message);
      }
    }
  });
}

if (accessUsersSearch) {
  accessUsersSearch.addEventListener('input', () => {
    accessViewState.search = accessUsersSearch.value;
    renderAccessUsersTable();
  });
}

if (accessUsersRoleFilter) {
  accessUsersRoleFilter.addEventListener('change', () => {
    accessViewState.role = accessUsersRoleFilter.value;
    renderAccessUsersTable();
  });
}

if (accessUsersReset) {
  accessUsersReset.addEventListener('click', () => {
    accessViewState.search = '';
    accessViewState.role = 'all';
    if (accessUsersSearch) accessUsersSearch.value = '';
    if (accessUsersRoleFilter) accessUsersRoleFilter.value = 'all';
    renderAccessUsersTable();
  });
}

if (accessRoleList) {
  accessRoleList.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-role]');
    if (!button) return;
    accessViewState.selectedRole = button.dataset.role || '';
    renderAccessRoleList();
  });
}

if (accessSaveRolePerms) {
  accessSaveRolePerms.addEventListener('click', async () => {
    if (!hasModulePermission('foydalanuvchilar.roles', 'edit')) {
      showToast('Sizda role ruxsatlarini tahrirlash huquqi yo‘q');
      return;
    }

    const selectedRole = accessViewState.selectedRole;
    if (!selectedRole) {
      showToast('Avval role tanlang');
      return;
    }

    try {
      const permissions = {};
      if (accessPermissionsMatrix) {
        accessPermissionsMatrix
          .querySelectorAll('input[data-permission-key]')
          .forEach((input) => {
            permissions[input.dataset.permissionKey] = Boolean(input.checked);
          });
      }

      await api(`/api/users/roles/${encodeURIComponent(selectedRole)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          permissions,
        }),
      });
      await Promise.all([loadAccessUsers(), loadAccessRoles(), loadActivityLogs()]);
      showToast('Role ruxsatlari saqlandi', 'success');
    } catch (error) {
      showToast(error.message);
    }
  });
}

if (accessAddRoleBtn) {
  accessAddRoleBtn.addEventListener('click', async () => {
    if (!hasModulePermission('foydalanuvchilar.roles', 'create')) {
      showToast('Sizda yangi role yaratish huquqi yo‘q');
      return;
    }

    const roleName = String(accessNewRoleInput?.value || '').trim();
    if (!roleName) {
      showToast('Role nomini kiriting');
      return;
    }

    try {
      await api('/api/users/roles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role: roleName }),
      });
      if (accessNewRoleInput) accessNewRoleInput.value = '';
      await loadAccessRoles();
      accessViewState.selectedRole = roleName;
      renderAccessRoleList();
      showToast('Yangi role qo\'shildi', 'success');
    } catch (error) {
      showToast(error.message);
    }
  });
}

if (openAddMijozModalBtn) {
  openAddMijozModalBtn.addEventListener('click', () => {
    if (!hasModulePermission('mijoz', 'create')) {
      showToast('Sizda yangi mijoz qo‘shish ruxsati yo‘q');
      return;
    }

    editingMijozId = null;
    setMijozFormMode(false);
    if (mijozForm) {
      mijozForm.reset();
    }
    hydrateMijozHududSelect('');
    openMijozModal();
  });
}

if (closeAddMijozModalBtn) {
  closeAddMijozModalBtn.addEventListener('click', closeMijozModal);
}

if (mijozModalBackdrop) {
  mijozModalBackdrop.addEventListener('click', closeMijozModal);
}

if (mijozTableBody) {
  mijozTableBody.addEventListener('click', async (event) => {
    const actionButton = event.target.closest('button[data-action][data-id]');
    if (!actionButton) return;

    const rowId = Number(actionButton.dataset.id);
    const row = mijozRows.find((item) => Number(item.id) === rowId);
    if (!row) return;

    const action = actionButton.dataset.action;
    if (!canUseAction('mijoz', action, Boolean(mijozViewState.showArchive))) {
      showToast('Sizda bu amal uchun ruxsat yo‘q');
      return;
    }

    if (action === 'view') {
      openMijozDetailsModal(row);
      return;
    }

    if (action === 'edit') {
      editingMijozId = rowId;
      setMijozFormMode(true);
      fillMijozFormForEdit(row);
      openMijozModal();
      return;
    }

    if (action === 'delete') {
      const confirmed = await openConfirmModal('Tasdiqlang', `${row.fio || 'Mijoz'} arxivga o‘tkazilsinmi?`);
      if (!confirmed) return;
      try {
        await api(`/api/mijoz/${rowId}`, { method: 'DELETE' });
        await loadMijozlar();
      } catch (error) {
        showToast(error.message);
      }
      return;
    }

    if (action === 'restore') {
      try {
        await api(`/api/mijoz/${rowId}/restore`, { method: 'POST' });
        await loadMijozlar();
      } catch (error) {
        showToast(error.message);
      }
      return;
    }

    if (action === 'delete-permanent') {
      const confirmed = await openConfirmModal('Diqqat', `${row.fio || 'Mijoz'} butunlay o‘chirilsinmi?`);
      if (!confirmed) return;
      try {
        await api(`/api/mijoz/${rowId}/permanent`, { method: 'DELETE' });
        await loadMijozlar();
      } catch (error) {
        showToast(error.message);
      }
    }
  });
}

if (toggleMijozArchiveBtn) {
  toggleMijozArchiveBtn.addEventListener('click', async () => {
    if (!canUseArchiveView('mijoz')) {
      showToast('Sizda arxivni ko‘rish ruxsati yo‘q');
      return;
    }

    mijozViewState.showArchive = !mijozViewState.showArchive;
    syncMijozArchiveUI();
    try {
      await loadMijozlar();
    } catch (error) {
      showToast(error.message);
    }
  });
}

if (balansTabButtons.length) {
  balansTabButtons.forEach((button) => {
    button.addEventListener('click', async () => {
      if (button.dataset.view === 'archive' && !canUseArchiveView('balans')) {
        showToast('Sizda arxivni ko‘rish ruxsati yo‘q');
        return;
      }

      balansTabButtons.forEach((item) => item.classList.toggle('active', item === button));
      balansViewState.showArchive = button.dataset.view === 'archive';
      syncBalansArchiveUI();
      try {
        await Promise.all([loadBalansRows(), loadBalansStats()]);
      } catch (error) {
        showToast(error.message);
      }
    });
  });
}

if (ordersTabButtons.length) {
  ordersTabButtons.forEach((button) => {
    button.addEventListener('click', async () => {
      if (button.dataset.view === 'archive' && !canUseArchiveView('buyurtmalar')) {
        showToast('Sizda arxivni ko‘rish ruxsati yo‘q');
        return;
      }

      ordersTabButtons.forEach((item) => item.classList.toggle('active', item === button));
      ordersViewState.showArchive = button.dataset.view === 'archive';
      syncOrdersArchiveUI();
      try {
        await loadOrdersRows();
      } catch (error) {
        showToast(error.message);
      }
    });
  });
}

if (openOrdersNewModalBtn) {
  openOrdersNewModalBtn.addEventListener('click', () => {
    if (!hasModulePermission('buyurtmalar', 'create')) {
      showToast('Sizda yangi buyurtma qo‘shish ruxsati yo‘q');
      return;
    }

    editingOrdersId = null;
    setOrdersFormMode(false);
    if (ordersForm) {
      ordersForm.reset();
      if (ordersForm.elements.orderDate) {
        ordersForm.elements.orderDate.value = new Date().toISOString().slice(0, 10);
      }
    }
    setOrdersFormVisible(true);
  });
}

if (cancelOrdersNewModalBtn) {
  cancelOrdersNewModalBtn.addEventListener('click', () => {
    editingOrdersId = null;
    setOrdersFormMode(false);
    setOrdersFormVisible(false);
  });
}

if (closeOrdersNewModalBtn) {
  closeOrdersNewModalBtn.addEventListener('click', () => {
    editingOrdersId = null;
    setOrdersFormMode(false);
    setOrdersFormVisible(false);
  });
}

if (ordersModalBackdrop) {
  ordersModalBackdrop.addEventListener('click', () => {
    editingOrdersId = null;
    setOrdersFormMode(false);
    setOrdersFormVisible(false);
  });
}

if (ordersTableBody) {
  ordersTableBody.addEventListener('click', async (event) => {
    const actionButton = event.target.closest('button[data-action][data-id]');
    if (!actionButton) return;

    const rowId = Number(actionButton.dataset.id);
    const row = ordersRows.find((item) => Number(item.id) === rowId);
    if (!row) return;

    const action = actionButton.dataset.action;
    if (!canUseAction('buyurtmalar', action, Boolean(ordersViewState.showArchive))) {
      showToast('Sizda bu amal uchun ruxsat yo‘q');
      return;
    }

    if (action === 'view') {
      const info = [
        `Mijoz: ${row.client_name || '-'}`,
        `Sana: ${row.order_date || '-'}`,
        `Nomer: ${row.nomer || '-'}`,
        `Razmer: ${row.razmer || '-'}`,
        `Qalinligi: ${row.qalinligi || '-'}`,
        `Soni: ${row.soni == null ? '-' : Number(row.soni)}`,
        `Turi: ${row.turi || '-'}`,
      ].join('\n');
      await openConfirmModal('Buyurtma ma\'lumotlari', info);
      return;
    }

    if (action === 'edit') {
      editingOrdersId = rowId;
      setOrdersFormMode(true);
      fillOrdersFormForEdit(row);
      setOrdersFormVisible(true);
      return;
    }

    if (action === 'delete') {
      const confirmed = await openConfirmModal('Diqqat', 'Buyurtma arxivga yuborilsinmi?');
      if (!confirmed) return;
      try {
        await api(`/api/orders/${rowId}`, { method: 'DELETE' });
        await Promise.all([loadOrdersRows(), loadActivityLogs()]);
      } catch (error) {
        showToast(error.message);
      }
      return;
    }

    if (action === 'restore') {
      try {
        await api(`/api/orders/${rowId}/restore`, { method: 'POST' });
        await Promise.all([loadOrdersRows(), loadActivityLogs()]);
      } catch (error) {
        showToast(error.message);
      }
      return;
    }

    if (action === 'delete-permanent') {
      const confirmed = await openConfirmModal('Diqqat', 'Buyurtma butunlay o‘chirilsinmi?');
      if (!confirmed) return;
      try {
        await api(`/api/orders/${rowId}/permanent`, { method: 'DELETE' });
        await Promise.all([loadOrdersRows(), loadActivityLogs()]);
      } catch (error) {
        showToast(error.message);
      }
    }
  });
}

if (openBalansNewPaymentBtn) {
  openBalansNewPaymentBtn.addEventListener('click', () => {
    if (!hasModulePermission('balans', 'create')) {
      showToast('Sizda yangi to‘lov qo‘shish ruxsati yo‘q');
      return;
    }

    editingBalansId = null;
    if (balansForm) balansForm.reset();
    setBalansFormMode(false);
    setBalansFormVisible(true);
  });
}

if (cancelBalansNewPaymentBtn) {
  cancelBalansNewPaymentBtn.addEventListener('click', () => {
    editingBalansId = null;
    setBalansFormMode(false);
    setBalansFormVisible(false);
  });
}

if (closeBalansNewPaymentBtn) {
  closeBalansNewPaymentBtn.addEventListener('click', () => {
    editingBalansId = null;
    setBalansFormMode(false);
    setBalansFormVisible(false);
  });
}

if (balansModalBackdrop) {
  balansModalBackdrop.addEventListener('click', () => {
    editingBalansId = null;
    setBalansFormMode(false);
    setBalansFormVisible(false);
  });
}

if (closeBalansDetailsModalBtn) {
  closeBalansDetailsModalBtn.addEventListener('click', closeBalansDetailsModal);
}

if (balansDetailsBackdrop) {
  balansDetailsBackdrop.addEventListener('click', closeBalansDetailsModal);
}

if (balansTableBody) {
  balansTableBody.addEventListener('click', async (event) => {
    const actionButton = event.target.closest('button[data-action][data-id]');
    if (!actionButton) return;

    const rowId = Number(actionButton.dataset.id);
    const row = balansRows.find((item) => Number(item.id) === rowId);
    if (!row) return;

    const action = actionButton.dataset.action;
    if (!canUseAction('balans', action, Boolean(balansViewState.showArchive))) {
      showToast('Sizda bu amal uchun ruxsat yo‘q');
      return;
    }

    if (action === 'view') {
      openBalansDetailsModal(row);
      return;
    }

    if (action === 'edit') {
      editingBalansId = rowId;
      setBalansFormMode(true);
      fillBalansFormForEdit(row);
      setBalansFormVisible(true);
      return;
    }

    if (action === 'delete') {
      const confirmed = await openConfirmModal('Diqqat', "To'lov yozuvi arxivga yuborilsinmi?");
      if (!confirmed) return;
      try {
        await api(`/api/balans/${rowId}`, { method: 'DELETE' });
        await Promise.all([loadBalansRows(), loadBalansStats(), loadActivityLogs()]);
      } catch (error) {
        showToast(error.message);
      }
      return;
    }

    if (action === 'restore') {
      try {
        await api(`/api/balans/${rowId}/restore`, { method: 'POST' });
        await Promise.all([loadBalansRows(), loadBalansStats(), loadActivityLogs()]);
      } catch (error) {
        showToast(error.message);
      }
      return;
    }

    if (action === 'delete-permanent') {
      const confirmed = await openConfirmModal('Diqqat', "To'lov yozuvi butunlay o‘chirilsinmi?");
      if (!confirmed) return;
      try {
        await api(`/api/balans/${rowId}/permanent`, { method: 'DELETE' });
        await Promise.all([loadBalansRows(), loadBalansStats(), loadActivityLogs()]);
      } catch (error) {
        showToast(error.message);
      }
    }
  });
}

if (balansTypeFilter) {
  balansTypeFilter.addEventListener('change', async () => {
    balansViewState.type = balansTypeFilter.value;
    try {
      await loadBalansRows();
    } catch (error) {
      showToast(error.message);
    }
  });
}

if (balansClientFilter) {
  balansClientFilter.addEventListener('input', async () => {
    balansViewState.client = balansClientFilter.value;
    try {
      await loadBalansRows();
    } catch (error) {
      showToast(error.message);
    }
  });
}

if (balansFromFilter) {
  balansFromFilter.addEventListener('change', async () => {
    balansViewState.from = balansFromFilter.value;
    try {
      await loadBalansRows();
    } catch (error) {
      showToast(error.message);
    }
  });
}

if (balansToFilter) {
  balansToFilter.addEventListener('change', async () => {
    balansViewState.to = balansToFilter.value;
    try {
      await loadBalansRows();
    } catch (error) {
      showToast(error.message);
    }
  });
}

if (balansSearchFilter) {
  balansSearchFilter.addEventListener('input', async () => {
    balansViewState.search = balansSearchFilter.value;
    try {
      await loadBalansRows();
    } catch (error) {
      showToast(error.message);
    }
  });
}

if (balansResetFiltersBtn) {
  balansResetFiltersBtn.addEventListener('click', async () => {
    balansViewState = {
      type: 'all',
      client: '',
      from: '',
      to: '',
      search: '',
    };

    if (balansTypeFilter) balansTypeFilter.value = 'all';
    if (balansClientFilter) balansClientFilter.value = '';
    if (balansFromFilter) balansFromFilter.value = '';
    if (balansToFilter) balansToFilter.value = '';
    if (balansSearchFilter) balansSearchFilter.value = '';

    try {
      await loadBalansRows();
    } catch (error) {
      showToast(error.message);
    }
  });
}

if (closeMijozDetailsModalBtn) {
  closeMijozDetailsModalBtn.addEventListener('click', closeMijozDetailsModal);
}

if (mijozDetailsBackdrop) {
  mijozDetailsBackdrop.addEventListener('click', closeMijozDetailsModal);
}

if (mijozDetailsTabs.length) {
  mijozDetailsTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      setMijozDetailsTab(tab.dataset.tab || 'info');
    });
  });
}

if (mijozViloyatSelect) {
  mijozViloyatSelect.addEventListener('change', () => {
    hydrateMijozHududSelect(mijozViloyatSelect.value);
  });
}

if (mijozTgPhone) {
  mijozTgPhone.addEventListener('input', () => {
    mijozTgPhone.value = formatUzPhoneInput(mijozTgPhone.value);
  });
}

if (mijozAloqaPhone) {
  mijozAloqaPhone.addEventListener('input', () => {
    mijozAloqaPhone.value = formatUzPhoneInput(mijozAloqaPhone.value);
  });
}

if (mijozSearchInput) {
  mijozSearchInput.addEventListener('input', () => {
    mijozViewState.search = mijozSearchInput.value;
    renderMijozTable();
  });
}

if (mijozRegionFilter) {
  mijozRegionFilter.addEventListener('change', () => {
    mijozViewState.region = mijozRegionFilter.value;
    renderMijozTable();
  });
}

if (mijozDateFilter) {
  mijozDateFilter.addEventListener('change', () => {
    mijozViewState.dateRange = mijozDateFilter.value;
    renderMijozTable();
  });
}

if (mijozResetFiltersBtn) {
  mijozResetFiltersBtn.addEventListener('click', () => {
    mijozViewState = {
      ...mijozViewState,
      search: '',
      region: 'all',
      dateRange: 'all',
      sortBy: 'id',
      sortDir: 'desc',
    };

    if (mijozSearchInput) mijozSearchInput.value = '';
    if (mijozRegionFilter) mijozRegionFilter.value = 'all';
    if (mijozDateFilter) mijozDateFilter.value = 'all';
    renderMijozTable();
  });
}

if (activitySearchInput) {
  activitySearchInput.addEventListener('input', () => {
    activityViewState.search = activitySearchInput.value;
    activityViewState.page = 1;
    renderActivityLog();
  });
}

if (activityUserFilter) {
  activityUserFilter.addEventListener('change', () => {
    activityViewState.user = activityUserFilter.value;
    activityViewState.page = 1;
    renderActivityLog();
  });
}

if (activityActionFilter) {
  activityActionFilter.addEventListener('change', () => {
    activityViewState.action = activityActionFilter.value;
    activityViewState.page = 1;
    renderActivityLog();
  });
}

if (activityObjectFilter) {
  activityObjectFilter.addEventListener('change', () => {
    activityViewState.object = activityObjectFilter.value;
    activityViewState.page = 1;
    renderActivityLog();
  });
}

if (activityFromInput) {
  activityFromInput.addEventListener('change', () => {
    activityViewState.from = activityFromInput.value;
    activityViewState.page = 1;
    renderActivityLog();
  });
}

if (activityToInput) {
  activityToInput.addEventListener('change', () => {
    activityViewState.to = activityToInput.value;
    activityViewState.page = 1;
    renderActivityLog();
  });
}

if (activityPageSizeSelect) {
  activityPageSizeSelect.addEventListener('change', () => {
    activityViewState.pageSize = Number(activityPageSizeSelect.value) || 20;
    activityViewState.page = 1;
    renderActivityLog();
  });
}

if (activityResetFiltersBtn) {
  activityResetFiltersBtn.addEventListener('click', () => {
    activityViewState = {
      ...activityViewState,
      user: 'all',
      action: 'all',
      object: 'all',
      search: '',
      from: '',
      to: '',
      page: 1,
      pageSize: 20,
    };

    if (activityUserFilter) activityUserFilter.value = 'all';
    if (activityActionFilter) activityActionFilter.value = 'all';
    if (activityObjectFilter) activityObjectFilter.value = 'all';
    if (activitySearchInput) activitySearchInput.value = '';
    if (activityFromInput) activityFromInput.value = '';
    if (activityToInput) activityToInput.value = '';
    if (activityPageSizeSelect) activityPageSizeSelect.value = '20';

    renderActivityLog();
  });
}

if (activityPrevPageBtn) {
  activityPrevPageBtn.addEventListener('click', () => {
    if (activityViewState.page <= 1) return;
    activityViewState.page -= 1;
    renderActivityLog();
  });
}

if (activityNextPageBtn) {
  activityNextPageBtn.addEventListener('click', () => {
    activityViewState.page += 1;
    renderActivityLog();
  });
}

syncMijozArchiveUI();
syncBalansArchiveUI();
syncOrdersArchiveUI();

mijozSortButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const sortKey = button.dataset.sort;
    if (!sortKey) return;

    if (mijozViewState.sortBy === sortKey) {
      mijozViewState.sortDir = mijozViewState.sortDir === 'asc' ? 'desc' : 'asc';
    } else {
      mijozViewState.sortBy = sortKey;
      mijozViewState.sortDir = 'asc';
    }

    renderMijozTable();
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeMijozModal();
    closeMijozDetailsModal();
    closeBalansDetailsModal();
    setBalansFormVisible(false);
    setOrdersFormVisible(false);
  }
});

if (toggleLoginPassword && loginPassword) {
  toggleLoginPassword.addEventListener('click', () => {
    const showPassword = loginPassword.type === 'password';
    loginPassword.type = showPassword ? 'text' : 'password';
    toggleLoginPassword.setAttribute('aria-pressed', String(showPassword));
    toggleLoginPassword.setAttribute('aria-label', showPassword ? 'Parolni yashirish' : 'Parolni ko‘rsatish');
    const iconUse = toggleLoginPassword.querySelector('use');
    if (iconUse) {
      iconUse.setAttribute('href', showPassword ? '#i-eye-off' : '#i-eye');
    }
  });
}

if (sidebarToggle) {
  sidebarToggle.addEventListener('click', () => {
    const collapsedNow = app?.classList.contains('sidebar-collapsed');
    setSidebarCollapsed(!collapsedNow, true);
  });
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const currentTheme = document.body.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    setTheme(currentTheme === 'dark' ? 'light' : 'dark', true);
  });
}

const loginFormEl = document.getElementById('loginForm');
if (loginFormEl) {
  loginFormEl.addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const username = document.getElementById('loginName').value.trim();
      const password = loginPassword.value;
      const data = await api('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      currentUser = data.username;
      setCurrentUserAccess(data.role, data.permissions);
      try { localStorage.setItem(AUTH_STORAGE_KEY, currentUser); } catch (e) { /* ignore */ }
      try { sessionStorage.setItem(AUTH_STORAGE_KEY, currentUser); } catch (e) { /* ignore */ }
      setAuthCookie(currentUser);
      updateProfileName();
      applyAccessControlUI();
      loginScreen.classList.add('hidden');
      app.classList.remove('hidden');
      const desiredSection = getSavedSectionId();
      showSection(canOpenSection(desiredSection) ? desiredSection : getFirstAllowedSection());
      await refreshAll();
    } catch (error) {
      loginPassword.value = '';
      showToast(error.message);
    }
  });
}

const logoutBtnEl = document.getElementById('logoutBtn');
if (logoutBtnEl) {
  logoutBtnEl.addEventListener('click', async () => {
    try {
      await api('/api/auth/logout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: currentUser }),
      });
    } catch (error) {
      console.error(error);
    }
    currentUser = null;
    setCurrentUserAccess('', {});
    applyAccessControlUI();
    try { localStorage.removeItem(AUTH_STORAGE_KEY); sessionStorage.removeItem(AUTH_STORAGE_KEY); } catch (e) { /* ignore */ }
    try { localStorage.removeItem(ACTIVE_SECTION_STORAGE_KEY); sessionStorage.removeItem(ACTIVE_SECTION_STORAGE_KEY); } catch (e) { /* ignore */ }
    deleteAuthCookie();
    updateProfileName();
    app.classList.add('hidden');
    loginScreen.classList.remove('hidden');
  });
}

function formToObject(form) {
  const result = {};
  [...form.elements].forEach((el) => {
    if (!el.name) return;
    if (el.type === 'checkbox') {
      result[el.name] = el.checked;
      return;
    }
    result[el.name] = el.value;
  });
  return result;
}

function buildAtxotValue(rawValue, rawUnit) {
  const value = String(rawValue || '').trim();
  const unit = String(rawUnit || '').trim();
  if (!value) return '';
  if (!unit) return value;
  return `${value} ${unit}`;
}

function parseAtxotValue(rawValue) {
  const text = String(rawValue || '').trim();
  if (!text) return { value: '', unit: '' };
  const parts = text.split(' ').filter(Boolean);
  if (!parts.length) return { value: '', unit: '' };
  const unit = parts[parts.length - 1];
  if (unit === 'mt' || unit === 'rulon') {
    return { value: parts.slice(0, -1).join(' '), unit };
  }
  return { value: text, unit: '' };
}

async function loadKirimProductOptions() {
  const data = await api('/api/sklad/kirim/products');
  const rows = Array.isArray(data.rows) ? data.rows : [];
  const updateSelect = (select) => {
    if (!select) return;
    const currentValue = select.value;
    select.innerHTML = '<option value="">Tovar tanlang</option>';
    rows.forEach((row) => {
      const remainingValue = Number(row.remaining_tonna);
      if (Number.isFinite(remainingValue) && remainingValue <= 0) return;
      const size = String(row.thickness_size || '').trim();
      if (!size) return;
      const number = String(row.tovar_number || '').trim() || '-';
      const tonna = row.tonna ?? '-';
      const remaining = formatRemainingTonna(row.remaining_tonna).text;
      const from = String(row.from_person || '').trim() || '-';
      const label = `${number} • ${tonna}t • qol.${remaining}t • ${from}`;
      const option = document.createElement('option');
      option.value = String(row.id);
      option.textContent = label;
      select.append(option);
    });

    if (currentValue) select.value = currentValue;
    if (select.value) {
      const active = select.options[select.selectedIndex];
      if (active) select.title = active.textContent;
    }
  };

  updateSelect(yarimTovarSelect);
  updateSelect(yarimModalTovarSelect);
}

function syncSelectTitle(select) {
  if (!select) return;
  const active = select.options[select.selectedIndex];
  if (active) select.title = active.textContent;
}

if (yarimTovarSelect) {
  yarimTovarSelect.addEventListener('change', () => syncSelectTitle(yarimTovarSelect));
}

if (yarimModalTovarSelect) {
  yarimModalTovarSelect.addEventListener('change', () => syncSelectTitle(yarimModalTovarSelect));
}

function bindJsonForm(formId, endpoint) {
  const form = document.getElementById(formId);
  if (!form) return;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const moduleByFormId = {
        yarimForm: 'sklad.yarim',
        yarimModalForm: 'sklad.yarim',
        tayyorForm: 'sklad.tayyor',
        tayyorModalForm: 'sklad.tayyor',
      };

      const payload = formToObject(form);
      if (formId === 'yarimForm' || formId === 'yarimModalForm') {
        payload.atxot = buildAtxotValue(payload.atxot, payload.atxotType);
        delete payload.atxotType;
      }
      const editId = form.dataset.editingId;
      const requiredAction = editId ? 'edit' : 'create';
      const permissionModule = moduleByFormId[formId];
      if (permissionModule && !hasModulePermission(permissionModule, requiredAction)) {
        showToast('Sizda bu amal uchun ruxsat yo‘q');
        return;
      }

      const method = editId ? 'PUT' : 'POST';
      const url = editId ? `${endpoint}/${editId}` : endpoint;
      await api(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      form.reset();
      if (editId) delete form.dataset.editingId;
      if (formId === 'yarimForm' || formId === 'yarimModalForm') {
        editingYarimId = null;
      }
      if (formId === 'tayyorForm' || formId === 'tayyorModalForm') {
        const u = document.getElementById('umumiy'); if (u) u.value = '';
        const um = document.getElementById('umumiy_modal'); if (um) um.value = '';
      }
      await refreshAll();

      // close related inline panel or modal after successful save
      if (formId === 'yarimForm' || formId === 'yarimModalForm') {
        const panel = document.querySelector('#sklad-yarim .balans-form-panel');
        if (panel) { panel.classList.add('collapsed'); panel.setAttribute('aria-hidden', 'true'); }
        const modal = document.getElementById('yarimModal');
        if (modal) { modal.classList.add('hidden'); modal.setAttribute('aria-hidden', 'true'); }
      }

      if (formId === 'tayyorForm' || formId === 'tayyorModalForm') {
        const panel = document.querySelector('#sklad-tayyor .balans-form-panel');
        if (panel) { panel.classList.add('collapsed'); panel.setAttribute('aria-hidden', 'true'); }
        const modal = document.getElementById('tayyorModal');
        if (modal) { modal.classList.add('hidden'); modal.setAttribute('aria-hidden', 'true'); }
      }
    } catch (error) {
      showToast(error.message);
    }
  });
} 


bindJsonForm('yarimForm', '/api/sklad/yarim');
bindJsonForm('yarimModalForm', '/api/sklad/yarim');
bindJsonForm('tayyorForm', '/api/sklad/tayyor');
bindJsonForm('tayyorModalForm', '/api/sklad/tayyor');

// Open modal when "+ Mahsulot qo'shish" is clicked (centered overlay)
const openYarimFormBtn = document.getElementById('openYarimFormBtn');
if (openYarimFormBtn) {
  openYarimFormBtn.addEventListener('click', async () => {
    if (!hasModulePermission('sklad.yarim', 'create')) {
      showToast('Sizda yangi yarim mahsulot qo‘shish ruxsati yo‘q');
      return;
    }

    const modal = document.getElementById('yarimModal');
    if (!modal) return;
    const form = document.getElementById('yarimModalForm');
    if (form) {
      form.reset();
      delete form.dataset.editingId;
    }
    editingYarimId = null;
    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
    try {
      await loadKirimProductOptions();
    } catch (error) {
      showToast(error.message);
    }
    const select = modal.querySelector('select[name="kirimId"]');
    if (select) {
      select.value = '';
      syncSelectTitle(select);
      select.focus();
    }
  });
}

// Sklad / Yarim mini-tabs (list / archive)
const skladYarimTabButtons = [...document.querySelectorAll('#sklad-yarim .orders-tab-btn')];
if (skladYarimTabButtons.length) {
  skladYarimTabButtons.forEach((button) => {
    button.addEventListener('click', async () => {
      if (button.dataset.view === 'archive' && !canUseArchiveView('sklad.yarim')) {
        showToast('Sizda arxivni ko‘rish ruxsati yo‘q');
        return;
      }

      skladYarimTabButtons.forEach((item) => item.classList.toggle('active', item === button));
      yarimViewState.showArchive = button.dataset.view === 'archive';
      updateYarimAddButton();
      try {
        await loadYarimRows();
      } catch (err) {
        showToast(err.message);
      }
    });
  });
}

// close handlers for yarim modal
const closeYarimModalBtn = document.getElementById('closeYarimModal');
const yarimModalBackdrop = document.getElementById('yarimModalBackdrop');
const cancelYarimModal = document.getElementById('cancelYarimModal');
if (closeYarimModalBtn) closeYarimModalBtn.addEventListener('click', () => {
  const modal = document.getElementById('yarimModal'); if (modal) { modal.classList.add('hidden'); modal.setAttribute('aria-hidden', 'true'); }
});
if (yarimModalBackdrop) yarimModalBackdrop.addEventListener('click', () => {
  const modal = document.getElementById('yarimModal'); if (modal) { modal.classList.add('hidden'); modal.setAttribute('aria-hidden', 'true'); }
});
if (cancelYarimModal) cancelYarimModal.addEventListener('click', () => {
  const modal = document.getElementById('yarimModal'); if (modal) { modal.classList.add('hidden'); modal.setAttribute('aria-hidden', 'true'); }
});

if (closeYarimDetailsModalBtn) closeYarimDetailsModalBtn.addEventListener('click', () => setYarimDetailsVisible(false));
if (yarimDetailsBackdrop) yarimDetailsBackdrop.addEventListener('click', () => setYarimDetailsVisible(false));

function setYarimDetailsVisible(visible) {
  if (!yarimDetailsModal) return;
  yarimDetailsModal.classList.toggle('hidden', !visible);
  yarimDetailsModal.setAttribute('aria-hidden', visible ? 'false' : 'true');
}

const yarimTableBody = document.getElementById('yarimTableBody');
if (yarimTableBody) {
  yarimTableBody.addEventListener('click', async (event) => {
    const actionButton = event.target.closest('button[data-action][data-id]');
    if (!actionButton) return;

    const rowId = Number(actionButton.dataset.id);
    const row = yarimRows.find((item) => Number(item.id) === rowId);
    if (!row) return;

    const action = actionButton.dataset.action;
    if (!canUseAction('sklad.yarim', action, Boolean(yarimViewState.showArchive))) {
      showToast('Sizda bu amal uchun ruxsat yo‘q');
      return;
    }

    if (action === 'view') {
      if (yarimDetailsNumber) yarimDetailsNumber.textContent = row.tovar_number || '-';
      if (yarimDetailsProduct) yarimDetailsProduct.textContent = row.product_name || '-';
      if (yarimDetailsSize) yarimDetailsSize.textContent = row.list_size || '-';
      if (yarimDetailsCount) yarimDetailsCount.textContent = row.list_count || '-';
      if (yarimDetailsUsed) yarimDetailsUsed.textContent = row.used_tonna ?? '-';
      if (yarimDetailsAtxot) yarimDetailsAtxot.textContent = row.atxot_rulon_mt || '-';
      if (yarimDetailsDate) yarimDetailsDate.textContent = formatDate(row.created_at);
      setYarimDetailsVisible(true);
      return;
    }

    if (action === 'edit') {
      const modal = document.getElementById('yarimModal');
      const form = document.getElementById('yarimModalForm');
      if (!modal || !form) return;
      editingYarimId = rowId;
      form.dataset.editingId = String(rowId);
      form.reset();

      await loadKirimProductOptions();
      if (form.elements.kirimId) form.elements.kirimId.value = String(row.kirim_id || '');
      if (form.elements.razmer) form.elements.razmer.value = row.list_size || '';
      if (form.elements.listSoni) form.elements.listSoni.value = row.list_count || '';
      if (form.elements.usedTonna) form.elements.usedTonna.value = row.used_tonna ?? '';
      if (form.elements.atxot || form.elements.atxotType) {
        const parsed = parseAtxotValue(row.atxot_rulon_mt);
        const fallbackUnit = parsed.value && !parsed.unit ? 'mt' : parsed.unit;
        if (form.elements.atxot) form.elements.atxot.value = parsed.value;
        if (form.elements.atxotType) form.elements.atxotType.value = fallbackUnit;
      }

      modal.classList.remove('hidden');
      modal.setAttribute('aria-hidden', 'false');
      return;
    }

    if (action === 'delete') {
      const confirmed = await openConfirmModal('Diqqat', 'Yarim tayyor mahsulot o‘chirilsinmi?');
      if (!confirmed) return;
      await api(`/api/sklad/yarim/${rowId}`, { method: 'DELETE' });
      await loadYarimRows();
      return;
    }

    if (action === 'restore') {
      await api(`/api/sklad/yarim/${rowId}/restore`, { method: 'POST' });
      await loadYarimRows();
      return;
    }

    if (action === 'delete-permanent') {
      const confirmed = await openConfirmModal('Diqqat', 'Arxivdagi mahsulot butunlay o‘chirilsinmi?');
      if (!confirmed) return;
      await api(`/api/sklad/yarim/${rowId}/permanent`, { method: 'DELETE' });
      await loadYarimRows();
    }
  });
}

const openTayyorFormBtn = document.getElementById('openTayyorFormBtn');
if (openTayyorFormBtn) {
  openTayyorFormBtn.addEventListener('click', () => {
    if (!hasModulePermission('sklad.tayyor', 'create')) {
      showToast('Sizda yangi tayyor mahsulot qo‘shish ruxsati yo‘q');
      return;
    }

    const modal = document.getElementById('tayyorModal');
    if (!modal) return;
    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
    const input = modal.querySelector('input[name="shtamp"]');
    if (input) input.focus();
  });
}

// close handlers for tayyor modal
const closeTayyorModalBtn = document.getElementById('closeTayyorModal');
const tayyorModalBackdrop = document.getElementById('tayyorModalBackdrop');
const cancelTayyorModal = document.getElementById('cancelTayyorModal');
if (closeTayyorModalBtn) closeTayyorModalBtn.addEventListener('click', () => {
  const modal = document.getElementById('tayyorModal'); if (modal) { modal.classList.add('hidden'); modal.setAttribute('aria-hidden', 'true'); }
});
if (tayyorModalBackdrop) tayyorModalBackdrop.addEventListener('click', () => {
  const modal = document.getElementById('tayyorModal'); if (modal) { modal.classList.add('hidden'); modal.setAttribute('aria-hidden', 'true'); }
});
if (cancelTayyorModal) cancelTayyorModal.addEventListener('click', () => {
  const modal = document.getElementById('tayyorModal'); if (modal) { modal.classList.add('hidden'); modal.setAttribute('aria-hidden', 'true'); }
}); 
if (balansForm) {
  balansForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const requiredAction = editingBalansId ? 'edit' : 'create';
      if (!hasModulePermission('balans', requiredAction)) {
        showToast('Sizda bu amal uchun ruxsat yo‘q');
        return;
      }

      const payload = formToObject(balansForm);
      const endpoint = editingBalansId ? `/api/balans/${editingBalansId}` : '/api/balans';
      const method = editingBalansId ? 'PUT' : 'POST';
      await api(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      balansForm.reset();
      editingBalansId = null;
      setBalansFormMode(false);
      setBalansFormVisible(false);
      await Promise.all([loadBalansRows(), loadBalansStats(), loadActivityLogs()]);
    } catch (error) {
      showToast(error.message);
    }
  });
}

if (mijozForm) {
  mijozForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const requiredAction = editingMijozId ? 'edit' : 'create';
      if (!hasModulePermission('mijoz', requiredAction)) {
        showToast('Sizda bu amal uchun ruxsat yo‘q');
        return;
      }

      const payload = formToObject(mijozForm);
      payload.tg = formatUzPhoneInput(payload.tg);
      payload.aloqa = formatUzPhoneInput(payload.aloqa);

      if (!isUzPhoneComplete(payload.tg) || !isUzPhoneComplete(payload.aloqa)) {
        throw new Error('Telefon raqamni to‘liq kiriting: +998 93 922 88 89');
      }

      if (!payload.viloyat || !payload.hudud) {
        throw new Error('Viloyat va Tuman/Shahar ni tanlang');
      }

      payload.hudud = `${payload.viloyat} | ${payload.hudud}`;

      const endpoint = editingMijozId ? `/api/mijoz/${editingMijozId}` : '/api/mijoz';
      const method = editingMijozId ? 'PUT' : 'POST';

      await api(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      mijozForm.reset();
      hydrateMijozHududSelect('');
      applyMijozPhonePrefix();
      editingMijozId = null;
      setMijozFormMode(false);
      closeMijozModal();
      await refreshAll();
    } catch (error) {
      showToast(error.message);
    }
  });
}

if (ordersForm) {
  ordersForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const requiredAction = editingOrdersId ? 'edit' : 'create';
      if (!hasModulePermission('buyurtmalar', requiredAction)) {
        showToast('Sizda bu amal uchun ruxsat yo‘q');
        return;
      }

      const payload = formToObject(ordersForm);
      const endpoint = editingOrdersId ? `/api/orders/${editingOrdersId}` : '/api/orders';
      const method = editingOrdersId ? 'PUT' : 'POST';
      await api(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      ordersForm.reset();
      editingOrdersId = null;
      setOrdersFormMode(false);
      setOrdersFormVisible(false);
      await Promise.all([loadOrdersRows(), loadActivityLogs()]);
    } catch (error) {
      showToast(error.message);
    }
  });
}

const dona = document.getElementById('dona');
const narx = document.getElementById('narx');
const umumiy = document.getElementById('umumiy');

function recalcUmumiy() {
  const d = Number(dona.value || 0);
  const n = Number(narx.value || 0);
  umumiy.value = (d * n).toFixed(2);
}

if (dona && narx && umumiy) {
  dona.addEventListener('input', recalcUmumiy);
  narx.addEventListener('input', recalcUmumiy);
}

async function initAuthState() {
  // Try localStorage first, then sessionStorage as a fallback (preserve login across refreshes)
  let savedUser = null;
  try { savedUser = localStorage.getItem(AUTH_STORAGE_KEY) || sessionStorage.getItem(AUTH_STORAGE_KEY); } catch (e) { savedUser = null; }
  // fallback to cookie if storages are cleared
  if (!savedUser) {
    try { savedUser = getAuthCookie(); } catch (e) { /* ignore */ }
  }

  if (!savedUser) {
    // No persisted identity — show login
    loginScreen.classList.remove('hidden');
    app.classList.add('hidden');
    return;
  }

  // Restore UI state from persisted identity
  currentUser = savedUser;
  try {
    const profile = await api(`/api/auth/profile?username=${encodeURIComponent(savedUser)}`);
    setCurrentUserAccess(profile.role, profile.permissions);
  } catch (error) {
    console.error(error);
    setCurrentUserAccess('', {});
  }

  applyAccessControlUI();
  updateProfileName();
  loginScreen.classList.add('hidden');
  app.classList.remove('hidden');
  const desiredSection = getSavedSectionId();
  showSection(canOpenSection(desiredSection) ? desiredSection : getFirstAllowedSection());

  try {
    await refreshAll();
  } catch (error) {
    // Do NOT force logout on refresh errors (network/server hiccups).
    // Keep the user signed in and show a non-blocking error.
    console.error('refreshAll failed during initAuthState:', error);
    showToast('Baʼzi maʼlumotlarni yuklashda xatolik — sahifani yangilang yoki keyinroq qayta urinib ko‘ring');
  }
}

setAccessView('users');
initSidebarState();
initThemeState();
initAuthState();
hydrateMijozViloyatSelect();
hydrateMijozHududSelect('');
applyMijozPhonePrefix();
updateProfileName();
updateClock();
updateWeather();
setInterval(updateClock, 1000);
setInterval(updateWeather, 15 * 60 * 1000);

/* ========================================
   Dashboard & Analytics Functions
   ======================================== */

// Dashboard stats elements
const dashKirimSum = document.getElementById('dashKirimSum');
const dashMijozCount = document.getElementById('dashMijozCount');
const dashOrderCount = document.getElementById('dashOrderCount');
const dashSkladKirimCount = document.getElementById('dashSkladKirimCount');
const dashYarimCount = document.getElementById('dashYarimCount');
const dashTayyorCount = document.getElementById('dashTayyorCount');
const dashActivityCount = document.getElementById('dashActivityCount');
const dashTotalTurnover = document.getElementById('dashTotalTurnover');

// Chart instances
let kirimChiqimChartInstance = null;
let mijozRegionChartInstance = null;
let buyurtmaTypeChartInstance = null;
let skladChartInstance = null;
let monthlyTrendChartInstance = null;
let activityChartInstance = null;
let paymentMethodChartInstance = null;

// Analytics stats elements
const analyticsKirimSumma = document.getElementById('analyticsKirimSumma');
const analyticsKirimMonth = document.getElementById('analyticsKirimMonth');
const analyticsTonnaTotal = document.getElementById('analyticsTonnaTotal');
const analyticsTonnaRemaining = document.getElementById('analyticsTonnaRemaining');
const analyticsTonnaUsed = document.getElementById('analyticsTonnaUsed');
const analyticsTonnaPercent = document.getElementById('analyticsTonnaPercent');
const analyticsListTotal = document.getElementById('analyticsListTotal');
const analyticsListYarim = document.getElementById('analyticsListYarim');
const analyticsTayyorDona = document.getElementById('analyticsTayyorDona');
const analyticsTayyorSumma = document.getElementById('analyticsTayyorSumma');
const analyticsChiqibKetgan = document.getElementById('analyticsChiqibKetgan');
const analyticsChiqibMonth = document.getElementById('analyticsChiqibMonth');
const analyticsChiqimSumma = document.getElementById('analyticsChiqimSumma');
const analyticsChiqimMonth = document.getElementById('analyticsChiqimMonth');
const analyticsFoyda = document.getElementById('analyticsFoyda');
const analyticsFoydaPercent = document.getElementById('analyticsFoydaPercent');

// Load Analytics Stats
async function loadAnalyticsStats() {
  try {
    // Current month
    const currentMonth = new Date().toISOString().substring(0, 7); // YYYY-MM
    
    // Load balans data
    const balansData = await api('/api/balans/stats?archived=0');
    
    const totalKirim = balansData.kirim || 0;
    const totalChiqim = balansData.chiqim || 0;
    
    // Update stats
    if (analyticsKirimSumma) analyticsKirimSumma.textContent = formatCurrency(totalKirim);
    if (analyticsChiqimSumma) analyticsChiqimSumma.textContent = formatCurrency(totalChiqim);
    
    // Foyda
    const foyda = totalKirim - totalChiqim;
    const foydaPercent = totalKirim > 0 ? ((foyda / totalKirim) * 100).toFixed(1) : 0;
    if (analyticsFoyda) analyticsFoyda.textContent = formatCurrency(foyda);
    if (analyticsFoydaPercent) {
      analyticsFoydaPercent.textContent = (foyda >= 0 ? '+' : '') + foydaPercent + '%';
      analyticsFoydaPercent.style.color = foyda >= 0 ? 'var(--success)' : 'var(--danger)';
    }
    
    // Load sklad kirim data
    const skladKirimData = await api('/api/sklad/kirim?archived=0');
    const skladRows = skladKirimData.rows || [];
    
    const totalTonna = skladRows.reduce((sum, r) => sum + (Number(r.tonna) || 0), 0);
    const usedTonna = skladRows.reduce((sum, r) => sum + (Number(r.used_tonna) || 0), 0);
    const remainingTonna = totalTonna - usedTonna;
    const tonnaPercent = totalTonna > 0 ? ((usedTonna / totalTonna) * 100).toFixed(1) : 0;
    
    if (analyticsTonnaTotal) analyticsTonnaTotal.textContent = totalTonna.toFixed(2) + ' т';
    if (analyticsTonnaRemaining) analyticsTonnaRemaining.textContent = remainingTonna.toFixed(2) + ' т';
    if (analyticsTonnaUsed) analyticsTonnaUsed.textContent = usedTonna.toFixed(2) + ' т';
    if (analyticsTonnaPercent) analyticsTonnaPercent.textContent = tonnaPercent + '%';
    
    // Load yarim data
    const yarimData = await api('/api/sklad/yarim?archived=0');
    const yarimRows = yarimData.rows || [];
    const totalListSoni = yarimRows.reduce((sum, r) => sum + (Number(r.list_soni) || 0), 0);
    
    if (analyticsListTotal) analyticsListTotal.textContent = totalListSoni;
    if (analyticsListYarim) analyticsListYarim.textContent = yarimRows.length;
    
    // Load tayyor data
    const tayyorData = await api('/api/sklad/tayyor');
    const tayyorRows = tayyorData.rows || [];
    const totalDona = tayyorRows.reduce((sum, r) => sum + (Number(r.dona) || 0), 0);
    const totalSumma = tayyorRows.reduce((sum, r) => sum + (Number(r.umumiy_narx) || 0), 0);
    
    if (analyticsTayyorDona) analyticsTayyorDona.textContent = totalDona;
    if (analyticsTayyorSumma) analyticsTayyorSumma.textContent = totalSumma.toFixed(0) + ' $';
    
    // Load orders data (chiqib ketgan)
    const ordersData = await api('/api/orders?archived=0');
    const ordersRows = ordersData.rows || [];
    const totalChiqibKetgan = ordersRows.reduce((sum, r) => sum + (Number(r.soni) || 0), 0);
    
    if (analyticsChiqibKetgan) analyticsChiqibKetgan.textContent = totalChiqibKetgan;
    
  } catch (error) {
    console.error('Analytics stats load error:', error);
  }
}

// Format currency
function formatCurrency(amount) {
  return new Intl.NumberFormat('uz-UZ').format(amount) + " so'm";
}

// Load Dashboard Stats
async function loadDashboardStats() {
  try {
    // Load balans stats
    const balansStats = await api('/api/balans/stats?archived=0');
    if (dashKirimSum) {
      dashKirimSum.textContent = formatCurrency(balansStats.kirim);
    }
    if (dashTotalTurnover) {
      dashTotalTurnover.textContent = formatCurrency(balansStats.kirim + balansStats.chiqim);
    }
    
    // Load mijoz count
    const mijozRows = await api('/api/mijoz?archived=0');
    if (dashMijozCount) {
      dashMijozCount.textContent = mijozRows.rows?.length || 0;
    }
    
    // Load orders count
    const ordersRows = await api('/api/orders?archived=0');
    if (dashOrderCount) {
      dashOrderCount.textContent = ordersRows.rows?.length || 0;
    }
    
    // Load sklad kirim count
    const skladKirimRows = await api('/api/sklad/kirim?archived=0');
    if (dashSkladKirimCount) {
      dashSkladKirimCount.textContent = skladKirimRows.rows?.length || 0;
    }
    
    // Load yarim count
    const yarimRows = await api('/api/sklad/yarim?archived=0');
    if (dashYarimCount) {
      dashYarimCount.textContent = yarimRows.rows?.length || 0;
    }
    
    // Load tayyor count
    const tayyorRows = await api('/api/sklad/tayyor');
    if (dashTayyorCount) {
      dashTayyorCount.textContent = tayyorRows.rows?.length || 0;
    }
    
    // Load activity count (today)
    const activityRows = await api('/api/activity-logs');
    const today = new Date().toISOString().split('T')[0];
    const todayActivity = activityRows.rows?.filter(row => 
      row.created_at && row.created_at.startsWith(today)
    ).length || 0;
    if (dashActivityCount) {
      dashActivityCount.textContent = todayActivity;
    }
    
  } catch (error) {
    console.error('Dashboard stats load error:', error);
  }
}

// Analytics: Get date range
function getDateRange(range) {
  const now = new Date();
  let from = new Date();
  let to = now;
  
  switch (range) {
    case 'today':
      from = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      break;
    case 'week':
      from = new Date(now);
      from.setDate(from.getDate() - 7);
      break;
    case 'month':
      from = new Date(now.getFullYear(), now.getMonth(), 1);
      break;
    case 'quarter':
      from = new Date(now.getFullYear(), now.getMonth() - 3, 1);
      break;
    case 'year':
      from = new Date(now.getFullYear(), 0, 1);
      break;
    case 'custom':
      from = new Date(analyticsDateFrom || now);
      to = new Date(analyticsDateTo || now);
      break;
  }
  
  return {
    from: from.toISOString().split('T')[0],
    to: to.toISOString().split('T')[0]
  };
}

// Load Analytics Charts
async function loadAnalyticsCharts() {
  const range = getDateRange(currentAnalyticsRange);
  
  try {
    // Load analytics stats first
    await loadAnalyticsStats();
    
    // Load data for charts
    const [balansData, mijozData, ordersData] = await Promise.all([
      api('/api/balans?archived=0'),
      api('/api/mijoz?archived=0'),
      api('/api/orders?archived=0')
    ]);
    
    // 1. Kirim/Chiqim Bar Chart
    const kirimRows = balansData.rows?.filter(r => r.payment_type === 'Kirim') || [];
    const chiqimRows = balansData.rows?.filter(r => r.payment_type === 'Chiqim') || [];
    
    const kirimTotal = kirimRows.reduce((sum, r) => sum + (Number(r.amount) || 0), 0);
    const chiqimTotal = chiqimRows.reduce((sum, r) => sum + (Number(r.amount) || 0), 0);
    
    renderKirimChiqimChart(kirimTotal, chiqimTotal);
    
    // 2. Mijozlar by Region Pie Chart
    const regionCounts = {};
    (mijozData.rows || []).forEach(m => {
      const region = m.region_city || 'Noma\'lum';
      regionCounts[region] = (regionCounts[region] || 0) + 1;
    });
    
    renderMijozRegionChart(regionCounts);
    
    // 3. Buyurtmalar by Type Doughnut Chart
    const tekisCount = (ordersData.rows || []).filter(r => r.turi === 'tekis').length;
    const reflenkaCount = (ordersData.rows || []).filter(r => r.turi === 'reflenka').length;
    
    renderBuyurtmaTypeChart(tekisCount, reflenkaCount);
    
    // 4. Sklad Qoldiq Chart
    const skladData = await api('/api/sklad/kirim?archived=0');
    const totalTonna = (skladData.rows || []).reduce((sum, r) => sum + (Number(r.tonna) || 0), 0);
    const usedTonna = (skladData.rows || []).reduce((sum, r) => sum + (Number(r.used_tonna) || 0), 0);
    const remainingTonna = totalTonna - usedTonna;
    
    renderSkladChart(totalTonna, usedTonna, remainingTonna);
    
    // 5. Monthly Trend Line Chart
    renderMonthlyTrendChart(balansData.rows || []);
    
    // 6. Activity Chart
    const activityData = await api('/api/activity-logs');
    renderActivityChart(activityData.rows || []);
    
    // 7. Payment Methods Chart
    const paymentMethods = {};
    (balansData.rows || []).forEach(r => {
      const method = r.payment_method || 'Noma\'lum';
      paymentMethods[method] = (paymentMethods[method] || 0) + 1;
    });
    
    renderPaymentMethodChart(paymentMethods);
    
  } catch (error) {
    console.error('Analytics charts load error:', error);
  }
}

// Render Charts
function renderKirimChiqimChart(kirim, chiqim) {
  const ctx = document.getElementById('kirimChiqimChart');
  if (!ctx) return;
  
  if (kirimChiqimChartInstance) {
    kirimChiqimChartInstance.destroy();
  }
  
  kirimChiqimChartInstance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Kirim', 'Chiqim'],
      datasets: [{
        label: 'Summa (so\'m)',
        data: [kirim, chiqim],
        backgroundColor: [
          'rgba(16, 185, 129, 0.8)',
          'rgba(239, 68, 68, 0.8)'
        ],
        borderColor: [
          'rgb(16, 185, 129)',
          'rgb(239, 68, 68)'
        ],
        borderWidth: 2,
        borderRadius: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: { color: 'rgba(0,0,0,0.05)' }
        },
        x: {
          grid: { display: false }
        }
      }
    }
  });
}

function renderMijozRegionChart(regionCounts) {
  const ctx = document.getElementById('mijozRegionChart');
  if (!ctx) return;
  
  if (mijozRegionChartInstance) {
    mijozRegionChartInstance.destroy();
  }
  
  const labels = Object.keys(regionCounts).slice(0, 8);
  const data = Object.values(regionCounts).slice(0, 8);
  const colors = [
    'rgba(124, 58, 237, 0.8)',
    'rgba(16, 185, 129, 0.8)',
    'rgba(245, 158, 11, 0.8)',
    'rgba(59, 130, 246, 0.8)',
    'rgba(236, 72, 153, 0.8)',
    'rgba(6, 182, 212, 0.8)',
    'rgba(239, 68, 68, 0.8)',
    'rgba(107, 114, 128, 0.8)'
  ];
  
  mijozRegionChartInstance = new Chart(ctx, {
    type: 'pie',
    data: {
      labels: labels,
      datasets: [{
        data: data,
        backgroundColor: colors.slice(0, data.length),
        borderWidth: 2,
        borderColor: '#fff'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: { boxWidth: 12, padding: 8, font: { size: 10 } }
        }
      }
    }
  });
}

function renderBuyurtmaTypeChart(tekis, reflenka) {
  const ctx = document.getElementById('buyurtmaTypeChart');
  if (!ctx) return;
  
  if (buyurtmaTypeChartInstance) {
    buyurtmaTypeChartInstance.destroy();
  }
  
  buyurtmaTypeChartInstance = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Tekis', 'Reflenka'],
      datasets: [{
        data: [tekis, reflenka],
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(245, 158, 11, 0.8)'
        ],
        borderWidth: 2,
        borderColor: '#fff'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: { boxWidth: 12, padding: 8, font: { size: 10 } }
        }
      }
    }
  });
}

function renderSkladChart(total, used, remaining) {
  const ctx = document.getElementById('skladChart');
  if (!ctx) return;
  
  if (skladChartInstance) {
    skladChartInstance.destroy();
  }
  
  skladChartInstance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Jami', 'Ishlatilgan', 'Qolgan'],
      datasets: [{
        label: 'Tonna',
        data: [total, used, remaining],
        backgroundColor: [
          'rgba(124, 58, 237, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(16, 185, 129, 0.8)'
        ],
        borderColor: [
          'rgb(124, 58, 237)',
          'rgb(245, 158, 11)',
          'rgb(16, 185, 129)'
        ],
        borderWidth: 2,
        borderRadius: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: { color: 'rgba(0,0,0,0.05)' }
        },
        x: {
          grid: { display: false }
        }
      }
    }
  });
}

function renderMonthlyTrendChart(balansRows) {
  const ctx = document.getElementById('monthlyTrendChart');
  if (!ctx) return;
  
  if (monthlyTrendChartInstance) {
    monthlyTrendChartInstance.destroy();
  }
  
  // Group by month
  const monthlyData = {};
  (balansRows || []).forEach(r => {
    const month = (r.payment_date || '').substring(0, 7); // YYYY-MM
    if (!monthlyData[month]) {
      monthlyData[month] = { kirim: 0, chiqim: 0 };
    }
    if (r.payment_type === 'Kirim') {
      monthlyData[month].kirim += Number(r.amount) || 0;
    } else {
      monthlyData[month].chiqim += Number(r.amount) || 0;
    }
  });
  
  const labels = Object.keys(monthlyData).slice(-6);
  const kirimData = labels.map(m => monthlyData[m].kirim);
  const chiqimData = labels.map(m => monthlyData[m].chiqim);
  
  monthlyTrendChartInstance = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [
        {
          label: 'Kirim',
          data: kirimData,
          borderColor: 'rgb(16, 185, 129)',
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
          fill: true,
          tension: 0.4
        },
        {
          label: 'Chiqim',
          data: chiqimData,
          borderColor: 'rgb(239, 68, 68)',
          backgroundColor: 'rgba(239, 68, 68, 0.1)',
          fill: true,
          tension: 0.4
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top',
          labels: { boxWidth: 12, padding: 8, font: { size: 10 } }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: { color: 'rgba(0,0,0,0.05)' }
        },
        x: {
          grid: { display: false }
        }
      }
    }
  });
}

function renderActivityChart(activityRows) {
  const ctx = document.getElementById('activityChart');
  if (!ctx) return;
  
  if (activityChartInstance) {
    activityChartInstance.destroy();
  }
  
  // Group by day of week
  const dayNames = ['Ya', 'Du', 'Se', 'Cho', 'Pa', 'Ju', 'Sha'];
  const dayCounts = [0, 0, 0, 0, 0, 0, 0];
  
  (activityRows || []).forEach(r => {
    const date = new Date(r.created_at);
    if (!isNaN(date.getDay())) {
      dayCounts[date.getDay()]++;
    }
  });
  
  activityChartInstance = new Chart(ctx, {
    type: 'radar',
    data: {
      labels: dayNames,
      datasets: [{
        label: 'Faollik',
        data: dayCounts,
        backgroundColor: 'rgba(124, 58, 237, 0.2)',
        borderColor: 'rgb(124, 58, 237)',
        pointBackgroundColor: 'rgb(124, 58, 237)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgb(124, 58, 237)'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        r: {
          beginAtZero: true,
          grid: { color: 'rgba(0,0,0,0.05)' }
        }
      }
    }
  });
}

function renderPaymentMethodChart(paymentMethods) {
  const ctx = document.getElementById('paymentMethodChart');
  if (!ctx) return;
  
  if (paymentMethodChartInstance) {
    paymentMethodChartInstance.destroy();
  }
  
  const labels = Object.keys(paymentMethods);
  const data = Object.values(paymentMethods);
  const colors = [
    'rgba(124, 58, 237, 0.8)',
    'rgba(16, 185, 129, 0.8)',
    'rgba(245, 158, 11, 0.8)',
    'rgba(59, 130, 246, 0.8)',
    'rgba(236, 72, 153, 0.8)'
  ];
  
  paymentMethodChartInstance = new Chart(ctx, {
    type: 'pie',
    data: {
      labels: labels,
      datasets: [{
        data: data,
        backgroundColor: colors.slice(0, data.length),
        borderWidth: 2,
        borderColor: '#fff'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: { boxWidth: 12, padding: 8, font: { size: 10 } }
        }
      }
    }
  });
}

// Analytics tab switcher
if (miniTabs) {
  miniTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      miniTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      const view = tab.dataset.view;
      const statsGrid = document.getElementById('dashboardStatsGrid');
      const quickActions = document.getElementById('dashboardQuickActions');
      const analyticsPanel = document.getElementById('analyticsPanel');
      
      if (view === 'analytics') {
        if (statsGrid) statsGrid.classList.add('hidden');
        if (quickActions) quickActions.classList.add('hidden');
        if (analyticsPanel) analyticsPanel.classList.remove('hidden');
        loadAnalyticsCharts();
      } else {
        if (statsGrid) statsGrid.classList.remove('hidden');
        if (quickActions) quickActions.classList.remove('hidden');
        if (analyticsPanel) analyticsPanel.classList.add('hidden');
      }
    });
  });
}

// Analytics filter handlers
const analyticsTimeRange = document.getElementById('analyticsTimeRange');
const customDateFromLabel = document.getElementById('customDateFromLabel');
const customDateToLabel = document.getElementById('customDateToLabel');
const analyticsDateFromInput = document.getElementById('analyticsDateFrom');
const analyticsDateToInput = document.getElementById('analyticsDateTo');
const analyticsApplyFilter = document.getElementById('analyticsApplyFilter');
const analyticsResetFilter = document.getElementById('analyticsResetFilter');

if (analyticsTimeRange) {
  analyticsTimeRange.addEventListener('change', (e) => {
    currentAnalyticsRange = e.target.value;
    const isCustom = currentAnalyticsRange === 'custom';
    if (customDateFromLabel) customDateFromLabel.classList.toggle('hidden', !isCustom);
    if (customDateToLabel) customDateToLabel.classList.toggle('hidden', !isCustom);
  });
}

if (analyticsDateFromInput) {
  analyticsDateFromInput.addEventListener('change', (e) => {
    analyticsDateFrom = e.target.value;
  });
}

if (analyticsDateToInput) {
  analyticsDateToInput.addEventListener('change', (e) => {
    analyticsDateTo = e.target.value;
  });
}

if (analyticsApplyFilter) {
  analyticsApplyFilter.addEventListener('click', () => {
    loadAnalyticsCharts();
    showToast('Filtrlar qo\'llandi');
  });
}

if (analyticsResetFilter) {
  analyticsResetFilter.addEventListener('click', () => {
    currentAnalyticsRange = 'month';
    analyticsDateFrom = '';
    analyticsDateTo = '';
    if (analyticsTimeRange) analyticsTimeRange.value = 'month';
    if (customDateFromLabel) customDateFromLabel.classList.add('hidden');
    if (customDateToLabel) customDateToLabel.classList.add('hidden');
    loadAnalyticsCharts();
    showToast('Filtrlar tozalandi');
  });
}

// Quick action handlers - Fixed to work properly
document.querySelectorAll('.quick-action-card').forEach(card => {
  card.addEventListener('click', () => {
    const action = card.dataset.action;
    
    // Switch to dashboard view first
    const statsGrid = document.getElementById('dashboardStatsGrid');
    const quickActionsDiv = document.getElementById('dashboardQuickActions');
    const analyticsPanel = document.getElementById('analyticsPanel');
    
    if (statsGrid) statsGrid.classList.remove('hidden');
    if (quickActionsDiv) quickActionsDiv.classList.remove('hidden');
    if (analyticsPanel) analyticsPanel.classList.add('hidden');
    
    // Update mini tabs
    const miniTabs = document.querySelectorAll('.dashboard-mini-tabs .mini-tab');
    miniTabs.forEach(t => t.classList.remove('active'));
    if (miniTabs.length > 0) miniTabs[0].classList.add('active');
    
    // Now trigger the action after a small delay
    setTimeout(() => {
      switch (action) {
        case 'new-mijoz':
          const openMijozBtn = document.getElementById('openAddMijozModal');
          if (openMijozBtn) openMijozBtn.click();
          break;
        case 'new-balans':
          const openBalansBtn = document.getElementById('openBalansNewPayment');
          if (openBalansBtn) openBalansBtn.click();
          break;
        case 'new-order':
          const openOrderBtn = document.getElementById('openOrdersNewModal');
          if (openOrderBtn) openOrderBtn.click();
          break;
        case 'new-kirim':
          const openKirimBtn = document.getElementById('openKirimModal');
          if (openKirimBtn) openKirimBtn.click();
          break;
      }
    }, 100);
  });
});

// Refresh dashboard stats after data changes
async function refreshDashboard() {
  await loadDashboardStats();
}

// Add refreshDashboard to existing refreshAll function
const originalRefreshAll = window.refreshAll;
window.refreshAll = async function() {
  if (originalRefreshAll) {
    await originalRefreshAll();
  }
  await refreshDashboard();
};
