import type { IPageHeadingProps } from "@/interfaces";

// عنوان الصفحة (Properties وContact): h1 + سطر وصف
export function PageHeading({ title, text }: IPageHeadingProps) {
  return (
    <div className="pt-9 pb-4.5">
      <h1 className="text-[clamp(30px,5vw,44px)]">{title}</h1>
      <p className="text-mut mt-1.5">{text}</p>
    </div>
  );
}
