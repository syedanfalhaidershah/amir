import React from "react";

const ContactPage: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto text-center">
      <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
      <p className="text-gray-700 text-lg mb-4">
        You can reach us at: <span className="font-semibold">email@example.com</span>
      </p>
      <form className="space-y-4">
        <input
          type="text"
          placeholder="Anfal Haider Shah"
          className="w-full p-2 border rounded-lg"
        />
        <input
          type="email"
          placeholder="hussainbadshahsyed12599@gmail.com"
          className="w-full p-2 border rounded-lg"
        />
        <textarea
          placeholder="I am a student of mentech"
          className="w-full p-2 border rounded-lg"
          rows={4}
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Send
        </button>
      </form>
    </div>
  );
};

export default ContactPage;
