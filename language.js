(() => {
  const preferenceKey = '24-master-support-language';
  const pageLanguage = document.documentElement.lang;
  const selection = new URLSearchParams(location.search).get('lang');
  let preference;

  try {
    if (selection === pageLanguage) localStorage.setItem(preferenceKey, selection);
    preference = localStorage.getItem(preferenceKey);
  } catch {
    // Language links still work when storage is unavailable.
  }

  if (pageLanguage !== 'zh-Hans' || selection === pageLanguage) return;

  const useEnglish = preference ? preference === 'en' : !/^zh(-|$)/i.test(navigator.language);

  if (useEnglish) location.replace('en.html');
})();
