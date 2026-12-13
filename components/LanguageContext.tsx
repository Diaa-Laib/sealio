import React, { createContext, useContext, useEffect, useState } from 'react';

export type AppLanguage = 'ar' | 'fr';

const STORAGE_KEY = 'Sealio_language';

const translations: Record<AppLanguage, Record<string, string>> = {
  ar: {
    // عام والتنقل
    settings: 'الإعدادات',
    dashboard: 'لوحة التحكم',
    campaigns: 'الحملات',
    gallery: 'المعرض',
    analytics: 'التحليلات',
    transactions: 'المعاملات',
    issuedCards: 'البطاقات الصادرة',
    customers: 'العملاء',
    language: 'اللغة',
    arabic: 'العربية',
    french: 'الفرنسية',
    switchLanguageDesc: 'اختر لغة واجهة التطبيق والاتجاه (من اليمين إلى اليسار أو اليسار إلى اليمين).',

    // الاشتراك وصلاحيته
    subscriptionTitle: 'حالة الاشتراك وفترة الصلاحية',
    subscriptionSubtitle: 'اطلع على حالة الاشتراك، تاريخ البداية، تاريخ الانتهاء، والتواصل مع الأدمن.',
    currentStatus: 'الحالة الحالية',
    statusActive: 'نشط',
    statusExpired: 'منتهي الصلاحية',
    subscribedOn: 'تاريخ بداية الاشتراك',
    expiresOn: 'تاريخ انتهاء الاشتراك',
    notDefined: 'غير محدد',
    subscriptionExpiredBadge: 'انتهى الاشتراك',
    subscriptionExpiredHeading: 'انتهت صلاحية اشتراكك في Sealio',
    subscriptionExpiredText:
      'تم إيقاف الوصول إلى إدارة الحملات والبطاقات والعملاء. تواصل مع الأدمن عبر واتساب (+213 655 92 68 29) لتجديد اشتراكك.',
    subscriptionActiveNote:
      'للتجديد أو الاستفسار حول الاشتراك، يمكنك التواصل مع الأدمن عبر واتساب (+213 655 92 68 29).',
    contactAdminWhatsapp: 'تواصل مع الأدمن (واتساب)',
    goToSettings: 'الإعدادات',

    // الإعدادات والملف الشخصي
    settingsSubtitle: 'إدارة الملف الشخصي، كلمة المرور، فريق العمل، والحساب.',
    editProfile: 'تعديل الملف الشخصي',
    editProfileDesc: 'تحديث اسم النشاط التجاري والبريد الإلكتروني.',
    businessName: 'اسم النشاط التجاري / الاسم الظاهر',
    emailAddress: 'البريد الإلكتروني',
    publicSlug: 'الرابط العام (Slug)',
    slugReadonlyNote: 'لا يمكن تغيير الرابط العام بعد إنشاء الحساب.',
    saveProfile: 'حفظ الملف الشخصي',
    saving: 'جاري الحفظ...',
    profileUpdated: 'تم تحديث الملف الشخصي بنجاح.',
    changePassword: 'تغيير كلمة المرور',
    changePasswordDesc: 'تحديث كلمة مرور الحساب (6 أحرف على الأقل).',
    newPassword: 'كلمة المرور الجديدة',
    confirmNewPassword: 'تأكيد كلمة المرور الجديدة',
    passwordsMismatch: 'كلمتا المرور غير متطابقتين.',
    changePasswordBtn: 'تغيير كلمة المرور',
    changing: 'جاري التغيير...',
    passwordChanged: 'تم تغيير كلمة المرور بنجاح.',
    staffAccounts: 'حسابات الموظفين',
    staffAccountsDesc: 'إنشاء حسابات للموظفين لإصدار البطاقات وإدارة الأختام.',
    addStaff: 'إضافة موظف',
    adding: 'جاري الإضافة...',
    dangerZone: 'منطقة الخطر',
    dangerZoneDesc: 'حذف حساب المالك وجميع حسابات الموظفين وبيانات الحملات والعملاء نهائياً.',
    deleteAccount: 'حذف الحساب',
  },
  fr: {
    // Général et navigation
    settings: 'Paramètres',
    dashboard: 'Tableau de bord',
    campaigns: 'Campagnes',
    gallery: 'Galerie',
    analytics: 'Analytique',
    transactions: 'Transactions',
    issuedCards: 'Cartes émises',
    customers: 'Clients',
    language: 'Langue',
    arabic: 'Arabe',
    french: 'Français',
    switchLanguageDesc: "Choisissez la langue de l'interface et le sens d'affichage (RTL ou LTR).",

    // Abonnement et validité
    subscriptionTitle: 'Abonnement et validité',
    subscriptionSubtitle:
      "Consultez l'état de votre abonnement, la date de début, la date d'expiration et contactez l'administrateur.",
    currentStatus: 'Statut actuel',
    statusActive: 'Actif',
    statusExpired: 'Expiré',
    subscribedOn: 'Abonné le',
    expiresOn: "Date d'expiration",
    notDefined: 'Non définie',
    subscriptionExpiredBadge: 'Abonnement expiré',
    subscriptionExpiredHeading: 'Votre abonnement Sealio a expiré',
    subscriptionExpiredText:
      "L'accès à la gestion des campagnes, cartes et clients est suspendu. Contactez l'administrateur sur WhatsApp (+213 655 92 68 29) pour renouveler votre abonnement.",
    subscriptionActiveNote:
      "Besoin d'aide ou de renouvellement ? Contactez l'administrateur sur WhatsApp (+213 655 92 68 29).",
    contactAdminWhatsapp: "Contacter l'admin (WhatsApp)",
    goToSettings: 'Paramètres',

    // Paramètres et profil
    settingsSubtitle: 'Gérez votre profil, mot de passe, équipe et compte.',
    editProfile: 'Modifier le profil',
    editProfileDesc: "Mettre à jour le nom de l'entreprise et l'adresse e-mail.",
    businessName: "Nom de l'entreprise / Nom affiché",
    emailAddress: 'Adresse e-mail',
    publicSlug: 'Lien public (Slug)',
    slugReadonlyNote: 'Votre lien public ne peut pas être modifié après inscription.',
    saveProfile: 'Enregistrer le profil',
    saving: 'Enregistrement...',
    profileUpdated: 'Profil mis à jour avec succès.',
    changePassword: 'Changer le mot de passe',
    changePasswordDesc: 'Mettre à jour le mot de passe (au moins 6 caractères).',
    newPassword: 'Nouveau mot de passe',
    confirmNewPassword: 'Confirmer le nouveau mot de passe',
    passwordsMismatch: 'Les nouveaux mots de passe ne correspondent pas.',
    changePasswordBtn: 'Changer le mot de passe',
    changing: 'Modification...',
    passwordChanged: 'Mot de passe modifié avec succès.',
    staffAccounts: 'Comptes du personnel',
    staffAccountsDesc: 'Créer des accès pour le personnel afin de gérer les cartes et tampons.',
    addStaff: 'Ajouter un membre',
    adding: 'Ajout...',
    dangerZone: 'Zone dangereuse',
    dangerZoneDesc:
      'Supprimer définitivement votre compte propriétaire, les comptes personnel et toutes les données.',
    deleteAccount: 'Supprimer le compte',
  },
};

interface LanguageContextValue {
  language: AppLanguage;
  setLanguage: (lang: AppLanguage) => void;
  toggleLanguage: () => void;
  isArabic: boolean;
  dir: 'rtl' | 'ltr';
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  language: 'fr',
  setLanguage: () => {},
  toggleLanguage: () => {},
  isArabic: false,
  dir: 'ltr',
  t: (key) => key,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<AppLanguage>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === 'ar' || saved === 'fr' ? saved : 'fr';
    } catch {
      return 'fr';
    }
  });

  const setLanguage = (nextLang: AppLanguage) => {
    setLanguageState(nextLang);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLang);
    } catch {
      // تجاهل أخطاء التخزين المحلي
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'ar' ? 'fr' : 'ar');
  };

  const isArabic = language === 'ar';
  const dir: 'rtl' | 'ltr' = isArabic ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = dir;
  }, [language, dir]);

  const t = (key: string) => translations[language][key] ?? translations.fr[key] ?? key;

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, isArabic, dir, t }}>
      <div dir={dir} className="min-h-screen w-full">
        {children}
      </div>
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);