// "use client";

// import { useEffect, useState } from "react";
// import supabase from "@/config/supabaseClient";

// export default function Notifications() {
//   const [notifications, setNotifications] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // 1. Fetch all notifications joined with shop details
//   const fetchNotifications = async () => {
//     try {
//       const { data, error } = await supabase
//         .from("notifications")
//         .select(`
//           id,
//           user_id,
//           created_at,
//           shops ( id, shop_name, logo, status )
//         `)
//         .order("created_at", { ascending: false });

//       if (error) throw error;
//       setNotifications(data || []);
//     } catch (err) {
//       console.error("Error fetching notifications:", err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchNotifications();

//     // 2. Realtime Listener
//     const channel = supabase
//       .channel("admin-notifications")//this is just a custom name for room 
//       .on(
//         "postgres_changes",
//         { event: "*", schema: "public", table: "notifications" },
//         () => {
//           fetchNotifications();//when ever postgre detects a change in table notifications this will fetch data again.
//         }
//       )
//       .subscribe();//activate the listener.

//     return () => {
//       supabase.removeChannel(channel);//cleanup to close the connection.
//     };
//   }, []);

//   // 3. Handle Accept / Reject Actions
//   const handleAction = async (notificationId, shopId, newStatus) => {
//     try {
//       // Step A: Update shop status in 'shops' table
//       const { error: shopError } = await supabase
//         .from("shops")
//         .update({ status: newStatus })
//         .eq("id", shopId);

//       if (shopError) throw shopError;

//       // Step B: Remove processed notification
//       const { error: notifError } = await supabase
//         .from("notifications")
//         .delete()
//         .eq("id", notificationId);

//       if (notifError) throw notifError;

//       // Update local state UI instantly
//       setNotifications((prev) => prev.filter((item) => item.id !== notificationId));
//       alert(`Shop status updated to ${newStatus}`);
//     } catch (err) {
//       console.error("Action error:", err.message);
//       alert("Failed to update status");
//     }
//   };

//   if (loading) {
//     return <div className="p-8 text-center text-gray-600">Loading notifications...</div>;
//   }

//   return (
//     <section className="p-6 max-w-4xl mx-auto">
//       <h1 className="text-2xl font-bold mb-6 text-gray-800">
//         Notifications of Admin
//       </h1>

//       {notifications.length === 0 ? (
//         <p className="text-gray-500 bg-white p-4 rounded-md border">
//           No pending notifications.
//         </p>
//       ) : (
//         <div className="flex flex-col gap-4">
//           {notifications.map((item) => (
//             <div
//               key={item.id}
//               className="p-4 bg-white border border-gray-200 rounded-lg shadow-sm flex items-center justify-between"
//             >
//               {/* Shop Logo & Name */}
//               <div className="flex items-center gap-4">
//                 {item.shops?.logo ? (
//                   <img
//                     src={item.shops.logo}
//                     alt={item.shops.shop_name}
//                     className="w-14 h-14 rounded-full object-cover border"
//                   />
//                 ) : (
//                   <div className="w-14 h-14 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 text-xs">
//                     No Logo
//                   </div>
//                 )}

//                 <div>
//                   <h2 className="font-semibold text-lg text-gray-900">
//                     {item.shops?.shop_name || "Unknown Shop"}
//                   </h2>
//                   <p className="text-xs text-gray-500">
//                     Status:{" "}
//                     <span className="font-medium text-amber-600">
//                       {item.shops?.status || "pending"}
//                     </span>
//                   </p>
//                   <span className="text-[10px] text-gray-400">
//                     {new Date(item.created_at).toLocaleString()}
//                   </span>
//                 </div>
//               </div>

//               {/* Action Buttons */}
//               <div className="flex items-center gap-2">
//                 <button
//                   onClick={() =>
//                     handleAction(item.id, item.shops?.id, "approved")
//                   }
//                   className="bg-green-600 hover:bg-green-700 text-white text-sm px-4 py-2 rounded-md font-medium transition-colors"
//                 >
//                   Accept
//                 </button>
//                 <button
//                   onClick={() =>
//                     handleAction(item.id, item.shops?.id, "rejected")
//                   }
//                   className="bg-red-600 hover:bg-red-700 text-white text-sm px-4 py-2 rounded-md font-medium transition-colors"
//                 >
//                   Reject
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </section>
//   );
// }