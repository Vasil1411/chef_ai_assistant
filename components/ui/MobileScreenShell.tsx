import React from "react";

interface MobileScreenShellProps {
  children: React.ReactNode;
  footer?: React.ReactNode;
  contentGap?: string;
}

export function MobileScreenShell({
  children,
  footer,
  contentGap = "gap-6",
}: MobileScreenShellProps) {
  return (
    <div className="w-full max-w-[400px] min-h-[820px] bg-[#FAF9F6] rounded-[24px] border border-[#E0DCD4] flex flex-col justify-between overflow-hidden shadow-sm">
      <div className={`px-6 pt-6 pb-4 flex flex-col ${contentGap}`}>
        {children}
      </div>

      {footer && (
        <div className="px-6 pt-3 pb-6 bg-[#FAF9F6] flex flex-col gap-3">
          <div className="h-[1px] w-full bg-[#EFE9E2]" />
          {footer}
        </div>
      )}
    </div>
  );
}