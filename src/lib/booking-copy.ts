import type { Locale } from '@/i18n-config';
import type { PropertyListing } from './hostaway-types';

// Public paths already distributed to guests. Keep these independent of channel titles.
const paths: Record<number, string> = {
    226961: "homevision-galerius-arch-condo-city-center-226961",
    227004: "homevision-stylish-serene-condo-city-center-227004",
    227094: "homevision-comfort-in-the-heart-of-the-city-227094",
    263225: "homevision-bright-spacious-next-to-city-center-263225",
    316453: "homevision-downtown-lambda-316453",
    383939: "heart-of-ladadika-ac-smart-tv-self-check-in-383939",
    385055: "100mbpssmart-tvacself-check-infull-kitchen-385055",
    455593: "100-mbpssmart-tvacself-check-infull-kitchen-455593",
    465070: "art-galore-465070",
    467874: "homevision-1-gbit-ac-central-quiet-bright-467874",
    504325: "-504325",
    505631: "homevision-nest-505631",
    511904: "homevision-thessaloniki-at-your-feet-511904",
    568717: "homevision-art-suite-by-aristotelous-square-568717",
    605605: "homevision-ano-poli-sea-view-parking-605605",
};

export function publishedSlug(id: number): string | undefined {
    return paths[id];
}

export function listingSlug(name: string, id: number): string {
    if (paths[id]) return paths[id];
    // New listings have an immutable ID, even when their channel title changes.
    return `stay-${id}`;
}

const names: Record<number, Record<Locale, string>> = {
    226961: { de: "Galeriusbogen \u00B7 Balkon mit Blick auf die Kamara","el": "Καμάρα · Μπαλκόνι με θέα στην Αψίδα του Γαλερίου", "en": "Galerius Arch · Balcony overlooking Kamara", "ru": "Балкон с видом на арку Галерия", "tr": "Galerius Kemeri manzaralı balkon", "bg": "Балкон с изглед към Арката на Галерий", "he": "מרפסת מול קשת גלריוס"},
    227004: { de: "Moderne Ferienwohnung im Zentrum","el": "Μοντέρνο διαμέρισμα στο κέντρο", "en": "Modern city centre apartment", "ru": "Современная квартира в центре", "tr": "Merkezde modern daire", "bg": "Модерен апартамент в центъра", "he": "דירה מודרנית במרכז העיר"},
    227094: { de: "Klassische Ferienwohnung im Zentrum","el": "Κλασικό διαμέρισμα στο κέντρο", "en": "Classic city centre apartment", "ru": "Классическая квартира в центре", "tr": "Merkezde klasik daire", "bg": "Класически апартамент в центъра", "he": "דירה קלאסית במרכז העיר"},
    263225: { de: "Ferienwohnung in einem restaurierten Haus","el": "Διαμέρισμα σε ανακαινισμένη μονοκατοικία", "en": "Apartment in a restored house", "ru": "Квартира в отреставрированном доме", "tr": "Yenilenmiş evde daire", "bg": "Апартамент в обновена къща", "he": "דירה בבית משופץ"},
    316453: { de: "Studio Downtown Lambda in Hafenn\u00E4he","el": "Στούντιο Downtown Lambda κοντά στο λιμάνι", "en": "Downtown Lambda studio near the port", "ru": "Студия Downtown Lambda у порта", "tr": "Limana yakın Downtown Lambda stüdyo", "bg": "Студио Downtown Lambda до пристанището", "he": "סטודיו Downtown Lambda ליד הנמל"},
    383939: { de: "Ladadika mit selbstst\u00E4ndigem Check-in","el": "Λαδάδικα με αυτόνομη άφιξη", "en": "Ladadika with self check-in", "ru": "Лададика · Самостоятельное заселение", "tr": "Ladadika · Kendi kendine giriş", "bg": "Лададика · Самостоятелно настаняване", "he": "לדדיקה · צ׳ק אין עצמאי"},
    385055: { de: "Ferienwohnung mit selbstst\u00E4ndigem Check-in","el": "Διαμέρισμα με αυτόνομη άφιξη", "en": "Apartment with self check-in", "ru": "Апартаменты с самостоятельным заселением", "tr": "Kendi kendine girişli daire", "bg": "Апартамент със самостоятелно настаняване", "he": "דירה עם צ׳ק אין עצמאי"},
    455593: { de: "Arbeitsplatz und WLAN mit 100 Mbit/s","el": "Χώρος εργασίας και Wi-Fi 100 Mbps", "en": "Workspace & 100 Mbps Wi-Fi", "ru": "Рабочее место и Wi-Fi 100 Мбит/с", "tr": "Çalışma alanı ve 100 Mbps Wi-Fi", "bg": "Работно място и Wi-Fi 100 Mbps", "he": "פינת עבודה ו-Wi-Fi במהירות 100 Mbps"},
    465070: { de: "Art Galore \u00B7 Wohnung im neoklassizistischen Haus","el": "Νεοκλασικό διαμέρισμα Art Galore", "en": "Art Galore · Neoclassical apartment", "ru": "Art Galore · Квартира в неоклассическом доме", "tr": "Art Galore · Neoklasik daire", "bg": "Art Galore · Неокласически апартамент", "he": "Art Galore · דירה בסגנון נאו־קלאסי"},
    467874: { de: "Zentrale Ferienwohnung mit Gigabit-Internet","el": "Κεντρικό διαμέρισμα με σύνδεση 1 Gbps", "en": "Central apartment with gigabit internet", "ru": "Квартира в центре с интернетом 1 Гбит/с", "tr": "Merkezde 1 Gbps internetli daire", "bg": "Централен апартамент с интернет 1 Gbps", "he": "דירה במרכז עם אינטרנט 1 Gbps"},
    504325: { de: "Olympou-Stra\u00DFe \u00B7 Treppe vor dem Aufzug","el": "Ολύμπου · Σκάλα πριν το ασανσέρ", "en": "Olympou Street · Stairs before the lift", "ru": "Олимпу · Лестница до лифта", "tr": "Olympou · Asansöre kadar merdiven", "bg": "Олимпу · Стълби до асансьора", "he": "אולימפו · מדרגות עד המעלית"},
    505631: { de: "Nest \u00B7 Renovierte Ferienwohnung im Zentrum","el": "Nest · Ανακαινισμένο διαμέρισμα στο κέντρο", "en": "Nest · Renovated central apartment", "ru": "Nest · Обновлённая квартира в центре", "tr": "Nest · Merkezde yenilenmiş daire", "bg": "Nest · Реновиран апартамент в центъра", "he": "Nest · דירה משופצת במרכז"},
    511904: { de: "Familienwohnung in Panorama","el": "Οικογενειακό διαμέρισμα στο Πανόραμα", "en": "Family apartment in Panorama", "ru": "Семейная квартира в Панораме", "tr": "Panorama’da aile dairesi", "bg": "Семеен апартамент в Панорама", "he": "דירה משפחתית בפנורמה"},
    568717: { de: "Art Suite am Aristoteles-Platz","el": "Art Suite δίπλα στην πλατεία Αριστοτέλους", "en": "Art Suite by Aristotelous Square", "ru": "Art Suite у площади Аристотеля", "tr": "Aristotelous Meydanı yakınında Art Suite", "bg": "Art Suite до площад Аристотел", "he": "Art Suite ליד כיכר אריסטוטלוס"},
    605605: { de: "Ano Poli \u00B7 Meerblick und privater Parkplatz","el": "Άνω Πόλη · Θέα στη θάλασσα και ιδιωτικό πάρκινγκ", "en": "Ano Poli · Sea view & private parking", "ru": "Ано Поли · Вид на море и своя парковка", "tr": "Ano Poli · Deniz manzarası ve özel otopark", "bg": "Ано Поли · Морска гледка и частен паркинг", "he": "אנו פולי · נוף לים וחניה פרטית"},
};

