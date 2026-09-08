// "use client";


// export default function Contact() {
//     const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
//         e.preventDefault();
//         // Handle form submission
//         const formData = new FormData(e.currentTarget);
//         const name = formData.get("name") as string;
//         const email = formData.get("email") as string;
//         const message = formData.get("message") as string;
//  console.log("Message sent successfully:");
//             e.currentTarget.reset();
//         // const { data, error } = await supabase
//         //     .from("contact_messages")
//         //     .insert([{ name, email, message }]);

//         // if (error) {
//         //     console.error("Error submitting form:", error);
//         // } else {
//         //     console.log("Message sent successfully:", data);
//         //     e.currentTarget.reset();
//         // }
//     };

//     return (
//         <div className="p-4 md:p-5">
//             <h1 className="text-3xl font-bold mb-6">Contact Us</h1>
// <p>Get intouch with us today</p>
//             <form onSubmit={handleSubmit} className="max-w-md">
//                 <div className="mb-4">
//                     <label className="block text-sm font-medium mb-2">Name</label>
//                     <input
//                         type="text"
//                         placeholder="Your name"
//                         className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                         required
//                     />
//                 </div>

//                 <div className="mb-4">
//                     <label className="block text-sm font-medium mb-2">Email</label>
//                     <input
//                         type="email"
//                         placeholder="your@email.com"
//                         className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                         required
//                     />
//                 </div>

//                 <div className="mb-4">
//                     <label className="block text-sm font-medium mb-2">Message</label>
//                     <textarea
//                         placeholder="Your message"
//                         rows={5}
//                         className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                         required
//                     />
//                 </div>

//                 <button
//                     type="submit"
//                     className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition"
//                 >
//                     Send Message
//                 </button>
//             </form>
//         </div>
//     );
// }




/******/
"use client";

import React, { useState } from "react";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");
    setError("");

    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const message = formData.get("message") as string;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      });

      if (!res.ok) {
        throw new Error("Failed to send message");
      }

      setSuccess("✅ Message sent successfully!");
      e.currentTarget.reset();
    } catch (err) {
      console.error(err);
      setError("❌ Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
      <input
        name="name"
        type="text"
        placeholder="Name"
        required
        className="w-full border p-2 rounded"
      />

      <input
        name="email"
        type="email"
        placeholder="Email"
        required
        className="w-full border p-2 rounded"
      />

      <textarea
        name="message"
        placeholder="Message"
        required
        className="w-full border p-2 rounded"
      />

      <button
        type="submit"
        disabled={loading}
        className={`w-full flex items-center justify-center gap-2 p-2 rounded text-white ${
          loading ? "bg-gray-400" : "bg-black hover:bg-gray-800"
        }`}
      >
        {loading ? (
          <>
            <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></span>
            Sending...
          </>
        ) : (
          "Send Message"
        )}
      </button>

      {success && <p className="text-green-600">{success}</p>}
      {error && <p className="text-red-600">{error}</p>}
    </form>
  );
}
