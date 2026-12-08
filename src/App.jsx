import React, { useState, useEffect, useRef } from 'react';
import {
  Car,
  MapPin,
  Navigation,
  PenTool,
  FileText,
  Download,
  Upload,
  Trash2,
  Play,
  Square,
  Fuel,
  RotateCcw,
  Printer,
  Search,
  Crosshair,
  Moon,
  Sun,
  ExternalLink,
  Compass,
  Receipt,
  CheckCircle2,
  Clock,
  Camera,
  Loader2,
  Sparkles,
  AlertCircle,
  Plus,
  Languages,
  X,
  CheckCheck,
  Calendar,
  Scale,
  Share2,
  Copy,
  Check,
  Eye,
  BarChart3
} from 'lucide-react';

// Custom Maersk-inspired 7-Pointed Star Emblem SVG
const MaerskStarLogo = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect width="64" height="64" rx="14" fill="#42B0D5" />
    <g transform="translate(32,32)" fill="#FFFFFF">
      {[0, 51.43, 102.86, 154.29, 205.71, 257.14, 308.57].map((angle, idx) => (
        <polygon
          key={idx}
          points="0,-22 3.4,-6.2 0,-3.5 -3.4,-6.2"
          transform={`rotate(${angle})`}
        />
      ))}
      <circle cx="0" cy="0" r="3.2" fill="#42B0D5" />
    </g>
  </svg>
);

const TRANSLATIONS = {
  mm: {
    appName: 'Maersk Drive Track',
    appSubtitle: '၈ ကီလိုမီတာ = ၁ လီတာ • Weekly Report • ဆီဖိုးတောင်း',
    tabTracker: 'ခရီးစဉ်',
    tabLogs: 'KM မှတ်တမ်း',
    tabWeekly: 'အပတ်ချုပ်',
    tabClaims: 'ဆီဖိုး',
    tabNav: 'မြေပုံ',
    bottomDrive: 'ခရီးစဉ်',
    bottomKm: 'KM မှတ်တမ်း',
    bottomWeekly: 'Weekly',
    bottomClaims: 'ဆီဖိုး',
    bottomMaps: 'မြေပုံ',
    todayDistance: 'ယနေ့ အကွာအဝေး',
    todayFuel: 'ယနေ့ ကုန်ဆီ',
    kmUnit: 'ကီလို',
    litersUnit: 'လီတာ',
    refreshGps: 'GPS ပြန်ယူမည်',
    locating: 'ရှာနေသည်...',
    activeTrip: 'ခရီးစဉ် သွားနေဆဲ',
    startNewTrip: 'ခရီးစဉ် အသစ်စတင်မည်',
    loggingActive: 'မှတ်တမ်းယူနေသည်',
    startKmLabel: 'စတင် ကီလိုမီတာ (Start KM)',
    startKmPlaceholder: 'ဥပမာ - 45280',
    routeCategory: 'ခရီးစဉ် လမ်းကြောင်းအမျိုးအစား',
    salesPassenger: 'လိုက်ပါသူ (Sales)',
    passengerPlaceholder: 'ဥပမာ - ကိုအောင်',
    targetDestination: 'ရောက်မည့်နေရာ (Destination)',
    destPlaceholder: 'ဥပမာ - Myanmar Plaza',
    startTripBtn: 'ခရီးစဉ် စတင်မည်',
    tripCategoryLbl: 'ခရီးစဉ်အမျိုးအစား:',
    startKmLbl: 'စတင် KM:',
    startTimeLbl: 'စတင်ချိန်:',
    openGoogleMapsForDest: 'Google Maps ဖြင့် လမ်းကြောင်းကြည့်ရန်',
    endKmLabel: 'အဆုံး ကီလိုမီတာ (End KM)',
    endKmPlaceholder: 'ထက် ပိုများရမည်',
    distanceTravelled: 'သွားခဲ့သော အကွာအဝေး:',
    fuelConsumed: 'ကုန်ကျမည့် ဆီ (8 km/L):',
    purposeLabel: 'အကြောင်းအရာ / မှတ်ချက်',
    purposePlaceholder: 'ဥပမာ - Client Visit',
    signatureLabel: 'လိုက်ပါသူ လက်မှတ် (မထိုးလည်း နောက်မှစုထိုးနိုင်သည်)',
    clearBtn: 'ပြန်ဖျက်မည်',
    signPlaceholder: 'ဤနေရာကျယ်ကျယ်တွင် လက်မှတ်ထိုးပါ',
    endTripBtn: 'ခရီးစဉ် ပြီးဆုံးပြီး သိမ်းဆည်းမည်',
    monthlySummaryTitle: 'လချုပ် စာရင်း (Monthly Summary)',
    allMonthsOpt: 'အားလုံး (All Months)',
    estFuelLbl: '8 km/L တွက်ဆီ',
    voucherFuelLbl: 'ဘောက်ချာဆီ',
    diffFuelLbl: 'ခြားနားချက်',
    backupExportBtn: 'Backup ထုတ်မည်',
    backupImportBtn: 'Backup ပြန်သွင်းမည်',
    weeklyReportTitle: 'အပတ်စဉ် အစီရင်ခံစာ (Weekly Report)',
    selectWeekLbl: 'ရက်သတ္တပတ် ရွေးရန်',
    shareLinkBtn: 'Share Link ကူးမည်',
    linkCopiedMsg: 'Share Link ကူးယူပြီးပါပြီ! Viber / Telegram မှ ပို့နိုင်ပါပြီ',
    shareSummaryTextBtn: 'စာသားဖြင့် Share မည်',
    previewSharedBtn: 'သူများမြင်ရမည့်ပုံ ကြည့်ရန်',
    sharedBannerTitle: 'Maersk Drive Track — မျှဝေထားသော အပတ်စဉ် အစီရင်ခံစာ (Read-Only)',
    exitSharedBtn: 'မိမိ App သို့ ပြန်သွားမည်',
    weeklyTripsCount: 'စုစုပေါင်း ခရီးစဉ်',
    weeklyTotalKm: 'အပတ်စဉ် စုစုပေါင်း KM',
    weeklyEstFuel: '8 km/L တွက်ဆီ',
    weeklyClaimedAmt: 'အပတ်စဉ် ဆီဖိုးစုစုပေါင်း',
    weeklyTripTableTitle: 'အပတ်စဉ် ခရီးစဉ် အသေးစိတ်စာရင်း',
    weeklyClaimTableTitle: 'အပတ်စဉ် ဆီဘောက်ချာ စာရင်း',
    noWeeklyData: 'ရွေးထားသော အပတ်အတွက် မှတ်တမ်း မရှိသေးပါ။',
    searchKmPlaceholder: 'အမည်၊ နေရာ၊ နေ့စွဲ ရှာရန်...',
    noKmLogs: 'ကီလိုမီတာ မှတ်တမ်း မရှိသေးပါ။ ခရီးစဉ်များ စတင်လိုက်ပါ။',
    fromLbl: 'စတင်ရာ:',
    toLbl: 'ရောက်တဲ့နေရာ:',
    passengerCap: 'လိုက်ပါသူ:',
    purposeCap: 'အကြောင်းအရာ:',
    memberSig: 'Sales အဖွဲ့ဝင် လက်မှတ်',
    sigPendingBadge: 'လက်မှတ်မထိုးရသေး (နောက်မှထိုးရန်)',
    sigSignedBadge: '✓ လက်မှတ်ထိုးပြီး',
    signNowBtn: 'လက်မှတ်ထိုးမည်',
    batchSignBtn: 'လက်မှတ်စုထိုးမည်',
    editSigBtn: 'ပြန်ထိုးမည်',
    sigModalTitle: 'ခရီးစဉ် လက်မှတ်ထိုးရန်',
    saveSigBtn: 'လက်မှတ် သိမ်းဆည်းမည်',
    saveAndNextBtn: 'သိမ်းပြီး နောက်တစ်ခုထိုးမည်',
    cancelBtn: 'ပိတ်မည်',
    pendingSigFilter: 'လက်မှတ်ကျန်',
    openGoogleMaps: 'Google Maps ဖွင့်မည်',
    deleteBtn: 'ဖျက်မည်',
    pendingTitle: 'မရသေး (Pending)',
    claimedTitle: 'ရပြီး (Claimed)',
    vouchersUnit: 'ဘောက်ချာ',
    addClaimTitle: 'ဆီဘောက်ချာ အသစ်သွင်းရန်',
    photoVoucherBadge: 'Puter AI + ဘောက်ချာ',
    receiptPhotoLbl: 'ဘောက်ချာပုံ ရိုက်တင်ရန် (Puter AI မှ အလိုအလျောက်ဖတ်မည်)',
    pickGalleryBtn: 'ပုံရွေးမည်',
    takePhotoBtn: 'ကင်မရာရိုက်မည်',
    scanningReceipt: 'Puter AI ဖြင့် ဘောင်ချာဖတ်နေပါသည်...',
    scanSuccessMsg: 'Puter AI မှ ဘောင်ချာအချက်အလက်များ ဖတ်ယူပြီးပါပြီ',
    reScanBtn: 'AI ပြန်ဖတ်မည်',
    stationLbl: 'ဆိုင်အမည်',
    stationPlaceholder: 'ဥပမာ - MAX ENERGY',
    dateLbl: 'နေ့စွဲ',
    voucherLbl: 'ဘောက်ချာနံပါတ်',
    voucherPlaceholder: 'ဥပမာ - H 11 20261201-0009',
    fuelAndCarLbl: 'ဆီအမျိုးအစား & ကားနံပါတ်',
    litersLbl: 'လီတာ (Liters)',
    pricePerLiterLbl: '၁ လီတာဈေး',
    totalMmkLbl: 'စုစုပေါင်း (MMK)',
    claimStatusLbl: 'ငွေရရှိမှု အခြေအနေ',
    statusPendingOpt: 'မရသေး (Pending)',
    statusClaimedOpt: 'ရပြီး (Claimed)',
    notesLbl: 'မှတ်ချက်',
    notesPlaceholder: 'ဥပမာ - ရုံးတင်ပြီး',
    saveClaimBtn: 'ဆီဖိုးမှတ်တမ်း သိမ်းဆည်းမည်',
    searchClaimPlaceholder: 'ဆိုင်အမည်၊ ဘောက်ချာ၊ နေ့စွဲ ရှာရန်...',
    filterAll: 'အားလုံး',
    filterPending: 'မရသေး',
    filterClaimed: 'ရပြီး',
    noClaims: 'ဆီဖိုးတောင်းခံမှု မှတ်တမ်း မရှိသေးပါ။',
    badgeClaimed: '✓ ရပြီး (Claimed)',
    badgePending: '⏳ မရသေး (Pending)',
    claimedDateLbl: 'ငွေပြန်ရသည့်နေ့:',
    markAsPending: 'မရသေးသို့ ပြန်ပြောင်းရန်',
    markAsClaimed: 'ရပြီး (Mark Claimed)',
    closePreview: 'ပိတ်ရန် မျက်နှာပြင်ကို နှိပ်ပါ',
    currentGpsOrigin: 'လက်ရှိ GPS တည်နေရာ',
    openCurrentInMaps: 'လက်ရှိနေရာကို Google Maps တွင် ကြည့်ရန်',
    customRouteTitle: 'လမ်းကြောင်း ကိုယ်တိုင်ရှာရန်',
    drivingMode: 'ကားမောင်းလမ်းကြောင်း',
    customDestPlaceholder: 'သွားလိုသည့် နေရာရိုက်ပါ (ဥပမာ - Myanmar Plaza)',
    startGoogleMapsNav: 'Google Maps ဖြင့် လမ်းညွှန်စတင်မည်',
    presetsTitle: 'ရန်ကုန် အမြန်သွားနေရာများ (နှိပ်ပါ)',
    gpsGuideTitle: '📍 တည်နေရာ (Location) ဖွင့်ရန် လိုအပ်ပါသည်',
    gpsGuideSteps:
      '၁။ Browser Address Bar ဘေးရှိ Lock (🔒) သို့မဟုတ် Info icon ကို နှိပ်ပြီး Location ကို Allow ပြောင်းပါ။ ၂။ ထို့နောက် အောက်ပါ ခလုတ်ကို နှိပ်ပါ။',
    requestGpsAgain: 'GPS ခွင့်ပြုချက် ပြန်တောင်းမည်',
    alertInvalidStartKm: 'ကျေးဇူးပြု၍ စတင် ကီလိုမီတာ (Odometer Reading) ကို အမှန်ထည့်ပါ။',
    alertInvalidEndKm: 'အဆုံး ကီလိုမီတာသည် စတင် ကီလိုမီတာထက် ပိုများရပါမည်။',
    alertMissingPassenger: 'လိုက်ပါသူ (Sales Team Member) အမည် ထည့်ပါ။',
    alertMissingModalSignature: 'ကျေးဇူးပြု၍ လက်မှတ်အရင်ထိုးပါ။',
    alertTripSaved: (km, l, signed) =>
      `ခရီးစဉ် သိမ်းဆည်းပြီးပါပြီ!\nအကွာအဝေး: ${km} KM\nကုန်ကျခဲ့သော ဆီ: ${l} လီတာ (L)\nလက်မှတ်: ${signed ? 'ထိုးပြီး' : 'နောက်မှစုထိုးရန် မှတ်ထားသည်'}`,
    alertNoLogsExport: 'ထုတ်ယူရန် မှတ်တမ်း မရှိသေးပါ။',
    alertMissingAmount: 'ကျေးဇူးပြု၍ ကျသင့်ငွေ (MMK) ထည့်သွင်းပါ။',
    alertClaimSaved: 'ဆီဖိုးတောင်းခံမှု မှတ်တမ်း သိမ်းဆည်းပြီးပါပြီ။',
    alertBackupRestored: 'Backup မှတ်တမ်းများ ပြန်လည်ထည့်သွင်းပြီးပါပြီ။',
    alertBackupInvalid: 'Backup ဖိုင်ပုံစံ မမှန်ပါ။',
    confirmDeleteLog: 'ဒီမှတ်တမ်းကို ဖျက်ရန် သေချာပါသလား?',
    confirmDeleteClaim: 'ဒီဆီဘောက်ချာ မှတ်တမ်းကို ဖျက်ရန် သေချာပါသလား?',
    gpsFallbackErr: 'GPS ခွင့်ပြုချက် မရသေးပါ၊ အောက်ပါ ခလုတ်ကို နှိပ်၍ ပြန်တောင်းပါ။',
    gpsUnsupportedErr: 'ဤ Browser တွင် GPS မရပါ၊ ရန်ကုန် ပုံမှန်တည်နေရာကို ပြထားသည်။'
  },
  en: {
    appName: 'Maersk Drive Track',
    appSubtitle: '8 km / L • Weekly Report • Fuel Claims',
    tabTracker: 'Tracker',
    tabLogs: 'KM Log',
    tabWeekly: 'Weekly',
    tabClaims: 'Claims',
    tabNav: 'Maps',
    bottomDrive: 'Drive',
    bottomKm: 'KM Log',
    bottomWeekly: 'Weekly',
    bottomClaims: 'Claims',
    bottomMaps: 'Maps',
    todayDistance: 'Today Distance',
    todayFuel: 'Today Fuel Used',
    kmUnit: 'KM',
    litersUnit: 'Liters',
    refreshGps: 'Refresh GPS',
    locating: 'Locating...',
    activeTrip: 'Active Trip Logging',
    startNewTrip: 'Start New Trip',
    loggingActive: 'LOGGING ACTIVE',
    startKmLabel: 'Start Odometer Reading (KM)',
    startKmPlaceholder: 'e.g. 45280',
    routeCategory: 'Trip Route Category',
    salesPassenger: 'Sales Passenger',
    passengerPlaceholder: 'e.g. Ko Aung',
    targetDestination: 'Target Destination',
    destPlaceholder: 'e.g. Myanmar Plaza',
    startTripBtn: 'Start Trip Tracking',
    tripCategoryLbl: 'Trip Category:',
    startKmLbl: 'Start KM:',
    startTimeLbl: 'Start Time:',
    openGoogleMapsForDest: 'Open Google Maps Route',
    endKmLabel: 'End Odometer Reading (KM)',
    endKmPlaceholder: 'Must be greater than',
    distanceTravelled: 'Distance Travelled:',
    fuelConsumed: 'Fuel Consumed (8 km/L):',
    purposeLabel: 'Purpose / Notes',
    purposePlaceholder: 'e.g. Client Visit',
    signatureLabel: 'Passenger Signature (Optional now, sign later in batch)',
    clearBtn: 'Clear',
    signPlaceholder: 'Sign here in wide pad',
    endTripBtn: 'Complete Trip & Save Log',
    monthlySummaryTitle: 'Monthly Summary',
    allMonthsOpt: 'All Months',
    estFuelLbl: '8 km/L Est. Fuel',
    voucherFuelLbl: 'Voucher Fuel',
    diffFuelLbl: 'Variance',
    backupExportBtn: 'Export Backup',
    backupImportBtn: 'Import Backup',
    weeklyReportTitle: 'Weekly Report',
    selectWeekLbl: 'Select Week',
    shareLinkBtn: 'Copy Share Link',
    linkCopiedMsg: 'Share Link copied! Anyone with this link can view the report.',
    shareSummaryTextBtn: 'Share Text',
    previewSharedBtn: 'Preview Public View',
    sharedBannerTitle: 'Maersk Drive Track — Shared Weekly Report (Read-Only)',
    exitSharedBtn: 'Back to My App',
    weeklyTripsCount: 'Total Trips',
    weeklyTotalKm: 'Weekly Distance',
    weeklyEstFuel: '8 km/L Fuel',
    weeklyClaimedAmt: 'Weekly Fuel Cost',
    weeklyTripTableTitle: 'Weekly Trip Breakdown',
    weeklyClaimTableTitle: 'Weekly Fuel Vouchers',
    noWeeklyData: 'No trips or fuel claims recorded for this week.',
    searchKmPlaceholder: 'Search passenger, destination, date...',
    noKmLogs: 'No trip logs yet. Start a trip to record mileage.',
    fromLbl: 'From:',
    toLbl: 'To:',
    passengerCap: 'PASSENGER:',
    purposeCap: 'PURPOSE:',
    memberSig: 'Sales Member Signature',
    sigPendingBadge: 'Unsigned (Sign later)',
    sigSignedBadge: '✓ Signed',
    signNowBtn: 'Sign Now',
    batchSignBtn: 'Batch Sign',
    editSigBtn: 'Re-sign',
    sigModalTitle: 'Passenger Signature',
    saveSigBtn: 'Save Signature',
    saveAndNextBtn: 'Save & Next',
    cancelBtn: 'Cancel',
    pendingSigFilter: 'Unsigned',
    openGoogleMaps: 'Open Google Maps',
    deleteBtn: 'Delete',
    pendingTitle: 'Pending Claim',
    claimedTitle: 'Claimed / Paid',
    vouchersUnit: 'vouchers',
    addClaimTitle: 'Add Fuel Receipt / Claim',
    photoVoucherBadge: 'Puter AI + Voucher',
    receiptPhotoLbl: 'Receipt Photo (Auto-extracts via Puter AI)',
    pickGalleryBtn: 'Gallery',
    takePhotoBtn: 'Camera',
    scanningReceipt: 'Scanning receipt with Puter AI...',
    scanSuccessMsg: 'Receipt details extracted by Puter AI',
    reScanBtn: 'Re-scan AI',
    stationLbl: 'Station',
    stationPlaceholder: 'e.g. MAX ENERGY',
    dateLbl: 'Date',
    voucherLbl: 'Voucher No',
    voucherPlaceholder: 'e.g. H 11 20261201-0009',
    fuelAndCarLbl: 'Fuel Type & Car No',
    litersLbl: 'Liters',
    pricePerLiterLbl: 'Price / Liter',
    totalMmkLbl: 'Total (MMK)',
    claimStatusLbl: 'Claim Status',
    statusPendingOpt: 'Pending',
    statusClaimedOpt: 'Claimed',
    notesLbl: 'Notes',
    notesPlaceholder: 'e.g. Submitted to office',
    saveClaimBtn: 'Save Fuel Claim',
    searchClaimPlaceholder: 'Search station, voucher, date...',
    filterAll: 'All',
    filterPending: 'Pending',
    filterClaimed: 'Claimed',
    noClaims: 'No fuel reimbursement claims recorded yet.',
    badgeClaimed: '✓ Claimed',
    badgePending: '⏳ Pending',
    claimedDateLbl: 'Claimed on:',
    markAsPending: 'Mark as Pending',
    markAsClaimed: 'Mark Claimed',
    closePreview: 'Tap anywhere to close',
    currentGpsOrigin: 'Current GPS Origin',
    openCurrentInMaps: 'Open Current Location in Google Maps',
    customRouteTitle: 'Custom Google Maps Route',
    drivingMode: 'Driving Mode',
    customDestPlaceholder: 'Enter destination (e.g. Myanmar Plaza)',
    startGoogleMapsNav: 'Start Google Maps Navigation',
    presetsTitle: 'One-Tap Yangon Presets',
    gpsGuideTitle: '📍 Location Access Needed in App',
    gpsGuideSteps:
      '1. Tap the Lock (🔒) or Info icon next to the address bar and set Location to Allow. 2. Tap the button below.',
    requestGpsAgain: 'Request GPS Again',
    alertInvalidStartKm: 'Please enter a valid Start Odometer Reading (KM).',
    alertInvalidEndKm: 'End Odometer Reading must be greater than Start Odometer Reading.',
    alertMissingPassenger: 'Please enter the Sales Team Passenger name.',
    alertMissingModalSignature: 'Please draw a signature first.',
    alertTripSaved: (km, l, signed) =>
      `Trip saved!\nDistance: ${km} KM\nFuel used: ${l} Liters (L)\nSignature: ${signed ? 'Signed' : 'Saved for later signing'}`,
    alertNoLogsExport: 'No records available to export.',
    alertMissingAmount: 'Please enter the total amount in MMK.',
    alertClaimSaved: 'Fuel claim saved.',
    alertBackupRestored: 'Backup records restored successfully.',
    alertBackupInvalid: 'Invalid backup JSON file.',
    confirmDeleteLog: 'Delete this trip log?',
    confirmDeleteClaim: 'Delete this fuel claim record?',
    gpsFallbackErr: 'GPS unavailable or blocked; tap the button below to request again.',
    gpsUnsupportedErr: 'Geolocation not supported; using default Yangon location.'
  }
};

