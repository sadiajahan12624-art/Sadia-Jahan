import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Bell,
  Calendar,
  ChevronDown,
  Menu,
  Package,
  RefreshCw,
} from 'lucide-react';
import { BRAND_ASSETS, CAMPAIGN_SEASONS } from '../data/atelierData';
import { CurrencyCode, InventoryItem, NavSection, OrderRecord } from '../types/atelier';

interface HeaderProps {
  currency: CurrencyCode;
  onToggleCurrency: () => void;
  selectedSeason: string;
  onSelectSeason: (season: string) => void;
  lowStockItems: InventoryItem[];
  pendingOrders: OrderRecord[];
  onNavigate: (section: NavSection) => void;
  onOpenMobileMenu: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currency,
  onToggleCurrency,
  selectedSeason,
  onSelectSeason,
  lowStockItems,
  pendingOrders,
  onNavigate,
  onOpenMobileMenu,
}) => {
  const [avatarSrc, setAvatarSrc] = useState(BRAND_ASSETS.avatarFallback);
  const [seasonOpen, setSeasonOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const seasonRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (seasonRef.current && !seasonRef.current.contains(e.target as Node)) {
        setSeasonOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const totalAlerts = lowStockItems.length + pendingOrders.length;

  return (
    <header className="fixed top-0 left-0 lg:left-72 right-0 h-20 bg-surface/85 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] z-40 flex items-center justify-between px-4 sm:px-8 gap-4">
      {/* Left Context Controls */}
      <div className="flex items-center gap-2.5 sm:gap-4 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="p-2 rounded-lg bg-surface-container-high text-on-surface lg:hidden shrink-0"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Currency Switcher */}
        <button
          type="button"
          onClick={onToggleCurrency}
          title="Switch display currency between BDT and USD"
          className="flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-surface-container-high hover:bg-surface-container-highest transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary"
        >
          <span className="text-[12px] text-primary font-bold">
            {currency === 'BDT' ? 'BDT ৳' : 'USD $'}
          </span>
          <span className="text-[12.5px] font-data text-on-surface font-semibold hidden sm:inline">
            1 USD = ৳121.50
          </span>
          <RefreshCw className="w-3 h-3 text-on-surface-variant" />
        </button>

        {/* Campaign Season Switcher */}
        <div className="relative" ref={seasonRef}>
          <button
            type="button"
            onClick={() => setSeasonOpen((prev) => !prev)}
            className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-surface-container-low hover:bg-surface-container-high text-on-surface-variant transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary"
          >
            <Calendar className="w-3.5 h-3.5 text-primary shrink-0" />
            <span className="text-[12px] font-medium text-on-surface max-w-[140px] sm:max-w-none truncate">
              {selectedSeason}
            </span>
            <ChevronDown className="w-3.5 h-3.5 shrink-0" />
          </button>

          {seasonOpen && (
            <div className="absolute left-0 mt-2 w-60 rounded-xl bg-surface-container-lowest shadow-lg border border-outline-variant/40 py-1.5 z-50">
              <div className="px-3 py-1.5 text-[11px] uppercase tracking-wider text-on-surface-variant font-semibold">
                Atelier Collection Cycle
              </div>
              {CAMPAIGN_SEASONS.map((season) => (
                <button
                  key={season}
                  type="button"
                  onClick={() => {
                    onSelectSeason(season);
                    setSeasonOpen(false);
                  }}
                  className={`w-full text-left px-3.5 py-2 text-[13px] transition-colors flex items-center justify-between ${
                    selectedSeason === season
                      ? 'bg-surface-container-high text-primary font-semibold'
                      : 'text-on-surface hover:bg-surface-container-low'
                  }`}
                >
                  <span>{season}</span>
                  {selectedSeason === season && (
                    <span className="text-[11px] font-data text-primary">Active</span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right Alerts & Profile */}
      <div className="flex items-center gap-4 sm:gap-6 shrink-0">
        {/* Notifications Popover */}
        <div className="relative" ref={notifRef}>
          <button
            type="button"
            onClick={() => setNotifOpen((prev) => !prev)}
            className="relative p-2 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors focus-visible:outline-2 focus-visible:outline-primary"
            aria-label="Open atelier alerts"
          >
            <Bell className="w-5 h-5" />
            {totalAlerts > 0 && (
              <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-error text-on-error text-[10px] font-data font-bold flex items-center justify-center">
                {totalAlerts}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-xl bg-surface-container-lowest shadow-xl border border-outline-variant/40 p-4 z-50">
              <div className="flex items-center justify-between pb-2.5 border-b border-surface-container-high">
                <span className="font-display text-[16px] font-semibold text-on-surface">
                  Atelier Operational Alerts
                </span>
                <span className="text-[11px] font-data text-primary font-semibold">
                  {totalAlerts} Open
                </span>
              </div>

              <div className="divide-y divide-surface-container-high max-h-72 overflow-y-auto mt-1">
                {lowStockItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setNotifOpen(false);
                      onNavigate('kurti-and-hijab-inventory');
                    }}
                    className="w-full py-2.5 text-left hover:bg-surface-container-low/70 rounded-lg px-2 transition-colors flex items-start gap-2.5"
                  >
                    <AlertTriangle className="w-4 h-4 text-error shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold text-on-surface truncate">
                        Low Stock: {item.name}
                      </p>
                      <p className="text-[12px] text-on-surface-variant">
                        {item.stock} pcs remaining (threshold {item.threshold}) · {item.sku}
                      </p>
                    </div>
                  </button>
                ))}
                {pendingOrders.map((ord) => (
                  <button
                    key={ord.id}
                    type="button"
                    onClick={() => {
                      setNotifOpen(false);
                      onNavigate('orders-and-delivery');
                    }}
                    className="w-full py-2.5 text-left hover:bg-surface-container-low/70 rounded-lg px-2 transition-colors flex items-start gap-2.5"
                  >
                    <Package className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold text-on-surface truncate">
                        {ord.orderNumber} · {ord.status}
                      </p>
                      <p className="text-[12px] text-on-surface-variant truncate">
                        {ord.clientName} ({ord.area}) · {ord.courier}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Founder Profile */}
        <div className="flex items-center gap-3 pl-2 sm:pl-4">
          <div className="hidden sm:flex flex-col text-right">
            <span className="text-[14px] text-on-surface font-semibold leading-tight">
              Sadia Jahan
            </span>
            <span className="text-[11px] text-primary font-medium">
              Founder &amp; Lead Designer
            </span>
          </div>
          <img
            src={avatarSrc}
            alt="Sadia Jahan — Founder & Lead Designer"
            referrerPolicy="no-referrer"
            onError={() => {
              if (avatarSrc !== BRAND_ASSETS.avatarPrimary) {
                setAvatarSrc(BRAND_ASSETS.avatarPrimary);
              }
            }}
            className="w-9 h-9 rounded-full object-cover ring-2 ring-primary-container/50 bg-surface-container-high"
          />
        </div>
      </div>
    </header>
  );
};
