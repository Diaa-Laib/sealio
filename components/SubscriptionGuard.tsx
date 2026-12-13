import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSubscriptionContext } from './SubscriptionContext';

interface SubscriptionGateProps {
  children: React.ReactNode;
}

export const SubscriptionGate: React.FC<SubscriptionGateProps> = ({ children }) => {
  const navigate = useNavigate();
  const { isExpired, status, expiresAt, loadingSubscription } = useSubscriptionContext();

  if (loadingSubscription) {
    return (
      <div className="flex min-h-[40vh] w-full items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  if (isExpired) {
    const formattedDate = expiresAt
      ? new Date(expiresAt).toLocaleDateString('ar-DZ', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })
      : 'غير محدد';

    return (
      <div className="flex min-h-[70vh] items-center justify-center p-6" dir="rtl">
        <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 text-right shadow-sm space-y-4">
          <div className="space-y-1.5">
            <span className="inline-block rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800">
              انتهى الاشتراك
            </span>
            <h2 className="text-xl font-bold text-foreground">
              انتهت صلاحية اشتراكك في Sealio
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              لا يمكنك حالياً الوصول إلى لوحة التحكم أو إدارة الحملات والبطاقات والعملاء حتى يتم تفعيل أو تجديد الاشتراك.
            </p>
          </div>

          <div className="rounded-xl border border-border bg-muted/40 p-3.5 text-xs space-y-1.5">
            <div className="flex justify-between">
              <span className="text-muted-foreground">الحالة الحالية:</span>
              <span className="font-semibold text-red-600">{status ?? 'expired'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">تاريخ الانتهاء:</span>
              <span className="font-semibold">{formattedDate}</span>
            </div>
          </div>

          <div className="flex gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => navigate('/settings')}
              className="flex-1 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90 transition cursor-pointer"
            >
              الذهاب إلى الإعدادات
            </button>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};