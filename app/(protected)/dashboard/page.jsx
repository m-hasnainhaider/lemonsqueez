// "use client";

// import Link from "next/link";
// import supabase from "@/config/supabaseClient";
// import { useState, useEffect } from "react";
// import { CgProfile } from "react-icons/cg";

// import { IoMdLogOut } from "react-icons/io";
// import { useRouter } from "next/navigation";
// export default function Dashboard() {
//   const router = useRouter();
//   const [profileInfo, setProfileInfo] = useState("");
//   const [user_id, setuser_id] = useState(null);
//   // 1. Keep default state as null to indicate "loading/unknown"
//   const [hasShop, setHasShop] = useState(null);

//   let handleLogout = async () => {
//     try {
//       // 1. Call signOut on your SSR Supabase client
//       const { error } = await supabase.auth.signOut();

//       if (error) {
//         alert(error.message);
//         return;
//       }

//       // 2. Clear state or redirect to the login/home page
//       router.push("/login");
//       router.refresh(); // Refreshes server components to apply the signed-out state
//     } catch (error) {
//       console.log("Error during logout:", error);
//     }
//   };
//   useEffect(() => {
//     const fetchUserDataAndStatus = async () => {
//       const {
//         data: { user },
//         error: userError,
//       } = await supabase.auth.getUser();

//       if (userError || !user) {
//         setHasShop(false);
//         return;
//       }

//       setProfileInfo(
//         user.user_metadata?.full_name || user.user_metadata?.name || user.email,
//       );
//       setuser_id(user.id);

//       // Check shop count
//       const { count: shopCount, error: shopError } = await supabase
//         .from("shops")
//         .select("*", { count: "exact", head: true })
//         .eq("owner_id", user.id)
//         .neq("status", "pending");

//       if (shopError) {
//         console.error("Error fetching shop count:", shopError);
//         setHasShop(false);
//         return;
//       }

//       setHasShop(shopCount > 0);
//     };

//     fetchUserDataAndStatus();
//   });

//   return (
//     <>
//       <div className="flex justify-between items-center  sm:px-10 flex-wrap">
//         <h1 className="font-bold">
//           Hi !{" "}
//           <span className="font-medium underline decoration-[#FFC232] underline-offset-5">
//             {profileInfo}
//           </span>
//         </h1>
//         <div className="flex items-center gap-4">
//           {/* 3. Handle loading state explicitly */}
//           {hasShop === null ? (
//             <span className="text-sm text-gray-400">Loading...</span>
//           ) : hasShop ? (
//             <Link href={`/shops?user_id=${user_id}`}>
//               <button className="bg-[#FFC232] text-sm px-10 py-2 rounded-2xl border-amber-50 hover:bg-white hover:border-[#FFC232] border-2">
//                 View Shops
//               </button>
//             </Link>
//           ) : (
//             <Link
//               href="/sellerform"
//               className="hover:underline decoration-[#FFC232] underline-offset-5"
//             >
//               Become a Seller
//             </Link>
//           )}
//           <button
//             className="flex items-center gap-1.5 rounded-full bg-red-700 p-2 text-sm font-semibold text-white shadow-sm transition-transform hover:scale-[1.03] active:scale-[0.98]"
//             onClick={handleLogout}
//           >

//             <IoMdLogOut className="text-2xl rotate-270" />
//           </button>
//           <Link href="/profile">
//             <button className="bg-[#FFC232] rounded-full p-2 text-2xl border-amber-50 hover:bg-white hover:border-[#FFC232] border-2">
//               <CgProfile />
//             </button>
//           </Link>
//         </div>
//       </div>
//     </>
//   );
// }
