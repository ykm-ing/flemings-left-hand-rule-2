import { Plus_Jakarta_Sans } from 'next/font/google';
import 'katex/dist/katex.min.css';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta-sans',
});

export const metadata = {
  title: "HKDSE Physics: Fleming's Left-Hand Rule Interactive Guide",
  description:
    "Interactive learning and drilling platform for HKDSE Physics – Fleming's Left-Hand Rule. Bilingual (English / 中文).",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={plusJakartaSans.variable}>{children}</body>
    </html>
  );
}
