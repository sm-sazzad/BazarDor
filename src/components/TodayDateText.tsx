"use client";

import { useSyncExternalStore } from "react";
import todaydate from "./TodayDate";

const emptySubscribe = () => () => {};

const TodayDateText = () => {
  const date = useSyncExternalStore(
    emptySubscribe,
    () => todaydate(),
    () => "\u00A0"
  );

  return <>{date}</>;
};

export default TodayDateText;
