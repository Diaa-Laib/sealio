import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSubscriptionContext } from './SubscriptionContext';

const ADMIN_WHATSAPP_NUMBER = '213655926829';

interface SubscriptionGateProps {
  children: React.ReactNode;
}

const formatDateFr = (value?: string | null) => {
  if (!value) return 'Non définie';
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return 'Non définie';
  return parsed.toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export const SubscriptionGate: React.FC<SubscriptionGateProps> = ({ children }) => {
  const navigate = useNavigate();
  const { isExpired, status, createdAt, expiresAt, loadingSubscription } =
    useSubscriptionContext();

  if (loadingSubscription) {
    return (
      <div className="flex min-h-[40vh] w-full items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  if (isExpired) {
    const whatsappMessage = encodeURIComponent(
      'Bonjour, mon abonnement Sealio a expiré et je souhaite le renouveler.'
    );
    const whatsappUrl = `https://wa.me/${ADMIN_WHATSAPP_NUMBER}?text=${whatsappMessage}`;

    return (
      <div className="flex min-h-[70vh] items-center justify-center p-6">
        <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 text-left shadow-sm space-y-4">
          <div className="space-y-1.5">
            <span className="inline-block rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800">
              Abonnement expiré
            </span>
            <h2 className="text-xl font-bold text-foreground">
              Votre abonnement Sealio a expiré
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              L'accès au tableau de bord et à la gestion des campagnes, cartes et clients est suspendu. Veuillez contacter l'administrateur sur WhatsApp (+213 655 92 68 29) pour renouveler votre abonnement.
            </p>
          </div>

          <div className="rounded-xl border border-border bg-muted/40 p-3.5 text-xs space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Statut actuel :</span>
              <span className="font-semibold text-rose-600">{status ?? 'expired'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Abonné le :</span>
              <span className="font-semibold">{formatDateFr(createdAt)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Date d'expiration :</span>
              <span className="font-semibold">{formatDateFr(expiresAt)}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="flex-1 text-center rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-emerald-700 transition"
            >
              Contacter l'admin (WhatsApp)
            </a>
            <button
              type="button"
              onClick={() => navigate('/settings')}
              className="flex-1 rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground hover:bg-muted transition cursor-pointer"
            >
              Paramètres
            </button>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};