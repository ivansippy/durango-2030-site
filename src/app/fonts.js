import { Archivo } from "next/font/google";

// One family, two treatments: Archivo at its widest + heaviest for display
// (echoes the wide black lettering of the Worlds logo), normal width for text.
export const archivo = Archivo({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-archivo",
  axes: ["wdth"],
});
