import type { Locale } from '../i18n-config';
import type { PropertyListing } from './hostaway-types';
import descriptions from './stay-descriptions.json';

export const collectionPaths = {
    family: '/family-apartments-thessaloniki',
    centre: '/thessaloniki-city-centre-apartments',
} as const;
export type CollectionKind = keyof typeof collectionPaths;

// Curated against the published, source-hash-checked listing descriptions.
// Never advertise an inactive listing or facts from an outdated translation.
const members: Record<CollectionKind, number[]> = {
    family: [227094, 263225, 465070, 505631, 511904, 605605, 385055],
    centre: [226961, 227004, 227094, 316453, 383939, 465070, 467874, 504325, 568717],
};
const entries = descriptions as Record<string, { guests: number; bedrooms: number; copy: Record<Locale, string> }>;

function verified(p: PropertyListing, lang: Locale) {
    const entry = entries[String(p.id)];
    return !!entry && p.description.trim() === entry.copy[lang].trim() &&
        p.personCapacity === entry.guests && p.bedroomsNumber === entry.bedrooms;
}

export function collectionStays(listings: PropertyListing[], kind: CollectionKind, lang: Locale) {
    return members[kind].flatMap(id => listings.filter(p => p.id === id && verified(p, lang)));
}

export function parkingStay(listings: PropertyListing[], lang: Locale) {
    return listings.find(p => p.id === 605605 && verified(p, lang));
}

