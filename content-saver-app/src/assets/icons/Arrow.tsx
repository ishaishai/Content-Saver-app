import * as React from "react";

type IProps = {
  variant: "close" | "open";
};

const ArrowIcon = (props: IProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="#6f6f6fff"
    className={props.variant === "close" ? "rotate-180" : ""}
    width="24px"
    height="24px"
    viewBox="0 0 1024 1024"
  >
    <path d="M759.2 419.8L697.4 358 512 543.4 326.6 358l-61.8 61.8L512 667z" />
  </svg>
);

export default ArrowIcon;
