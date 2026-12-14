import React, {useState} from 'react';
import {
  Bell,
  Download,
  Eye,
  Mic,
  Moon,
  Shield,
  Smartphone,
  Sun,
  Volume2,
} from 'lucide-react';
import {DeviceControlState, PermissionStatusMap} from '../types/agent';
import {type AssistantVoiceName} from '../utils/audioAndDevice';

interface PermissionsPanelProps {
  agentName: string;
  onRenameAgent: (name: string) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  voicePersona: AssistantVoiceName;
  onChangeVoicePersona: (voice: AssistantVoiceName) => void;
  onTestVoice: (voice: AssistantVoiceName) => void;
  permissions: PermissionStatusMap;
  onRequestMicrophone: () => void;
  onRequestNotifications: () => void;
  onCaptureScreen: () => void;
  deviceState: DeviceControlState;
  onToggleDevice: (key: keyof DeviceControlState) => void;
  pwaInstallable: boolean;
  pwaInstalled: boolean;
  pwaIsIOS: boolean;
  onInstallPWA: () => void;
}

export const PermissionsPanel: React.FC<PermissionsPanelProps> = ({
  agentName,
  onRenameAgent,
  darkMode,
  onToggleDarkMode,
  voicePersona,
  onChangeVoicePersona,
  onTestVoice,
  permissions,
  onRequestMicrophone,
  onRequestNotifications,
  onCaptureScreen,
  deviceState,
  onToggleDevice,
  pwaInstallable,
  pwaInstalled,
  pwaIsIOS,
  onInstallPWA,
}) => {
  const [nameInput, setNameInput] = useState(agentName);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nameInput.trim();
    if (!trimmed) return;
    onRenameAgent(trimmed);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Agent Identity & App Install */}
      <section className="flex flex-col gap-6 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 lg:col-span-5">
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Agent Identity & Wake Word
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Customize the name your agent responds to when waking the screen or taking voice commands.
          </p>

          <form onSubmit={handleSaveName} className="mt-4 flex gap-2">
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="My Personal Agent"
              className="min-h-[44px] flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
            <button
              type="submit"
              className="min-h-[44px] rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500 whitespace-nowrap"
            >
              Save Name
            </button>
          </form>
          {savedNotice && (
            <p className="mt-2 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              Wake word updated to “{agentName}”.
            </p>
          )}
        </div>

        <div className="border-t border-slate-100 pt-5 dark:border-slate-800">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Natural Assistant Voice (Clear AI Audio)
          </h3>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Select the human-like voice tone for spoken answers in Bengali, English, and other languages.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <select
              aria-label="Assistant voice persona"
              value={voicePersona}
              onChange={(e) => onChangeVoicePersona(e.target.value as AssistantVoiceName)}
              className="min-h-[44px] flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            >
              <option value="Kore">Kore — Warm &amp; Clear (Default)</option>
              <option value="Zephyr">Zephyr — Bright &amp; Crisp</option>
              <option value="Puck">Puck — Friendly &amp; Expressive</option>
              <option value="Charon">Charon — Calm &amp; Deep</option>
              <option value="Fenrir">Fenrir — Confident &amp; Studio</option>
            </select>
            <button
              type="button"
              onClick={() => onTestVoice(voicePersona)}
              className="flex min-h-[44px] items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 whitespace-nowrap"
            >
              <Volume2 className="h-4 w-4" />
              Test Voice
            </button>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-5 dark:border-slate-800">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Appearance &amp; Mobile App Install
          </h3>
          <div className="mt-3 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onToggleDarkMode}
              className="flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              {darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            </button>

            {!pwaInstalled && pwaInstallable && (
              <button
                type="button"
                onClick={onInstallPWA}
                className="flex min-h-[44px] items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900"
              >
                <Download className="h-4 w-4" />
                Install App on Phone
              </button>
            )}
          </div>
          {!pwaInstalled && pwaIsIOS && (
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              On iPhone/iPad Safari: tap Share, then “Add to Home Screen” to install {agentName}.
            </p>
          )}
        </div>
      </section>

      {/* Live Browser Permissions & Hardware Controls */}
      <section className="flex flex-col gap-6 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 lg:col-span-7">
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Device Permissions & System Controls
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Grant browser permissions so {agentName} can hear voice commands, ring alarms, and see your screen.
          </p>
        </div>

        <div className="divide-y divide-slate-100 border-t border-slate-100 dark:divide-slate-800 dark:border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-4 py-3.5">
            <div className="flex items-center gap-3">
              <Mic className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  Microphone & Wake-Word Listening
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Status: {permissions.microphone}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onRequestMicrophone}
              className="min-h-[44px] rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              Allow Microphone
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 py-3.5">
            <div className="flex items-center gap-3">
              <Bell className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  Alarm & Upload Notifications
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Status: {permissions.notifications}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onRequestNotifications}
              className="min-h-[44px] rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              Allow Notifications
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 py-3.5">
            <div className="flex items-center gap-3">
              <Eye className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  Screen Vision (Display Capture)
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Status: {permissions.screenVision}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onCaptureScreen}
              className="min-h-[44px] rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              Share Screen Frame
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 py-3.5">
            <div className="flex items-center gap-3">
              <Smartphone className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  Screen Wake Lock (Keep Screen Awake)
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  State: {deviceState.wakeLockActive ? 'Active' : 'Off'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onToggleDevice('wakeLockActive')}
              className={`min-h-[44px] rounded-xl px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                deviceState.wakeLockActive
                  ? 'bg-blue-600 text-white'
                  : 'border border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              {deviceState.wakeLockActive ? 'Wake Lock Active' : 'Enable Wake Lock'}
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
          <div className="mb-1 flex items-center gap-2 font-semibold text-slate-800 dark:text-slate-200">
            <Shield className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            <span>Browser Web App vs. Native Android System Capabilities</span>
          </div>
          Voice commands, multilingual Q&A, Screen-Off Standby simulation, live Screen Vision, Web Audio alarms, 9:16 Shorts editing, and the YouTube/Facebook upload queue run live right here in your browser and installable PWA without any user API keys. Deep OS actions like physically turning on a locked hardware screen or automating external native apps (CapCut/YouTube background upload) require native Android Accessibility & AlarmManager permissions when wrapped as an Android APK.
        </div>
      </section>
    </div>
  );
};
