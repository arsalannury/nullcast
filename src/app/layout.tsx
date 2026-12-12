import LocalFont from "next/font/local";
import "./globals.css";
import { Metadata } from "next";
import { vazirLight, hamisheBold, sansBold } from "@/fonts";

export const metadata: Metadata = {
  title: "نال کست",
  description: "جایی برای گوش کردن به آنچه ارزش شنیدن دارد",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      className={`${vazirLight.variable} ${hamisheBold.variable} ${sansBold.variable} h-full antialiased`}
    >
      <body className="min-h-full w-full flex flex-col">
        {" "}
        <main>{children}</main>
      </body>
    </html>
  );
}
