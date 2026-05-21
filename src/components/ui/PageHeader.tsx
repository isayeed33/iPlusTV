interface Props {
  title: string;
  subtitle?: string;
}

export default function PageHeader({ title, subtitle }: Props) {
  return (
    <div className="border-b border-white/[0.05] bg-gradient-to-b from-black/60 to-transparent">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-8 sm:py-12">
        <div className="flex items-center gap-3 mb-3">
          <span className="w-1 h-8 bg-[#E50914] rounded-full shrink-0" />
          <h1 className="text-white text-2xl sm:text-3xl md:text-4xl font-black tracking-tight">{title}</h1>
        </div>
        {subtitle && (
          <p className="text-gray-600 text-sm pl-4 sm:pl-0">{subtitle}</p>
        )}
      </div>
    </div>
  );
}