export function listingCopy(p: PropertyListing, lang: Locale) {
    const city = { de: "Thessaloniki", el: 'Θεσσαλονίκη', en: 'Thessaloniki', ru: 'Салоники', tr: 'Selanik', bg: 'Солун', he: 'סלוניקי' };
    const name = names[p.id]?.[lang];
    const title = name ? `${name} | ${city[lang]}` : `${p.name} | ${p.city}`;
    const n = p.personCapacity;
    const b = p.bedroomsNumber;
    const details = { de: `Bis zu ${n} Gäste · ${b ? b + " Schlafzimmer" : "Studio"}`,
        el: `Έως ${n} άτομα · ${b ? (b === 1 ? '1 υπνοδωμάτιο' : b + ' υπνοδωμάτια') : 'Στούντιο'}`,
        en: `Sleeps ${n} · ${b ? b + (b === 1 ? ' bedroom' : ' bedrooms') : 'Studio'}`,
        ru: `Гостей до ${n} · ${b ? 'Спален — ' + b : 'Студия'}`,
        tr: `${n} kişilik · ${b ? b + ' yatak odası' : 'Stüdyo'}`,
        bg: `До ${n} гости · ${b ? b + (b === 1 ? ' спалня' : ' спални') : 'Студио'}`,
        he: `עד ${n} אורחים · ${b ? (b === 1 ? 'חדר שינה אחד' : b + ' חדרי שינה') : 'סטודיו'}`,
    };
    const action = { de: "Pr\u00FCfen Sie Ihre Reisedaten und fragen Sie Ihren Aufenthalt direkt bei Homevision an.","el": "Ελέγξτε ημερομηνίες και στείλτε αίτημα απευθείας στη Homevision.", "en": "Check dates and request a stay directly with Homevision.", "ru": "Выберите даты и отправьте запрос напрямую в Homevision.", "tr": "Tarihleri kontrol edip doğrudan Homevision’a talep gönderin.", "bg": "Проверете датите и изпратете запитване директно до Homevision.", "he": "בדקו תאריכים ושלחו בקשת הזמנה ישירות ל-Homevision."};
    return { title, description: `${title}. ${details[lang]}. ${action[lang]}` };
}

// Retain house rules and surrounding paragraphs while removing channel-only messaging.
export function directDescription(text: string): string {
    return text.replace(/Welcome to our Airbnb!/gi, '')
        .replace(/(?:Message me anytime on the Airbnb app|You can reach us easily through the Airbnb app|We're happy to assist with any questions or requests through Airbnb messaging|You can contact us through the Airbnb app|Communication is preferable through Airbnb)[^.!?\n]*[.!?]?/gi, '')
        .replace(/\n{3,}/g, '\n\n').trim();
}

