"use client";
import { Fragment, useState } from "react";

export interface TabData {
  title: string;
  content: React.ReactNode;
}

export const Tabs = (props: { tabs: Array<TabData> }) => {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  return (
    <Fragment>
      <div className="flex flex-row border-b-1">
        {props.tabs.map((tab, index) => {
          return (
            <button
              key={index}
              className={`border-b-2 px-5`}
              style={{
                borderColor: selectedIndex == index ? "#628377" : "transparent",
              }}
              onClick={() => {
                setSelectedIndex(index);
              }}
            >
              {tab.title}
            </button>
          );
        })}
      </div>
      {props.tabs.at(selectedIndex)!.content}
    </Fragment>
  );
};
