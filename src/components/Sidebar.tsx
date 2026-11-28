import React, { useState } from 'react';
import {
  BarChart3,
  CreditCard,
  LayoutDashboard,
  MapPin,
  Shirt,
  Truck,
  Users,
  X,
  Zap,
} from 'lucide-react';
import { BRAND_ASSETS } from '../data/atelierData';
import { NavSection } from '../types/atelier';

interface SidebarProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  lowStockCount: number;
  dispatchRate: string;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV_ITEMS: {
  id: NavSection;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'revenue-and-financials', label: 'Revenue & Financials', icon: CreditCard },
  { id: 'orders-and-delivery', label: 'Orders & Delivery', icon: Truck },
  { id: 'kurti-and-hijab-inventory', label: 'Kurti & Hijab Inventory', icon: Shirt },
  { id: 'customer-analytics', label: 'Customer Analytics', icon: Users },
  { id: 'marketing-and-reports', label: 'Marketing & Reports', icon: BarChart3 },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activeSection,
  onSelectSection,
  lowStockCount,
  dispatchRate,
  mobileOpen,
  onCloseMobile,
}) => {
  const [logoSrc, setLogoSrc] = useState(BRAND_ASSETS.logoFallback);

  const handleNavClick = (section: NavSection) => {
    onSelectSection(section);
    onCloseMobile();
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/35 backdrop-blur-xs lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed left-0 top-0 h-full w-72 bg-surface-container-low z-50 flex flex-col justify-between py-6 px-4 shadow-[0_1px_8px_rgba(0,0,0,0.04)] transition-transform duration-200 lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="Primary Atelier Navigation"
      >
        <div className="flex flex-col gap-6">
          {/* Brand Header */}
          <div className="flex items-center justify-between px-2">
            <button
              type="button"
              onClick={() => handleNavClick('overview')}
              className="flex items-center gap-3 text-left focus-visible:outline-2 focus-visible:outline-primary rounded-lg"
            >
              <img
                src={logoSrc}
                alt="Nuraya Atelier Emblem"
                referrerPolicy="no-referrer"
                onError={() => {
                  if (logoSrc !== BRAND_ASSETS.logoPrimary) {
                    setLogoSrc(BRAND_ASSETS.logoPrimary);
                  }
                }}
                className="h-9 w-9 rounded-lg object-cover border border-outline-variant/40 bg-surface-container-lowest"
              />
              <div className="flex flex-col">
                <span className="font-display text-[20px] leading-tight tracking-tight text-on-surface font-semibold">
                  Nuraya
                </span>
                <span className="text-[11px] leading-[14px] uppercase tracking-widest text-primary font-medium">
                  Haute Modest Couture
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={onCloseMobile}
              className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-high lg:hidden"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* HQ Location Anchor */}
          <div className="px-3 py-2 rounded-xl bg-surface-container-high/60 flex items-center justify-between">
            <div className="flex items-center gap-1.5 min-w-0">
              <MapPin className="w-4 h-4 text-primary shrink-0" />
              <span className="text-[11px] text-on-surface-variant font-medium truncate">
                Gulshan-2, Dhaka HQ
              </span>
            </div>
            <span className="text-[11px] font-data font-semibold text-primary shrink-0">HQ</span>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center justify-between gap-2.5 px-4 py-2.5 rounded-xl text-left transition-all duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-primary ${
                    isActive
                      ? 'bg-primary-container text-on-primary-container font-semibold shadow-[0_2px_10px_-2px_rgba(197,160,89,0.3)]'
                      : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface font-medium'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon className="w-[18px] h-[18px] shrink-0" />
                    <span className="text-[13.5px] tracking-[0.02em] truncate">{item.label}</span>
                  </span>
                  {item.id === 'kurti-and-hijab-inventory' && lowStockCount > 0 && (
                    <span
                      className={`text-[11px] font-data font-bold px-1.5 py-0.5 rounded ${
                        isActive
                          ? 'bg-on-primary-container/15 text-on-primary-container'
                          : 'bg-error-container text-on-error-container'
                      }`}
                    >
                      {lowStockCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Dispatches Summary Footer */}
        <div className="flex flex-col gap-2 bg-surface-container-lowest/75 border border-outline-variant/25 p-3.5 rounded-xl">
          <div className="flex items-center justify-between px-1">
            <span className="text-[11px] text-on-surface-variant uppercase tracking-wider font-medium">
              Dispatches
            </span>
            <span className="text-[13px] font-data text-primary font-bold tabular-nums">
              {dispatchRate}
            </span>
          </div>
          <div className="flex items-center justify-between text-on-surface-variant px-1">
            <span className="text-[12.5px]">bKash / Pathao / RedX</span>
            <Zap className="w-3.5 h-3.5 text-primary shrink-0" />
          </div>
        </div>
      </aside>
    </>
  );
};
