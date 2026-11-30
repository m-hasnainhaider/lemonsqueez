// "use client";

// import Image from "next/image";
// import supabase from "@/config/supabaseClient";
// import { useState, useEffect } from "react";
// import { useSearchParams } from "next/navigation";
// import Link from "next/link";
// import { MdOutlineAddBusiness } from "react-icons/md";
// export default function SellerForm() {
//   const searchparam = useSearchParams();
//   let userid = searchparam.get("user_id");
//   const [allstores, setallstores] = useState([]);

//   useEffect(() => {
//     let getallshops = async () => {
//       let { data, error } = await supabase
//         .from("shops")
//         .select("id, shop_name, logo")
//         .eq("status", "approved")
//         .eq("owner_id", userid);

//       if (error) {
//         console.error("Error fetching shops:", error.message);
//         return;
//       }

//       setallstores(data || []);
//       console.log("Fetched notifications:", data);
//     };

//     if (userid) getallshops();
//   }, [userid]);

//   return (
//     <main className="min-h-screen bg-gray-50 py-10 ">
//       {/* Page Heading */}
//       <section className="mb-8">
//         <h1 className="font-bold text-4xl text-center text-gray-800">
//           All Stores
//         </h1>
//       </section>

//       {/* Stores Grid Container */}
//       <section className="flex flex-col items-center gap-4">
//         {allstores.length === 0 ? (
//           <p className="text-gray-500 font-medium mt-4">No stores found.</p>
//         ) : (
//           allstores.map((store, index) => (
//             <div
//               key={store.id || index}
//               className="bg-[#5423E7] w-full max-w-[400px] h-20 rounded-xl flex justify-between items-center px-4 gap-4 text-white shadow-md"
//             >
//               {/* Logo Container */}
//               <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-white/10 shrink-0 border border-white/20">
//                 {store.logo ? (
//                   <Image
//                     src={store.logo}
                   
//                     fill
//                     alt={`Store-logo-${store.shop_name}`}
//                     className="object-cover"
//                     unoptimized
//                   />
//                 ) : (
//                   <div className="w-full h-full flex items-center justify-center text-[10px] text-white/60">
//                     No Logo
//                   </div>
//                 )}
//               </div>

//               {/* Shop Name */}
//               <div className="font-semibold text-lg truncate">
//                 {store.shop_name}
//               </div>
//               <Link
//                 href={`seller/dashboard?id=${store.id}`}
//                 className="text-sm bg-amber-500 px-3 py-1 rounded-2xl"
//               >
//                 Dashboard
//               </Link>
//             </div>
//           ))
//         )}
//         <div >
//           <Link href="/sellerform" className="flex justify-center items-center gap-3 group">
//             <MdOutlineAddBusiness className="text-3xl group-hover:text-red-700"/>
//             <h1 className="font-bold uppercase group-hover:text-[#FFC232]"> Add More Shops</h1>
//           </Link>
//         </div>
//       </section>
//     </main>
//   );
// }
