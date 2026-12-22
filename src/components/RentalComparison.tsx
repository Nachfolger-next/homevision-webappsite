'use client';

import { useState } from 'react';

const eur = new Intl.NumberFormat('el-GR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });

export default function RentalComparison() {
    // All defaults are illustrative inputs, not estimates of this market.
    const [inputs, setInputs] = useState({ nightly: 70, nights: 180, shortCosts: 6000, monthly: 550, months: 12, longCosts: 600 });
    const shortGross = inputs.nightly * inputs.nights;
    const longGross = inputs.monthly * inputs.months;
    const shortNet = shortGross - inputs.shortCosts;
    const longNet = longGross - inputs.longCosts;
    const diff = shortNet - longNet;
    const fields = [
        { key: 'nightly', label: 'Μέση τιμή διανυκτέρευσης (€)', max: 10000 },
        { key: 'nights', label: 'Κρατημένες νύχτες ανά έτος', max: 365 },
        { key: 'shortCosts', label: 'Ετήσια έξοδα βραχυχρόνιας (€)', max: 10000000 },
        { key: 'monthly', label: 'Μηνιαίο ενοίκιο (€)', max: 100000 },
        { key: 'months', label: 'Μήνες είσπραξης ανά έτος', max: 12 },
        { key: 'longCosts', label: 'Ετήσια έξοδα μακροχρόνιας (€)', max: 10000000 },
    ] as const;

    return (
        <section id="rental-comparison" className="my-12 rounded-2xl border border-[var(--color-neutral-200)] bg-[var(--color-surface)] p-5 md:p-8">
            <h2 className="font-serif text-3xl mb-3">Υπολογίστε τη διαφορά στην ετήσια απόδοση</h2>
            <p className="text-sm leading-relaxed text-[var(--color-neutral-600)] mb-6">Οι αρχικές τιμές είναι ένα υποθετικό παράδειγμα. Αλλάξτε τις με τα δικά σας στοιχεία. Στα έξοδα συμπεριλάβετε προμήθειες πλατφορμών, αμοιβή διαχείρισης με ΦΠΑ, λογαριασμούς, καθαρισμούς (μετά από τυχόν αντίστοιχες εισπράξεις), ασφάλιση, αναλώσιμα και συντήρηση.</p>
            <div className="grid md:grid-cols-2 gap-6">
                {[{ title: 'Βραχυχρόνια μίσθωση', fields: fields.slice(0, 3) }, { title: 'Μακροχρόνια μίσθωση', fields: fields.slice(3) }].map(group => (
                    <div className="bg-white rounded-xl border border-[var(--color-neutral-200)] p-5" key={group.title}>
                        <h3 className="font-serif text-xl mb-4">{group.title}</h3>
                        <div className="space-y-4">
                            {group.fields.map(f => (
                                <div key={f.key}>
                                    <label className="block text-xs font-medium text-[var(--color-neutral-600)] mb-2" htmlFor={`rental-compare-${f.key}`}>{f.label}</label>
                                    <input id={`rental-compare-${f.key}`} type="number" min={0} max={f.max} step={1} value={inputs[f.key]}
                                        onChange={e => setInputs(prev => ({ ...prev, [f.key]: Math.min(f.max, Math.max(0, Math.round(Number(e.target.value) || 0))) }))}
                                        className="w-full rounded-lg border border-[var(--color-neutral-200)] bg-white px-3 py-2 text-base" />
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4" aria-live="polite">
                <div className="rounded-xl bg-white p-4 border border-[var(--color-neutral-200)]">
                    <p className="text-xs text-[var(--color-neutral-500)]">Βραχυχρόνια · πριν από φόρους</p>
                    <p className="text-xl md:text-3xl font-serif mt-1 break-words">{eur.format(shortNet)}</p>
                    <p className="text-xs mt-1 text-[var(--color-neutral-500)]">Έσοδα {eur.format(shortGross)}</p>
                </div>
                <div className="rounded-xl bg-white p-4 border border-[var(--color-neutral-200)]">
                    <p className="text-xs text-[var(--color-neutral-500)]">Μακροχρόνια · πριν από φόρους</p>
                    <p className="text-xl md:text-3xl font-serif mt-1 break-words">{eur.format(longNet)}</p>
                    <p className="text-xs mt-1 text-[var(--color-neutral-500)]">Έσοδα {eur.format(longGross)}</p>
                </div>
                <div className="col-span-2 rounded-xl border border-[var(--color-accent)]/30 bg-[var(--color-accent-light)] p-4">
                    <span className="text-sm">{diff === 0 ? 'Ίδιο λειτουργικό αποτέλεσμα στα δύο σενάρια.' : `Με αυτές τις παραδοχές, η ${diff > 0 ? 'βραχυχρόνια' : 'μακροχρόνια'} μίσθωση αφήνει ${eur.format(Math.abs(diff))} περισσότερα ανά έτος πριν από φόρους.`}</span>
                </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-[var(--color-neutral-500)]">Ενδεικτική αριθμητική σύγκριση, όχι πρόβλεψη ή εγγύηση απόδοσης. Δεν υπολογίζονται φόροι εισοδήματος, χρηματοδότηση και αρχική επένδυση εκτός αν τα συνυπολογίσετε στα έξοδα. Για πραγματική αξιολόγηση χρειάζονται στοιχεία ακινήτου και επαγγελματική συμβουλή.</p>
            <a href="/el/management#owner-assessment" className="inline-flex mt-5 bg-[var(--color-accent)] hover:bg-[var(--color-accent-dark)] rounded-full text-sm text-white px-6 py-3 font-medium">Ζητήστε δωρεάν αξιολόγηση ακινήτου</a>
        </section>
    );
}
