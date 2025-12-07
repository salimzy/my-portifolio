"use client";


export default function Contact() {
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // Handle form submission
        const formData = new FormData(e.currentTarget);
        const name = formData.get("name") as string;
        const email = formData.get("email") as string;
        const message = formData.get("message") as string;
 console.log("Message sent successfully:");
            e.currentTarget.reset();
        // const { data, error } = await supabase
        //     .from("contact_messages")
        //     .insert([{ name, email, message }]);

        // if (error) {
        //     console.error("Error submitting form:", error);
        // } else {
        //     console.log("Message sent successfully:", data);
        //     e.currentTarget.reset();
        // }
    };

    return (
        <div className="p-4 md:p-5">
            <h1 className="text-3xl font-bold mb-6">Contact Us</h1>
<p>Get intouch with us today</p>
            <form onSubmit={handleSubmit} className="max-w-md">
                <div className="mb-4">
                    <label className="block text-sm font-medium mb-2">Name</label>
                    <input
                        type="text"
                        placeholder="Your name"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />
                </div>

                <div className="mb-4">
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <input
                        type="email"
                        placeholder="your@email.com"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />
                </div>

                <div className="mb-4">
                    <label className="block text-sm font-medium mb-2">Message</label>
                    <textarea
                        placeholder="Your message"
                        rows={5}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition"
                >
                    Send Message
                </button>
            </form>
        </div>
    );
}