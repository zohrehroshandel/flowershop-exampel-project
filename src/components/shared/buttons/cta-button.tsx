interface CtaButtonProps {
  text: string;
  onClick?: () => void;
  className?: string;
}

export default function CtaButton({
  text,
  onClick,
  className = "",
}: CtaButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`
        inline-flex items-center justify-center
        w-37.5 h-11
        whitespace-nowrap
        leading-none
        text-center
        rounded-xl
        font-semibold
        transition
        ${className}
      `}
    >
      {text}
    </button>
  );
}

