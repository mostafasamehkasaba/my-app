import Image from "next/image";
import Link from "next/link";
export default function Home() {
  return (
    <div>
      <Link href="/register">تسجيل </Link>
      <Link href="/login">تسجيل الدخول</Link>
    </div>
  );
}
