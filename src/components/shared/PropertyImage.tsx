import { useState, useCallback } from "react";
import type { IPropertyImageProps } from "@/interfaces";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

// لون الخلفية لكل نوع عقار (بيظهر لو مفيش صور)
const placeholderColors: Record<string, string> = {
  Apartment: "bg-teal",
  Villa: "bg-copper-dark",
  Shop: "bg-[#3E6F8C]",
  Land: "bg-[#7B8F5A]",
};

// صورة أو جاليري للعقار: في الكارت بيعرض أول صورة بس، في التفاصيل بيعرض slider كامل
export function PropertyImage({
  images,
  title,
  typeName,
  size = "card",
}: IPropertyImageProps) {
  const [current, setCurrent] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const [failedSet, setFailedSet] = useState<Set<number>>(() => new Set());

  const validImages = images && images.length > 0 ? images : [];
  const hasImages = validImages.length > 0;
  const isDetail = size === "detail";
  const isMulti = isDetail && validImages.length > 1;

  const handleError = useCallback((index: number) => {
    setFailedSet((prev) => {
      const next = new Set(prev);
      next.add(index);
      return next;
    });
  }, []);

  const go = useCallback(
    (newDir: 1 | -1) => {
      setDir(newDir);
      setCurrent((prev) => {
        const next = prev + newDir;
        if (next < 0) return validImages.length - 1;
        if (next >= validImages.length) return 0;
        return next;
      });
    },
    [validImages.length],
  );

  const goTo = useCallback(
    (index: number) => {
      setCurrent((prev) => {
        setDir(index > prev ? 1 : -1);
        return index;
      });
    },
    [],
  );

  const sizeClasses = isDetail
    ? "aspect-video rounded-xl"
    : "aspect-16/10";
  const placeholderColor = placeholderColors[typeName] || "bg-teal";

  // لو مفيش صور خالص أو كل الصور فشلت
  const allFailed = validImages.length > 0 && failedSet.size >= validImages.length;

  if (!hasImages || allFailed) {
    return (
      <div
        className={cn(
          "grid place-items-center overflow-hidden relative",
          sizeClasses,
          placeholderColor,
        )}
      >
        <Icon name="house" className="w-[46%] opacity-50" />
      </div>
    );
  }

  // في الكارت: بنعرض أول صورة بس مع عداد صغير لو فيه أكتر من صورة
  if (!isDetail) {
    const firstOk = !failedSet.has(0);
    return (
      <div
        className={cn(
          "grid place-items-center overflow-hidden relative",
          sizeClasses,
          !firstOk && placeholderColor,
        )}
      >
        {firstOk ? (
          <img
            src={validImages[0]}
            alt={title}
            loading="lazy"
            onError={() => handleError(0)}
            className="w-full h-full object-cover block"
          />
        ) : (
          <Icon name="house" className="w-[46%] opacity-50" />
        )}
        {/* عداد الصور */}
        {validImages.length > 1 && (
          <span className="absolute bottom-2 right-2 bg-black/60 text-white text-[12px] font-semibold px-2 py-0.5 rounded-full">
            1/{validImages.length}
          </span>
        )}
      </div>
    );
  }

  // في صفحة التفاصيل: slider كامل مع أنيميشن slide + fade
  const currentFailed = failedSet.has(current);
  // الكلاس بيحدد اتجاه الأنيميشن (يمين ولا شمال)
  const slideClass = dir === 1 ? "gallery-slide-left" : "gallery-slide-right";

  return (
    <div
      className={cn(
        "relative overflow-hidden group",
        sizeClasses,
        currentFailed && placeholderColor,
      )}
    >
      {/* الصورة الحالية مع أنيميشن slide */}
      {currentFailed ? (
        <div className="w-full h-full grid place-items-center">
          <Icon name="house" className="w-[46%] opacity-50" />
        </div>
      ) : (
        <img
          key={current}
          src={validImages[current]}
          alt={`${title} - ${current + 1}`}
          loading="lazy"
          onError={() => handleError(current)}
          className={cn("w-full h-full object-cover block", slideClass)}
        />
      )}

      {/* عداد الصور */}
      <span className="absolute top-3 right-3 bg-black/60 text-white text-[13px] font-semibold px-2.5 py-0.5 rounded-full">
        {current + 1}/{validImages.length}
      </span>

      {/* أزرار التنقل */}
      {isMulti && (
        <>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous image"
            className={cn(
              "absolute left-2 top-1/2 -translate-y-1/2",
              "w-9 h-9 rounded-full bg-white/90 shadow grid place-items-center",
              "opacity-0 group-hover:opacity-100 transition-opacity duration-200",
              "hover:bg-white focus-visible:opacity-100",
            )}
          >
            <Icon name="chevron-left" className="w-5 h-5 text-ink" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next image"
            className={cn(
              "absolute right-2 top-1/2 -translate-y-1/2",
              "w-9 h-9 rounded-full bg-white/90 shadow grid place-items-center",
              "opacity-0 group-hover:opacity-100 transition-opacity duration-200",
              "hover:bg-white focus-visible:opacity-100",
            )}
          >
            <Icon name="chevron-right" className="w-5 h-5 text-ink" />
          </button>
        </>
      )}

      {/* النقط (dots) */}
      {isMulti && validImages.length <= 10 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
          {validImages.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to image ${i + 1}`}
              className={cn(
                "w-2 h-2 rounded-full transition-all duration-200",
                i === current
                  ? "bg-white scale-125"
                  : "bg-white/50 hover:bg-white/80",
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}
