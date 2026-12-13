import React, { createContext, useContext } from 'react';
import type { SubscriptionTier } from '../types';

export interface SubscriptionData {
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
  status?: string;
  createdAt?: string | null;
  expiresAt?: string | null;
  isExpired?: boolean;
  loadingSubscription?: boolean;
}

const defaultData: SubscriptionData = {
  tier: 'free',
  isProTier: true,
  campaignCount: 0,
  issuedCardCount: 0,
  staffCount: 0,
  campaignLimit: Infinity,
  cardLimit: Infinity,
  staffLimit: Infinity,
  canCreateCampaign: true,
  canIssueCard: true,
  canCreateStaff: true,
  status: 'active',
  createdAt: null,
  expiresAt: null,
  isExpired: false,
  loadingSubscription: false,
};

const SubscriptionContext = createContext<SubscriptionData>(defaultData);

export const SubscriptionProvider: React.FC<{
  value: SubscriptionData;
  children: React.ReactNode;
}> = ({ value, children }) => (
  <SubscriptionContext.Provider value={value}>{children}</SubscriptionContext.Provider>
);

export const useSubscriptionContext = () => useContext(SubscriptionContext);