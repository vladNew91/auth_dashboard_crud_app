"use client";

import React from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import Link from "next/link";
import { useBreadcrumbs } from "@/utils/useBreadcrumbs";
import { HiOutlineHome } from "react-icons/hi2";

export function BreadcrumbComponent() {
  const [segments, length] = useBreadcrumbs();

  if (!length || !segments) return null;

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {length > 0 && (
          <BreadcrumbLink
            render={
              <Link href="/">
                <span title="Home">
                  <HiOutlineHome className="size-4 text-white" />
                </span>
              </Link>
            }
          />
        )}

        {segments.map((segment, i) => {
          const isLast = i === segments.length - 1;
          const href = `/${segments.slice(0, i + 1).join("/")}`;

          return (
            <React.Fragment key={href}>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                {isLast ? (
                  segment
                ) : (
                  <BreadcrumbLink render={<Link href={href}>{segment}</Link>} />
                )}
              </BreadcrumbItem>
            </React.Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
