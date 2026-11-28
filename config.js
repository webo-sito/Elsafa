/* ============================================================
   Al Seif Modern Language School — payment page configuration
   Edit ONLY this file. No other file needs to change.
   ============================================================ */
window.SCHOOL_CONFIG = {
  school: {
    nameAr: "مدرسة السيف الحديثة للغات",
    nameEn: "Al Seif Modern Language School",
    logo: "assets/logo.webp", // path to the logo file; empty = no logo shown
    logoAlt: "شعار مدرسة السيف الحديثة للغات"
  },

  bank: {
    bankName: "National Bank of Egypt (NBE)",
    bankNameAr: "البنك الأهلي المصري",
    beneficiary: "مدرسة السيف الحديثة للغات",
    method: "تحويل إلى حساب بنكي", // Bank Account Transfer
    accountNumber: "3133131289425200018" // letters/digits only, 8–34 characters
  },

  // Shown under «خطوات سداد المصروفات» (one item per step)
  steps: [
    "افتح تطبيق InstaPay أو تطبيق البنك الخاص بك.",
    "اختر التحويل إلى حساب بنكي.",
    "أدخل بيانات الحساب البنكي الخاصة بالمدرسة.",
    "تأكد من ظهور اسم المستفيد الصحيح قبل تأكيد التحويل.",
    "احتفظ بإيصال التحويل وأرسله إلى إدارة المدرسة مع اسم الطالب."
  ],

  // Highlighted notice. {beneficiary} is replaced with bank.beneficiary automatically.
  notice: "راجع بيانات المستفيد بعناية قبل تأكيد التحويل، وتأكد من ظهور الاسم «{beneficiary}». احتفظ بإيصال التحويل وأرسله إلى إدارة المدرسة مع اسم الطالب.",

  // Smaller supporting notes under the notice
  notes: [
    "قد تُطبَّق رسوم أو حدود على التحويل وفقًا لسياسة البنك أو التطبيق الذي تستخدمه.",
    "هذه الصفحة تعرض بيانات الحساب فقط، ولا تنفّذ أي عملية دفع ولا تؤكدها."
  ]
};