// Date & Week Helpers (DD/MM/YYYY)
const parseGBDate = (dateStr) => {
  if (!dateStr) return null;
  const parts = String(dateStr).split('/');
  if (parts.length !== 3) return null;
  const dd = parseInt(parts[0], 10);
  const mm = parseInt(parts[1], 10) - 1;
  const yyyy = parseInt(parts[2].length === 2 ? `20${parts[2]}` : parts[2], 10);
  const d = new Date(yyyy, mm, dd);
  return isNaN(d.getTime()) ? null : d;
};

const formatGBDate = (d) => {
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
};

// Returns Monday YYYY-MM-DD key for any date string
const getWeekMondayKey = (dateStrOrDate) => {
  const d =
    dateStrOrDate instanceof Date ? new Date(dateStrOrDate) : parseGBDate(dateStrOrDate);
  if (!d) return '';
  const day = d.getDay(); // 0 = Sun, 1 = Mon ... 6 = Sat
  const diffToMonday = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diffToMonday);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
};

const formatWeekRangeLabel = (mondayKey) => {
  if (!mondayKey || !mondayKey.includes('-')) return mondayKey;
  const [yyyy, mm, dd] = mondayKey.split('-').map(Number);
  const start = new Date(yyyy, mm - 1, dd);
  const end = new Date(yyyy, mm - 1, dd + 6);
  return `${formatGBDate(start)} – ${formatGBDate(end)}`;
};

const extractMonthKey = (dateStr) => {
  if (!dateStr) return '';
  const parts = String(dateStr).split('/');
  if (parts.length === 3) {
    const mm = parts[1].padStart(2, '0');
    const yyyy = parts[2].length === 2 ? `20${parts[2]}` : parts[2];
    return `${yyyy}-${mm}`;
  }
  return '';
};

const formatMonthLabel = (monthKey) => {
  if (!monthKey || !monthKey.includes('-')) return monthKey;
  const [yyyy, mm] = monthKey.split('-');
  return `${mm}/${yyyy}`;
};

// Unicode-safe Base64 URL encoding/decoding for Shareable Report Links
const encodeSharedPayload = (obj) => {
  const json = JSON.stringify(obj);
  const bytes = new TextEncoder().encode(json);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};

const decodeSharedPayload = (encoded) => {
  let b64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
  while (b64.length % 4) b64 += '=';
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  const json = new TextDecoder().decode(bytes);
  return JSON.parse(json);
};

