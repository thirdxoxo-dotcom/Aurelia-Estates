import { Bell, BellRing, CheckCheck, X } from 'lucide-react';
import { useAuthData } from '../context/AuthDataContext';
import { useThemeLanguage } from '../context/ThemeLanguageContext';

interface NotificationDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function NotificationDrawer({ open, onClose }: NotificationDrawerProps) {
  const { t } = useThemeLanguage();
  const {
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    browserPushPermission,
    requestBrowserPush,
  } = useAuthData();

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.dashboard.notificationsTitle}
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end"
    >
      <div className="w-full max-w-md bg-white dark:bg-[#171715] text-[#141413] dark:text-[#F4F2ED] h-full border-l border-[#141413]/12 dark:border-[#F4F2ED]/12 flex flex-col">
        <div className="px-5 py-4 border-b border-[#141413]/10 dark:border-[#F4F2ED]/10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-[#9A7243] dark:text-[#C9A46C]" />
            <h2 className="font-display text-2xl font-medium">
              {t.dashboard.notificationsTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.common.close}
            className="p-2 rounded-lg hover:bg-[#141413]/5 dark:hover:bg-[#F4F2ED]/5 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 py-3 border-b border-[#141413]/10 dark:border-[#F4F2ED]/10 flex flex-wrap items-center justify-between gap-2 bg-[#FAF9F6] dark:bg-[#0E0E0D]">
          {browserPushPermission !== 'granted' && browserPushPermission !== 'unsupported' ? (
            <button
              type="button"
              onClick={requestBrowserPush}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A7243] dark:text-[#C9A46C] hover:underline cursor-pointer"
            >
              <BellRing className="w-3.5 h-3.5" />
              <span>{t.dashboard.enableBrowserPush}</span>
            </button>
          ) : (
            <span className="text-xs text-[#141413]/60 dark:text-[#F4F2ED]/60">
              {browserPushPermission === 'granted'
                ? t.notifications.desktopActive
                : t.notifications.inAppActive}
            </span>
          )}

          <button
            type="button"
            onClick={markAllNotificationsRead}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#141413]/75 dark:text-[#F4F2ED]/75 hover:underline cursor-pointer"
          >
            <CheckCheck className="w-3.5 h-3.5" />
            <span>{t.dashboard.markAllRead}</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-[#141413]/8 dark:divide-[#F4F2ED]/8">
          {notifications.length === 0 ? (
            <div className="p-10 text-center text-sm text-[#141413]/60 dark:text-[#F4F2ED]/60">
              {t.notifications.emptyState}
            </div>
          ) : (
            notifications.map((n) => (
              <div
                key={n.id}
                onClick={() => {
                  if (!n.read) void markNotificationRead(n.id);
                }}
                className={`p-4 transition-colors cursor-pointer ${
                  n.read
                    ? 'opacity-65'
                    : 'bg-[#F3F1EC]/70 dark:bg-[#22211E]/70 hover:bg-[#F3F1EC] dark:hover:bg-[#22211E]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-semibold">{n.title}</span>
                  <span className="text-[11px] font-mono text-[#141413]/50 dark:text-[#F4F2ED]/50 tabular-nums">
                    {new Date(n.createdAtMs).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
                <p className="text-xs text-[#141413]/75 dark:text-[#F4F2ED]/75 leading-relaxed">
                  {n.body}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
