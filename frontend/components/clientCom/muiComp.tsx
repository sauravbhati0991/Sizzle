"use client";
import dynamic from "next/dynamic";

const ArrowDropUpRoundedIcon = dynamic(
  () => import("@mui/icons-material/ArrowDropUpRounded"),
  { ssr: false }
);

const WestIcon = dynamic(() => import("@mui/icons-material/West"), {
  ssr: false,
});

const VisibilityIcon = dynamic(() => import("@mui/icons-material/Visibility"), {
  ssr: false,
});

const VisibilityOffIcon = dynamic(
  () => import("@mui/icons-material/VisibilityOff"),
  { ssr: false }
);

const ArrowForwardIosIcon = dynamic(
  () => import("@mui/icons-material/ArrowForwardIos"),
  { ssr: false }
);

const ArrowBackIosNewIcon = dynamic(
  () => import("@mui/icons-material/ArrowBackIosNew"),
  { ssr: false }
);

const SearchIcon = dynamic(() => import("@mui/icons-material/Search"), {
  ssr: false,
});

const Animatedtext = dynamic(() => import("./animatedText"), { ssr: false });

export const ShowIcon = () => {
  return <VisibilityIcon />;
};
export const HideIcon = () => {
  return <VisibilityOffIcon />;
};

export const ArrowRight = () => {
  return <ArrowForwardIosIcon />;
};

export const ArrowLeft = () => {
  return <ArrowBackIosNewIcon />;
};

export const WestArrow = () => {
  return <WestIcon fontSize="small" />;
};

export const ArrowUp = ({ size }: { size: string }) => {
  return (
    <ArrowDropUpRoundedIcon
      fontSize={
        size === "small" ? "small" : size === "medium" ? "medium" : "large"
      }
    />
  );
};

export const AnimatedText = ({ tagLine }: { tagLine: string }) => {
  return <Animatedtext tagLine={tagLine} />;
};

export const Searchicon = () => {
  return <SearchIcon fontSize="large" />;
};
