interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const sizes = {
  sm: 'h-8',
  md: 'h-10 md:h-12',
  lg: 'h-12 md:h-16',
  xl: 'h-16 md:h-24',
};

export default function Logo({ className = '', size = 'md' }: LogoProps) {
  return (
    <img
      src="/assets/images/logo.png"
      alt="Ra3 Logo"
      className={`${sizes[size]} w-auto object-contain ${className}`}
    />
  );
}
