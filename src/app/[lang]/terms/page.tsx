import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { Locale } from '@/i18n-config';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const getLocalized = (obj: Record<string, string>, lang: string) => obj[lang] || obj['en'] || '';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
    const { lang } = await params;
    return pageMetadata('terms', lang);
}

const labels = {
    title: { de: "Nutzungsbedingungen", el: 'Όροι Χρήσης', en: 'Terms of Service', ru: 'Условия использования', tr: 'Kullanım Koşulları', bg: 'Условия за ползване', he: 'תנאי שימוש' },
    lastUpdated: { de: "Zuletzt aktualisiert im Februar 2026", el: 'Τελευταία ενημέρωση: Φεβρουάριος 2026', en: 'Last updated: February 2026', ru: 'Последнее обновление: Февраль 2026', tr: 'Son güncelleme: Şubat 2026', bg: 'Последна актуализация: Февруари 2026', he: 'עדכון אחרון: פברואר 2026' },
};

export default async function TermsPage({ params }: { params: Promise<{ lang: Locale }> }) {
    const { lang } = await params;
    const isGreek = lang === 'el';

    const content = lang === 'de' ? (<><section className="mb-10"><h2 className="text-2xl font-serif mb-4">1. Annahme der Bedingungen</h2><p className="mb-4">Mit dem Zugriff auf unsere Website und deren Nutzung oder der Beauftragung von Homevision mit der Verwaltung Ihrer Immobilie akzeptieren Sie diese Nutzungsbedingungen.</p></section><section className="mb-10"><h2 className="text-2xl font-serif mb-4">2. Unsere Leistungen</h2><p className="mb-4">Homevision bietet Dienstleistungen zur Verwaltung von Kurzzeitvermietungen, insbesondere Online-Vermarktung, Gästekommunikation, Wartung und Reinigung. Die genauen Leistungen und Vergütungen werden im privaten Vertrag zwischen dem Unternehmen und dem Eigentümer festgelegt.</p></section><section className="mb-10"><h2 className="text-2xl font-serif mb-4">3. Pflichten des Eigentümers</h2><p className="mb-4">Als Eigentümer gewährleisten Sie die folgenden Punkte.</p><ul className="list-disc pl-5 space-y-2 mb-4"><li>Sie sind rechtlich zur Vermietung der Immobilie berechtigt.</li><li>Die Immobilie erfüllt alle erforderlichen Sicherheitsvorschriften.</li><li>Sie sind für die Haftpflicht- und Sachschadenversicherung der Immobilie verantwortlich.</li></ul></section><section className="mb-10"><h2 className="text-2xl font-serif mb-4">4. Haftungsbeschränkung</h2><p className="mb-4">Homevision handelt als Immobilienverwalter. Für Verletzungen von Gästen oder Schäden durch Dritte oder Naturkatastrophen haften wir über den vertraglich vereinbarten Umfang hinaus nicht.</p></section></>) : isGreek ? (
        <>
            <section className="mb-10">
                <h2 className="text-2xl font-serif mb-4">1. Αποδοχή Όρων</h2>
                <p className="mb-4">
                    Με την πρόσβαση και τη χρήση του ιστοτόπου μας ή την ανάθεση της διαχείρισης
                    του ακινήτου σας στην Homevision, αποδέχεστε πλήρως τους παρόντες όρους χρήσης.
                </p>
            </section>

            <section className="mb-10">
                <h2 className="text-2xl font-serif mb-4">2. Παρεχόμενες Υπηρεσίες</h2>
                <p className="mb-4">
                    Η Homevision παρέχει υπηρεσίες διαχείρισης βραχυχρόνιας μίσθωσης, συμπεριλαμβανομένης
                    ενδεικτικά της διαδικτυακής προώθησης, επικοινωνίας με επισκέπτες, συντήρησης και καθαρισμού ακινήτων.
                    Οι ακριβείς υπηρεσίες και αμοιβές καθορίζονται στη διμερή ιδιωτική σύμβαση που υπογράφεται
                    ανάμεσα στην εταιρεία και τον ιδιοκτήτη.
                </p>
            </section>

            <section className="mb-10">
                <h2 className="text-2xl font-serif mb-4">3. Ευθύνες Ιδιοκτήτη</h2>
                <p className="mb-4">Ως ιδιοκτήτης εγγυάστε ότι:</p>
                <ul className="list-disc pl-5 space-y-2 mb-4">
                    <li>Έχετε το νόμιμο δικαίωμα μίσθωσης του ακινήτου.</li>
                    <li>Το ακίνητο πληροί όλες τις απαραίτητες προδιαγραφές ασφαλείας.</li>
                    <li>Είστε υπεύθυνοι για την ασφάλιση του ακινήτου έναντι αστικών και υλικών ζημιών.</li>
                </ul>
            </section>

            <section className="mb-10">
                <h2 className="text-2xl font-serif mb-4">4. Περιορισμός Ευθύνης</h2>
                <p className="mb-4">
                    Η Homevision λειτουργεί ως διαχειριστής. Δεν φέρουμε ευθύνη για σωματικές βλάβες των επισκεπτών
                    ή ζημιές στο ακίνητο που προκαλούνται από τρίτους ή φυσικές καταστροφές, πέραν όσων καλύπτονται συμβατικά.
                </p>
            </section>
        </>
    ) : (
        <>
            <section className="mb-10">
                <h2 className="text-2xl font-serif mb-4">1. Acceptance of Terms</h2>
                <p className="mb-4">
                    By accessing and using our website or assigning the management of your property
                    to Homevision, you fully accept these terms of service.
                </p>
            </section>

            <section className="mb-10">
                <h2 className="text-2xl font-serif mb-4">2. Provided Services</h2>
                <p className="mb-4">
                    Homevision provides short-term rental management services, including but not limited to
                    online listing optimization, guest communication, maintenance, and cleaning.
                    The exact services and fees are defined in the bilateral private contract signed
                    between the company and the property owner.
                </p>
            </section>

            <section className="mb-10">
                <h2 className="text-2xl font-serif mb-4">3. Owner&apos;s Responsibilities</h2>
                <p className="mb-4">As the property owner, you guarantee that:</p>
                <ul className="list-disc pl-5 space-y-2 mb-4">
                    <li>You have the legal right to rent the property.</li>
                    <li>The property meets all necessary safety regulations.</li>
                    <li>You are responsible for insuring the property against civil liability and property damage.</li>
                </ul>
            </section>

            <section className="mb-10">
                <h2 className="text-2xl font-serif mb-4">4. Limitation of Liability</h2>
                <p className="mb-4">
                    Homevision acts as a property manager. We are not liable for guest injuries or property damages
                    caused by third parties or natural disasters, beyond what is contractually covered.
                </p>
            </section>
        </>
    );

    return (
        <main className="min-h-screen bg-white flex flex-col">
            <Header lang={lang} />
            <div className="flex-1 pt-32 pb-24 font-sans text-[var(--color-text)] text-base/relaxed">
                <div className="container max-w-3xl">
                    <h1 className="text-4xl md:text-5xl font-serif mb-4 tracking-[-0.03em]">{getLocalized(labels.title, lang)}</h1>
                    <p className="text-[var(--color-neutral-500)] text-sm mb-12 uppercase tracking-wide">{getLocalized(labels.lastUpdated, lang)}</p>
                    <div className="prose prose-neutral max-w-none">
                        {content}
                    </div>
                </div>
            </div>
            <Footer lang={lang} />
        </main>
    );
}

