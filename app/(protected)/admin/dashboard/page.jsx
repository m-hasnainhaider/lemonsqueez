import Link from "next/link";
import { IoMailUnreadOutline } from "react-icons/io5";
export default function AdminDashboard() {
  return (
    <>
      <section className="flex justify-between items-center">
        <h1>Hello i am admin</h1>
        <Link href="/admin/notifications">
          <button className="bg-[#FFC232] text-sm px-5 py-2 rounded-2xl border-amber-50 hover:bg-white hover:border-[#FFC232] border-2">
            <IoMailUnreadOutline className="text-xl"/>
          </button>
        </Link>
      </section>
    </>
  );
}