export default function App() {
  const [lang, setLang] = useState(() => {
    const savedLang = localStorage.getItem('ygn_drivetrack_lang');
    return savedLang === 'en' ? 'en' : 'mm';
  });
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    localStorage.setItem('ygn_drivetrack_lang', lang);
  }, [lang]);

  // Shared Read-Only Report State (when opened via #report=...)
  const [sharedReportData, setSharedReportData] = useState(null);
  const [linkCopied, setLinkCopied] = useState(false);

  const [activeTab, setActiveTab] = useState('tracker');
  const [darkMode, setDarkMode] = useState(true);
  const KM_PER_LITER = 8.0;

  const currentMonthDefault = (() => {
    const now = new Date();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    return `${now.getFullYear()}-${mm}`;
  })();
  const [selectedMonth, setSelectedMonth] = useState(currentMonthDefault);

  const currentWeekDefault = getWeekMondayKey(new Date());
  const [selectedWeek, setSelectedWeek] = useState(currentWeekDefault);

  const [isTripActive, setIsTripActive] = useState(false);
  const [startKm, setStartKm] = useState('');
  const [endKm, setEndKm] = useState('');
  const [tripType, setTripType] = useState('Home Parking to Office');
  const [destination, setDestination] = useState('');
  const [passengerName, setPassengerName] = useState('');
  const [passengerDept] = useState('Sales Team');
  const [purpose, setPurpose] = useState('');
  const [startLocation, setStartLocation] = useState('Near Yankin Township (16.8409, 96.1735)');
  const [startCoords, setStartCoords] = useState(null);
  const [startTime, setStartTime] = useState(null);
  const [signatureData, setSignatureData] = useState(null);

  const [signingLogId, setSigningLogId] = useState(null);
  const [batchQueueIds, setBatchQueueIds] = useState([]);
  const [modalSignatureData, setModalSignatureData] = useState(null);
  const [isModalDrawing, setIsModalDrawing] = useState(false);
  const modalCanvasRef = useRef(null);
  const backupFileInputRef = useRef(null);

  const [currentCoords, setCurrentCoords] = useState({ lat: 16.8409, lng: 96.1735 });
  const [isLocating, setIsLocating] = useState(false);
  const [gpsError, setGpsError] = useState(null);
  const [locationPermission, setLocationPermission] = useState('prompt');

  const [tripLogs, setTripLogs] = useState([]);
  const [filterType, setFilterType] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const [fuelClaims, setFuelClaims] = useState([]);
  const [claimFilter, setClaimFilter] = useState('All');
  const [claimSearch, setClaimSearch] = useState('');
  const [previewReceipt, setPreviewReceipt] = useState(null);
  const [isScanningReceipt, setIsScanningReceipt] = useState(false);
  const [scanError, setScanError] = useState(null);
  const [scanSuccess, setScanSuccess] = useState(false);

  const claimGalleryInputRef = useRef(null);
  const claimCameraInputRef = useRef(null);

  const [claimForm, setClaimForm] = useState({
    date: new Date().toLocaleDateString('en-GB'),
    station: '',
    voucherNo: '',
    carNo: '1Q/1669',
    fuelType: '95 Ron',
    liters: '',
    pricePerLiter: '',
    amountMmk: '',
    status: 'Pending',
    receiptImage: null,
    notes: ''
  });

  const [navDestinationInput, setNavDestinationInput] = useState('');

  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);

  // Detect shared report link from URL hash on load / hashchange
  useEffect(() => {
    const parseHashReport = () => {
      try {
        const hash = window.location.hash || '';
        if (hash.startsWith('#report=')) {
          const encoded = hash.slice('#report='.length);
          const decoded = decodeSharedPayload(encoded);
          if (decoded && Array.isArray(decoded.logs)) {
            setSharedReportData(decoded);
          }
        }
      } catch (err) {
        console.error('Invalid shared report link:', err);
      }
    };

    parseHashReport();
    window.addEventListener('hashchange', parseHashReport);
    return () => window.removeEventListener('hashchange', parseHashReport);
  }, []);

  const yangonTownships = [
    { name: 'Hlaing Township', lat: 16.842, lng: 96.125 },
    { name: 'Kamayut Township', lat: 16.8258, lng: 96.1308 },
    { name: 'Sanchaung Township', lat: 16.8055, lng: 96.136 },
    { name: 'Bahan Township', lat: 16.814, lng: 96.156 },
    { name: 'Yankin Township', lat: 16.835, lng: 96.165 },
    { name: 'Mayangone Township', lat: 16.875, lng: 96.14 },
    { name: 'Insein Township', lat: 16.895, lng: 96.1 },
    { name: 'Hlaingthaya Township', lat: 16.865, lng: 96.055 },
    { name: 'Mingaladon Township', lat: 16.95, lng: 96.135 },
    { name: 'North Okkalapa Township', lat: 16.915, lng: 96.185 },
    { name: 'South Okkalapa Township', lat: 16.853, lng: 96.188 },
    { name: 'Thingangyun Township', lat: 16.82, lng: 96.2 },
    { name: 'Tamwe Township', lat: 16.808, lng: 96.175 },
    { name: 'Pabedan Township', lat: 16.7788, lng: 96.1558 },
    { name: 'Kyauktada Township', lat: 16.7745, lng: 96.1588 },
    { name: 'Latha Township', lat: 16.776, lng: 96.148 },
    { name: 'Lanmadaw Township', lat: 16.777, lng: 96.143 },
    { name: 'Botahtaung Township', lat: 16.775, lng: 96.173 },
    { name: 'Pazundaung Township', lat: 16.785, lng: 96.182 },
    { name: 'Dagon Township', lat: 16.795, lng: 96.15 },
    { name: 'Ahlone Township', lat: 16.788, lng: 96.133 },
    { name: 'Dawbon Township', lat: 16.782, lng: 96.205 },
    { name: 'Thaketa Township', lat: 16.792, lng: 96.215 },
    { name: 'Thanlyin Area', lat: 16.7725, lng: 96.2428 },
    { name: 'Kyauktan / Thilawa Area', lat: 16.6713, lng: 96.2573 }
  ];

  const yangonLocations = [
    { name: 'Home Parking', address: 'Home Parking Location', query: 'Home Parking, Yangon' },
    { name: 'Office', address: 'Office Location, Yangon', query: 'Office, Yangon' },
    { name: 'Junction City', address: 'Bogyoke Aung San Rd, Pabedan', query: 'Junction City, Yangon' },
    { name: 'Myanmar Plaza', address: 'Kaba Aye Pagoda Rd, Bahan', query: 'Myanmar Plaza, Yangon' },
    { name: 'Yangon International Airport', address: 'Mingaladon Township', query: 'Yangon International Airport' },
    { name: 'Thilawa SEZ', address: 'Kyauktan Township', query: 'Thilawa Special Economic Zone, Yangon' },
    { name: 'Sule Square', address: 'Sule Pagoda Rd, Kyauktada', query: 'Sule Square, Yangon' },
    { name: 'Hledan Centre', address: 'Pyay Road, Kamayut', query: 'Hledan Centre, Yangon' },
    { name: 'Star City Thanlyin', address: 'Thanlyin Township', query: 'Star City, Thanlyin, Yangon' },
    { name: 'South Okkalapa Town Hall', address: 'South Okkalapa', query: 'South Okkalapa Township, Yangon' },
    { name: 'Dagon Centre 2', address: 'Pyay Road, Sanchaung', query: 'Dagon Centre 2, Yangon' }
  ];

  const getNearestTownship = (lat, lng) => {
    let best = yangonTownships[0];
    let minDist = Infinity;

    for (const loc of yangonTownships) {
      const dLat = lat - loc.lat;
      const dLng = lng - loc.lng;
      const dist = Math.sqrt(dLat * dLat + dLng * dLng);
      if (dist < minDist) {
        minDist = dist;
        best = loc;
      }
    }

    if (minDist > 0.09) {
      return lang === 'mm' ? 'ရန်ကုန်ဒေသအနီး' : 'Near Yangon Region';
    }
    return lang === 'mm' ? `${best.name} အနီး` : `Near ${best.name}`;
  };

  const formatCoordsLabel = (lat, lng) => {
    const nLat = Number(lat);
    const nLng = Number(lng);
    return `${getNearestTownship(nLat, nLng)} (${nLat.toFixed(4)}, ${nLng.toFixed(4)})`;
  };

  const fetchLiveGPS = () => {
    setIsLocating(true);
    setGpsError(null);

    if (!('geolocation' in navigator)) {
      setGpsError(t.gpsUnsupportedErr);
      setStartLocation(formatCoordsLabel(16.8409, 96.1735));
      setIsLocating(false);
      return;
    }

    const onSuccess = (position) => {
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;
      setCurrentCoords({ lat, lng });
      setLocationPermission('granted');
      setGpsError(null);

      const label = formatCoordsLabel(lat, lng);
      if (!isTripActive) {
        setStartLocation(label);
        setStartCoords({ lat, lng });
      }
      setIsLocating(false);
    };

    const onFinalError = (err) => {
      if (err?.code === 1) {
        setLocationPermission('denied');
      }
      setGpsError(t.gpsFallbackErr);
      const fallbackLat = 16.8409;
      const fallbackLng = 96.1735;
      setCurrentCoords({ lat: fallbackLat, lng: fallbackLng });
      if (!isTripActive) {
        setStartLocation(formatCoordsLabel(fallbackLat, fallbackLng));
        setStartCoords({ lat: fallbackLat, lng: fallbackLng });
      }
      setIsLocating(false);
    };

    navigator.geolocation.getCurrentPosition(
      onSuccess,
      () => {
        navigator.geolocation.getCurrentPosition(
          onSuccess,
          onFinalError,
          { timeout: 15000, maximumAge: 60000, enableHighAccuracy: false }
        );
      },
      { timeout: 12000, maximumAge: 30000, enableHighAccuracy: true }
    );
  };

  useEffect(() => {
    if (navigator.permissions && navigator.permissions.query) {
      navigator.permissions
        .query({ name: 'geolocation' })
        .then((status) => {
          setLocationPermission(status.state);
          status.onchange = () => {
            setLocationPermission(status.state);
            if (status.state === 'granted') {
              setGpsError(null);
              fetchLiveGPS();
            }
          };
        })
        .catch(() => {});
    }
  }, []);

  useEffect(() => {
    try {
      const savedLogs = localStorage.getItem('ygn_fuel_logs_v4');
      if (savedLogs) setTripLogs(JSON.parse(savedLogs));
    } catch (e) {
      console.error(e);
    }

    try {
      const savedClaims = localStorage.getItem('ygn_fuel_claims_v1');
      if (savedClaims) setFuelClaims(JSON.parse(savedClaims));
    } catch (e) {
      console.error(e);
    }

    setStartLocation(formatCoordsLabel(currentCoords.lat, currentCoords.lng));

    try {
      const activeTrip = localStorage.getItem('ygn_active_trip_v4');
      if (activeTrip) {
        const parsed = JSON.parse(activeTrip);
        setIsTripActive(true);
        setStartKm(parsed.startKm);
        setStartTime(parsed.startTime);
        setStartLocation(parsed.startLocation || formatCoordsLabel(currentCoords.lat, currentCoords.lng));
        setStartCoords(parsed.startCoords || currentCoords);
        setDestination(parsed.destination || '');
        setPassengerName(parsed.passengerName || '');
        setTripType(parsed.tripType || 'Home Parking to Office');
      }
    } catch (e) {
      console.error(e);
    }

    fetchLiveGPS();

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        fetchLiveGPS();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  useEffect(() => {
    localStorage.setItem('ygn_fuel_logs_v4', JSON.stringify(tripLogs));
  }, [tripLogs]);

  useEffect(() => {
    localStorage.setItem('ygn_fuel_claims_v1', JSON.stringify(fuelClaims));
  }, [fuelClaims]);

  const handleTripTypeChange = (val) => {
    setTripType(val);
    if (val === 'Home Parking to Office' && !destination) {
      setDestination('Office');
    } else if (val === 'Office to Home Parking' && !destination) {
      setDestination('Home Parking');
    }
  };

  const buildGoogleMapsUrl = (targetLocation) => {
    const cleanTarget = (targetLocation || navDestinationInput || destination || '').trim();
    const hasOrigin = currentCoords && currentCoords.lat && currentCoords.lng;

    if (cleanTarget) {
      const encodedDest = encodeURIComponent(cleanTarget);
      if (hasOrigin) {
        return `https://www.google.com/maps/dir/?api=1&origin=${currentCoords.lat},${currentCoords.lng}&destination=${encodedDest}&travelmode=driving`;
      }
      return `https://www.google.com/maps/dir/?api=1&destination=${encodedDest}&travelmode=driving`;
    }

    if (hasOrigin) {
      return `https://www.google.com/maps/search/?api=1&query=${currentCoords.lat},${currentCoords.lng}`;
    }
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Yangon, Myanmar')}`;
  };

  const handleStartTrip = () => {
    if (!startKm || isNaN(startKm) || Number(startKm) <= 0) {
      alert(t.alertInvalidStartKm);
      return;
    }

    const now = new Date().toISOString();
    setStartTime(now);
    setIsTripActive(true);

    const tripData = {
      startKm: Number(startKm),
      startTime: now,
      startLocation,
      startCoords: startCoords || currentCoords,
      destination,
      passengerName,
      tripType
    };
    localStorage.setItem('ygn_active_trip_v4', JSON.stringify(tripData));
  };

  const getCanvasPoint = (canvas, e) => {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches && e.touches.length > 0 ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches && e.touches.length > 0 ? e.touches[0].clientY : e.clientY;
    const scaleX = canvas.width / (rect.width || 1);
    const scaleY = canvas.height / (rect.height || 1);
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY
    };
  };

  const startDrawing = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const pt = getCanvasPoint(canvas, e);
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
    setIsDrawing(true);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const pt = getCanvasPoint(canvas, e);
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#0f172a';
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    const canvas = canvasRef.current;
    if (canvas) {
      setSignatureData(canvas.toDataURL('image/png'));
    }
  };

  const clearSignature = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      setSignatureData(null);
    }
  };

  const resetModalPad = () => {
    setModalSignatureData(null);
    setTimeout(() => {
      const canvas = modalCanvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }, 50);
  };

  const openSignModalForLog = (log) => {
    setBatchQueueIds([]);
    setSigningLogId(log.id);
    resetModalPad();
  };

  const startBatchSigning = () => {
    const unsignedIds = filteredLogs.filter((l) => !l.signature).map((l) => l.id);
    const queue =
      unsignedIds.length > 0 ? unsignedIds : tripLogs.filter((l) => !l.signature).map((l) => l.id);
    if (queue.length === 0) return;
    setBatchQueueIds(queue.slice(1));
    setSigningLogId(queue[0]);
    resetModalPad();
  };

  const startModalDrawing = (e) => {
    const canvas = modalCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const pt = getCanvasPoint(canvas, e);
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
    setIsModalDrawing(true);
  };

  const drawModal = (e) => {
    if (!isModalDrawing) return;
    const canvas = modalCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const pt = getCanvasPoint(canvas, e);
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#0f172a';
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
  };

  const stopModalDrawing = () => {
    if (!isModalDrawing) return;
    setIsModalDrawing(false);
    const canvas = modalCanvasRef.current;
    if (canvas) {
      setModalSignatureData(canvas.toDataURL('image/png'));
    }
  };

  const clearModalSignature = () => {
    const canvas = modalCanvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      setModalSignatureData(null);
    }
  };

  const commitModalSignature = (advanceToNext) => {
    if (!modalSignatureData) {
      alert(t.alertMissingModalSignature);
      return;
    }

    setTripLogs((prev) =>
      prev.map((item) =>
        item.id === signingLogId
          ? { ...item, signature: modalSignatureData, signedAt: new Date().toISOString() }
          : item
      )
    );

    if (advanceToNext && batchQueueIds.length > 0) {
      const nextId = batchQueueIds[0];
      setBatchQueueIds((prev) => prev.slice(1));
      setSigningLogId(nextId);
      resetModalPad();
    } else {
      setSigningLogId(null);
      setBatchQueueIds([]);
      setModalSignatureData(null);
    }
  };

  const handleEndTrip = () => {
    if (!endKm || isNaN(endKm) || Number(endKm) <= Number(startKm)) {
      alert(t.alertInvalidEndKm);
      return;
    }

    if (!passengerName.trim()) {
      alert(t.alertMissingPassenger);
      return;
    }

    const endAddr = formatCoordsLabel(currentCoords.lat, currentCoords.lng);
    const finalDestination = destination.trim() || endAddr;
    const totalKm = Number((Number(endKm) - Number(startKm)).toFixed(2));
    const totalLiters = Number((totalKm / KM_PER_LITER).toFixed(2));
    const endTime = new Date().toISOString();
    const hasSignedNow = Boolean(signatureData);

    const newLog = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString('en-GB'),
      startTime,
      endTime,
      startKm: Number(startKm),
      endKm: Number(endKm),
      totalKm,
      totalLiters,
      tripType,
      startLocation,
      endLocation: endAddr,
      destination: finalDestination,
      passengerName,
      passengerDept,
      purpose: purpose || 'Client Visit',
      signature: signatureData || null
    };

    setTripLogs([newLog, ...tripLogs]);
    localStorage.removeItem('ygn_active_trip_v4');

    setIsTripActive(false);
    setStartKm(endKm);
    setEndKm('');
    setDestination('');
    setPassengerName('');
    setPurpose('');
    setSignatureData(null);
    clearSignature();

    alert(t.alertTripSaved(totalKm, totalLiters, hasSignedNow));
  };

  const normalizeFuelType = (rawFuel) => {
    if (!rawFuel) return null;
    const lower = rawFuel.toLowerCase();
    if (lower.includes('95')) return '95 Ron';
    if (lower.includes('92')) return '92 Ron';
    if (lower.includes('premium') && lower.includes('diesel')) return 'Premium Diesel';
    if (lower.includes('diesel') || lower.includes('hsd')) return 'Diesel';
    return null;
  };

  const normalizeDateStr = (rawDate) => {
    if (!rawDate) return null;
    const match = rawDate.match(/(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})/);
    if (match) {
      const dd = match[1].padStart(2, '0');
      const mm = match[2].padStart(2, '0');
      const yyyy = match[3].length === 2 ? `20${match[3]}` : match[3];
      return `${dd}/${mm}/${yyyy}`;
    }
    return rawDate;
  };

  const extractReceiptWithPuter = async (dataUrl) => {
    setIsScanningReceipt(true);
    setScanError(null);
    setScanSuccess(false);

    try {
      if (!window.puter?.ai?.chat) {
        throw new Error('Puter SDK (https://js.puter.com/v2/) is not loaded');
      }

      const prompt = `Analyze this fuel station receipt image and return ONLY a valid JSON object (no markdown fences) with these exact keys:
{
  "stationName": string or null,
  "date": string or null,
  "voucherNo": string or null,
  "fuelType": string or null,
  "liters": number or null,
  "pricePerLiter": number or null,
  "totalAmount": number or null,
  "vehicleNo": string or null
}
Rules:
- "liters" is the volume of fuel dispensed in Liters (e.g. 17, 12.5, 36.40) — usually a smaller number near "L", "Litre", "Liter", "Vol".
- "pricePerLiter" is the unit price per 1 liter in MMK (e.g. 2400, 3640) — usually a larger integer in thousands of MMK near "Rate", "Price/L", "Unit Price".
- NEVER swap "liters" and "pricePerLiter".
- Return pure numbers without commas or currency symbols.`;

      const rawResponse = await window.puter.ai.chat(prompt, dataUrl, {
        model: 'gemini-2.5-flash'
      });

      const textOutput =
        typeof rawResponse === 'string'
          ? rawResponse
          : rawResponse?.message?.content || rawResponse?.text || '';

      const cleanedJson = textOutput
        .replace(/```json\s*/gi, '')
        .replace(/```\s*/g, '')
        .trim();

      const parsed = JSON.parse(cleanedJson);
      const matchedFuel = normalizeFuelType(parsed.fuelType);
      const formattedDate = normalizeDateStr(parsed.date);

      let litersNum =
        parsed.liters !== null && parsed.liters !== undefined && !isNaN(Number(parsed.liters))
          ? Number(parsed.liters)
          : null;
      let priceNum =
        parsed.pricePerLiter !== null &&
        parsed.pricePerLiter !== undefined &&
        !isNaN(Number(parsed.pricePerLiter))
          ? Number(parsed.pricePerLiter)
          : null;
      const totalNum =
        parsed.totalAmount !== null &&
        parsed.totalAmount !== undefined &&
        !isNaN(Number(parsed.totalAmount))
          ? Number(parsed.totalAmount)
          : null;

      // Guard against swapped liters & pricePerLiter (e.g. 17 L * 3640 MMK = 61880 MMK)
      if (litersNum !== null && priceNum !== null) {
        if (totalNum && totalNum > 0) {
          const directDiff = Math.abs(litersNum * priceNum - totalNum);
          if (directDiff > totalNum * 0.05 && litersNum > priceNum && priceNum < 500) {
            const temp = litersNum;
            litersNum = priceNum;
            priceNum = temp;
          }
        } else if (litersNum >= 500 && priceNum > 0 && priceNum < 250) {
          const temp = litersNum;
          litersNum = priceNum;
          priceNum = temp;
        }
      }

      setClaimForm((prev) => {
        const litersVal = litersNum !== null ? String(litersNum) : prev.liters;
        const priceVal = priceNum !== null ? String(priceNum) : prev.pricePerLiter;
        let totalVal =
          totalNum !== null ? String(Math.round(totalNum)) : prev.amountMmk;

        if (!totalVal && litersVal && priceVal) {
          totalVal = String(Math.round(parseFloat(litersVal) * parseFloat(priceVal)));
        }

        return {
          ...prev,
          station: parsed.stationName || prev.station,
          date: formattedDate || prev.date,
          voucherNo: parsed.voucherNo || prev.voucherNo,
          carNo: parsed.vehicleNo || prev.carNo,
          fuelType: matchedFuel || prev.fuelType,
          liters: litersVal,
          pricePerLiter: priceVal,
          amountMmk: totalVal
        };
      });

      setScanSuccess(true);
    } catch (err) {
      console.error('Puter OCR error:', err);
      setScanError(
        lang === 'mm'
          ? `Puter AI ဘောင်ချာဖတ်ရာတွင် မအောင်မြင်ပါ (${err.message || 'Error'})။ အောက်တွင် ကိုယ်တိုင်ဖြည့်နိုင်ပါသည်။`
          : `Puter AI scan failed (${err.message || 'Error'}). You can fill the fields manually.`
      );
    } finally {
      setIsScanningReceipt(false);
    }
  };

  const handleReceiptImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = '';

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxSide = 1024;
        let { width, height } = img;

        if (width > height && width > maxSide) {
          height = Math.round((height * maxSide) / width);
          width = maxSide;
        } else if (height > maxSide) {
          width = Math.round((width * maxSide) / height);
          height = maxSide;
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        const compressed = canvas.toDataURL('image/jpeg', 0.8);

        setClaimForm((prev) => ({
          ...prev,
          receiptImage: compressed
        }));

        extractReceiptWithPuter(compressed);
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  };

  const handleClaimFieldChange = (field, value) => {
    setClaimForm((prev) => {
      const updated = { ...prev, [field]: value };
      const l = parseFloat(field === 'liters' ? value : updated.liters);
      const p = parseFloat(field === 'pricePerLiter' ? value : updated.pricePerLiter);
      if ((field === 'liters' || field === 'pricePerLiter') && !isNaN(l) && !isNaN(p)) {
        updated.amountMmk = Math.round(l * p).toString();
      }
      return updated;
    });
  };

  const handleAddFuelClaim = (e) => {
    e.preventDefault();
    if (!claimForm.amountMmk || Number(claimForm.amountMmk) <= 0) {
      alert(t.alertMissingAmount);
      return;
    }

    const newClaimItem = {
      id: Date.now().toString(),
      date: claimForm.date || new Date().toLocaleDateString('en-GB'),
      station: claimForm.station.trim() || 'Fuel Station',
      voucherNo: claimForm.voucherNo.trim() || '-',
      carNo: claimForm.carNo.trim() || '1Q/1669',
      fuelType: claimForm.fuelType || '95 Ron',
      liters: Number(claimForm.liters || 0),
      pricePerLiter: Number(claimForm.pricePerLiter || 0),
      amountMmk: Number(claimForm.amountMmk),
      status: claimForm.status,
      claimedDate: claimForm.status === 'Claimed' ? new Date().toLocaleDateString('en-GB') : null,
      receiptImage: claimForm.receiptImage,
      notes: claimForm.notes.trim()
    };

    setFuelClaims([newClaimItem, ...fuelClaims]);
    setScanError(null);
    setScanSuccess(false);
    setClaimForm({
      date: new Date().toLocaleDateString('en-GB'),
      station: '',
      voucherNo: '',
      carNo: claimForm.carNo || '1Q/1669',
      fuelType: '95 Ron',
      liters: '',
      pricePerLiter: '',
      amountMmk: '',
      status: 'Pending',
      receiptImage: null,
      notes: ''
    });

    alert(t.alertClaimSaved);
  };

  const toggleClaimStatus = (id) => {
    setFuelClaims((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              status: c.status === 'Claimed' ? 'Pending' : 'Claimed',
              claimedDate: c.status === 'Claimed' ? null : new Date().toLocaleDateString('en-GB')
            }
          : c
      )
    );
  };

  const deleteClaim = (id) => {
    if (window.confirm(t.confirmDeleteClaim)) {
      setFuelClaims((prev) => prev.filter((c) => c.id !== id));
    }
  };

  const exportBackupJSON = () => {
    const payload = {
      app: 'Maersk Drive Track',
      version: 1,
      exportedAt: new Date().toISOString(),
      tripLogs,
      fuelClaims
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Maersk_DriveTrack_Backup_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleImportBackupJSON = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = '';

    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (!Array.isArray(parsed.tripLogs) || !Array.isArray(parsed.fuelClaims)) {
          alert(t.alertBackupInvalid);
          return;
        }
        setTripLogs(parsed.tripLogs);
        setFuelClaims(parsed.fuelClaims);
        alert(t.alertBackupRestored);
      } catch {
        alert(t.alertBackupInvalid);
      }
    };
    reader.readAsText(file);
  };

  const exportCSV = () => {
    if (tripLogs.length === 0) {
      alert(t.alertNoLogsExport);
      return;
    }

    const headers = [
      'Date',
      'Start Time',
      'End Time',
      'Category',
      'Start KM',
      'End KM',
      'Total KM',
      'Fuel Used (Liters)',
      'Passenger',
      'Dept',
      'Origin',
      'Destination',
      'Purpose',
      'Signed'
    ];
    const rows = filteredLogs.map((l) => [
      l.date,
      new Date(l.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      new Date(l.endTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      `"${l.tripType}"`,
      l.startKm,
      l.endKm,
      l.totalKm,
      l.totalLiters,
      `"${l.passengerName}"`,
      `"${l.passengerDept}"`,
      `"${l.startLocation || ''}"`,
      `"${l.destination}"`,
      `"${l.purpose}"`,
      l.signature ? 'Yes' : 'No'
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Maersk_DriveTrack_Log_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportClaimsCSV = () => {
    if (fuelClaims.length === 0) {
      alert(t.alertNoLogsExport);
      return;
    }

    const headers = [
      'Date',
      'Status',
      'Claimed Date',
      'Station',
      'Voucher No',
      'Car No',
      'Fuel Type',
      'Liters',
      'Rate (MMK)',
      'Total Amount (MMK)',
      'Notes'
    ];
    const rows = filteredClaims.map((c) => [
      `"${c.date}"`,
      c.status === 'Claimed' ? '"Claimed (ရပြီး)"' : '"Pending (မရသေး)"',
      `"${c.claimedDate || '-'}"`,
      `"${c.station}"`,
      `"${c.voucherNo}"`,
      `"${c.carNo}"`,
      `"${c.fuelType}"`,
      c.liters,
      c.pricePerLiter,
      c.amountMmk,
      `"${c.notes || ''}"`
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Maersk_Fuel_Claims_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const triggerPrintReport = () => {
    window.print();
  };

  const deleteLog = (id) => {
    if (window.confirm(t.confirmDeleteLog)) {
      setTripLogs(tripLogs.filter((log) => log.id !== id));
    }
  };

  // Available Weeks & Months
  const availableWeeks = Array.from(
    new Set([
      currentWeekDefault,
      ...tripLogs.map((l) => getWeekMondayKey(l.date)).filter(Boolean),
      ...fuelClaims.map((c) => getWeekMondayKey(c.date)).filter(Boolean)
    ])
  )
    .sort()
    .reverse();

  const weeklyLogs = tripLogs.filter((l) => getWeekMondayKey(l.date) === selectedWeek);
  const weeklyClaims = fuelClaims.filter((c) => getWeekMondayKey(c.date) === selectedWeek);
  const weeklyTotalKm = weeklyLogs.reduce((s, l) => s + Number(l.totalKm || 0), 0);
  const weeklyEstFuel = weeklyLogs.reduce((s, l) => s + Number(l.totalLiters || 0), 0);
  const weeklyVoucherLiters = weeklyClaims.reduce((s, c) => s + Number(c.liters || 0), 0);
  const weeklyClaimsAmount = weeklyClaims.reduce((s, c) => s + Number(c.amountMmk || 0), 0);

  // Build Shareable URL (#report=...) for current selected week
  const buildWeeklySharePayload = () => ({
    title: 'Maersk Drive Track - Weekly Report',
    weekLabel: formatWeekRangeLabel(selectedWeek),
    generatedAt: new Date().toLocaleDateString('en-GB'),
    summary: {
      tripsCount: weeklyLogs.length,
      totalKm: Number(weeklyTotalKm.toFixed(1)),
      estFuel: Number(weeklyEstFuel.toFixed(2)),
      voucherLiters: Number(weeklyVoucherLiters.toFixed(2)),
      claimsAmount: weeklyClaimsAmount
    },
    logs: weeklyLogs.map((l) => ({
      id: l.id,
      date: l.date,
      tripType: l.tripType,
      startKm: l.startKm,
      endKm: l.endKm,
      totalKm: l.totalKm,
      totalLiters: l.totalLiters,
      startLocation: l.startLocation,
      destination: l.destination,
      passengerName: l.passengerName,
      purpose: l.purpose,
      signed: Boolean(l.signature)
    })),
    claims: weeklyClaims.map((c) => ({
      id: c.id,
      date: c.date,
      station: c.station,
      voucherNo: c.voucherNo,
      carNo: c.carNo,
      fuelType: c.fuelType,
      liters: c.liters,
      pricePerLiter: c.pricePerLiter,
      amountMmk: c.amountMmk,
      status: c.status
    }))
  });

  const handleCopyWeeklyShareLink = async () => {
    const payload = buildWeeklySharePayload();
    const encoded = encodeSharedPayload(payload);
    const baseUrl = window.location.href.split('#')[0];
    const shareUrl = `${baseUrl}#report=${encoded}`;

    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = shareUrl;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setLinkCopied(true);
    setTimeout(() => setLinkCopied(false), 3500);
  };

  const handleShareWeeklyText = async () => {
    const weekLabel = formatWeekRangeLabel(selectedWeek);
    const encoded = encodeSharedPayload(buildWeeklySharePayload());
    const shareUrl = `${window.location.href.split('#')[0]}#report=${encoded}`;
    const text = `🚢 Maersk Drive Track — Weekly Report (${weekLabel})\n• Trips: ${weeklyLogs.length}\n• Distance: ${weeklyTotalKm.toFixed(1)} KM\n• Est. Fuel (8 km/L): ${weeklyEstFuel.toFixed(2)} L\n• Fuel Claims: ${weeklyClaimsAmount.toLocaleString()} MMK (${weeklyVoucherLiters.toFixed(2)} L)\n\nView Full Report:\n${shareUrl}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: `Maersk Drive Track Weekly Report (${weekLabel})`,
          text,
          url: shareUrl
        });
        return;
      } catch {
        // fallback to clipboard
      }
    }
    await handleCopyWeeklyShareLink();
  };

  const availableMonths = Array.from(
    new Set([
      currentMonthDefault,
      ...tripLogs.map((l) => extractMonthKey(l.date)).filter(Boolean),
      ...fuelClaims.map((c) => extractMonthKey(c.date)).filter(Boolean)
    ])
  )
    .sort()
    .reverse();

  const monthLogs =
    selectedMonth === 'All'
      ? tripLogs
      : tripLogs.filter((l) => extractMonthKey(l.date) === selectedMonth);

  const monthClaims =
    selectedMonth === 'All'
      ? fuelClaims
      : fuelClaims.filter((c) => extractMonthKey(c.date) === selectedMonth);

  const monthTotalKm = monthLogs.reduce((s, l) => s + Number(l.totalKm || 0), 0);
  const monthEstFuel = monthLogs.reduce((s, l) => s + Number(l.totalLiters || 0), 0);
  const monthVoucherFuel = monthClaims.reduce((s, c) => s + Number(c.liters || 0), 0);
  const monthFuelVariance = monthVoucherFuel - monthEstFuel;

  const unsignedCount = tripLogs.filter((l) => !l.signature).length;

  const filteredLogs = tripLogs.filter((log) => {
    const matchesMonth = selectedMonth === 'All' || extractMonthKey(log.date) === selectedMonth;
    const matchesFilter =
      filterType === 'All' ||
      (filterType === 'Unsigned' ? !log.signature : log.tripType === filterType);
    const matchesSearch =
      log.passengerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (log.startLocation || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.date.includes(searchQuery);
    return matchesMonth && matchesFilter && matchesSearch;
  });

  const filteredClaims = fuelClaims.filter((c) => {
    const matchesMonth = selectedMonth === 'All' || extractMonthKey(c.date) === selectedMonth;
    const matchesStatus = claimFilter === 'All' || c.status === claimFilter;
    const matchesSearch =
      c.station.toLowerCase().includes(claimSearch.toLowerCase()) ||
      c.voucherNo.toLowerCase().includes(claimSearch.toLowerCase()) ||
      c.date.includes(claimSearch) ||
      (c.notes || '').toLowerCase().includes(claimSearch.toLowerCase());
    return matchesMonth && matchesStatus && matchesSearch;
  });

  const pendingClaims = fuelClaims.filter((c) => c.status === 'Pending');
  const claimedClaims = fuelClaims.filter((c) => c.status === 'Claimed');
  const pendingTotalMmk = pendingClaims.reduce((s, c) => s + Number(c.amountMmk || 0), 0);
  const claimedTotalMmk = claimedClaims.reduce((s, c) => s + Number(c.amountMmk || 0), 0);
  const pendingTotalLiters = pendingClaims.reduce((s, c) => s + Number(c.liters || 0), 0);
  const claimedTotalLiters = claimedClaims.reduce((s, c) => s + Number(c.liters || 0), 0);

  const todayDateStr = new Date().toLocaleDateString('en-GB');
  const todayLogs = tripLogs.filter((l) => l.date === todayDateStr);
  const todayTotalKm = todayLogs.reduce((sum, l) => sum + l.totalKm, 0);
  const todayTotalLiters = todayLogs.reduce((sum, l) => sum + l.totalLiters, 0);

  const filteredTotalKm = filteredLogs.reduce((sum, l) => sum + Number(l.totalKm || 0), 0);
  const filteredTotalLiters = filteredLogs.reduce((sum, l) => sum + Number(l.totalLiters || 0), 0);

  const signingLog = tripLogs.find((l) => l.id === signingLogId) || null;

  // =========================================================================
  // PUBLIC / SHARED READ-ONLY WEEKLY REPORT VIEW (When opened via #report=...)
  // =========================================================================
  if (sharedReportData) {
    const { weekLabel, generatedAt, summary, logs = [], claims = [] } = sharedReportData;
    return (
      <div
        className={`min-h-screen ${
          darkMode ? 'bg-slate-900 text-slate-100' : 'bg-slate-50 text-slate-800'
        } font-sans`}
      >
        <header
          className={`sticky top-0 z-30 px-4 py-3 flex items-center justify-between gap-2 border-b shadow-md ${
            darkMode
              ? 'bg-[#00243D] border-sky-900/60 text-white'
              : 'bg-[#00243D] border-slate-200 text-white'
          }`}
        >
          <div className="flex items-center space-x-2.5 min-w-0">
            <MaerskStarLogo className="w-9 h-9 shrink-0 shadow" />
            <div className="min-w-0">
              <h1 className="font-bold text-sm sm:text-base leading-tight text-white truncate">
                {t.appName}
              </h1>
              <p className="text-[10px] text-sky-200 truncate">{t.sharedBannerTitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0 print:hidden">
            <button
              type="button"
              onClick={triggerPrintReport}
              className="px-2.5 py-1.5 rounded-xl bg-[#42B0D5] hover:bg-sky-400 text-[#00243D] font-bold text-xs flex items-center gap-1 shadow"
            >
              <Printer className="w-3.5 h-3.5" /> PDF
            </button>
            <button
              type="button"
              onClick={() => {
                window.history.replaceState(null, '', window.location.pathname + window.location.search);
                setSharedReportData(null);
              }}
              className="px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold"
            >
              {t.exitSharedBtn}
            </button>
          </div>
        </header>

        <main className="max-w-2xl mx-auto p-4 space-y-4 pb-12">
          <div
            className={`p-4 rounded-2xl border space-y-3 shadow-lg ${
              darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
            }`}
          >
            <div className="flex items-center justify-between flex-wrap gap-2 border-b pb-2.5 border-slate-700/40">
              <div>
                <span className="text-[10px] uppercase tracking-wider font-bold text-[#42B0D5]">
                  Official Weekly Mileage & Fuel Summary
                </span>
                <h2 className="text-base font-bold mt-0.5">{weekLabel}</h2>
              </div>
              <span className="text-[11px] opacity-70 font-mono">Generated: {generatedAt}</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
              <div className="p-3 rounded-xl bg-sky-500/10 border border-sky-500/25">
                <p className="text-[10px] opacity-70">{t.weeklyTripsCount}</p>
                <p className="text-lg font-bold text-[#42B0D5] font-mono mt-0.5">{summary.tripsCount}</p>
              </div>
              <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/25">
                <p className="text-[10px] opacity-70">{t.weeklyTotalKm}</p>
                <p className="text-lg font-bold text-indigo-400 font-mono mt-0.5">
                  {summary.totalKm} KM
                </p>
              </div>
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/25">
                <p className="text-[10px] opacity-70">{t.weeklyEstFuel}</p>
                <p className="text-lg font-bold text-amber-400 font-mono mt-0.5">
                  {summary.estFuel} L
                </p>
              </div>
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25">
                <p className="text-[10px] opacity-70">{t.weeklyClaimedAmt}</p>
                <p className="text-base font-bold text-emerald-400 font-mono mt-0.5">
                  {Number(summary.claimsAmount || 0).toLocaleString()} MMK
                </p>
              </div>
            </div>
          </div>

          {/* Shared Trip Breakdown */}
          <div
            className={`p-4 rounded-2xl border space-y-3 shadow ${
              darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
            }`}
          >
            <h3 className="font-bold text-sm flex items-center gap-1.5 text-[#42B0D5]">
              <Car className="w-4 h-4" /> {t.weeklyTripTableTitle} ({logs.length})
            </h3>
            {logs.length === 0 ? (
              <p className="text-xs opacity-65 py-4 text-center">{t.noWeeklyData}</p>
            ) : (
              <div className="space-y-2.5">
                {logs.map((l) => (
                  <div
                    key={l.id}
                    className={`p-3 rounded-xl border text-xs space-y-1.5 ${
                      darkMode ? 'bg-slate-900/70 border-slate-700' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <span className="font-mono opacity-65">{l.date}</span> •{' '}
                        <span className="text-amber-400 font-semibold">{l.tripType}</span>
                        <p className="font-bold text-sm mt-0.5">
                          {l.startLocation} ➔ {l.destination}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="font-bold text-amber-400 block">{l.totalLiters} L</span>
                        <span className="font-mono text-[11px] opacity-75">
                          {l.totalKm} KM ({l.startKm}➔{l.endKm})
                        </span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center text-[11px] opacity-80 pt-1 border-t border-slate-700/30">
                      <span>
                        Passenger: <strong className="text-indigo-400">{l.passengerName}</strong> ({l.purpose})
                      </span>
                      <span className={l.signed ? 'text-emerald-400 font-semibold' : 'text-rose-400'}>
                        {l.signed ? '✓ Signed' : 'Unsigned'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Shared Fuel Vouchers */}
          {claims.length > 0 && (
            <div
              className={`p-4 rounded-2xl border space-y-3 shadow ${
                darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
              }`}
            >
              <h3 className="font-bold text-sm flex items-center gap-1.5 text-emerald-400">
                <Receipt className="w-4 h-4" /> {t.weeklyClaimTableTitle} ({claims.length})
              </h3>
              <div className="space-y-2">
                {claims.map((c) => (
                  <div
                    key={c.id}
                    className={`p-3 rounded-xl border text-xs flex justify-between items-center gap-2 ${
                      darkMode ? 'bg-slate-900/70 border-slate-700' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div>
                      <p className="font-bold">
                        {c.station} <span className="font-mono font-normal opacity-70">({c.date})</span>
                      </p>
                      <p className="text-[11px] opacity-70 font-mono">
                        {c.voucherNo} • {c.liters} L @ {Number(c.pricePerLiter || 0).toLocaleString()} MMK
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-amber-400 font-mono">
                        {Number(c.amountMmk).toLocaleString()} MMK
                      </p>
                      <span
                        className={`text-[10px] font-semibold ${
                          c.status === 'Claimed' ? 'text-emerald-400' : 'text-amber-300'
                        }`}
                      >
                        {c.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    );
  }

  // =========================================================================
  // MAIN APPLICATION VIEW
  // =========================================================================
  return (
    <div
      className={`min-h-screen ${
        darkMode ? 'bg-slate-900 text-slate-100' : 'bg-slate-50 text-slate-800'
      } flex flex-col font-sans transition-colors duration-200`}
    >
      {/* Top Header with Maersk Drive Track Logo */}
      <header
        className={`sticky top-0 z-30 px-3.5 py-2.5 flex items-center justify-between gap-2 border-b shadow-md ${
          darkMode
            ? 'bg-[#00243D]/95 border-sky-900/60 backdrop-blur text-white'
            : 'bg-white/95 border-slate-200 backdrop-blur text-slate-900'
        }`}
      >
        <div className="flex items-center space-x-2.5 min-w-0">
          <MaerskStarLogo className="w-9 h-9 shrink-0 shadow-md" />
          <div className="min-w-0">
            <h1
              className={`font-extrabold text-sm sm:text-base leading-tight tracking-tight truncate ${
                darkMode ? 'text-white' : 'text-[#00243D]'
              }`}
            >
              {t.appName}
            </h1>
            <p className={`text-[10px] truncate ${darkMode ? 'text-sky-200/80' : 'text-slate-500'}`}>
              {t.appSubtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setLang(lang === 'mm' ? 'en' : 'mm')}
            aria-label="Toggle Language"
            className={`px-2 py-1.5 rounded-xl border text-[11px] font-bold flex items-center gap-1 transition ${
              darkMode
                ? 'bg-[#42B0D5]/15 border-[#42B0D5]/40 text-[#42B0D5] hover:bg-[#42B0D5]/25'
                : 'bg-sky-50 border-sky-200 text-[#00243D] hover:bg-sky-100'
            }`}
          >
            <Languages className="w-3.5 h-3.5" />
            <span>{lang === 'mm' ? 'EN' : 'MM'}</span>
          </button>

          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-xl border transition ${
              darkMode
                ? 'bg-slate-800 border-slate-700 text-[#42B0D5]'
                : 'bg-slate-100 border-slate-300 text-slate-600'
            }`}
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Main Body */}
      <main className="flex-1 max-w-md w-full mx-auto p-4 space-y-4 pb-24">
        {/* Top 5-Tab Controls */}
        <div
          className={`grid grid-cols-5 p-1 rounded-2xl border text-[10px] sm:text-[11px] font-semibold print:hidden ${
            darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200 shadow-sm'
          }`}
        >
          <button
            type="button"
            onClick={() => setActiveTab('tracker')}
            className={`py-2 rounded-xl transition flex items-center justify-center gap-1 ${
              activeTab === 'tracker' ? 'bg-[#42B0D5] text-[#00243D] font-bold shadow-md' : 'opacity-70 hover:opacity-100'
            }`}
          >
            <Play className="w-3 h-3" /> {t.tabTracker}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('logs')}
            className={`py-2 rounded-xl transition flex items-center justify-center gap-1 relative ${
              activeTab === 'logs' ? 'bg-[#42B0D5] text-[#00243D] font-bold shadow-md' : 'opacity-70 hover:opacity-100'
            }`}
          >
            <FileText className="w-3 h-3" /> {t.tabLogs}
            {unsignedCount > 0 && (
              <span className="px-1 rounded-full text-[9px] font-bold bg-rose-500 text-white">
                {unsignedCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('weekly')}
            className={`py-2 rounded-xl transition flex items-center justify-center gap-1 ${
              activeTab === 'weekly' ? 'bg-[#42B0D5] text-[#00243D] font-bold shadow-md' : 'opacity-70 hover:opacity-100'
            }`}
          >
            <BarChart3 className="w-3 h-3" /> {t.tabWeekly}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('claims')}
            className={`py-2 rounded-xl transition flex items-center justify-center gap-1 ${
              activeTab === 'claims' ? 'bg-[#42B0D5] text-[#00243D] font-bold shadow-md' : 'opacity-70 hover:opacity-100'
            }`}
          >
            <Receipt className="w-3 h-3" /> {t.tabClaims}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('nav')}
            className={`py-2 rounded-xl transition flex items-center justify-center gap-1 ${
              activeTab === 'nav' ? 'bg-[#42B0D5] text-[#00243D] font-bold shadow-md' : 'opacity-70 hover:opacity-100'
            }`}
          >
            <Navigation className="w-3 h-3" /> {t.tabNav}
          </button>
        </div>

        {/* TAB 1: TRIP TRACKER & FUEL CALCULATOR */}
        {activeTab === 'tracker' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div
                className={`p-3.5 rounded-2xl border ${
                  darkMode ? 'bg-slate-800/80 border-slate-700' : 'bg-white border-slate-200 shadow-sm'
                }`}
              >
                <p className="text-[11px] opacity-70 font-medium flex items-center gap-1">
                  <Compass className="w-3.5 h-3.5 text-[#42B0D5]" /> {t.todayDistance}
                </p>
                <p className="text-xl font-bold mt-1">
                  {todayTotalKm.toFixed(1)} <span className="text-xs font-normal opacity-70">{t.kmUnit}</span>
                </p>
              </div>
              <div
                className={`p-3.5 rounded-2xl border ${
                  darkMode ? 'bg-slate-800/80 border-slate-700' : 'bg-white border-slate-200 shadow-sm'
                }`}
              >
                <p className="text-[11px] opacity-70 font-medium flex items-center gap-1">
                  <Fuel className="w-3.5 h-3.5 text-amber-400" /> {t.todayFuel}
                </p>
                <p className="text-xl font-bold mt-1 text-amber-500">
                  {todayTotalLiters.toFixed(2)}{' '}
                  <span className="text-xs font-normal opacity-70 text-slate-400">{t.litersUnit}</span>
                </p>
              </div>
            </div>

            {/* GPS Location Bar */}
            <div
              className={`px-3.5 py-2.5 rounded-xl border flex items-center justify-between gap-2 text-xs ${
                darkMode
                  ? 'bg-slate-800/60 border-slate-700/80'
                  : 'bg-sky-50/70 border-sky-200 text-slate-800'
              }`}
            >
              <div className="flex items-center space-x-2 min-w-0">
                <MapPin className="w-4 h-4 text-rose-500 shrink-0" />
                <div className="truncate">
                  <span className="font-semibold">
                    {getNearestTownship(currentCoords.lat, currentCoords.lng)}
                  </span>
                  <span className="opacity-70 font-mono text-[11px] ml-1.5">
                    ({currentCoords.lat.toFixed(4)}, {currentCoords.lng.toFixed(4)})
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={fetchLiveGPS}
                disabled={isLocating}
                className="text-[11px] text-[#42B0D5] hover:underline flex items-center gap-1 shrink-0 font-medium"
              >
                <Crosshair className={`w-3 h-3 ${isLocating ? 'animate-spin' : ''}`} />
                {isLocating ? t.locating : t.refreshGps}
              </button>
            </div>

            {(gpsError || locationPermission === 'denied') && (
              <div className="p-3.5 rounded-2xl border border-amber-500/40 bg-amber-500/15 space-y-2.5 text-xs">
                <div className="space-y-1">
                  <p className="font-bold text-amber-300">{t.gpsGuideTitle}</p>
                  {gpsError && <p className="text-[11px] text-amber-200">{gpsError}</p>}
                  <p className="text-[11px] opacity-90 leading-relaxed">{t.gpsGuideSteps}</p>
                </div>
                <button
                  type="button"
                  onClick={fetchLiveGPS}
                  disabled={isLocating}
                  className="w-full bg-amber-600 hover:bg-amber-500 text-white py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow transition"
                >
                  <Crosshair className={`w-3.5 h-3.5 ${isLocating ? 'animate-spin' : ''}`} />
                  {isLocating ? t.locating : t.requestGpsAgain}
                </button>
              </div>
            )}

            {/* Main Trip Card */}
            <div
              className={`rounded-2xl border p-4 shadow-xl space-y-4 ${
                darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between border-b pb-3 border-slate-700/50">
                <div className="flex items-center space-x-2">
                  <div
                    className={`w-3 h-3 rounded-full ${
                      isTripActive ? 'bg-[#42B0D5] animate-pulse' : 'bg-slate-400'
                    }`}
                  />
                  <h2 className="font-semibold text-sm">{isTripActive ? t.activeTrip : t.startNewTrip}</h2>
                </div>
                {isTripActive && (
                  <span className="text-[10px] bg-[#42B0D5]/20 text-[#42B0D5] border border-[#42B0D5]/30 px-2 py-0.5 rounded-full font-mono">
                    {t.loggingActive}
                  </span>
                )}
              </div>

              {!isTripActive ? (
                <div className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-medium mb-1">
                      {t.startKmLabel} <span className="text-rose-400">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        placeholder={t.startKmPlaceholder}
                        value={startKm}
                        onChange={(e) => setStartKm(e.target.value)}
                        className={`w-full rounded-xl px-3.5 py-2.5 font-mono text-lg border focus:outline-none focus:border-[#42B0D5] ${
                          darkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-300'
                        }`}
                      />
                      <span className="absolute right-3 top-3 text-xs opacity-50">KM</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium mb-1">{t.routeCategory}</label>
                    <select
                      value={tripType}
                      onChange={(e) => handleTripTypeChange(e.target.value)}
                      className={`w-full rounded-xl px-3 py-2 text-xs border focus:outline-none focus:border-[#42B0D5] ${
                        darkMode
                          ? 'bg-slate-900 border-slate-700 text-slate-200'
                          : 'bg-slate-50 border-slate-300'
                      }`}
                    >
                      <option value="Home Parking to Office">Home Parking to Office</option>
                      <option value="Office to Home Parking">Office to Home Parking</option>
                      <option value="Home to Office">Home ➔ Office</option>
                      <option value="Office to Client">Office ➔ Client</option>
                      <option value="Client to Client">Client ➔ Client</option>
                      <option value="Office to Home">Office ➔ Home</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-medium opacity-80 mb-1">{t.salesPassenger}</label>
                      <input
                        type="text"
                        placeholder={t.passengerPlaceholder}
                        value={passengerName}
                        onChange={(e) => setPassengerName(e.target.value)}
                        className={`w-full rounded-xl px-3 py-2 text-xs border focus:outline-none ${
                          darkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-300'
                        }`}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium opacity-80 mb-1">{t.targetDestination}</label>
                      <input
                        type="text"
                        placeholder={t.destPlaceholder}
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        className={`w-full rounded-xl px-3 py-2 text-xs border focus:outline-none ${
                          darkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-300'
                        }`}
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleStartTrip}
                    className="w-full bg-[#42B0D5] hover:bg-sky-400 active:scale-[0.98] text-[#00243D] py-3 rounded-xl font-bold flex items-center justify-center space-x-2 shadow-lg transition text-sm"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>{t.startTripBtn}</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div
                    className={`p-3 rounded-xl border text-xs space-y-1.5 ${
                      darkMode ? 'bg-slate-900/80 border-slate-700' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="flex justify-between opacity-80">
                      <span>{t.tripCategoryLbl}</span>
                      <span className="font-semibold text-[#42B0D5]">{tripType}</span>
                    </div>
                    <div className="flex justify-between opacity-80">
                      <span>{t.startKmLbl}</span>
                      <span className="font-mono font-bold text-[#42B0D5]">{startKm} KM</span>
                    </div>
                    <div className="flex justify-between opacity-80">
                      <span>{t.startTimeLbl}</span>
                      <span className="font-mono">
                        {new Date(startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>

                  {destination && (
                    <a
                      href={buildGoogleMapsUrl(destination)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 shadow transition"
                    >
                      <Navigation className="w-3.5 h-3.5" /> {t.openGoogleMapsForDest} ({destination}){' '}
                      <ExternalLink className="w-3 h-3 opacity-70" />
                    </a>
                  )}

                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-medium mb-1">
                        {t.endKmLabel} <span className="text-rose-400">*</span>
                      </label>
                      <input
                        type="number"
                        placeholder={`${t.endKmPlaceholder} ${startKm}`}
                        value={endKm}
                        onChange={(e) => setEndKm(e.target.value)}
                        className={`w-full rounded-xl px-3.5 py-2.5 font-mono text-lg border focus:outline-none focus:border-[#42B0D5] ${
                          darkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-300'
                        }`}
                      />
                    </div>

                    {endKm && Number(endKm) > Number(startKm) && (
                      <div className="p-3 rounded-xl bg-[#42B0D5]/10 border border-[#42B0D5]/30 flex justify-between items-center text-xs">
                        <div>
                          <p className="opacity-70">{t.distanceTravelled}</p>
                          <p className="font-bold text-sm">
                            {(Number(endKm) - Number(startKm)).toFixed(2)} KM
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="opacity-70">{t.fuelConsumed}</p>
                          <p className="font-bold text-sm text-[#42B0D5]">
                            {((Number(endKm) - Number(startKm)) / KM_PER_LITER).toFixed(2)} {t.litersUnit}
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-xs font-medium opacity-80 mb-1">
                          {t.salesPassenger} *
                        </label>
                        <input
                          type="text"
                          placeholder={t.passengerPlaceholder}
                          value={passengerName}
                          onChange={(e) => setPassengerName(e.target.value)}
                          className={`w-full rounded-xl px-3 py-2 text-xs border ${
                            darkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-300'
                          }`}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium opacity-80 mb-1">{t.purposeLabel}</label>
                        <input
                          type="text"
                          placeholder={t.purposePlaceholder}
                          value={purpose}
                          onChange={(e) => setPurpose(e.target.value)}
                          className={`w-full rounded-xl px-3 py-2 text-xs border ${
                            darkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-300'
                          }`}
                        />
                      </div>
                    </div>

                    {/* Wide Signature Pad */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center gap-2">
                        <label className="text-xs font-medium flex items-center gap-1">
                          <PenTool className="w-3.5 h-3.5 text-[#42B0D5] shrink-0" />
                          <span>{t.signatureLabel}</span>
                        </label>
                        <button
                          type="button"
                          onClick={clearSignature}
                          className="text-[11px] text-rose-400 hover:underline flex items-center gap-0.5 shrink-0"
                        >
                          <RotateCcw className="w-3 h-3" /> {t.clearBtn}
                        </button>
                      </div>

                      <div className="border-2 border-slate-400/60 rounded-2xl bg-white overflow-hidden touch-none relative shadow-inner">
                        <canvas
                          ref={canvasRef}
                          width={500}
                          height={165}
                          onMouseDown={startDrawing}
                          onMouseMove={draw}
                          onMouseUp={stopDrawing}
                          onMouseLeave={stopDrawing}
                          onTouchStart={startDrawing}
                          onTouchMove={draw}
                          onTouchEnd={stopDrawing}
                          className="w-full h-40 cursor-crosshair block"
                        />
                        {!signatureData && (
                          <div className="absolute inset-0 pointer-events-none flex items-center justify-center text-slate-400 text-xs italic px-4 text-center">
                            {t.signPlaceholder}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleEndTrip}
                    className="w-full bg-rose-600 hover:bg-rose-500 active:scale-[0.98] text-white py-3 rounded-xl font-bold flex items-center justify-center space-x-2 shadow-lg shadow-rose-900/20 transition text-sm"
                  >
                    <Square className="w-4 h-4 fill-current" />
                    <span>{t.endTripBtn}</span>
                  </button>
                </div>
              )}
            </div>

            {/* Monthly Summary & Fuel Efficiency Comparison Card */}
            <div
              className={`p-4 rounded-2xl border space-y-3 shadow-md ${
                darkMode ? 'bg-slate-800/90 border-slate-700' : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs font-bold flex items-center gap-1.5 text-[#42B0D5]">
                  <Calendar className="w-4 h-4" /> {t.monthlySummaryTitle}
                </h3>
                <select
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  className={`rounded-xl px-2.5 py-1 text-[11px] font-mono border ${
                    darkMode ? 'bg-slate-900 border-slate-700 text-slate-200' : 'bg-slate-50 border-slate-300'
                  }`}
                >
                  <option value="All">{t.allMonthsOpt}</option>
                  {availableMonths.map((mKey) => (
                    <option key={mKey} value={mKey}>
                      {formatMonthLabel(mKey)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div
                  className={`p-2.5 rounded-xl border ${
                    darkMode ? 'bg-slate-900/70 border-slate-700/70' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <p className="text-[10px] opacity-65">{t.estFuelLbl}</p>
                  <p className="font-bold font-mono text-sm text-amber-400 mt-0.5">
                    {monthEstFuel.toFixed(2)} L
                  </p>
                  <p className="text-[10px] opacity-60 font-mono">{monthTotalKm.toFixed(0)} KM</p>
                </div>

                <div
                  className={`p-2.5 rounded-xl border ${
                    darkMode ? 'bg-slate-900/70 border-slate-700/70' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <p className="text-[10px] opacity-65">{t.voucherFuelLbl}</p>
                  <p className="font-bold font-mono text-sm text-emerald-400 mt-0.5">
                    {monthVoucherFuel.toFixed(2)} L
                  </p>
                  <p className="text-[10px] opacity-60 font-mono">{monthClaims.length} vouchers</p>
                </div>

                <div
                  className={`p-2.5 rounded-xl border ${
                    darkMode ? 'bg-slate-900/70 border-slate-700/70' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <p className="text-[10px] opacity-65 flex items-center justify-center gap-0.5">
                    <Scale className="w-3 h-3" /> {t.diffFuelLbl}
                  </p>
                  <p
                    className={`font-bold font-mono text-sm mt-0.5 ${
                      monthFuelVariance > 0 ? 'text-rose-400' : 'text-sky-400'
                    }`}
                  >
                    {monthFuelVariance >= 0 ? `+${monthFuelVariance.toFixed(2)}` : monthFuelVariance.toFixed(2)} L
                  </p>
                  <p className="text-[10px] opacity-60 font-mono">{monthLogs.length} trips</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: MILEAGE & FUEL LOGS */}
        {activeTab === 'logs' && (
          <div className="space-y-4">
            <div
              className={`p-3 rounded-2xl border space-y-2.5 print:hidden ${
                darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <select
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  className={`rounded-lg px-2 py-1 text-[11px] font-mono border ${
                    darkMode ? 'bg-slate-900 border-slate-700 text-slate-200' : 'bg-slate-50 border-slate-300'
                  }`}
                >
                  <option value="All">{t.allMonthsOpt}</option>
                  {availableMonths.map((mKey) => (
                    <option key={mKey} value={mKey}>
                      {formatMonthLabel(mKey)}
                    </option>
                  ))}
                </select>

                <span className="opacity-75 truncate">
                  <strong className="font-mono">{filteredTotalKm.toFixed(1)} KM</strong> •{' '}
                  <strong className="font-mono text-[#42B0D5]">{filteredTotalLiters.toFixed(2)} L</strong>
                </span>

                {unsignedCount > 0 && (
                  <button
                    type="button"
                    onClick={startBatchSigning}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-indigo-600 hover:bg-indigo-500 text-white flex items-center gap-1 shadow shrink-0"
                  >
                    <CheckCheck className="w-3.5 h-3.5" /> {t.batchSignBtn} ({unsignedCount})
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 opacity-50" />
                  <input
                    type="text"
                    placeholder={t.searchKmPlaceholder}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className={`w-full pl-8 pr-3 py-1.5 rounded-xl text-xs border ${
                      darkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-300'
                    }`}
                  />
                </div>
                <button
                  type="button"
                  onClick={exportCSV}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1 shadow"
                >
                  <Download className="w-3.5 h-3.5" /> CSV
                </button>
                <button
                  type="button"
                  onClick={triggerPrintReport}
                  className="bg-[#42B0D5] hover:bg-sky-400 text-[#00243D] px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 shadow"
                >
                  <Printer className="w-3.5 h-3.5" /> PDF
                </button>
              </div>

              <div className="flex gap-1.5 overflow-x-auto pb-1 text-[11px] scrollbar-none">
                <button
                  type="button"
                  onClick={() => setFilterType('All')}
                  className={`px-2.5 py-1 rounded-lg whitespace-nowrap transition ${
                    filterType === 'All'
                      ? 'bg-[#42B0D5] text-[#00243D] font-bold'
                      : darkMode
                      ? 'bg-slate-700 text-slate-300'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {t.filterAll} ({tripLogs.length})
                </button>
                <button
                  type="button"
                  onClick={() => setFilterType('Unsigned')}
                  className={`px-2.5 py-1 rounded-lg whitespace-nowrap transition ${
                    filterType === 'Unsigned'
                      ? 'bg-rose-600 text-white font-semibold'
                      : darkMode
                      ? 'bg-rose-500/15 text-rose-300 border border-rose-500/30'
                      : 'bg-rose-50 text-rose-700 border border-rose-200'
                  }`}
                >
                  ✍️ {t.pendingSigFilter} ({unsignedCount})
                </button>
                {[
                  'Home Parking to Office',
                  'Office to Home Parking',
                  'Office to Client',
                  'Home to Office',
                  'Client to Client',
                  'Office to Home'
                ].map((cat) => (
                  <button
                    type="button"
                    key={cat}
                    onClick={() => setFilterType(cat)}
                    className={`px-2.5 py-1 rounded-lg whitespace-nowrap transition ${
                      filterType === cat
                        ? 'bg-[#42B0D5] text-[#00243D] font-bold'
                        : darkMode
                        ? 'bg-slate-700 text-slate-300'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="hidden print:block text-black p-4 space-y-2">
              <h1 className="text-xl font-bold">Maersk Drive Track - Official Mileage & Fuel Report</h1>
              <p className="text-xs">
                Standard Conversion: 8.0 KM per 1 Liter | Total: {filteredTotalKm.toFixed(1)} KM (
                {filteredTotalLiters.toFixed(2)} L)
              </p>
              <p className="text-xs">Generated: {new Date().toLocaleDateString('en-GB')}</p>
              <div className="border-b border-black pb-2" />
            </div>

            {filteredLogs.length === 0 ? (
              <div
                className={`text-center py-12 rounded-2xl border space-y-2 ${
                  darkMode ? 'bg-slate-800/40 border-slate-800' : 'bg-slate-100 border-slate-200'
                }`}
              >
                <FileText className="w-10 h-10 mx-auto opacity-40" />
                <p className="text-sm opacity-70">{t.noKmLogs}</p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredLogs.map((log) => (
                  <div
                    key={log.id}
                    className={`p-4 rounded-2xl border space-y-3 shadow-md ${
                      darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
                    }`}
                  >
                    <div className="flex justify-between items-start border-b pb-2.5 border-slate-700/40 gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs font-mono opacity-60">{log.date}</span>
                          <span className="text-[10px] bg-[#42B0D5]/15 text-[#42B0D5] px-2 py-0.5 rounded-full font-medium border border-[#42B0D5]/25">
                            {log.tripType}
                          </span>
                        </div>
                        <h3 className="font-bold text-sm mt-1 break-words">
                          {log.startLocation} <span className="text-[#42B0D5]">➔</span> {log.destination}
                        </h3>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-amber-500 font-bold text-sm block">
                          {log.totalLiters} {t.litersUnit}
                        </span>
                        <span className="text-[11px] opacity-70 font-mono">
                          {log.totalKm} KM ({log.startKm} ➔ {log.endKm})
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs opacity-90">
                      <div>
                        <span className="opacity-50 block text-[10px]">{t.passengerCap}</span>
                        <span className="font-medium text-[#42B0D5]">{log.passengerName}</span>
                      </div>
                      <div>
                        <span className="opacity-50 block text-[10px]">{t.purposeCap}</span>
                        <span>{log.purpose}</span>
                      </div>
                    </div>

                    <div className="text-[11px] opacity-80 space-y-1">
                      <p className="truncate">
                        📍 <span className="font-semibold text-sky-400">{t.fromLbl}</span> {log.startLocation}
                      </p>
                      <p className="truncate">
                        🏁 <span className="font-semibold text-emerald-400">{t.toLbl}</span> {log.destination}
                        {log.endLocation && log.endLocation !== log.destination ? ` (${log.endLocation})` : ''}
                      </p>
                    </div>

                    {log.signature ? (
                      <div className="bg-white rounded-xl p-2.5 flex items-center justify-between border border-slate-300 gap-2">
                        <div className="flex flex-col">
                          <span className="text-[10px] text-slate-700 font-semibold">{t.memberSig}</span>
                          <span className="text-[10px] text-emerald-700 font-medium">{t.sigSignedBadge}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <img src={log.signature} alt="Signature" className="h-10 object-contain" />
                          <button
                            type="button"
                            onClick={() => openSignModalForLog(log)}
                            className="px-2 py-1 rounded-lg text-[10px] font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 print:hidden"
                          >
                            {t.editSigBtn}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div
                        className={`rounded-xl p-2.5 flex items-center justify-between border gap-2 print:hidden ${
                          darkMode
                            ? 'bg-rose-500/10 border-rose-500/30 text-rose-200'
                            : 'bg-rose-50 border-rose-200 text-rose-800'
                        }`}
                      >
                        <span className="text-[11px] font-medium flex items-center gap-1">
                          <PenTool className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                          {t.sigPendingBadge}
                        </span>
                        <button
                          type="button"
                          onClick={() => openSignModalForLog(log)}
                          className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#42B0D5] hover:bg-sky-400 text-[#00243D] shadow flex items-center gap-1 shrink-0"
                        >
                          <PenTool className="w-3 h-3" /> {t.signNowBtn}
                        </button>
                      </div>
                    )}

                    <div className="flex justify-between items-center pt-1 print:hidden">
                      <a
                        href={buildGoogleMapsUrl(log.destination)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-[#42B0D5] hover:underline flex items-center gap-1"
                      >
                        <Navigation className="w-3 h-3" /> {t.openGoogleMaps}
                      </a>
                      <button
                        type="button"
                        onClick={() => deleteLog(log.id)}
                        className="text-xs text-rose-400 hover:text-rose-300 flex items-center gap-1 opacity-70 hover:opacity-100"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> {t.deleteBtn}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* JSON Backup & Restore Controls */}
            <div
              className={`p-3 rounded-2xl border flex items-center justify-between gap-2 text-xs print:hidden ${
                darkMode ? 'bg-slate-800/70 border-slate-700' : 'bg-white border-slate-200'
              }`}
            >
              <input
                ref={backupFileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleImportBackupJSON}
                className="hidden"
              />
              <button
                type="button"
                onClick={exportBackupJSON}
                className="flex-1 py-2 px-3 rounded-xl font-semibold bg-slate-700 hover:bg-slate-600 text-white flex items-center justify-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5 text-[#42B0D5]" /> {t.backupExportBtn}
              </button>
              <button
                type="button"
                onClick={() => backupFileInputRef.current?.click()}
                className="flex-1 py-2 px-3 rounded-xl font-semibold bg-slate-700 hover:bg-slate-600 text-white flex items-center justify-center gap-1.5"
              >
                <Upload className="w-3.5 h-3.5 text-amber-400" /> {t.backupImportBtn}
              </button>
            </div>
          </div>
        )}

        {/* TAB 3: WEEKLY REPORT & PUBLIC SHARE LINK */}
        {activeTab === 'weekly' && (
          <div className="space-y-4">
            <div
              className={`p-4 rounded-2xl border space-y-3.5 shadow-lg ${
                darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between gap-2 border-b pb-2.5 border-slate-700/50">
                <div className="flex items-center gap-2">
                  <MaerskStarLogo className="w-7 h-7 shrink-0" />
                  <div>
                    <h2 className="font-bold text-sm leading-tight">{t.weeklyReportTitle}</h2>
                    <p className="text-[10px] opacity-65">{t.appName}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={triggerPrintReport}
                  className="px-2.5 py-1.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-white text-xs font-semibold flex items-center gap-1 print:hidden"
                >
                  <Printer className="w-3.5 h-3.5" /> PDF
                </button>
              </div>

              <div>
                <label className="block text-[11px] font-medium opacity-75 mb-1">
                  {t.selectWeekLbl}
                </label>
                <select
                  value={selectedWeek}
                  onChange={(e) => setSelectedWeek(e.target.value)}
                  className={`w-full rounded-xl px-3 py-2 text-xs font-mono border ${
                    darkMode ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-slate-50 border-slate-300'
                  }`}
                >
                  {availableWeeks.map((wKey) => (
                    <option key={wKey} value={wKey}>
                      {formatWeekRangeLabel(wKey)}
                    </option>
                  ))}
                </select>
              </div>

              {/* 4 Weekly KPI Cards */}
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="p-3 rounded-xl bg-[#42B0D5]/10 border border-[#42B0D5]/30">
                  <p className="text-[10px] opacity-75">{t.weeklyTripsCount}</p>
                  <p className="text-lg font-bold text-[#42B0D5] font-mono mt-0.5">{weeklyLogs.length}</p>
                </div>
                <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/30">
                  <p className="text-[10px] opacity-75">{t.weeklyTotalKm}</p>
                  <p className="text-lg font-bold text-indigo-400 font-mono mt-0.5">
                    {weeklyTotalKm.toFixed(1)} KM
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30">
                  <p className="text-[10px] opacity-75">{t.weeklyEstFuel}</p>
                  <p className="text-lg font-bold text-amber-400 font-mono mt-0.5">
                    {weeklyEstFuel.toFixed(2)} L
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
                  <p className="text-[10px] opacity-75">{t.weeklyClaimedAmt}</p>
                  <p className="text-base font-bold text-emerald-400 font-mono mt-0.5">
                    {weeklyClaimsAmount.toLocaleString()} MMK
                  </p>
                </div>
              </div>

              {/* Share Buttons so others can view */}
              <div className="space-y-2 pt-1 print:hidden">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleCopyWeeklyShareLink}
                    className="py-2.5 px-3 rounded-xl text-xs font-bold bg-[#42B0D5] hover:bg-sky-400 text-[#00243D] flex items-center justify-center gap-1.5 shadow transition"
                  >
                    {linkCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span>{t.shareLinkBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleShareWeeklyText}
                    className="py-2.5 px-3 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white flex items-center justify-center gap-1.5 shadow transition"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>{t.shareSummaryTextBtn}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setSharedReportData(buildWeeklySharePayload())}
                  className={`w-full py-2 px-3 rounded-xl text-xs font-semibold border flex items-center justify-center gap-1.5 transition ${
                    darkMode
                      ? 'bg-slate-900 border-slate-700 text-sky-300 hover:bg-slate-700'
                      : 'bg-slate-50 border-slate-300 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" /> {t.previewSharedBtn}
                </button>

                {linkCopied && (
                  <div className="px-3 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[11px] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{t.linkCopiedMsg}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Weekly Trip Breakdown */}
            <div
              className={`p-4 rounded-2xl border space-y-3 ${
                darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
              }`}
            >
              <h3 className="text-xs font-bold flex items-center gap-1.5 text-[#42B0D5]">
                <Car className="w-4 h-4" /> {t.weeklyTripTableTitle} ({weeklyLogs.length})
              </h3>

              {weeklyLogs.length === 0 ? (
                <p className="text-xs opacity-60 text-center py-6">{t.noWeeklyData}</p>
              ) : (
                <div className="space-y-2.5">
                  {weeklyLogs.map((l) => (
                    <div
                      key={l.id}
                      className={`p-3 rounded-xl border text-xs space-y-1 ${
                        darkMode ? 'bg-slate-900/70 border-slate-700' : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <span className="font-mono opacity-65">{l.date}</span> •{' '}
                          <span className="text-[#42B0D5] font-semibold">{l.tripType}</span>
                          <p className="font-bold mt-0.5">
                            {l.startLocation} ➔ {l.destination}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="font-bold text-amber-400 block">{l.totalLiters} L</span>
                          <span className="font-mono text-[11px] opacity-70">{l.totalKm} KM</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center text-[11px] opacity-75">
                        <span>
                          {l.passengerName} • {l.purpose}
                        </span>
                        <span className={l.signature ? 'text-emerald-400' : 'text-rose-400'}>
                          {l.signature ? t.sigSignedBadge : t.pendingSigFilter}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Weekly Fuel Vouchers */}
            {weeklyClaims.length > 0 && (
              <div
                className={`p-4 rounded-2xl border space-y-3 ${
                  darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
                }`}
              >
                <h3 className="text-xs font-bold flex items-center gap-1.5 text-emerald-400">
                  <Receipt className="w-4 h-4" /> {t.weeklyClaimTableTitle} ({weeklyClaims.length})
                </h3>
                <div className="space-y-2">
                  {weeklyClaims.map((c) => (
                    <div
                      key={c.id}
                      className={`p-3 rounded-xl border text-xs flex justify-between items-center gap-2 ${
                        darkMode ? 'bg-slate-900/70 border-slate-700' : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div>
                        <p className="font-bold">
                          {c.station} <span className="font-mono font-normal opacity-65">({c.date})</span>
                        </p>
                        <p className="text-[11px] opacity-70 font-mono">
                          {c.liters} L @ {Number(c.pricePerLiter || 0).toLocaleString()} MMK
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-amber-400 font-mono">
                          {Number(c.amountMmk).toLocaleString()} MMK
                        </p>
                        <span
                          className={`text-[10px] font-semibold ${
                            c.status === 'Claimed' ? 'text-emerald-400' : 'text-amber-300'
                          }`}
                        >
                          {c.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: FUEL CLAIMS (WITH PUTER AI RECEIPT SCANNER) */}
        {activeTab === 'claims' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div
                className={`p-3.5 rounded-2xl border ${
                  darkMode ? 'bg-amber-500/10 border-amber-500/30' : 'bg-amber-50 border-amber-200'
                }`}
              >
                <p className="text-[11px] font-semibold text-amber-400 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> {t.pendingTitle}
                </p>
                <p className="text-lg font-bold mt-1 text-amber-400">
                  {pendingTotalMmk.toLocaleString()} <span className="text-[11px] font-normal">MMK</span>
                </p>
                <p className="text-[11px] opacity-75 mt-0.5">
                  {pendingClaims.length} {t.vouchersUnit} • {pendingTotalLiters.toFixed(2)} L
                </p>
              </div>

              <div
                className={`p-3.5 rounded-2xl border ${
                  darkMode
                    ? 'bg-emerald-500/10 border-emerald-500/30'
                    : 'bg-emerald-50 border-emerald-200'
                }`}
              >
                <p className="text-[11px] font-semibold text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> {t.claimedTitle}
                </p>
                <p className="text-lg font-bold mt-1 text-emerald-400">
                  {claimedTotalMmk.toLocaleString()} <span className="text-[11px] font-normal">MMK</span>
                </p>
                <p className="text-[11px] opacity-75 mt-0.5">
                  {claimedClaims.length} {t.vouchersUnit} • {claimedTotalLiters.toFixed(2)} L
                </p>
              </div>
            </div>

            <form
              onSubmit={handleAddFuelClaim}
              className={`p-4 rounded-2xl border space-y-3 shadow-lg print:hidden ${
                darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between gap-2 border-b pb-2.5 border-slate-700/50">
                <h2 className="font-bold text-sm flex items-center gap-1.5">
                  <Receipt className="w-4 h-4 text-[#42B0D5]" /> {t.addClaimTitle}
                </h2>
                <span className="text-[10px] text-[#42B0D5] font-semibold flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> {t.photoVoucherBadge}
                </span>
              </div>

              <input
                ref={claimGalleryInputRef}
                type="file"
                accept="image/*"
                onChange={handleReceiptImageChange}
                className="hidden"
              />
              <input
                ref={claimCameraInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handleReceiptImageChange}
                className="hidden"
              />

              <div className="space-y-2">
                <label className="block text-xs font-medium">{t.receiptPhotoLbl}</label>

                <div
                  className={`w-full border-2 border-dashed rounded-xl p-3 transition relative overflow-hidden ${
                    darkMode
                      ? 'border-slate-600 bg-slate-900/70'
                      : 'border-slate-300 bg-slate-50'
                  }`}
                >
                  {claimForm.receiptImage ? (
                    <div className="space-y-2.5">
                      <div className="relative rounded-lg overflow-hidden">
                        <img
                          src={claimForm.receiptImage}
                          alt="Receipt preview"
                          onClick={() => setPreviewReceipt(claimForm.receiptImage)}
                          className="max-h-44 mx-auto rounded-lg object-contain cursor-pointer"
                        />

                        {isScanningReceipt && (
                          <div className="absolute inset-0 bg-slate-950/75 backdrop-blur-[1px] flex flex-col items-center justify-center text-white p-3 text-center">
                            <Loader2 className="w-6 h-6 text-[#42B0D5] animate-spin mb-1.5" />
                            <p className="text-xs font-semibold">{t.scanningReceipt}</p>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center justify-center gap-2 flex-wrap">
                        <button
                          type="button"
                          disabled={isScanningReceipt}
                          onClick={() => claimGalleryInputRef.current?.click()}
                          className="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-slate-700 hover:bg-slate-600 text-white flex items-center gap-1 disabled:opacity-50"
                        >
                          <Upload className="w-3 h-3" /> {t.pickGalleryBtn}
                        </button>
                        <button
                          type="button"
                          disabled={isScanningReceipt}
                          onClick={() => claimCameraInputRef.current?.click()}
                          className="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-slate-700 hover:bg-slate-600 text-white flex items-center gap-1 disabled:opacity-50"
                        >
                          <Camera className="w-3 h-3 text-[#42B0D5]" /> {t.takePhotoBtn}
                        </button>
                        <button
                          type="button"
                          disabled={isScanningReceipt}
                          onClick={() => extractReceiptWithPuter(claimForm.receiptImage)}
                          className="px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-[#42B0D5] hover:bg-sky-400 text-[#00243D] flex items-center gap-1 disabled:opacity-50"
                        >
                          <Sparkles className="w-3 h-3" /> {t.reScanBtn}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="py-2 flex items-center justify-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => claimGalleryInputRef.current?.click()}
                        className="flex-1 py-2.5 px-3 rounded-xl text-xs font-semibold bg-slate-700 hover:bg-slate-600 text-white flex items-center justify-center gap-1.5 transition"
                      >
                        <Upload className="w-4 h-4 text-[#42B0D5]" />
                        <span>{t.pickGalleryBtn}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => claimCameraInputRef.current?.click()}
                        className="flex-1 py-2.5 px-3 rounded-xl text-xs font-bold bg-[#42B0D5] hover:bg-sky-400 text-[#00243D] flex items-center justify-center gap-1.5 shadow transition"
                      >
                        <Camera className="w-4 h-4" />
                        <span>{t.takePhotoBtn}</span>
                      </button>
                    </div>
                  )}
                </div>

                {scanSuccess && !isScanningReceipt && (
                  <div className="px-3 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[11px] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{t.scanSuccessMsg}</span>
                  </div>
                )}

                {scanError && !isScanningReceipt && (
                  <div className="px-3 py-2 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-[11px] flex items-start gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>{scanError}</span>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-medium opacity-80 mb-1">{t.stationLbl}</label>
                  <input
                    type="text"
                    placeholder={t.stationPlaceholder}
                    value={claimForm.station}
                    onChange={(e) => handleClaimFieldChange('station', e.target.value)}
                    className={`w-full rounded-xl px-3 py-2 text-xs border ${
                      darkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-300'
                    }`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium opacity-80 mb-1">{t.dateLbl}</label>
                  <input
                    type="text"
                    placeholder="DD/MM/YYYY"
                    value={claimForm.date}
                    onChange={(e) => handleClaimFieldChange('date', e.target.value)}
                    className={`w-full rounded-xl px-3 py-2 text-xs border ${
                      darkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-300'
                    }`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-medium opacity-80 mb-1">{t.voucherLbl}</label>
                  <input
                    type="text"
                    placeholder={t.voucherPlaceholder}
                    value={claimForm.voucherNo}
                    onChange={(e) => handleClaimFieldChange('voucherNo', e.target.value)}
                    className={`w-full rounded-xl px-3 py-2 text-xs border ${
                      darkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-300'
                    }`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium opacity-80 mb-1">{t.fuelAndCarLbl}</label>
                  <div className="grid grid-cols-2 gap-1.5">
                    <select
                      value={claimForm.fuelType}
                      onChange={(e) => handleClaimFieldChange('fuelType', e.target.value)}
                      className={`rounded-xl px-2 py-2 text-xs border ${
                        darkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-300'
                      }`}
                    >
                      <option value="95 Ron">95 Ron</option>
                      <option value="92 Ron">92 Ron</option>
                      <option value="Diesel">Diesel</option>
                      <option value="Premium Diesel">P.Diesel</option>
                    </select>
                    <input
                      type="text"
                      placeholder="1Q/1669"
                      value={claimForm.carNo}
                      onChange={(e) => handleClaimFieldChange('carNo', e.target.value)}
                      className={`rounded-xl px-2 py-2 text-xs border ${
                        darkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-300'
                      }`}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-xs font-medium opacity-80 mb-1">{t.litersLbl}</label>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="17"
                    value={claimForm.liters}
                    onChange={(e) => handleClaimFieldChange('liters', e.target.value)}
                    className={`w-full rounded-xl px-2.5 py-2 text-xs font-mono border ${
                      darkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-300'
                    }`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium opacity-80 mb-1">{t.pricePerLiterLbl}</label>
                  <input
                    type="number"
                    placeholder="3640"
                    value={claimForm.pricePerLiter}
                    onChange={(e) => handleClaimFieldChange('pricePerLiter', e.target.value)}
                    className={`w-full rounded-xl px-2.5 py-2 text-xs font-mono border ${
                      darkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-300'
                    }`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">
                    {t.totalMmkLbl} <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="number"
                    placeholder="61880"
                    value={claimForm.amountMmk}
                    onChange={(e) => handleClaimFieldChange('amountMmk', e.target.value)}
                    className={`w-full rounded-xl px-2.5 py-2 text-xs font-mono font-bold border ${
                      darkMode
                        ? 'bg-slate-900 border-slate-700 text-amber-400'
                        : 'bg-slate-50 border-slate-300'
                    }`}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-medium opacity-80 mb-1">{t.claimStatusLbl}</label>
                  <select
                    value={claimForm.status}
                    onChange={(e) => handleClaimFieldChange('status', e.target.value)}
                    className={`w-full rounded-xl px-3 py-2 text-xs border font-semibold ${
                      darkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-300'
                    }`}
                  >
                    <option value="Pending">{t.statusPendingOpt}</option>
                    <option value="Claimed">{t.statusClaimedOpt}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium opacity-80 mb-1">{t.notesLbl}</label>
                  <input
                    type="text"
                    placeholder={t.notesPlaceholder}
                    value={claimForm.notes}
                    onChange={(e) => handleClaimFieldChange('notes', e.target.value)}
                    className={`w-full rounded-xl px-3 py-2 text-xs border ${
                      darkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-300'
                    }`}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isScanningReceipt}
                className="w-full bg-[#42B0D5] hover:bg-sky-400 disabled:opacity-50 text-[#00243D] py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 shadow transition"
              >
                <Plus className="w-4 h-4" /> {t.saveClaimBtn}
              </button>
            </form>

            <div
              className={`p-3 rounded-2xl border space-y-2.5 print:hidden ${
                darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <select
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  className={`rounded-lg px-2 py-1 text-[11px] font-mono border ${
                    darkMode ? 'bg-slate-900 border-slate-700 text-slate-200' : 'bg-slate-50 border-slate-300'
                  }`}
                >
                  <option value="All">{t.allMonthsOpt}</option>
                  {availableMonths.map((mKey) => (
                    <option key={mKey} value={mKey}>
                      {formatMonthLabel(mKey)}
                    </option>
                  ))}
                </select>
                <span className="opacity-70 font-mono">
                  {filteredClaims.reduce((s, c) => s + Number(c.amountMmk || 0), 0).toLocaleString()} MMK
                </span>
              </div>

              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 opacity-50" />
                  <input
                    type="text"
                    placeholder={t.searchClaimPlaceholder}
                    value={claimSearch}
                    onChange={(e) => setClaimSearch(e.target.value)}
                    className={`w-full pl-8 pr-3 py-1.5 rounded-xl text-xs border ${
                      darkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-300'
                    }`}
                  />
                </div>
                <button
                  type="button"
                  onClick={exportClaimsCSV}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1 shadow"
                >
                  <Download className="w-3.5 h-3.5" /> CSV
                </button>
                <button
                  type="button"
                  onClick={triggerPrintReport}
                  className="bg-[#42B0D5] hover:bg-sky-400 text-[#00243D] px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 shadow"
                >
                  <Printer className="w-3.5 h-3.5" /> PDF
                </button>
              </div>

              <div className="grid grid-cols-3 gap-1.5 text-xs">
                <button
                  type="button"
                  onClick={() => setClaimFilter('All')}
                  className={`py-1.5 rounded-lg font-semibold transition ${
                    claimFilter === 'All'
                      ? 'bg-[#42B0D5] text-[#00243D] font-bold'
                      : darkMode
                      ? 'bg-slate-700 text-slate-300'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {t.filterAll} ({fuelClaims.length})
                </button>
                <button
                  type="button"
                  onClick={() => setClaimFilter('Pending')}
                  className={`py-1.5 rounded-lg font-semibold transition ${
                    claimFilter === 'Pending'
                      ? 'bg-amber-600 text-white'
                      : darkMode
                      ? 'bg-slate-700 text-amber-300'
                      : 'bg-amber-50 text-amber-700'
                  }`}
                >
                  {t.filterPending} ({pendingClaims.length})
                </button>
                <button
                  type="button"
                  onClick={() => setClaimFilter('Claimed')}
                  className={`py-1.5 rounded-lg font-semibold transition ${
                    claimFilter === 'Claimed'
                      ? 'bg-emerald-600 text-white'
                      : darkMode
                      ? 'bg-slate-700 text-emerald-300'
                      : 'bg-emerald-50 text-emerald-700'
                  }`}
                >
                  {t.filterClaimed} ({claimedClaims.length})
                </button>
              </div>
            </div>

            {filteredClaims.length === 0 ? (
              <div
                className={`text-center py-10 rounded-2xl border space-y-2 ${
                  darkMode ? 'bg-slate-800/40 border-slate-800' : 'bg-slate-100 border-slate-200'
                }`}
              >
                <Receipt className="w-9 h-9 mx-auto opacity-40" />
                <p className="text-xs opacity-70">{t.noClaims}</p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredClaims.map((claim) => {
                  const isClaimed = claim.status === 'Claimed';
                  return (
                    <div
                      key={claim.id}
                      className={`p-4 rounded-2xl border space-y-3 shadow-md ${
                        darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
                      }`}
                    >
                      <div className="flex justify-between items-start border-b pb-2.5 border-slate-700/40">
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-xs font-mono opacity-65">{claim.date}</span>
                            <span
                              className={`text-[10px] px-2 py-0.5 rounded-full font-bold border ${
                                isClaimed
                                  ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                                  : 'bg-amber-500/15 text-amber-400 border-amber-500/30'
                              }`}
                            >
                              {isClaimed ? t.badgeClaimed : t.badgePending}
                            </span>
                          </div>
                          <h3 className="font-bold text-sm mt-1">{claim.station}</h3>
                          <p className="text-[11px] opacity-65 font-mono">
                            {claim.voucherNo} • {claim.carNo}
                          </p>
                        </div>

                        <div className="text-right">
                          <span className="text-base font-bold text-amber-400 block">
                            {Number(claim.amountMmk).toLocaleString()} MMK
                          </span>
                          <span className="text-[11px] opacity-70 font-mono">
                            {claim.liters ? `${claim.liters} L` : ''} ({claim.fuelType})
                          </span>
                        </div>
                      </div>

                      {claim.notes && <p className="text-xs opacity-80">📝 {claim.notes}</p>}

                      {isClaimed && claim.claimedDate && (
                        <p className="text-[11px] text-emerald-400">
                          {t.claimedDateLbl} {claim.claimedDate}
                        </p>
                      )}

                      {claim.receiptImage && (
                        <div>
                          <img
                            src={claim.receiptImage}
                            alt="Voucher Receipt"
                            onClick={() => setPreviewReceipt(claim.receiptImage)}
                            className="w-full max-h-40 object-cover rounded-xl border border-slate-700/50 cursor-pointer"
                          />
                        </div>
                      )}

                      <div className="flex justify-between items-center pt-1 gap-2 print:hidden">
                        <button
                          type="button"
                          onClick={() => toggleClaimStatus(claim.id)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition ${
                            isClaimed
                              ? 'bg-amber-600/20 text-amber-300 border border-amber-500/30 hover:bg-amber-600/30'
                              : 'bg-emerald-600 text-white hover:bg-emerald-500 shadow'
                          }`}
                        >
                          {isClaimed ? (
                            <>
                              <Clock className="w-3.5 h-3.5" /> {t.markAsPending}
                            </>
                          ) : (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5" /> {t.markAsClaimed}
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => deleteClaim(claim.id)}
                          className="text-xs text-rose-400 hover:text-rose-300 flex items-center gap-1 opacity-75 hover:opacity-100"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> {t.deleteBtn}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 5: GOOGLE MAPS NAVIGATION */}
        {activeTab === 'nav' && (
          <div className="space-y-4">
            <div
              className={`p-4 rounded-2xl border space-y-3 shadow-lg ${
                darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#42B0D5]" /> {t.currentGpsOrigin}
                </span>
                <button
                  type="button"
                  onClick={fetchLiveGPS}
                  disabled={isLocating}
                  className="text-[11px] text-[#42B0D5] hover:underline flex items-center gap-1 font-medium"
                >
                  <Crosshair className={`w-3 h-3 ${isLocating ? 'animate-spin' : ''}`} />
                  {isLocating ? t.locating : t.refreshGps}
                </button>
              </div>

              <div className="w-full h-52 rounded-xl overflow-hidden border border-slate-700/60 bg-slate-900">
                <iframe
                  title="Current GPS Google Map"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://maps.google.com/maps?q=${currentCoords.lat},${currentCoords.lng}&z=15&output=embed`}
                />
              </div>

              <div
                className={`p-3 rounded-xl border text-xs font-mono ${
                  darkMode
                    ? 'bg-slate-900 border-slate-700 text-slate-300'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <p className="font-sans font-semibold">
                  {getNearestTownship(currentCoords.lat, currentCoords.lng)}
                </p>
                <p className="text-[11px] opacity-75 mt-1">
                  Lat: {currentCoords.lat.toFixed(6)}, Lng: {currentCoords.lng.toFixed(6)}
                </p>
                {gpsError && <p className="text-[11px] text-amber-400 mt-1 font-sans">{gpsError}</p>}
              </div>

              <a
                href={buildGoogleMapsUrl('')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow transition"
              >
                <MapPin className="w-4 h-4" /> {t.openCurrentInMaps}{' '}
                <ExternalLink className="w-3.5 h-3.5 opacity-75" />
              </a>
            </div>

            <div
              className={`p-4 rounded-2xl border space-y-3 ${
                darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200 shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-xs flex items-center gap-1.5 text-[#42B0D5]">
                  <Compass className="w-4 h-4" /> {t.customRouteTitle}
                </h3>
                <span className="text-[10px] opacity-60">{t.drivingMode}</span>
              </div>

              <div className="space-y-2">
                <input
                  type="text"
                  placeholder={t.customDestPlaceholder}
                  value={navDestinationInput}
                  onChange={(e) => setNavDestinationInput(e.target.value)}
                  className={`w-full rounded-xl px-3.5 py-2.5 text-xs border ${
                    darkMode ? 'bg-slate-900 border-slate-700 text-white' : 'bg-slate-50 border-slate-300'
                  }`}
                />

                <a
                  href={buildGoogleMapsUrl(navDestinationInput)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#42B0D5] hover:bg-sky-400 text-[#00243D] py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-lg transition"
                >
                  <Navigation className="w-4 h-4 fill-current" /> {t.startGoogleMapsNav}{' '}
                  <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                </a>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-xs font-semibold opacity-70 px-1">{t.presetsTitle}</h3>
              <div className="grid grid-cols-1 gap-2">
                {yangonLocations.map((loc, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-xl border flex items-center justify-between transition ${
                      darkMode
                        ? 'bg-slate-800/80 border-slate-700/80 hover:bg-slate-700'
                        : 'bg-white border-slate-200 hover:bg-slate-50 shadow-sm'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-[#42B0D5]/15 text-[#42B0D5] rounded-lg">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold">{loc.name}</p>
                        <p className="text-[10px] opacity-60">{loc.address}</p>
                      </div>
                    </div>

                    <a
                      href={buildGoogleMapsUrl(loc.query)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#42B0D5] hover:bg-sky-400 text-[#00243D] px-3 py-1.5 rounded-xl text-[11px] font-bold shadow flex items-center gap-1 transition shrink-0"
                    >
                      <Navigation className="w-3 h-3 fill-current" /> Google Maps
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Large Signature Modal (Single & Batch Signing) */}
      {signingLog && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div
            className={`max-w-sm w-full rounded-2xl border p-4 space-y-3.5 shadow-2xl ${
              darkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-800'
            }`}
          >
            <div className="flex items-center justify-between border-b pb-2.5 border-slate-700/50">
              <div>
                <h3 className="font-bold text-sm flex items-center gap-1.5">
                  <PenTool className="w-4 h-4 text-[#42B0D5]" /> {t.sigModalTitle}
                  {batchQueueIds.length > 0 && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      +{batchQueueIds.length} left
                    </span>
                  )}
                </h3>
                <p className="text-[11px] opacity-75 mt-0.5">
                  {signingLog.passengerName} • {signingLog.date} • {signingLog.totalKm} KM
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSigningLogId(null);
                  setBatchQueueIds([]);
                }}
                className="p-1 rounded-lg opacity-70 hover:opacity-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="border-2 border-slate-400/60 rounded-2xl bg-white overflow-hidden touch-none relative">
              <canvas
                ref={modalCanvasRef}
                width={520}
                height={210}
                onMouseDown={startModalDrawing}
                onMouseMove={drawModal}
                onMouseUp={stopModalDrawing}
                onMouseLeave={stopModalDrawing}
                onTouchStart={startModalDrawing}
                onTouchMove={drawModal}
                onTouchEnd={stopModalDrawing}
                className="w-full h-48 cursor-crosshair block"
              />
              {!modalSignatureData && (
                <div className="absolute inset-0 pointer-events-none flex items-center justify-center text-slate-400 text-xs italic px-4 text-center">
                  {t.signPlaceholder}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={clearModalSignature}
                className="px-3 py-2 rounded-xl text-xs font-semibold bg-rose-600/20 text-rose-300 border border-rose-500/30 hover:bg-rose-600/30 flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" /> {t.clearBtn}
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSigningLogId(null);
                    setBatchQueueIds([]);
                  }}
                  className="px-3 py-2 rounded-xl text-xs font-semibold bg-slate-700 hover:bg-slate-600 text-white"
                >
                  {t.cancelBtn}
                </button>
                {batchQueueIds.length > 0 ? (
                  <button
                    type="button"
                    onClick={() => commitModalSignature(true)}
                    className="px-3.5 py-2 rounded-xl text-xs font-bold bg-[#42B0D5] hover:bg-sky-400 text-[#00243D] shadow"
                  >
                    {t.saveAndNextBtn}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => commitModalSignature(false)}
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-[#42B0D5] hover:bg-sky-400 text-[#00243D] shadow"
                  >
                    {t.saveSigBtn}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Receipt Lightbox Modal */}
      {previewReceipt && (
        <div
          onClick={() => setPreviewReceipt(null)}
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
        >
          <div className="max-w-md w-full space-y-2 text-center">
            <img
              src={previewReceipt}
              alt="Full Receipt"
              className="w-full max-h-[80vh] object-contain rounded-xl border border-slate-700"
            />
            <p className="text-xs text-slate-300">{t.closePreview}</p>
          </div>
        </div>
      )}

      {/* Bottom Sticky Navigation */}
      <footer
        className={`fixed bottom-0 left-0 right-0 py-2 px-3 border-t z-40 max-w-md mx-auto backdrop-blur-md print:hidden ${
          darkMode ? 'bg-slate-900/95 border-slate-800' : 'bg-white/95 border-slate-200'
        }`}
      >
        <div className="flex justify-around items-center">
          <button
            type="button"
            onClick={() => setActiveTab('tracker')}
            className={`flex flex-col items-center space-y-1 text-[10px] ${
              activeTab === 'tracker' ? 'text-[#42B0D5] font-bold' : 'opacity-55'
            }`}
          >
            <Car className="w-4 h-4" />
            <span>{t.bottomDrive}</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('logs')}
            className={`flex flex-col items-center space-y-1 text-[10px] ${
              activeTab === 'logs' ? 'text-[#42B0D5] font-bold' : 'opacity-55'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>{t.bottomKm}</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('weekly')}
            className={`flex flex-col items-center space-y-1 text-[10px] ${
              activeTab === 'weekly' ? 'text-[#42B0D5] font-bold' : 'opacity-55'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>{t.bottomWeekly}</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('claims')}
            className={`flex flex-col items-center space-y-1 text-[10px] ${
              activeTab === 'claims' ? 'text-[#42B0D5] font-bold' : 'opacity-55'
            }`}
          >
            <Receipt className="w-4 h-4" />
            <span>{t.bottomClaims}</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('nav')}
            className={`flex flex-col items-center space-y-1 text-[10px] ${
              activeTab === 'nav' ? 'text-[#42B0D5] font-bold' : 'opacity-55'
            }`}
          >
            <Navigation className="w-4 h-4" />
            <span>{t.bottomMaps}</span>
          </button>
        </div>
      </footer>
    </div>
  );
}


