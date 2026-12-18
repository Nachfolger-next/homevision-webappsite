import type { PropertyListing } from './hostaway-types';

export const collectionPath = '/two-bedroom-apartments-thessaloniki';
export function twoBedrooms(p: PropertyListing) {
    return p.bedroomsNumber === 2 &&
        ['thessaloniki', 'panorama', 'θεσσαλονίκη', 'πανόραμα'].includes(p.city?.trim().toLowerCase());
}

export const collection = { de: {
    title: "Ferienwohnungen mit zwei Schlafzimmern in Thessaloniki",
    description: "Vergleichen Sie Ferienwohnungen mit zwei Schlafzimmern in Thessaloniki und Umgebung. Pr\u00FCfen Sie Betten, Zugang und Ausstattung und fragen Sie direkt bei Homevision an.",
    guide: "Reisen Sie als zwei Paare? Pr\u00FCfen Sie, ob beide Schlafzimmer ein Doppelbett haben. Familien und Gruppen sollten auch auf Einzelbetten, Etagenbetten und Schlafsofas im Wohnzimmer achten. \u00D6ffnen Sie eine Unterkunft, um Preise und Verf\u00FCgbarkeit f\u00FCr Ihre Reisedaten zu pr\u00FCfen.",
    all: "Alle Ferienwohnungen", guests: "Bis zu {n} G\u00E4ste", link: "Ferienwohnungen mit zwei Schlafzimmern vergleichen",
},
    el: {
        title: 'Διαμερίσματα με δύο υπνοδωμάτια στη Θεσσαλονίκη',
        description: 'Συγκρίνετε διαμερίσματα με δύο υπνοδωμάτια στη Θεσσαλονίκη και στα περίχωρα. Δείτε κρεβάτια, πρόσβαση και παροχές και ζητήστε κράτηση απευθείας από τη Homevision.',
        guide: 'Για δύο ζευγάρια, ελέγξτε αν υπάρχει διπλό κρεβάτι σε κάθε δωμάτιο. Για παρέες ή οικογένειες, δείτε ποιοι θα κοιμηθούν σε μονά κρεβάτια, κουκέτες ή καναπέ στο σαλόνι. Ανοίξτε το κατάλυμα για τιμές και διαθεσιμότητα στις ημερομηνίες σας.',
        all: 'Όλα τα διαμερίσματα', guests: 'Έως {n} άτομα', link: 'Δείτε διαμερίσματα με δύο υπνοδωμάτια',
    },
    en: {
        title: 'Two-bedroom apartments in Thessaloniki',
        description: 'Compare two-bedroom apartments in and around Thessaloniki. Check beds, access and amenities, then request a stay directly with Homevision.',
        guide: 'Travelling as two couples? Check whether both rooms have a double bed. For groups and families, look for single beds, bunks or a sofa bed in the living room. Open a listing to check the price and availability for your dates.',
        all: 'All apartments', guests: 'Up to {n} guests', link: 'Compare two-bedroom apartments',
    },
    ru: {
        title: 'Квартиры с двумя спальнями в Салониках',
        description: 'Сравните квартиры с двумя спальнями в Салониках и окрестностях. Посмотрите спальные места, доступ и удобства и отправьте запрос напрямую в Homevision.',
        guide: 'Если вы едете двумя парами, уточните, есть ли в каждой спальне двуспальная кровать. Для семьи или компании посмотрите, где расположены односпальные и двухъярусные кровати и диван. Откройте страницу квартиры, чтобы проверить цены и свободные даты.',
        all: 'Все квартиры', guests: 'До {n} гостей', link: 'Сравнить квартиры с двумя спальнями',
    },
    tr: {
        title: 'Selanik’te iki yatak odalı daireler',
        description: 'Selanik ve çevresinde iki yatak odalı daireleri karşılaştırın. Yatak düzeni, erişim ve olanakları inceleyip doğrudan Homevision’a rezervasyon talebi gönderin.',
        guide: 'İki çift olarak seyahat ediyorsanız her iki odada da çift kişilik yatak olup olmadığını kontrol edin. Aileler ve gruplar için tek kişilik yatakların, ranzaların veya çekyatın nerede olduğuna bakın. Tarihlerinize ait fiyatı ve müsaitliği görmek için daireyi seçin.',
        all: 'Tüm daireler', guests: 'En fazla {n} kişi', link: 'İki yatak odalı daireleri karşılaştırın',
    },
    bg: {
        title: 'Апартаменти с две спални в Солун',
        description: 'Сравнете апартаменти с две спални в Солун и околностите. Вижте леглата, достъпа и удобствата и изпратете запитване директно до Homevision.',
        guide: 'Пътувате като две двойки? Вижте дали и в двете спални има двойно легло. За семейства и групи проверете къде са единичните и двуетажните легла или разтегателният диван. Отворете апартамента, за да проверите цената и свободните дати.',
        all: 'Всички апартаменти', guests: 'До {n} гости', link: 'Сравнете апартаментите с две спални',
    },
    he: {
        title: 'דירות עם שני חדרי שינה בסלוניקי',
        description: 'השוו דירות עם שני חדרי שינה בסלוניקי ובסביבה. בדקו את סידורי הלינה, הגישה והציוד ושלחו בקשת הזמנה ישירות ל-Homevision.',
        guide: 'מגיעים כשני זוגות? בדקו אם בשני החדרים יש מיטה זוגית. למשפחות ולקבוצות כדאי לבדוק היכן נמצאות מיטות היחיד, מיטות הקומתיים או הספה הנפתחת. פתחו את עמוד הדירה כדי לבדוק מחירים וזמינות לתאריכים שלכם.',
        all: 'כל הדירות', guests: 'עד {n} אורחים', link: 'השוואת דירות עם שני חדרי שינה',
    },
};

