import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta name="description" content="Modern Todo App" />
        <link rel="icon" href="/favicon.ico" />
        {/* Burada ek fontları veya harici CSS dosyalarını yükleyebiliriz */}
      </Head>
      <body className="antialiased bg-background text-foreground">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
