// "use client";
// import { useState, useEffect } from "react";
// import supabase from "@/config/supabaseClient";
// import Image from "next/image";
// import { v4 as uuidv4 } from "uuid";

// export default function Profile() {
//   const [formdata, setformdata] = useState({
//     gender: "M",
//     age: "",
//     income: "",
//     hobby: "",
//     profilephoto: null, // File object for upload
//     publicurlfrombucket: null, // Public URL from Supabase Storage
//   });

//   const [previewurl, setpreviewurl] = useState(null);
//   const [uniqueFileName, setuniqueFileName] = useState("");
//   const [authoriedId, setauthoriedId] = useState(null);
//   const [tabledata, settabledata] = useState({});

//   let handleChange = (e) => {
//     let { name, type, value, checked } = e.target;
//     setformdata((pre) => ({
//       ...pre,
//       [name]: type === "checkbox" ? checked : value,
//     }));
//   };

//   let handlefileChange = (e) => {
//     let file = e.target.files[0];

//     if (file) {
//       const fileExt = file.name.split(".").pop();
//       setuniqueFileName(`${uuidv4()}.${fileExt}`);
//       setformdata((pre) => ({ ...pre, profilephoto: file }));
//       const localPreviewUrl = URL.createObjectURL(file);
//       setpreviewurl(localPreviewUrl);
//     }
//   };

//   let handleSave = async (e) => {
//     e.preventDefault();
//     if (!authoriedId) {
//       alert("No active user session found.");
//       return;
//     }

//     try {
//       let finalPhotoUrl = formdata.publicurlfrombucket || null;

//       // 1. Upload new image if selected
//       if (formdata.profilephoto && uniqueFileName) {
//         const filePath = `profilepic/${uniqueFileName}`;

//         const { error: uploadError } = await supabase.storage
//           .from("testbucket")
//           .upload(filePath, formdata.profilephoto, { upsert: true });

//         if (uploadError) {
//           console.error("Storage upload error:", uploadError.message);
//           alert("Failed to upload image: " + uploadError.message);
//           return;
//         }

//         // Get public URL
//         const { data: urlData } = supabase.storage
//           .from("testbucket")
//           .getPublicUrl(filePath);

//         finalPhotoUrl = urlData.publicUrl;

//         // FIXED: Update formdata state correctly instead of calling non-existent setpublicurl
//         setformdata((prev) => ({
//           ...prev,
//           publicurlfrombucket: finalPhotoUrl,
//         }));
//       }

//       // 2. Database update query
//       // NOTE: Replace 'hobby' or add a column in Supabase if your database column name differs for photos
//       const { error: dbError } = await supabase
//         .from("profiles")
//         .update({
//           gender: formdata.gender,
//           age: formdata.age === "" ? null : parseInt(formdata.age, 10),
//           income: formdata.income === "" ? null : parseFloat(formdata.income),
//           hobby: formdata.hobby,
//           // Make sure your database column name matches 'profilephoto' (or 'avatar_url')
//           profilephoto: finalPhotoUrl,
//         })
//         .eq("id", authoriedId);

//       if (dbError) {
//         console.error("Database update error:", dbError.message);
//         alert("Failed to update profile: " + dbError.message);
//         return;
//       }

//       // Reset local file states & reload table data
//       setpreviewurl(null);
//       setuniqueFileName("");
//       setformdata((prev) => ({ ...prev, profilephoto: null }));
//       finduserdatabyid(authoriedId);

//       alert("Profile saved successfully!");
//     } catch (err) {
//       console.error("Unexpected error:", err);
//     }
//   };

//   let finduserdatabyid = async (id) => {
//     const { data: profileData, error: profileError } = await supabase
//       .from("profiles")
//       .select("*")
//       .eq("id", id)
//       .maybeSingle();

//     if (profileData) {
//       settabledata(profileData);
//       setformdata({
//         gender: profileData.gender || "M",
//         age: profileData.age ?? "",
//         income: profileData.income ?? "",
//         hobby: profileData.hobby || "",
//         profilephoto: null,
//         publicurlfrombucket: profileData.profilephoto || null,
//       });
//     }
//   };

//   useEffect(() => {
//     const fetchUser = async () => {
//       try {
//         const {
//           data: { user },
//           error,
//         } = await supabase.auth.getUser();

//         if (error) {
//           console.error("Error getting user:", error.message);
//           return;
//         }

