// "use client";
// import { FaRegTrashCan } from "react-icons/fa6";
// import { IoMdAdd } from "react-icons/io";
// import Image from "next/image";
// import { useState } from "react";
// import supabase from "@/config/supabaseClient";
// import { v4 as uuidv4 } from "uuid";

// export default function SellerForm() {
//   const [formdata, setformdata] = useState({ shopname: "", shoplogo: null });
//   const [temp_img, settemp_img] = useState(null);

//   const handleImage = (e) => {
//     const file = e.target.files?.[0];
//     if (file) {
//       // Clean up previous temporary object URL memory if replacing image
//       if (temp_img) URL.revokeObjectURL(temp_img);

//       const localimg = URL.createObjectURL(file);
//       settemp_img(localimg);
//       setformdata((prev) => ({ ...prev, shoplogo: file }));
//     }
//   };

//   const handleChange = (e) => {
//     const { name, type, value, checked } = e.target;
//     setformdata((pre) => ({
//       ...pre,
//       [name]: type === "checkbox" ? checked : value,
//     }));
//   };

//   const handleRemoveImage = () => {
//     if (temp_img) URL.revokeObjectURL(temp_img);
//     settemp_img(null);
//     setformdata((prev) => ({ ...prev, shoplogo: null }));
//   };
// const handleSubmit = async (e) => {
//   e.preventDefault();

//   if (!formdata.shoplogo || !formdata.shopname.trim()) {
//     alert("Please select an image & type the shop name.");
//     return;
//   }

//   let uploadedFilePath = null;

//   try {
//     // 1. Get authenticated user
//     const {
//       data: { user },
//       error: userError,
//     } = await supabase.auth.getUser();

//     if (userError || !user) throw new Error("User not authenticated");

//     // 2. Upload Logo to Storage
//     const fileExtension = formdata.shoplogo.name.split(".").pop();
//     const fileName = `${uuidv4()}.${fileExtension}`;
//     const filePath = `shop_notification/${fileName}`;

//     const { error: uploadError } = await supabase.storage
//       .from("testbucket")
//       .upload(filePath, formdata.shoplogo, { upsert: true });

//     if (uploadError) throw uploadError;
//     uploadedFilePath = filePath;

//     const { data: urlData } = supabase.storage
//       .from("testbucket")
//       .getPublicUrl(filePath);

//     const public_url = urlData.publicUrl;

//     // 3. Insert Shop into 'shops' table first
//     const { data: shopData, error: shopError } = await supabase
//       .from("shops")
//       .insert([
//         {
//           owner_id: user.id, // Check if your foreign key is named owner_id or user_id
//           shop_name: formdata.shopname.trim(),
//           logo: public_url,
//           status: "pending",
//         },
//       ])
//       .select()
//       .single();

//     if (shopError) throw shopError;

//     // 4. Insert Notification using the newly created shop_id
//     const { error: notificationError } = await supabase
//       .from("notifications")
//       .insert([
//         {
//           user_id: user.id,
//           shop_id: shopData.id,
//           is_read: false,
//         },
//       ]);

//     if (notificationError) throw notificationError;

//     alert("Shop submitted and notification sent to admin!");

//     // Reset Form
//     handleRemoveImage();
//     setformdata({ shopname: "", shoplogo: null });
//   } catch (err) {
//     console.error("Submission Error:", err);
//     alert(`Error: ${err.message || "Failed to process form"}`);

//     // Rollback storage if DB inserts fail
//     if (uploadedFilePath) {
//       await supabase.storage.from("testbucket").remove([uploadedFilePath]);
//     }
//   }
// };

//   return (
//     <section className="grid sm:grid-cols-2 min-h-screen grid-cols-1">
//       <form
//         onSubmit={handleSubmit}
//         className="px-6 sm:px-12 md:px-20 flex justify-center items-center flex-col gap-4 bg-[#F7E39C] py-10"
//       >
//         <h1 className="font-bold text-3xl mb-2 text-gray-800">
//           Seller Account Form
//         </h1>

//         {/* Profile / Image Upload Container */}
//         <div className="flex items-center">
//           <input
//             type="file"
//             accept="image/*"
//             className="hidden"
//             id="fileuploader"
//             onChange={handleImage}
//           />
//           <label
//             htmlFor="fileuploader"
//             className="w-32 h-32 bg-[#FCF1D3] relative block cursor-pointer rounded-l-xl flex items-center justify-center text-sm text-gray-700 font-medium overflow-hidden"
//           >
//             {temp_img ? (
//               <Image
//                 src={temp_img}
//                 alt="Shop Logo Preview"
//                 fill
//                 className="object-cover"
//                 unoptimized
//               />
//             ) : (
//               <span>Upload Logo</span>
//             )}
//           </label>

//           <div className="flex flex-col gap-2 items-start">
//             <button
//               type="button"
//               onClick={handleRemoveImage}
//               className="bg-red-600 hover:bg-red-700 text-xl text-white p-2.5 rounded-r-full transition-all duration-200 hover:pl-4 cursor-pointer"
//             >
//               <FaRegTrashCan />
//             </button>
//             <label
//               className="bg-green-700 hover:bg-green-800 text-xl text-white p-2.5 rounded-r-full transition-all duration-200 hover:pl-4 cursor-pointer"
//               htmlFor="fileuploader"
//             >
//               <IoMdAdd />
//             </label>
//           </div>
//         </div>

//         {/* Form Inputs */}
//         <input
//           type="text"
//           placeholder="Shop Name"
//           name="shopname"
//           value={formdata.shopname}
//           onChange={handleChange}
//           required
//           className="w-full bg-white border border-[#C4C4CD] py-2 px-3 rounded-sm text-sm focus:outline-none focus:ring-2 focus:ring-[#5B4FF5]"
//         />

//         <input
//           type="submit"
//           value="Submit"
//           className="w-full sm:w-auto bg-black text-white cursor-pointer hover:bg-gray-800 transition-colors border px-10 py-2 rounded-sm font-medium"
//         />
//       </form>

//       {/* Right Column Image */}
//       <div
//         style={{ backgroundImage: "url('/sellerform/images%20(4).jpg')" }}
//         className="w-full h-full min-h-75 sm:min-h-full bg-cover bg-center"
//       />
//     </section>
//   );
// }
