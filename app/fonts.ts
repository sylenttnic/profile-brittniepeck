import { Inter, Playfair_Display } from "next/font/google";

// To change a font, swap the import and the call below. Keep the variable names.
const bodyFont = Inter({ subsets: ["latin"], variable: "--font-body" });
const headingFont = Playfair_Display({ subsets: ["latin"], variable: "--font-heading" });

export const fontVariables = `${bodyFont.variable} ${headingFont.variable}`;