export const stayCollectionCopy = {
    "el": {
        "all": "Όλα τα διαμερίσματα",
        "guests": "Έως {n} επισκέπτες",
        "bedrooms": "Υπνοδωμάτια: {n}",
        "studio": "Στούντιο",
        "direct": "Ελέγξτε ημερομηνίες και στείλτε αίτημα διαμονής απευθείας στη Homevision από τη σελίδα του διαμερίσματος.",
        "parking": "Άνω Πόλη — διαμέρισμα με ιδιωτικό parking",
        "family": {
            "title": "Διαμερίσματα για οικογένειες στη Θεσσαλονίκη",
            "description": "Συγκρίνετε διαμερίσματα για οικογενειακές διακοπές στη Θεσσαλονίκη, με πραγματικές διατάξεις κρεβατιών και απευθείας αίτημα κράτησης.",
            "guide": "Αναζητήστε χώρο για όλη την οικογένεια, όχι μόνο μεγάλο αριθμό επισκεπτών. Οι επιλογές παρακάτω έχουν επιβεβαιωμένα χαρακτηριστικά όπως ξεχωριστά υπνοδωμάτια, μονά κρεβάτια, κουκέτες ή βρεφικό κρεβάτι. Ελέγξτε τη διάταξη ύπνου, το ασανσέρ και τα σκαλοπάτια πριν επιλέξετε.",
            "tipTitle": "Κέντρο, Πανόραμα ή Άνω Πόλη;",
            "tip": "Το κέντρο διευκολύνει τις μετακινήσεις με τα πόδια. Το Πανόραμα είναι εκτός κέντρου, ενώ στην Άνω Πόλη υπάρχουν ανηφόρες. Αν ταξιδεύετε με καρότσι, ελέγξτε την πρόσβαση κάθε ακινήτου."
        },
        "centre": {
            "title": "Διαμερίσματα στο κέντρο της Θεσσαλονίκης",
            "description": "Βρείτε διαμερίσματα στο κέντρο της Θεσσαλονίκης, κοντά στην Αριστοτέλους, την Καμάρα, την παραλία και τα Λαδάδικα. Απευθείας αίτημα διαμονής.",
            "guide": "Για μια επίσκεψη χωρίς πολλές μετακινήσεις επιλέξτε κατάλυμα κοντά στα μέρη που θέλετε να δείτε. Εδώ συγκρίνετε διαμερίσματα με επιβεβαιωμένη κεντρική τοποθεσία: από την Καμάρα και την Αριστοτέλους έως τα Λαδάδικα και το λιμάνι.",
            "tipTitle": "Έρχεστε με αυτοκίνητο;",
            "tip": "Η κεντρική τοποθεσία δεν σημαίνει ότι υπάρχει θέση στάθμευσης. Ελέγξτε τις παροχές πριν αποφασίσετε. Για ιδιωτικό parking δείτε το σχετικό κατάλυμα της Άνω Πόλης, εφόσον είναι στον κατάλογο· η επιστροφή από το κέντρο είναι ανηφορική."
        }
    },
    "en": {
        "all": "All apartments",
        "guests": "Up to {n} guests",
        "bedrooms": "Bedrooms: {n}",
        "studio": "Studio",
        "direct": "Check your dates and request a stay directly with Homevision from the apartment page.",
        "parking": "Ano Poli — apartment with private parking",
        "family": {
            "title": "Family apartments in Thessaloniki",
            "description": "Compare Thessaloniki family apartments with verified sleeping arrangements and request your stay directly.",
            "guide": "Choose a place where everyone has room, not just a high guest capacity. These stays have documented features such as separate bedrooms, single beds, bunk beds or a cot. Check bed layouts, lifts and stairs before choosing.",
            "tipTitle": "City centre, Panorama or Ano Poli?",
            "tip": "The centre is convenient for walking. Panorama is outside the centre, while Ano Poli has steep streets. If travelling with a pushchair, check access at each apartment."
        },
        "centre": {
            "title": "Thessaloniki city centre apartments",
            "description": "Find apartments near Aristotelous Square, Kamara, the waterfront and Ladadika. Request your stay directly with Homevision.",
            "guide": "For a visit with fewer journeys, pick a stay near the places you plan to explore. Compare apartments with documented central locations, from Kamara and Aristotelous Square to Ladadika and the port.",
            "tipTitle": "Arriving by car?",
            "tip": "A central address does not mean a parking space is included. Check the listing amenities before choosing. For private parking, see the Ano Poli apartment if listed below; the walk back from the centre is uphill."
        }
    },
    "de": {
        "all": "Alle Ferienwohnungen",
        "guests": "Bis zu {n} Gäste",
        "bedrooms": "Schlafzimmer: {n}",
        "studio": "Studio",
        "direct": "Prüfen Sie Ihre Reisedaten und fragen Sie den Aufenthalt direkt bei Homevision auf der Wohnungsseite an.",
        "parking": "Ano Poli — Ferienwohnung mit privatem Parkplatz",
        "family": {
            "title": "Ferienwohnungen für Familien in Thessaloniki",
            "description": "Vergleichen Sie Familienwohnungen in Thessaloniki mit bestätigten Schlafmöglichkeiten und fragen Sie direkt an.",
            "guide": "Achten Sie nicht nur auf die Gästezahl, sondern auch auf ausreichend Platz. Diese Wohnungen bieten dokumentierte Merkmale wie separate Schlafzimmer, Einzelbetten, Etagenbetten oder ein Kinderbett. Prüfen Sie Betten, Aufzug und Treppen vor der Auswahl.",
            "tipTitle": "Zentrum, Panorama oder Ano Poli?",
            "tip": "Im Zentrum sind viele Ziele zu Fuß erreichbar. Panorama liegt außerhalb des Zentrums, in Ano Poli sind die Straßen steil. Prüfen Sie den Zugang, wenn Sie mit Kinderwagen reisen."
        },
        "centre": {
            "title": "Ferienwohnungen im Zentrum von Thessaloniki",
            "description": "Ferienwohnungen nahe Aristoteles-Platz, Kamara, Uferpromenade und Ladadika. Aufenthalt direkt bei Homevision anfragen.",
            "guide": "Wählen Sie für kurze Wege eine Wohnung nahe Ihren Ausflugszielen. Vergleichen Sie Unterkünfte mit bestätigter zentraler Lage, von der Kamara und dem Aristoteles-Platz bis Ladadika und zum Hafen.",
            "tipTitle": "Anreise mit dem Auto?",
            "tip": "Eine zentrale Lage bedeutet nicht, dass ein Parkplatz inbegriffen ist. Prüfen Sie die Ausstattung. Für einen privaten Parkplatz sehen Sie sich die Wohnung in Ano Poli an, falls sie unten aufgeführt ist; der Rückweg aus dem Zentrum führt bergauf."
        }
    },
    "ru": {
        "all": "Все апартаменты",
        "guests": "До {n} гостей",
        "bedrooms": "Спален: {n}",
        "studio": "Студия",
        "direct": "Выберите даты и отправьте запрос напрямую в Homevision на странице квартиры.",
        "parking": "Ано-Поли — апартаменты с частной парковкой",
        "family": {
            "title": "Семейные апартаменты в Салониках",
            "description": "Сравните семейные апартаменты в Салониках с проверенными спальными местами и отправьте запрос напрямую.",
            "guide": "Важна не только вместимость, но и удобство для всей семьи. У этих квартир есть подтверждённые особенности: отдельные спальни, односпальные или двухъярусные кровати либо детская кроватка. Проверьте планировку, лифт и лестницы.",
            "tipTitle": "Центр, Панорама или Ано-Поли?",
            "tip": "По центру удобно ходить пешком. Панорама находится за пределами центра, а в Ано-Поли есть крутые улицы. Если вы с коляской, проверьте доступ в квартиру."
        },
        "centre": {
            "title": "Апартаменты в центре Салоник",
            "description": "Апартаменты рядом с площадью Аристотеля, Камарой, набережной и Лададикой. Запрос напрямую в Homevision.",
            "guide": "Выберите жильё рядом с местами, которые хотите посетить. Сравните апартаменты с подтверждённым центральным расположением: от Камары и площади Аристотеля до Лададики и порта.",
            "tipTitle": "Приезжаете на машине?",
            "tip": "Центральный адрес не гарантирует парковочное место. Проверьте удобства. Для частной парковки рассмотрите квартиру в Ано-Поли, если она указана ниже; из центра придётся идти в гору."
        }
    },
    "tr": {
        "all": "Tüm daireler",
        "guests": "En fazla {n} misafir",
        "bedrooms": "Yatak odası: {n}",
        "studio": "Stüdyo",
        "direct": "Daire sayfasında tarihlerinizi kontrol edin ve doğrudan Homevision’a konaklama talebi gönderin.",
        "parking": "Ano Poli — özel otoparklı daire",
        "family": {
            "title": "Selanik’te aileler için daireler",
            "description": "Selanik’te yatak düzeni doğrulanmış aile dairelerini karşılaştırın ve doğrudan konaklama talebi gönderin.",
            "guide": "Sadece misafir kapasitesine değil, tüm aile için yeterli alana bakın. Bu dairelerde ayrı yatak odası, tek kişilik yatak, ranza veya bebek karyolası gibi doğrulanmış özellikler bulunur. Yatak düzenini, asansörü ve merdivenleri kontrol edin.",
            "tipTitle": "Merkez, Panorama veya Ano Poli?",
            "tip": "Merkezde yürüyerek ulaşım kolaydır. Panorama merkezin dışındadır, Ano Poli’de dik sokaklar vardır. Bebek arabası ile seyahat ediyorsanız erişimi kontrol edin."
        },
        "centre": {
            "title": "Selanik şehir merkezinde daireler",
            "description": "Aristoteles Meydanı, Kamara, sahil ve Ladadika yakınında daireler. Doğrudan Homevision’a talep gönderin.",
            "guide": "Daha az yol yapmak için gezmek istediğiniz yerlere yakın konaklayın. Kamara ve Aristoteles Meydanı’ndan Ladadika ve limana kadar merkezi konumu doğrulanmış daireleri karşılaştırın.",
            "tipTitle": "Arabayla mı geliyorsunuz?",
            "tip": "Merkezi konum otoparkın dahil olduğu anlamına gelmez. Olanakları kontrol edin. Özel otopark için aşağıda listeleniyorsa Ano Poli dairesine bakın; merkezden dönüş yokuş yukarıdır."
        }
    },
    "bg": {
        "all": "Всички апартаменти",
        "guests": "До {n} гости",
        "bedrooms": "Спални: {n}",
        "studio": "Студио",
        "direct": "Проверете датите и изпратете запитване директно до Homevision от страницата на апартамента.",
        "parking": "Ано Поли — апартамент с частен паркинг",
        "family": {
            "title": "Семейни апартаменти в Солун",
            "description": "Сравнете семейни апартаменти в Солун с потвърдено разпределение на леглата и изпратете директно запитване.",
            "guide": "Важни са не само броят гости, но и пространството за семейството. Тези жилища имат потвърдени характеристики като отделни спални, единични или двуетажни легла или детско креватче. Проверете леглата, асансьора и стълбите.",
            "tipTitle": "Център, Панорама или Ано Поли?",
            "tip": "В центъра е удобно да се ходи пеша. Панорама е извън центъра, а улиците в Ано Поли са стръмни. Проверете достъпа, ако пътувате с количка."
        },
        "centre": {
            "title": "Апартаменти в центъра на Солун",
            "description": "Апартаменти край площад Аристотел, Камара, крайбрежната алея и Лададика. Запитване директно до Homevision.",
            "guide": "За по-кратки разстояния изберете жилище близо до местата, които искате да посетите. Сравнете апартаменти с потвърдено централно местоположение — от Камара и площад Аристотел до Лададика и пристанището.",
            "tipTitle": "Пристигате с автомобил?",
            "tip": "Централното местоположение не означава включен паркинг. Проверете удобствата. За частен паркинг вижте апартамента в Ано Поли, ако е посочен по-долу; връщането от центъра е нагоре."
        }
    },
    "he": {
        "all": "כל הדירות",
        "guests": "עד {n} אורחים",
        "bedrooms": "חדרי שינה: {n}",
        "studio": "סטודיו",
        "direct": "בדקו תאריכים ושלחו בקשת אירוח ישירות ל-Homevision בעמוד הדירה.",
        "parking": "אנו פולי — דירה עם חניה פרטית",
        "family": {
            "title": "דירות למשפחות בסלוניקי",
            "description": "השוו דירות למשפחות בסלוניקי עם סידורי שינה מאומתים ושלחו בקשת אירוח ישירה.",
            "guide": "כדאי לבדוק לא רק את מספר האורחים אלא גם את המרחב למשפחה. בדירות האלה יש מאפיינים מתועדים כמו חדרי שינה נפרדים, מיטות יחיד, מיטות קומתיים או מיטת תינוק. בדקו את המיטות, המעלית והמדרגות לפני הבחירה.",
            "tipTitle": "מרכז העיר, פנורמה או אנו פולי?",
            "tip": "במרכז נוח ללכת ברגל. פנורמה נמצאת מחוץ למרכז, ובאנו פולי הרחובות תלולים. אם אתם נוסעים עם עגלת תינוק, בדקו את הגישה לדירה."
        },
        "centre": {
            "title": "דירות במרכז סלוניקי",
            "description": "דירות ליד כיכר אריסטוטלוס, קמארה, הטיילת ולדדיקה. שלחו בקשת אירוח ישירה ל-Homevision.",
            "guide": "כדי לצמצם נסיעות, בחרו דירה ליד המקומות שתרצו לבקר בהם. השוו דירות עם מיקום מרכזי מתועד, מקמארה וכיכר אריסטוטלוס ועד לדדיקה והנמל.",
            "tipTitle": "מגיעים ברכב?",
            "tip": "מיקום מרכזי אינו מבטיח מקום חניה. בדקו את מתקני הדירה. לחניה פרטית ראו את הדירה באנו פולי אם היא מופיעה למטה; הדרך חזרה מהמרכז עולה במעלה ההר."
        }
    }
} satisfies Record<Locale, {
    all: string; guests: string; bedrooms: string; studio: string; direct: string; parking: string;
    family: { title: string; description: string; guide: string; tipTitle: string; tip: string };
    centre: { title: string; description: string; guide: string; tipTitle: string; tip: string };
}>;
