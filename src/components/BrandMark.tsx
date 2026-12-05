const PRIZMA_LOGO_URL = '/assets/aistudio/PA_Logo_ff895935.png';

interface BrandMarkProps {
  variant?: 'header' | 'footer';
  className?: string;
}

export function BrandMark({ variant = 'header', className = '' }: BrandMarkProps) {
  const frameClasses =
    variant === 'footer'
      ? 'w-[220px] h-[56px] rounded-sm'
      : 'w-[164px] sm:w-[184px] h-[42px] sm:h-[46px] rounded-sm';

  return (
    <span
      className={`inline-flex items-center bg-white overflow-hidden shrink-0 shadow-xs ring-1 ring-[#FDF0D5]/20 ${frameClasses} ${className}`}
    >
      <img
        src={PRIZMA_LOGO_URL}
        alt="Prizma Academy – Language House"
        className="w-full h-full object-cover object-[50%_51.5%] select-none"
        draggable={false}
      />
    </span>
  );
}
