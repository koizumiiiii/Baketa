/**
 * Shared internationalization utilities for Baketa auth pages
 */

/** Supported languages for auth pages */
var SUPPORTED_LANGUAGES = ['ja', 'en', 'ko', 'zh-CN', 'zh-TW', 'fr', 'de', 'it', 'es', 'pt'];

/**
 * Get language from browser preferences only
 * @returns {string} The detected language code
 */
function getLanguage() {
    // Fallback to browser language
    const browserLang = navigator.language || navigator.userLanguage || 'en';
    if (SUPPORTED_LANGUAGES.includes(browserLang)) {
        return browserLang;
    }
    // Prefix match (e.g., 'fr-FR' -> 'fr', 'ko-KR' -> 'ko')
    const prefix = browserLang.split('-')[0];
    if (prefix === 'zh') {
        return (browserLang.includes('TW') || browserLang.includes('Hant')) ? 'zh-TW' : 'zh-CN';
    }
    var match = SUPPORTED_LANGUAGES.find(function(l) { return l === prefix; });
    if (match) return match;
    return 'en';
}

/** Apply the shared closure notice without reading the current URL. */
const CLOSURE_TRANSLATIONS = {
    "ja": {
        "title": "Baketa アカウントサービスは終了しました",
        "release": "最終版 v1.0.0",
        "home": "サイトトップ",
        "contact": "個人データ削除の問い合わせ"
    },
    "en": {
        "title": "The Baketa account service has ended",
        "release": "Final version v1.0.0",
        "home": "Site home",
        "contact": "Personal data deletion inquiries"
    },
    "ko": {
        "title": "Baketa 계정 서비스가 종료되었습니다",
        "release": "최종 버전 v1.0.0",
        "home": "사이트 홈",
        "contact": "개인정보 삭제 문의"
    },
    "zh-CN": {
        "title": "Baketa 账户服务已结束",
        "release": "最终版本 v1.0.0",
        "home": "网站首页",
        "contact": "个人数据删除咨询"
    },
    "zh-TW": {
        "title": "Baketa 帳戶服務已結束",
        "release": "最終版本 v1.0.0",
        "home": "網站首頁",
        "contact": "個人資料刪除諮詢"
    },
    "fr": {
        "title": "Le service de comptes Baketa est terminé",
        "release": "Version finale v1.0.0",
        "home": "Accueil du site",
        "contact": "Demandes de suppression de données personnelles"
    },
    "de": {
        "title": "Der Baketa-Kontodienst wurde eingestellt",
        "release": "Letzte Version v1.0.0",
        "home": "Startseite",
        "contact": "Anfragen zur Löschung personenbezogener Daten"
    },
    "it": {
        "title": "Il servizio account Baketa è terminato",
        "release": "Versione finale v1.0.0",
        "home": "Pagina iniziale",
        "contact": "Richieste di cancellazione dei dati personali"
    },
    "es": {
        "title": "El servicio de cuentas Baketa ha finalizado",
        "release": "Versión final v1.0.0",
        "home": "Página de inicio",
        "contact": "Consultas sobre eliminación de datos personales"
    },
    "pt": {
        "title": "O serviço de contas Baketa foi encerrado",
        "release": "Versão final v1.0.0",
        "home": "Página inicial",
        "contact": "Consultas sobre exclusão de dados pessoais"
    }
};
function applyTranslations(lang) {
    const t = CLOSURE_TRANSLATIONS[lang] || CLOSURE_TRANSLATIONS.en;
    document.documentElement.lang = lang;
    document.title = t.title + ' - Baketa';
    for (const [key, value] of Object.entries(t)) {
        document.getElementById(key).textContent = value;
    }
}
document.addEventListener('DOMContentLoaded', () => {
    const lang = getLanguage();
    const selector = document.getElementById('language');
    selector.value = lang;
    applyTranslations(lang);
    selector.addEventListener('change', () => applyTranslations(selector.value));
});