//         if (user) {
//           setauthoriedId(user.id);
//           finduserdatabyid(user.id);
//         }
//       } catch (error) {
//         console.error("Unable to get authorized user in useEffect:", error);
//       }
//     };

//     fetchUser();
//   }, []);

//   return (
//     <section className="bg-[#F2F3F5] grid grid-cols-1 sm:grid-cols-2">
//       <div className="p-10">
//         <h1 className="font-bold text-2xl mb-5">Current Profile Data</h1>
//         <div>
//           <div className="flex justify-center items-center">
//             <label className="w-37.5 h-37.5 bg-amber-300 rounded-full my-2 relative overflow-hidden block">
//               {formdata.publicurlfrombucket && (
//                 <img
//                   src={formdata.publicurlfrombucket}
//                   alt="Current Profile Photo"
//                   className="w-full h-full object-cover"
//                 />
//               )}
//             </label>
//           </div>
//           <div className="flex justify-evenly border-b border-[silver] py-2">
//             <h6 className="font-bold">Gender</h6>
//             <p>{tabledata.gender}</p>
//           </div>
//           <div className="flex justify-evenly border-b border-[silver] py-2">
//             <h6 className="font-bold">Age</h6>
//             <p>{tabledata.age}</p>
//           </div>
//           <div className="flex justify-evenly border-b border-[silver] py-2">
//             <h6 className="font-bold">Hobby</h6>
//             <p>{tabledata.hobby}</p>
//           </div>
//           <div className="flex justify-evenly border-b border-[silver] py-2">
//             <h6 className="font-bold">Income</h6>
//             <p>{tabledata.income}</p>
//           </div>
//         </div>
//       </div>

//       <div className="p-10 bg-white rounded-tl-2xl rounded-bl-2xl">
//         <h1 className="font-bold text-2xl mb-5">Edit User Profile Page</h1>

//         <form onSubmit={handleSave}>
//           <label className="font-bold">Profile photo</label>
//           <div>
//             <div className="flex justify-center items-center">
//               <input
//                 id="connectupload"
//                 type="file"
//                 name="profile"
//                 className="hidden"
//                 onChange={handlefileChange}
//               />
//               <label
//                 className="w-37.5 h-37.5 bg-amber-300 rounded-full my-2 relative overflow-hidden block cursor-pointer"
//                 htmlFor="connectupload"
//               >
//                 {(previewurl || formdata.publicurlfrombucket) && (
//                   <img
//                     src={previewurl ? previewurl : formdata.publicurlfrombucket}
//                     alt="Preview Profile Photo"
//                     className="w-full h-full object-cover"
//                   />
//                 )}
//               </label>
//             </div>
//           </div>

//           <label className="font-bold">Age</label>
//           <input
//             type="text"
//             name="age"
//             value={formdata.age}
//             required
//             onChange={handleChange}
//             className="w-full border border-[#C4C4CD] py-2 px-3 rounded-sm text-sm focus:outline-none focus:ring-[2px] focus:ring-[#5B4FF5]"
//           />
//           <br />

//           <label className="font-bold">Income</label>
//           <input
//             type="text"
//             name="income"
//             value={formdata.income}
//             required
//             onChange={handleChange}
//             className="w-full border border-[#C4C4CD] py-2 px-3 rounded-sm text-sm focus:outline-none focus:ring-[2px] focus:ring-[#5B4FF5]"
//           />
//           <br />

//           <label className="font-bold">Hobby</label>
//           <input
//             type="text"
//             name="hobby"
//             value={formdata.hobby}
//             required
//             onChange={handleChange}
//             className="w-full border border-[#C4C4CD] py-2 px-3 rounded-sm text-sm focus:outline-none focus:ring-[2px] focus:ring-[#5B4FF5]"
//           />
//           <br />

//           <label className="font-bold">Gender</label>
//           <div className="flex justify-center gap-2">
//             M
//             <input
//               type="radio"
//               name="gender"
//               value="M"
//               checked={formdata.gender === "M"}
//               onChange={handleChange}
//             />
//             F
//             <input
//               type="radio"
//               name="gender"
//               value="F"
//               checked={formdata.gender === "F"}
//               onChange={handleChange}
//             />
//           </div>
//           <br />

//           <input
//             type="submit"
//             value="Save"
//             className="bg-[#5423E7] my-5 hover:bg-[#7047EB] text-white w-full py-3 rounded-xl font-bold cursor-pointer"
//           />
//         </form>
//       </div>
//     </section>
//   );
// }