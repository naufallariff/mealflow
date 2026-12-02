// src/features/onboarding/OnboardingModal.tsx

import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  CheckSquare,
  Compass,
  Package,
  Sparkles,
  TableProperties,
  X,
} from 'lucide-react';
import {
  PERSONA_STARTER_TEMPLATES,
  type PersonaStarterTemplate,
} from '../../data/starter-templates';
import { MealflowBrandMark } from '../../shared/brand/MealflowBrandMark';
import { formatRupiah } from '../../shared/utils/format';

export interface OnboardingModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly onApplyPersona: (template: PersonaStarterTemplate) => void;
  readonly onNavigateSection: (
    section: 'dashboard' | 'planner' | 'calendar' | 'catalog',
  ) => void;
}

const MENU_OVERVIEW = [
  {
    id: 'dashboard' as const,
    title: 'Dashboard & Kasir',
    desc: 'Pusat pantau sisa budget bulanan, rata-rata kalori harian, daftar kemasan pasar, dan checklist saat belanja.',
    icon: CheckSquare,
    accentBg: 'rgba(254, 219, 57, 0.24)',
  },
  {
    id: 'planner' as const,
    title: 'Perencana Bulanan',
    desc: 'Atur berapa kali makan dalam 31 hari pakai tombol +/- atau buat Paket Masakan otomatis tanpa isi kalender.',
    icon: TableProperties,
    accentBg: 'rgba(28, 214, 206, 0.2)',
  },
  {
    id: 'calendar' as const,
    title: 'Kalender 31 Hari (Opsional)',
    desc: 'Jadwalkan menu Pagi, Siang, dan Malam per minggu (M1–M5) bila ingin pola harian yang rapi.',
    icon: CalendarDays,
    accentBg: 'rgba(214, 28, 78, 0.14)',
  },
  {
    id: 'catalog' as const,
    title: 'Katalog Bahan & Gizi',
    desc: 'Sesuaikan harga pasar, isi per kemasan, kalori/makro, atau tambah bahan makanan kustom milikmu sendiri.',
    icon: Package,
    accentBg: 'rgba(41, 52, 98, 0.12)',
  },
] as const;

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  isOpen,
  onClose,
  onApplyPersona,
  onNavigateSection,
}) => {
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [selectedPersonaId, setSelectedPersonaId] = useState<string>('kos');

  if (!isOpen) return null;

  const selectedPersona =
    PERSONA_STARTER_TEMPLATES.find((p) => p.id === selectedPersonaId) ??
    PERSONA_STARTER_TEMPLATES[0];

  const handleApplyAndFinish = () => {
    onApplyPersona(selectedPersona);
    onNavigateSection('dashboard');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#11172e]/60 p-0 backdrop-blur-xs sm:items-center sm:p-4"
    >
      <div className="mf-glass-panel flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-(--border-subtle) px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <MealflowBrandMark size="sm" showWordmark={false} />
            <div>
              <span className="mf-eyebrow">
                Panduan Awal · Langkah {step + 1} dari 3
              </span>
              <h2
                id="onboarding-title"
                className="font-display text-base font-extrabold text-ink-primary sm:text-lg"
              >
                {step === 0 && 'Selamat Datang di Mealflow'}
                {step === 1 && 'Kenali 4 Menu Utama Mealflow'}
                {step === 2 && 'Alur Pakai 3 Langkah Tanpa Menebak'}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panduan"
            className="mf-liquid-pill h-11 w-11 shrink-0 p-0 text-ink-secondary hover:text-ink-primary"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-6">
          {step === 0 && (
            <>
              <p className="text-sm leading-relaxed text-ink-secondary">
                <strong className="text-ink-primary">Mealflow</strong> membantu
                kamu menghitung{' '}
                <strong className="text-ink-primary">
                  anggaran belanja bahan pokok bulanan
                </strong>{' '}
                (termasuk pembulatan kemasan utuh di pasar & sisa stok) sekaligus{' '}
                <strong className="text-ink-primary">
                  estimasi kalori & makronutrisi harian
                </strong>
                . Semua berjalan langsung di perangkatmu tanpa login.
              </p>

              <div className="space-y-2.5">
                <p className="text-xs font-bold tracking-wide text-ink-muted uppercase">
                  Pilih Profil Tujuanmu (Opsional — bisa diubah nanti):
                </p>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {PERSONA_STARTER_TEMPLATES.map((persona) => {
                    const isSelected = persona.id === selectedPersonaId;
                    return (
                      <button
                        key={persona.id}
                        type="button"
                        onClick={() => setSelectedPersonaId(persona.id)}
                        className={`flex min-h-11 flex-col items-start rounded-2xl p-3.5 text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-(--bg-tinted) ring-2 ring-(--brand-teal)'
                            : 'bg-(--bg-tinted)/60 hover:bg-(--bg-tinted)'
                        }`}
                      >
                        <div className="flex w-full items-center justify-between gap-2">
                          <span className="font-display text-sm font-extrabold text-ink-primary">
                            {persona.title}
                          </span>
                          {isSelected && (
                            <CheckCircle2
                              className="h-4 w-4 shrink-0"
                              style={{ color: 'var(--brand-teal)' }}
                            />
                          )}
                        </div>
                        <span className="mt-0.5 text-[11px] font-bold text-ink-muted">
                          {persona.badge}
                        </span>
                        <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                          {persona.subtitle}
                        </p>
                        <div className="mt-2.5 flex flex-wrap gap-2 text-[11px] font-bold tabular-nums text-ink-primary">
                          <span className="rounded-full bg-(--brand-yellow)/40 px-2 py-0.5">
                            Target {formatRupiah(persona.recommendedBudget)}/bln
                          </span>
                          <span className="rounded-full bg-(--brand-teal)/20 px-2 py-0.5">
                            ±{persona.recommendedCalories} kkal/hr
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {step === 1 && (
            <div className="space-y-3">
              <p className="text-sm leading-relaxed text-ink-secondary">
                Kamu tidak perlu bingung mencari fitur. Setiap menu di Mealflow
                punya peran yang jelas:
              </p>

              <div className="divide-y divide-(--border-subtle) rounded-2xl bg-(--bg-tinted)/70 px-4">
                {MENU_OVERVIEW.map((menu) => {
                  const Icon = menu.icon;
                  return (
                    <div
                      key={menu.id}
                      className="flex items-start gap-3.5 py-3.5"
                    >
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-ink-primary"
                        style={{ backgroundColor: menu.accentBg }}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-display text-sm font-extrabold text-ink-primary">
                          {menu.title}
                        </h3>
                        <p className="mt-0.5 text-xs leading-relaxed text-ink-secondary">
                          {menu.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <p className="text-sm leading-relaxed text-ink-secondary">
                Cukup ikuti alur singkat ini untuk mulai merencanakan belanja
                dan nutrisimu:
              </p>

              <div className="space-y-2.5 rounded-2xl bg-(--bg-tinted)/70 p-4">
                <div className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-(--brand-yellow) text-xs font-extrabold text-[#293462]">
                    1
                  </span>
                  <p className="text-xs leading-relaxed text-ink-secondary sm:text-sm">
                    <strong className="text-ink-primary">
                      Isi Frekuensi di Perencana Bulanan:
                    </strong>{' '}
                    Atur porsi makan sebulan (atau langsung pakai pola{' '}
                    <em>{selectedPersona.title}</em> di bawah).
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-(--brand-teal) text-xs font-extrabold text-[#12172e]">
                    2
                  </span>
                  <p className="text-xs leading-relaxed text-ink-secondary sm:text-sm">
                    <strong className="text-ink-primary">
                      Pantau Dashboard & Daftar Kasir:
                    </strong>{' '}
                    Lihat berapa kemasan utuh yang harus dibeli, estimasi
                    kalori harian, lalu salin daftar belanja ke WhatsApp.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#293462] text-xs font-extrabold text-white">
                    3
                  </span>
                  <p className="text-xs leading-relaxed text-ink-secondary sm:text-sm">
                    <strong className="text-ink-primary">
                      Kalender 31 Hari (Opsional):
                    </strong>{' '}
                    Jika ingin jadwal makan Pagi/Siang/Malam, sebarkan porsi ke
                    kalender dengan satu klik.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-2 rounded-2xl bg-(--brand-yellow)/20 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-extrabold text-ink-primary">
                    Siap mulai dengan pola "{selectedPersona.title}"?
                  </p>
                  <p className="text-[11px] text-ink-secondary">
                    Target {formatRupiah(selectedPersona.recommendedBudget)}/bln
                    · ±{selectedPersona.recommendedCalories} kkal/hari
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleApplyAndFinish}
                  data-variant="primary"
                  className="mf-liquid-pill min-h-11 px-4 text-xs font-extrabold"
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Terapkan & Mulai</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-2 border-t border-(--border-subtle) px-5 py-3.5 sm:px-6">
          <div className="flex items-center gap-1.5">
            {[0, 1, 2].map((idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Ke langkah ${idx + 1}`}
                onClick={() => setStep(idx as 0 | 1 | 2)}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  step === idx
                    ? 'w-7 bg-(--brand-teal)'
                    : 'w-2.5 bg-(--border-strong)'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            {step > 0 ? (
              <button
                type="button"
                onClick={() => setStep((s) => (s - 1) as 0 | 1 | 2)}
                className="mf-liquid-pill min-h-11 px-4 text-xs"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Kembali</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="mf-liquid-pill min-h-11 px-4 text-xs text-ink-secondary"
              >
                <span>Lewati Dulu</span>
              </button>
            )}

            {step < 2 ? (
              <button
                type="button"
                data-variant="primary"
                onClick={() => setStep((s) => (s + 1) as 0 | 1 | 2)}
                className="mf-liquid-pill min-h-11 px-4 text-xs"
              >
                <span>Lanjut</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="mf-liquid-pill min-h-11 px-4 text-xs"
              >
                <Compass className="h-3.5 w-3.5" />
                <span>Jelajahi Sendiri</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
