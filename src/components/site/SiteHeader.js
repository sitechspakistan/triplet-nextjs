import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import ScrollProgressMark from "./ScrollProgressMark";
import SiteNav from "./SiteNav";
import s from "./SiteHeader.module.css";

export default function SiteHeader() {
  return (
    <header className={s.header}>
      <Link href="/" aria-label="Creative Triplet home" className={s.home}>
        <Image className={s.logo} src="/images/home/logo.png" alt="Creative Triplet" width={75} height={36} priority />
      </Link>

      <SiteNav />

      <div className={s.actions}>
        <ScrollProgressMark />
        <Button href="/get-a-quote" variant="hot" className={s.quote}>
          Get a quote
        </Button>
      </div>
    </header>
  );
}
