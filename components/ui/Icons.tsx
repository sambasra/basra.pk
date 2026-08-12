"use client";

import React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Search01Icon as HugeSearch01Icon,
  Cancel01Icon as HugeCancel01Icon,
  ArrowDown01Icon as HugeArrowDown01Icon,
  ChevronRightIcon as HugeChevronRightIcon,
  ArrowRight01Icon as HugeArrowRight01Icon,
  Tick01Icon as HugeTick01Icon,
  CheckmarkCircle01Icon as HugeCheckmarkCircle01Icon,
  AlertCircleIcon as HugeAlertCircleIcon,
  Add01Icon as HugeAdd01Icon,
  Remove01Icon as HugeRemove01Icon,
  FavouriteIcon as HugeFavouriteIcon,
  Share01Icon as HugeShare01Icon,
  StarIcon as HugeStarIcon,
  ShoppingBag01Icon as HugeShoppingBag01Icon,
  UserIcon as HugeUserIcon,
  Grid02Icon as HugeGrid02Icon,
  Home01Icon as HugeHome01Icon,
  ZapIcon as HugeZapIcon,
  Shield01Icon as HugeShield01Icon,
  SparklesIcon as HugeSparklesIcon,
  DeliveryTruck01Icon as HugeDeliveryTruck01Icon,
  CustomerSupportIcon as HugeCustomerSupportIcon,
  PackageIcon as HugePackageIcon,
  Delete01Icon as HugeDelete01Icon,
  GitCompareIcon as HugeGitCompareIcon,
  FilterIcon as HugeFilterIcon,
  Menu01Icon as HugeMenu01Icon,
  HelpCircleIcon as HugeHelpCircleIcon,
  LockIcon as HugeLockIcon,
  Mail01Icon as HugeMail01Icon,
  CallIcon as HugeCallIcon,
  Upload01Icon as HugeUpload01Icon,
} from "@hugeicons/core-free-icons";

export interface IconProps {
  size?: number;
  strokeWidth?: number;
  className?: string;
  fill?: string;
  onClick?: (e: React.MouseEvent) => void;
}

export const Search01Icon: React.FC<IconProps> = ({ size = 20, strokeWidth = 1.8, className = "" }) => (
  <HugeiconsIcon icon={HugeSearch01Icon} size={size} strokeWidth={strokeWidth} className={className} />
);

export const Cancel01Icon: React.FC<IconProps> = ({ size = 20, strokeWidth = 1.8, className = "" }) => (
  <HugeiconsIcon icon={HugeCancel01Icon} size={size} strokeWidth={strokeWidth} className={className} />
);

export const ArrowDown01Icon: React.FC<IconProps> = ({ size = 20, strokeWidth = 1.8, className = "" }) => (
  <HugeiconsIcon icon={HugeArrowDown01Icon} size={size} strokeWidth={strokeWidth} className={className} />
);

export const ChevronRightIcon: React.FC<IconProps> = ({ size = 16, strokeWidth = 1.8, className = "" }) => (
  <HugeiconsIcon icon={HugeChevronRightIcon} size={size} strokeWidth={strokeWidth} className={className} />
);

export const ChevronDownIcon: React.FC<IconProps> = ({ size = 16, strokeWidth = 1.8, className = "" }) => (
  <HugeiconsIcon icon={HugeArrowDown01Icon} size={size} strokeWidth={strokeWidth} className={className} />
);

export const ChevronLeftIcon: React.FC<IconProps> = ({ size = 16, strokeWidth = 1.8, className = "" }) => (
  <HugeiconsIcon icon={HugeChevronRightIcon} size={size} strokeWidth={strokeWidth} className={`rotate-180 ${className}`} />
);

export const ArrowRight01Icon: React.FC<IconProps> = ({ size = 20, strokeWidth = 1.8, className = "" }) => (
  <HugeiconsIcon icon={HugeArrowRight01Icon} size={size} strokeWidth={strokeWidth} className={className} />
);

export const Checkmark01Icon: React.FC<IconProps> = ({ size = 18, strokeWidth = 2, className = "" }) => (
  <HugeiconsIcon icon={HugeTick01Icon} size={size} strokeWidth={strokeWidth} className={className} />
);

export const CheckmarkCircle01Icon: React.FC<IconProps> = ({ size = 20, strokeWidth = 1.8, className = "" }) => (
  <HugeiconsIcon icon={HugeCheckmarkCircle01Icon} size={size} strokeWidth={strokeWidth} className={className} />
);

export const AlertCircleIcon: React.FC<IconProps> = ({ size = 20, strokeWidth = 1.8, className = "" }) => (
  <HugeiconsIcon icon={HugeAlertCircleIcon} size={size} strokeWidth={strokeWidth} className={className} />
);

export const Add01Icon: React.FC<IconProps> = ({ size = 20, strokeWidth = 1.8, className = "" }) => (
  <HugeiconsIcon icon={HugeAdd01Icon} size={size} strokeWidth={strokeWidth} className={className} />
);

export const Remove01Icon: React.FC<IconProps> = ({ size = 20, strokeWidth = 1.8, className = "" }) => (
  <HugeiconsIcon icon={HugeRemove01Icon} size={size} strokeWidth={strokeWidth} className={className} />
);

export const FavouriteIcon: React.FC<IconProps> = ({ size = 20, strokeWidth = 1.8, className = "" }) => (
  <HugeiconsIcon icon={HugeFavouriteIcon} size={size} strokeWidth={strokeWidth} className={className} />
);

