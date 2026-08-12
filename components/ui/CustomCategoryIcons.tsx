import React from "react";

export interface CustomIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
  strokeWidth?: number;
  accentColor?: string;
}

export const CustomForYouIcon: React.FC<CustomIconProps> = ({
  size = 24,
  strokeWidth = 1.8,
  accentColor = "#FFB020",
  className = "",
  ...props
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 0 1-8 0" />
    <circle cx="12" cy="15" r="2" fill={accentColor} stroke="none" />
  </svg>
);

export const CustomFashionIcon: React.FC<CustomIconProps> = ({
  size = 24,
  strokeWidth = 1.8,
  accentColor = "#FFB020",
  className = "",
  ...props
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
    <path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" />
    <path d="M12 4.5a2 2 0 0 0 0 4 2 2 0 0 0 0-4z" stroke="none" fill={accentColor} />
  </svg>
);

export const CustomMobilesIcon: React.FC<CustomIconProps> = ({
  size = 24,
  strokeWidth = 1.8,
  accentColor = "#FFB020",
  className = "",
  ...props
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
    <rect x="5" y="2" width="14" height="20" rx="3" />
    <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth={3} stroke={accentColor} />
    <line x1="10" y1="5" x2="14" y2="5" />
  </svg>
);

export const CustomElectronicsIcon: React.FC<CustomIconProps> = ({
  size = 24,
  strokeWidth = 1.8,
  accentColor = "#FFB020",
  className = "",
  ...props
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
    <rect x="3" y="4" width="18" height="12" rx="2" />
    <path d="M2 20h20" />
    <path d="M12 16v4" />
    <circle cx="18" cy="8" r="1.5" fill={accentColor} stroke="none" />
  </svg>
);

export const CustomBeautyIcon: React.FC<CustomIconProps> = ({
  size = 24,
  strokeWidth = 1.8,
  accentColor = "#FFB020",
  className = "",
  ...props
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
    <path d="M9 22h6a2 2 0 0 0 2-2V10H7v10a2 2 0 0 0 2 2z" />
    <path d="M10 10V5a2 2 0 0 1 4 0v5" />
    <path d="M8 2h8" />
    <circle cx="12" cy="15" r="2" fill={accentColor} stroke="none" />
  </svg>
);

export const CustomHomeIcon: React.FC<CustomIconProps> = ({
  size = 24,
  strokeWidth = 1.8,
  accentColor = "#FFB020",
  className = "",
  ...props
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
    <path d="M9 21V12h6v9" />
    <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10.5z" />
    <polygon points="12 7 14 10 10 10" fill={accentColor} stroke="none" />
  </svg>
);

export const CustomAppliancesIcon: React.FC<CustomIconProps> = ({
  size = 24,
  strokeWidth = 1.8,
  accentColor = "#FFB020",
  className = "",
  ...props
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
    <rect x="5" y="2" width="14" height="20" rx="2" />
    <line x1="5" y1="10" x2="19" y2="10" />
    <line x1="9" y1="6" x2="9" y2="8" />
    <line x1="9" y1="14" x2="9" y2="17" />
    <circle cx="15" cy="6" r="1" fill={accentColor} stroke="none" />
  </svg>
);

export const CustomToysBabyIcon: React.FC<CustomIconProps> = ({
  size = 24,
  strokeWidth = 1.8,
  accentColor = "#FFB020",
  className = "",
  ...props
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
    <circle cx="12" cy="7" r="4" />
    <path d="M5.5 12a3.5 3.5 0 0 1 13 0v6a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-6z" />
    <circle cx="10" cy="6.5" r="0.7" fill="#181818" />
    <circle cx="14" cy="6.5" r="0.7" fill="#181818" />
    <circle cx="12" cy="15" r="1.5" fill={accentColor} stroke="none" />
  </svg>
);

export const CustomFoodHealthIcon: React.FC<CustomIconProps> = ({
  size = 24,
  strokeWidth = 1.8,
  accentColor = "#FFB020",
  className = "",
  ...props
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
    <rect x="6" y="8" width="12" height="13" rx="2" />
    <rect x="8" y="3" width="8" height="5" rx="1" />
    <path d="M12 11v6M9 14h6" stroke={accentColor} strokeWidth={2.2} />
  </svg>
);

export const CustomAutoAccessoriesIcon: React.FC<CustomIconProps> = ({
  size = 24,
  strokeWidth = 1.8,
  accentColor = "#FFB020",
  className = "",
  ...props
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="3" fill={accentColor} stroke="none" />
    <line x1="12" y1="3" x2="12" y2="9" />
    <line x1="4.2" y1="16.5" x2="9.4" y2="13.5" />
    <line x1="19.8" y1="16.5" x2="14.6" y2="13.5" />
  </svg>
);

export const CustomSportsIcon: React.FC<CustomIconProps> = ({
  size = 24,
  strokeWidth = 1.8,
  accentColor = "#FFB020",
  className = "",
  ...props
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
    <circle cx="7" cy="17" r="4" fill={accentColor} stroke="none" />
    <path d="M19.7 4.3a3 3 0 0 0-4.2 0L6.5 13.3" />
    <line x1="14.5" y1="5.3" x2="18.7" y2="9.5" />
    <path d="M18 10l-8 8" />
  </svg>
);

export const CustomFurnitureIcon: React.FC<CustomIconProps> = ({
  size = 24,
  strokeWidth = 1.8,
  accentColor = "#FFB020",
  className = "",
  ...props
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
    <path d="M19 9V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v5" />
    <path d="M4 11h16a1 1 0 0 1 1 1v4H3v-4a1 1 0 0 1 1-1z" />
    <path d="M5 16v5M19 16v5" />
    <rect x="8" y="6" width="8" height="3" rx="1" fill={accentColor} stroke="none" />
  </svg>
);

export const CustomBooksIcon: React.FC<CustomIconProps> = ({
  size = 24,
  strokeWidth = 1.8,
  accentColor = "#FFB020",
  className = "",
  ...props
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    <line x1="10" y1="7" x2="16" y2="7" stroke={accentColor} strokeWidth={2} />
    <line x1="10" y1="11" x2="16" y2="11" />
  </svg>
);

export const CustomTwoWheelerIcon: React.FC<CustomIconProps> = ({
  size = 24,
  strokeWidth = 1.8,
  accentColor = "#FFB020",
  className = "",
  ...props
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
    <circle cx="5.5" cy="17.5" r="3.5" />
    <circle cx="18.5" cy="17.5" r="3.5" />
    <path d="M15 6h4l-3.5 7.5" />
    <path d="M5.5 17.5L9 11h6l3.5 6.5" />
    <circle cx="12" cy="11" r="1.5" fill={accentColor} stroke="none" />
  </svg>
);
