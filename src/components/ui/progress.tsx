"use client";

import * as React from "react";
import { cn } from "./utils";

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {}
const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "relative w-full overflow-hidden rounded-full border border-input bg-secondary",
        className,
      )}
      {...props}
    />
  ),
);
Progress.displayName = "Progress";

export interface ProgressIndicatorProps extends React.HTMLAttributes<HTMLDivElement> {}
const ProgressIndicator = React.forwardRef<
  HTMLDivElement,
  ProgressIndicatorProps
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "overflow-hidden rounded-full bg-brand-600",
      className,
    )}
    {...props}
  />
));
ProgressIndicator.displayName = "ProgressIndicator";

export { Progress, ProgressIndicator };