export const Share01Icon: React.FC<IconProps> = ({ size = 20, strokeWidth = 1.8, className = "" }) => (
  <HugeiconsIcon icon={HugeShare01Icon} size={size} strokeWidth={strokeWidth} className={className} />
);

export const StarIcon: React.FC<IconProps> = ({ size = 16, className = "" }) => (
  <HugeiconsIcon icon={HugeStarIcon} size={size} className={className} style={{ color: "#FFB020" }} />
);

export const ShoppingBag01Icon: React.FC<IconProps> = ({ size = 20, strokeWidth = 1.8, className = "" }) => (
  <HugeiconsIcon icon={HugeShoppingBag01Icon} size={size} strokeWidth={strokeWidth} className={className} />
);

export const UserIcon: React.FC<IconProps> = ({ size = 20, strokeWidth = 1.8, className = "" }) => (
  <HugeiconsIcon icon={HugeUserIcon} size={size} strokeWidth={strokeWidth} className={className} />
);

export const Grid01Icon: React.FC<IconProps> = ({ size = 20, strokeWidth = 1.8, className = "" }) => (
  <HugeiconsIcon icon={HugeGrid02Icon} size={size} strokeWidth={strokeWidth} className={className} />
);

export const Home01Icon: React.FC<IconProps> = ({ size = 20, strokeWidth = 1.8, className = "" }) => (
  <HugeiconsIcon icon={HugeHome01Icon} size={size} strokeWidth={strokeWidth} className={className} />
);

export const ZapIcon: React.FC<IconProps> = ({ size = 20, strokeWidth = 1.8, className = "" }) => (
  <HugeiconsIcon icon={HugeZapIcon} size={size} strokeWidth={strokeWidth} className={className} />
);

export const ShieldCheckIcon: React.FC<IconProps> = ({ size = 20, strokeWidth = 1.8, className = "" }) => (
  <HugeiconsIcon icon={HugeShield01Icon} size={size} strokeWidth={strokeWidth} className={className} />
);

export const SecurityCheckIcon = ShieldCheckIcon;

export const SparklesIcon: React.FC<IconProps> = ({ size = 20, strokeWidth = 1.8, className = "" }) => (
  <HugeiconsIcon icon={HugeSparklesIcon} size={size} strokeWidth={strokeWidth} className={className} />
);

export const TruckDeliveryIcon: React.FC<IconProps> = ({ size = 20, strokeWidth = 1.8, className = "" }) => (
  <HugeiconsIcon icon={HugeDeliveryTruck01Icon} size={size} strokeWidth={strokeWidth} className={className} />
);

export const CustomerSupportIcon: React.FC<IconProps> = ({ size = 20, strokeWidth = 1.8, className = "" }) => (
  <HugeiconsIcon icon={HugeCustomerSupportIcon} size={size} strokeWidth={strokeWidth} className={className} />
);

export const PackageIcon: React.FC<IconProps> = ({ size = 20, strokeWidth = 1.8, className = "" }) => (
  <HugeiconsIcon icon={HugePackageIcon} size={size} strokeWidth={strokeWidth} className={className} />
);

export const Delete01Icon: React.FC<IconProps> = ({ size = 20, strokeWidth = 1.8, className = "" }) => (
  <HugeiconsIcon icon={HugeDelete01Icon} size={size} strokeWidth={strokeWidth} className={className} />
);

export const CompareIcon: React.FC<IconProps> = ({ size = 20, strokeWidth = 1.8, className = "" }) => (
  <HugeiconsIcon icon={HugeGitCompareIcon} size={size} strokeWidth={strokeWidth} className={className} />
);

export const FilterIcon: React.FC<IconProps> = ({ size = 20, strokeWidth = 1.8, className = "" }) => (
  <HugeiconsIcon icon={HugeFilterIcon} size={size} strokeWidth={strokeWidth} className={className} />
);

export const Menu01Icon: React.FC<IconProps> = ({ size = 20, strokeWidth = 1.8, className = "" }) => (
  <HugeiconsIcon icon={HugeMenu01Icon} size={size} strokeWidth={strokeWidth} className={className} />
);

export const HelpCircleIcon: React.FC<IconProps> = ({ size = 20, strokeWidth = 1.8, className = "" }) => (
  <HugeiconsIcon icon={HugeHelpCircleIcon} size={size} strokeWidth={strokeWidth} className={className} />
);

export const Lock01Icon: React.FC<IconProps> = ({ size = 20, strokeWidth = 1.8, className = "" }) => (
  <HugeiconsIcon icon={HugeLockIcon} size={size} strokeWidth={strokeWidth} className={className} />
);

export const Mail01Icon: React.FC<IconProps> = ({ size = 20, strokeWidth = 1.8, className = "" }) => (
  <HugeiconsIcon icon={HugeMail01Icon} size={size} strokeWidth={strokeWidth} className={className} />
);

export const CallIcon: React.FC<IconProps> = ({ size = 20, strokeWidth = 1.8, className = "" }) => (
  <HugeiconsIcon icon={HugeCallIcon} size={size} strokeWidth={strokeWidth} className={className} />
);

export const Upload01Icon: React.FC<IconProps> = ({ size = 20, strokeWidth = 1.8, className = "" }) => (
  <HugeiconsIcon icon={HugeUpload01Icon} size={size} strokeWidth={strokeWidth} className={className} />
);
