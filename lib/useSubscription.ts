import { useEffect, useMemo, useState } from 'react';
import { Customer, Template, SubscriptionTier } from '../types';
import { useAuth } from '../components/AuthProvider';
import { isSupabaseConfigured, supabase } from './supabase';

export interface SubscriptionInfo {
  tier: SubscriptionTier;
  isProTier: boolean;
  campaignCount: number;
  issuedCardCount: number;
  staffCount: number;
  campaignLimit: number;
  cardLimit: number;
  staffLimit: number;
  canCreateCampaign: boolean;
  canIssueCard: boolean;
  canCreateStaff: boolean;
  status: string;
  createdAt: string | null;
  expiresAt: string | null;
  isExpired: boolean;
  loadingSubscription: boolean;
}

interface DbSubscriptionRow {
  status: string;
  plan_name: string | null;
  created_at: string | null;
  expires_at: string | null;
}

export function useSubscription(campaigns: Template[], customers: Customer[]): SubscriptionInfo {
  const { currentOwner, currentUser, staffAccounts } = useAuth();
  const [subRow, setSubRow] = useState<DbSubscriptionRow | null>(null);
  const [loadingSubscription, setLoadingSubscription] = useState<boolean>(true);

  const userId = currentUser?.id ?? currentOwner?.id ?? null;

  useEffect(() => {
    let active = true;

    if (!userId || !isSupabaseConfigured) {
      setSubRow(null);
      setLoadingSubscription(false);
      return;
    }

    setLoadingSubscription(true);

    void (async () => {
      const { data, error } = await supabase
        .from('app_subscription')
        .select('status, plan_name, created_at, expires_at')
        .eq('user_id', userId)
        .maybeSingle();

      if (!active) return;

      if (error) {
        setSubRow(null);
      } else {
        setSubRow(data);
      }
      setLoadingSubscription(false);
    })();

    return () => {
      active = false;
    };
  }, [userId]);

  return useMemo(() => {
    const tier: SubscriptionTier = currentOwner?.tier ?? 'free';
    const campaignCount = campaigns.length;
    const issuedCardCount = customers.reduce((sum, c) => sum + c.cards.length, 0);
    const staffCount = staffAccounts.length;

    const status = subRow?.status ?? 'active';
    const createdAt = subRow?.created_at ?? null;
    const expiresAt = subRow?.expires_at ?? null;

    const isExpired =
      status !== 'active' ||
      (expiresAt !== null && new Date(expiresAt).getTime() <= Date.now());

    return {
      tier,
      isProTier: !isExpired,
      campaignCount,
      issuedCardCount,
      staffCount,
      campaignLimit: Infinity,
      cardLimit: Infinity,
      staffLimit: Infinity,
      canCreateCampaign: !isExpired,
      canIssueCard: !isExpired,
      canCreateStaff: !isExpired,
      status,
      createdAt,
      expiresAt,
      isExpired,
      loadingSubscription,
    };
  }, [currentOwner?.tier, campaigns, customers, staffAccounts, subRow, loadingSubscription]);
}