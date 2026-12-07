import { Globe, Mail, Moon, Phone, Sun } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useAuthData } from '../context/AuthDataContext';
import { useThemeLanguage } from '../context/ThemeLanguageContext';
import { LOCALE_LABELS } from '../i18n/translations';
import type { Locale } from '../types/realestate';

export function Footer() {
  const { darkMode, toggleDarkMode, locale, setLocale, t } = useThemeLanguage();
  const { subscribeNewsletter } = useAuthData();

  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');
    try {
      await subscribeNewsletter(email);
      setEmail('');
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : t.footer.subscriptionFailed);
    }
  };

  return (
    <footer className="border-t border-[#141413]/12 dark:border-[#F4F2ED]/12 bg-[#F3F1EC] dark:bg-[#141413] text-[#141413] dark:text-[#F4F2ED]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#141413]/10 dark:border-[#F4F2ED]/10">
          {/* Brand & Socials */}
          <div className="md:col-span-4 space-y-4">
            <span className="font-display text-3xl font-medium block">Aurelia Estates</span>
            <p className="text-sm text-[#141413]/70 dark:text-[#F4F2ED]/70 leading-relaxed max-w-sm">
              {t.footer.tagline}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-medium">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#9A7243] dark:hover:text-[#C9A46C] transition-colors"
              >
                Instagram
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#9A7243] dark:hover:text-[#C9A46C] transition-colors"
              >
                LinkedIn
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#9A7243] dark:hover:text-[#C9A46C] transition-colors"
              >
                YouTube
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#9A7243] dark:hover:text-[#C9A46C] transition-colors"
              >
                X
              </a>
            </div>
          </div>

          {/* Support & Global Advisory Desks */}
          <div className="md:col-span-4 space-y-3 text-sm">
            <h3 className="font-display text-xl font-medium">{t.footer.advisoryDesks}</h3>
            <p className="text-xs text-[#141413]/70 dark:text-[#F4F2ED]/70">
              Makati · BGC Taguig · El Nido · Bohol · Baguio · Cebu
            </p>
            <div className="space-y-2 pt-1 text-xs text-[#141413]/80 dark:text-[#F4F2ED]/80">
              <a
                href="mailto:concierge@aureliaestates.ph"
                className="flex items-center gap-2 hover:underline"
              >
                <Mail className="w-3.5 h-3.5 text-[#9A7243] dark:text-[#C9A46C]" />
                <span>concierge@aureliaestates.ph</span>
              </a>
              <a
                href="tel:+63285550194"
                className="flex items-center gap-2 hover:underline font-mono tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#9A7243] dark:text-[#C9A46C]" />
                <span>+63 2 8555 0194</span>
              </a>
            </div>
          </div>

          {/* Newsletter Signup */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-display text-xl font-medium">{t.footer.newsletterTitle}</h3>
            <p className="text-xs text-[#141413]/70 dark:text-[#F4F2ED]/70 leading-relaxed">
              {t.footer.newsletterDesc}
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.footer.newsletterPlaceholder}
                aria-label={t.footer.newsletterPlaceholder}
                className="flex-1 px-3.5 py-2.5 text-sm rounded-lg border border-[#141413]/15 dark:border-[#F4F2ED]/15 bg-white dark:bg-[#171715] focus:outline-none focus:ring-2 focus:ring-[#9A7243]/40"
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="px-5 py-2.5 text-xs font-semibold bg-[#141413] text-white dark:bg-[#F4F2ED] dark:text-[#141413] rounded-lg hover:opacity-90 transition-opacity whitespace-nowrap cursor-pointer"
              >
                {t.footer.subscribe}
              </button>
            </form>
            {status === 'success' && (
              <p className="text-xs text-[#16A34A] font-medium">
                {t.footer.subscribedSuccess}
              </p>
            )}
            {status === 'error' && (
              <p className="text-xs text-red-600 dark:text-red-400">{errorMsg}</p>
            )}
          </div>
        </div>

        {/* Bottom Legal & Locale/Theme Controls */}
        <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#141413]/65 dark:text-[#F4F2ED]/65">
          <p>© {new Date().getFullYear()} {t.footer.rights}</p>

          <div className="flex items-center gap-4">
            <label className="inline-flex items-center gap-1.5 cursor-pointer">
              <Globe className="w-3.5 h-3.5" />
              <select
                aria-label="Footer Language Selector"
                value={locale}
                onChange={(e) => setLocale(e.target.value as Locale)}
                className="bg-transparent text-xs font-medium focus:outline-none cursor-pointer"
              >
                {(Object.keys(LOCALE_LABELS) as Locale[]).map((code) => (
                  <option key={code} value={code} className="bg-white dark:bg-[#171715]">
                    {LOCALE_LABELS[code]}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              onClick={toggleDarkMode}
              className="inline-flex items-center gap-1.5 hover:text-[#141413] dark:hover:text-[#F4F2ED] cursor-pointer"
            >
              {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span>{darkMode ? t.common.lightMode : t.common.darkMode}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
