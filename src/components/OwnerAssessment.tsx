'use client';

import Link from 'next/link';
import { useState } from 'react';
import { compare, example, type Scenario } from '@/lib/rental-model';

const fields: Record<keyof Scenario, string> = {
  nights:'Κρατημένες νύχτες ανά έτος', rate:'Μέση τιμή νύχτας χωρίς καθαρισμό (€)',
  rent:'Μηνιαίο ενοίκιο (€)', months:'Μήνες είσπραξης', annual:'Ετήσια έξοδα ιδιοκτήτη (€)',
  platform:'Πλατφόρμες (%)', management:'Διαχείριση (%)', fixed:'Ετήσια πάγια και συντήρηση (€)',
  stay:'Μέση διαμονή σε νύχτες', cleaning:'Καθαρισμός και λινά (€)',
  recovered:'Καθαρό ποσό καθαρισμού από επισκέπτη (€)', supplies:'Λοιπά ανά διαμονή (€)',
  setup:'Επιπλέον αρχική επένδυση (€)'
};
const groups: [string, (keyof Scenario)[]][] = [
  ['Μακροχρόνια μίσθωση',['rent','months','annual']],
  ['Βραχυχρόνια μίσθωση',['nights','rate','platform','management','fixed','setup']],
  ['Ανά διαμονή',['stay','cleaning','recovered','supplies']]
];
const euro = new Intl.NumberFormat('el-GR',{style:'currency',currency:'EUR'});
const url = '/el/management#owner-assessment';

export default function OwnerAssessment() {
  const [values,set] = useState(example);
  const r = compare(values);
  return <section id="calculator" className="scroll-mt-24 bg-[#f8f5f0] py-16 text-[#193d36] md:py-24">
    <div className="mx-auto max-w-5xl px-5">
      <div className="mx-auto max-w-2xl text-center">
        <p className="mb-4 text-xs font-medium tracking-widest">ΓΙΑ ΙΔΙΟΚΤΗΤΕΣ</p>
        <h2 className="font-serif text-4xl md:text-5xl">Airbnb ή μακροχρόνια μίσθωση για το σπίτι σας;</h2>
        <p className="my-6 leading-7">Συζητήστε με την ομάδα της HomeVision τα πιθανά έσοδα, τα έξοδα και τις επιλογές διαχείρισης για τη δική σας περιοχή. Αν έχετε ήδη αγγελία, μπορείτε να μας στείλετε τον σύνδεσμο.</p>
        <Link href={url} className="inline-block rounded-full bg-[#193d36] px-7 py-4 text-white">Ζητήστε δωρεάν αξιολόγηση</Link>
        <p className="mt-3 text-sm">Χωρίς δέσμευση συνεργασίας</p>
      </div>
      <details className="mt-10 rounded-2xl bg-white p-5 md:p-9">
        <summary className="cursor-pointer text-center font-medium">Συγκρίνετε μόνοι σας τα δύο σενάρια χωρίς email</summary>
        <p className="my-5">Οι αρχικές τιμές είναι υποθετικό παράδειγμα. Δεν αποτελούν πρόβλεψη αγοράς ή προσφορά της HomeVision. Αλλάξτε τις με τα δικά σας στοιχεία.</p>
        <div className="grid items-start gap-6 lg:grid-cols-2">
          <div>{groups.map(([title,keys]) => <fieldset key={title} className="mb-5">
            <legend className="mb-3 text-xl font-serif">{title}</legend>
            <div className="grid gap-3 sm:grid-cols-2">{keys.map(k =>
              <label key={k} className="flex flex-col justify-between gap-1 text-sm">{fields[k]}
                <input type="number" min={k==='stay'?1:0} max={k==='months'?12:k==='nights'||k==='stay'?365:k==='platform'||k==='management'?100:10000000}
                  step={k==='nights'?1:'any'} value={Number.isFinite(values[k])?values[k]:''}
                  className="w-full rounded-lg border border-stone-300 bg-white p-3 text-base invalid:border-red-600"
                  onChange={e=>set({...values,[k]:e.currentTarget.valueAsNumber})}/>
              </label>)}</div>
          </fieldset>)}
          <button type="button" className="underline" onClick={()=>set(example)}>Επαναφορά παραδείγματος</button>
          </div>
          <div className="rounded-xl bg-[#193d36] p-5 text-white lg:sticky lg:top-28">
            <h3 className="font-serif text-2xl">Ετήσιο αποτέλεσμα προ φόρων</h3>
            <div aria-live="polite">{r ? <>
              <p className="mt-5">Μακροχρόνια · {euro.format(r.long)}</p>
              <p>Βραχυχρόνια · {euro.format(r.short)}</p>
              <p className="my-4 text-xl">{r.delta===0?'Ισοπαλία':(r.delta>0?'Υπέρ βραχυχρόνιας':'Υπέρ μακροχρόνιας')+' κατά '+euro.format(Math.abs(r.delta))}</p>
              <p>{r.margin<=0?'Η επιπλέον νύχτα δεν αυξάνει το αποτέλεσμα.':r.first===undefined?'Η βραχυχρόνια δεν υπερτερεί μέσα σε 365 νύχτες.':r.first===0?'Η βραχυχρόνια υπερτερεί ακόμη και χωρίς κρατήσεις.':'Η βραχυχρόνια υπερτερεί από '+r.first+' νύχτες ('+(r.first/365*100).toFixed(1)+'% του έτους).'}</p>
              {values.setup>0 && <p className="mt-3">Απόσβεση επιπλέον επένδυσης με σταθερή διαφορά · {r.payback===null?'δεν επιτυγχάνεται':Math.ceil(r.payback*12)+' μήνες'}</p>}
              <p className="mt-6 text-sm">Διαφορά βραχυχρόνιας έναντι ενοικίου</p>
              {r.scenarios.map(s=><p key={s.n} className="flex justify-between border-t border-white/30 py-2"><span>{s.n} νύχτες</span><span>{euro.format(s.delta)}</span></p>)}
            </>:<p className="mt-3">Συμπληρώστε όλα τα πεδία με μη αρνητικές τιμές. Έως 12 μήνες, 0–365 ακέραιες νύχτες, μέση διαμονή 1–365 και συνολικές προμήθειες έως 100%.</p>}</div>
            <Link href={url} className="mt-5 inline-block underline underline-offset-4">Συζητήστε το σενάριό σας μαζί μας</Link>
          </div>
        </div>
        <p className="mt-6 text-sm leading-6">Το ενοίκιο υπολογίζεται για τους μήνες είσπραξης μείον τα ετήσια έξοδα. Στη βραχυχρόνια αφαιρούμε από τον τζίρο διαμονής τις προμήθειες, τα πάγια και το κόστος ανά διαμονή μετά την είσπραξη καθαρισμού. Διαμονές ≈ νύχτες ÷ μέση διάρκεια. Βάλτε τις τελικές προμήθειες ως ποσοστό του ίδιου τζίρου, μαζί με τυχόν ΦΠΑ που σας επιβαρύνει. Μην προσθέσετε ξανά έξοδα στα πάγια. Η αρχική επένδυση υπολογίζεται μόνο στην απόσβεση. Οι τιμές παραμένουν σταθερές σε όλα τα σενάρια. Τα στοιχεία δεν μεταφέρονται στη φόρμα.</p>
      </details>
    </div>
  </section>;
}
