import * as React from "react";
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { OctagonAlertIcon } from "lucide-react";

const alertVariants = cva(
  "relative lg:w-1/2 rounded-lg border border-red-500 px-4 py-3 text-sm grid has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] grid-cols-[0_1fr] has-[>svg]:gap-x-3 gap-y-0.5 items-start [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-current",
  {
    variants: {
      variant: {
        default: "bg-card text-card-foreground",
        destructive:
          "text-destructive bg-card [&>svg]:text-current *:data-[slot=alert-description]:text-destructive/90",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

function Alert({ className, variant, ...props }) {
  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  );
}

function AlertTitle({ className, ...props }) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        "col-start-2 line-clamp-1 min-h-4 font-medium tracking-tight",
        className
      )}
      {...props}
    />
  );
}

function AlertDescription({ className, ...props }) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "text-muted-foreground col-start-2 grid justify-items-start gap-1 text-sm [&_p]:leading-relaxed",
        className
      )}
      {...props}
    />
  );
}

// Custom Components
function ErrorAlert({
  title = "Something Went Wrong",
  description = "An error occurred while processing your request.",
  center = true,
  className,
  alertClassName,
}) {
  return (
    <div
      className={cn(
        className,
        center ? "flex justify-center items-center h-[50vh]" : ""
      )}
    >
      <Alert variant="destructive" className={cn(alertClassName)}>
        <OctagonAlertIcon className="h-4 w-4" />
        <AlertTitle>{title}</AlertTitle>
        <AlertDescription>{description}</AlertDescription>
      </Alert>
    </div>
  );
}

export { Alert, AlertTitle, AlertDescription, ErrorAlert };
