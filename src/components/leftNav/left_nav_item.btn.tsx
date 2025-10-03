"use client";
import styles from "@/components/leftNav/left_nav.module.css";
import { ChevronDown } from "lucide-react";

export interface LeftNavItemButtonProps {
  icon: React.ReactNode;
  title: string;
  subItems?: Array<LeftNavItemButtonProps>;
}
export default function LeftNavItemButton(props: LeftNavItemButtonProps) {
  return (
    <div className="mx-3">
      <button className={styles.leftNavItem}>
        <div className="flex flex-row">
          {props.icon}
          <p className="ml-2">{props.title}</p>
        </div>
        {props.subItems && props.subItems.length != 0 && (
          <ChevronDown size={15} />
        )}
      </button>
    </div>
  );
}
