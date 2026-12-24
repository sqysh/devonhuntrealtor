"use client";

import { ReactNode } from "react";
import Header from "../../../components/layout/Header";
import Footer from "../../../components/layout/Footer";
import { ThemeProvider } from "@/lib/providers/theme.provider";
import { Sqysh } from "@/components/sqysh/Sqysh";

export function RootLayoutWrapper({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <Header />
      <main>{children}</main>
      <Footer />
      <Sqysh />
    </ThemeProvider>
  );
}
