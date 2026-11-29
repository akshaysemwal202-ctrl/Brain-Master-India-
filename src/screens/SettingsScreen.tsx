import React, { useState } from 'react';
import { Volume2, VolumeX, Music, Smartphone, Trash2, HelpCircle, Check } from 'lucide-react';
import type { GameSettings } from '../types/game';
import { soundEngine } from '../utils/sound';
import { CartoonButton } from '../components/CartoonButton';

interface SettingsScreenProps {
  settings: GameSettings;
  onUpdateSettings: (next: GameSettings) => void;
  onResetProgress: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  settings,
  onUpdateSettings,
  onResetProgress,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);
  const [resetDone, setResetDone] = useState(false);

  const toggleSetting = (key: keyof GameSettings) => {
    const updated = { ...settings, [key]: !settings[key] };
    onUpdateSettings(updated);
    if (updated.soundEnabled) {
      soundEngine.playTap();
    }
  };

  const renderToggleRow = (
    key: keyof GameSettings,
    title: string,
    description: string,
    enabled: boolean,
    icon: React.ReactNode
  ) => (
    <div className="flex items-center justify-between gap-4 py-4 border-b border-[#EFE6D5] last:border-b-0">
      <div className="flex items-center gap-3.5 min-w-0">
        <div className="w-11 h-11 rounded-2xl bg-[#FFF4CC] border-2 border-[#231B2E] flex items-center justify-center shrink-0 text-[#231B2E]">
          {icon}
        </div>
        <div className="min-w-0">
          <div className="font-display font-bold text-base text-[#231B2E]">{title}</div>
          <div className="text-xs font-medium text-[#574B66]">{description}</div>
        </div>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={enabled}
        aria-label={title}
        onClick={() => toggleSetting(key)}
        className={`relative min-w-[64px] h-9 rounded-full border-2 border-[#231B2E] transition-colors cursor-pointer shrink-0 ${
          enabled ? 'bg-[#2EC4B6]' : 'bg-[#E2E8F0]'
        }`}
      >
        <span
          className={`block w-6 h-6 rounded-full bg-white border-2 border-[#231B2E] transition-transform duration-150 ${
            enabled ? 'translate-x-8' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );

  return (
    <div className="w-full max-w-4xl mx-auto px-4 pt-4 pb-24 lg:py-8">
      <div className="mb-6">
        <h1 className="font-display font-bold text-3xl text-[#231B2E]">Settings</h1>
        <p className="text-sm font-semibold text-[#574B66] mt-1">
          Audio preferences, touch controls, and local save data.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Audio & Haptics */}
        <section className="lg:col-span-7 cartoon-card rounded-3xl bg-white p-5 sm:p-6">
          <h2 className="font-display font-bold text-xl text-[#231B2E] mb-2">Audio &amp; Touch</h2>
          <div>
            {renderToggleRow(
              'soundEnabled',
              'Sound Effects',
              'Play cartoon pops, chimes, and victory fanfares.',
              settings.soundEnabled,
              settings.soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />
            )}
            {renderToggleRow(
              'musicEnabled',
              'Background Melody',
              'Play a gentle marimba tune while solving puzzles.',
              settings.musicEnabled,
              <Music className="w-5 h-5" />
            )}
            {renderToggleRow(
              'vibrationEnabled',
              'Touch Vibration',
              'Gentle haptic feedback on supported Android devices.',
              settings.vibrationEnabled,
              <Smartphone className="w-5 h-5" />
            )}
          </div>
        </section>

        {/* How to Play & Data */}
        <section className="lg:col-span-5 flex flex-col gap-5">
          <div className="cartoon-card rounded-3xl bg-[#FFF9ED] p-5 sm:p-6">
            <div className="flex items-center gap-2 mb-3">
              <HelpCircle className="w-5 h-5 text-[#3A86FF]" />
              <h2 className="font-display font-bold text-lg text-[#231B2E]">How to Play</h2>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm font-medium text-[#574B66] leading-relaxed">
              <li>1. Read each puzzle question closely — clues are often playful!</li>
              <li>2. Try tapping, dragging objects aside, swiping, rubbing, or pressing two buttons at once.</li>
              <li>3. All progress, coins, stars, and unlocked levels save automatically on your device for offline play.</li>
            </ul>
          </div>

          {/* Local Save Management */}
          <div className="cartoon-card rounded-3xl bg-white p-5 sm:p-6">
            <h2 className="font-display font-bold text-lg text-[#231B2E] mb-1">Save Data</h2>
            <p className="text-xs font-medium text-[#574B66] mb-4">
              Your game progress is stored locally in your browser so you can play offline anytime.
            </p>

            {resetDone && (
              <div className="flex items-center gap-2 text-xs font-bold text-[#2D6A4F] mb-3">
                <Check className="w-4 h-4" />
                Progress has been reset to Level 1.
              </div>
            )}

            <CartoonButton
              variant="danger"
              size="sm"
              fullWidth
              onClick={() => setConfirmReset(true)}
            >
              <Trash2 className="w-4 h-4" />
              Reset All Progress
            </CartoonButton>
          </div>
        </section>
      </div>

      {/* Inline Reset Confirmation Modal (No window.confirm) */}
      {confirmReset && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Confirm progress reset"
          className="fixed inset-0 z-50 bg-[#231B2E]/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="w-full max-w-sm cartoon-card rounded-3xl bg-white p-5 animate-pop">
            <h2 className="font-display font-bold text-xl text-[#231B2E] mb-2">
              Reset All Progress?
            </h2>
            <p className="text-sm text-[#574B66] leading-relaxed mb-5">
              This will clear all solved levels, stars, claimed chests, and reset your coins back to 100. This cannot be undone.
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <CartoonButton variant="neutral" onClick={() => setConfirmReset(false)}>
                Cancel
              </CartoonButton>
              <CartoonButton
                variant="danger"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                  setResetDone(true);
                  setTimeout(() => setResetDone(false), 3500);
                }}
              >
                Yes, Reset
              </CartoonButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
