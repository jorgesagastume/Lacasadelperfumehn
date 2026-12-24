export function ProductCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col h-full"
    >
      <div className="aspect-[5/4] w-full rounded-[22px] border border-[#E6E2DA] bg-white p-4">
        <div className="w-full h-full rounded-2xl skeleton-shimmer" />
      </div>

      <div className="flex flex-col flex-1 pt-4 px-1 space-y-2.5">
        <div className="flex items-center justify-between gap-3">
          <div className="h-3 w-20 rounded-full skeleton-shimmer" />
          <div className="h-3 w-16 rounded-full skeleton-shimmer" />
        </div>

        <div className="h-5 w-4/5 rounded-full skeleton-shimmer" />
        <div className="h-3 w-3/5 rounded-full skeleton-shimmer" />

        <div className="mt-2 pt-3.5 border-t border-[#E2E0DC]/90 flex items-center justify-between gap-3">
          <div className="space-y-1.5 min-w-0 flex-1">
            <div className="h-4 w-20 max-w-full rounded-full skeleton-shimmer" />
            <div className="h-2.5 w-24 max-w-full rounded-full skeleton-shimmer" />
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <div className="w-9 h-9 rounded-full skeleton-shimmer" />
            <div className="h-9 w-22 rounded-full skeleton-shimmer" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function BrandDirectorySkeleton() {
  return (
    <div
      aria-label="Cargando directorio de marcas"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
    >
      {Array.from({ length: 8 }).map((_, idx) => (
        <div
          key={idx}
          aria-hidden="true"
          className="bg-white border border-[#E6E2DA] rounded-[26px] p-5 flex flex-col justify-between gap-4"
        >
          <div className="h-24 rounded-2xl skeleton-shimmer" />

          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="h-3 w-16 rounded-full skeleton-shimmer" />
              <div className="h-3 w-14 rounded-full skeleton-shimmer" />
            </div>
            <div className="h-4 w-3/4 rounded-full skeleton-shimmer" />
            <div className="h-3 w-1/2 rounded-full skeleton-shimmer" />
          </div>

          <div className="pt-3.5 border-t border-[#F0EDE6] flex items-center justify-between">
            <div className="flex items-center -space-x-2">
              <div className="w-9 h-9 rounded-full border border-white skeleton-shimmer" />
              <div className="w-9 h-9 rounded-full border border-white skeleton-shimmer" />
              <div className="w-9 h-9 rounded-full border border-white skeleton-shimmer" />
            </div>
            <div className="h-3 w-16 rounded-full skeleton-shimmer" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ScentFinderCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="bg-[#FAF9F6] border border-[#E6E2DA] rounded-[24px] p-5 flex flex-col justify-between gap-4"
    >
      <div className="space-y-3.5">
        <div className="flex items-start gap-4">
          <div className="w-24 aspect-square rounded-2xl border border-[#ECE8E1] bg-white p-2 shrink-0">
            <div className="w-full h-full rounded-xl skeleton-shimmer" />
          </div>

          <div className="min-w-0 flex-1 space-y-2 pt-0.5">
            <div className="h-3 w-24 rounded-full skeleton-shimmer" />
            <div className="h-4 w-full rounded-full skeleton-shimmer" />
            <div className="h-4 w-2/3 rounded-full skeleton-shimmer" />
            <div className="h-3 w-20 rounded-full skeleton-shimmer" />
          </div>
        </div>

        <div className="space-y-1.5 pl-3 border-l-2 border-[#E6E2DA]">
          <div className="h-3 w-full rounded-full skeleton-shimmer" />
          <div className="h-3 w-5/6 rounded-full skeleton-shimmer" />
        </div>
      </div>

      <div className="pt-3.5 border-t border-[#E6E2DA]/80 flex items-center justify-between gap-3">
        <div className="space-y-1.5">
          <div className="h-4 w-20 rounded-full skeleton-shimmer" />
          <div className="h-2.5 w-24 rounded-full skeleton-shimmer" />
        </div>
        <div className="h-9 w-24 rounded-full skeleton-shimmer" />
      </div>
    </div>
  );
}

export function BrandDetailSkeleton() {
  return (
    <div aria-label="Cargando colección de la marca" className="space-y-8">
      <div className="bg-white border border-[#E6E2DA] rounded-[30px] sm:rounded-[36px] p-6 sm:p-10 space-y-7">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div className="w-48 max-w-full h-28 rounded-[24px] skeleton-shimmer shrink-0" />
          <div className="space-y-3 flex-1 min-w-0 w-full">
            <div className="h-3 w-32 max-w-full rounded-full skeleton-shimmer" />
            <div className="h-9 w-56 max-w-full rounded-full skeleton-shimmer" />
            <div className="h-4 w-80 max-w-full rounded-full skeleton-shimmer" />
            <div className="h-4 w-52 max-w-full rounded-full skeleton-shimmer" />
          </div>
        </div>

        <div className="pt-6 border-t border-[#EFECE6] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar max-w-full">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-9 w-20 rounded-full skeleton-shimmer shrink-0" />
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 w-full lg:w-[420px]">
            <div className="h-10 rounded-full skeleton-shimmer" />
            <div className="h-10 rounded-full skeleton-shimmer" />
            <div className="h-10 rounded-full skeleton-shimmer" />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-9">
        {Array.from({ length: 4 }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}
