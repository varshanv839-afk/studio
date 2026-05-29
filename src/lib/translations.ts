
export type TranslationKey = 
  | 'welcome' 
  | 'dashboard' 
  | 'linkScanner' 
  | 'securityAdvisor' 
  | 'transactions' 
  | 'vault' 
  | 'tips' 
  | 'reportScam'
  | 'trustGauge'
  | 'safetyScore'
  | 'recentLogs'
  | 'dailyTips'
  | 'protectionActive'
  | 'securityCenter';

export const translations: Record<string, Record<TranslationKey, string>> = {
  English: {
    welcome: "Welcome back, Arthur",
    dashboard: "Dashboard",
    linkScanner: "Link Scanner",
    securityAdvisor: "Security Advisor",
    transactions: "Transactions",
    vault: "History Vault",
    tips: "Safety Tips",
    reportScam: "REPORT SCAM",
    trustGauge: "Trust Gauge",
    safetyScore: "Safety Score",
    recentLogs: "Recent Security Logs",
    dailyTips: "Daily Safety Tips",
    protectionActive: "Active Protection",
    securityCenter: "Security Center"
  },
  Kannada: {
    welcome: "ಮರಳಿ ಸ್ವಾಗತ, ಆರ್ಥರ್",
    dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    linkScanner: "ಲಿಂಕ್ ಸ್ಕ್ಯಾನರ್",
    securityAdvisor: "ಭದ್ರತಾ ಸಲಹೆಗಾರ",
    transactions: "ವಹಿವಾಟುಗಳು",
    vault: "ಇತಿಹಾಸ ಸಂಗ್ರಹ",
    tips: "ಸುರಕ್ಷತಾ ಸಲಹೆಗಳು",
    reportScam: "ವಂಚನೆ ವರದಿ ಮಾಡಿ",
    trustGauge: "ವಿಶ್ವಾಸಾರ್ಹತೆ ಮಾಪಕ",
    safetyScore: "ಸುರಕ್ಷತಾ ಸ್ಕೋರ್",
    recentLogs: "ಇತ್ತೀಚಿನ ಭದ್ರತಾ ದಾಖಲೆಗಳು",
    dailyTips: "ದೈನಂದಿನ ಸುರಕ್ಷತಾ ಸಲಹೆಗಳು",
    protectionActive: "ಸಕ್ರಿಯ ರಕ್ಷಣೆ",
    securityCenter: "ಸುರಕ್ಷತಾ ಕೇಂದ್ರ"
  },
  // Placeholders for other languages
  Hindi: {
    welcome: "वापसी पर स्वागत है, आर्थर",
    dashboard: "डैशबोर्ड",
    linkScanner: "लिंक स्कैनर",
    securityAdvisor: "सुरक्षा सलाहकार",
    transactions: "लेन-देन",
    vault: "इतिहास वॉल्ट",
    tips: "सुरक्षा युक्तियाँ",
    reportScam: "घोटाले की रिपोर्ट करें",
    trustGauge: "ट्रಸ್ಟ್ गेज",
    safetyScore: "सुरक्षा स्कोर",
    recentLogs: "हालिया सुरक्षा लॉग",
    dailyTips: "दैनिक सुरक्षा युक्तियाँ",
    protectionActive: "सक्रिय सुरक्षा",
    securityCenter: "सुरक्षा केंद्र"
  }
};
