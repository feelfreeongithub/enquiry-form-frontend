import { Button, Label, Textarea, TextInput } from "flowbite-react";

function Enquiry() {
  let saveEnquiry = (e) => {
    e.preventDefault();
  };
  return (
    <div className="min-h-screen bg-slate-100 px-4 py-10">
      <h1 className="mb-8 text-center text-4xl font-bold text-slate-800">
        Welcome Simi
      </h1>

      <div className="mx-auto max-w-7xl grid grid-cols-[30%_70%] gap-4">
        {/* Left Grid - Enquiry Form (30%) */}
        <div className="rounded-xl bg-white p-6 shadow-lg">
          <h2 className="mb-6 text-2xl font-bold text-slate-800">
            Enquiry Form
          </h2>

          <form className="space-y-5" onSubmit={saveEnquiry}>
            {/* Name */}
            <div>
              <Label htmlFor="name" className="mb-2 block">
                Your name
              </Label>
              <TextInput
                id="name"
                name="name"
                type="text"
                placeholder="Enter your name"
                required
              />
            </div>

            {/* Email */}
            <div>
              <Label htmlFor="email" className="mb-2 block">
                Your email
              </Label>
              <TextInput
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email"
                required
              />
            </div>

            {/* Phone */}
            <div>
              <Label htmlFor="phone" className="mb-2 block">
                Your phone
              </Label>
              <TextInput
                id="phone"
                name="phone"
                type="tel"
                placeholder="Enter your phone"
                required
              />
            </div>

            {/* Message */}
            <div>
              <Label htmlFor="message" className="mb-2 block">
                Your message
              </Label>
              <Textarea
                id="message"
                name="message"
                placeholder="Enter your message..."
                rows={5}
                required
              />
            </div>
            <Button
              type="submit"
              color="blue"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded-sm"
            >
              Submit Enquiry
            </Button>
          </form>
        </div>

        {/* Right Grid - Table (70%) */}
        <div className="rounded-xl bg-white p-6 shadow-lg overflow-x-auto">
          <h2 className="mb-6 text-2xl font-bold text-slate-800">
            Enquiry List
          </h2>

          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-gray-100 text-gray-700 uppercase">
              <tr>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Message</th>
                <th className="px-4 py-3">Edit</th>
                <th className="px-4 py-3">Delete</th>
              </tr>
            </thead>

            <tbody>
              <tr className="border-b">
                <td className="px-4 py-3">1</td>
                <td className="px-4 py-3">Rahul</td>
                <td className="px-4 py-3">rahul@gmail.com</td>
                <td className="px-4 py-3">9876543210</td>
                <td className="px-4 py-3">Need website development</td>
                <td className="px-4 py-3">
                  <button className="rounded bg-blue-600 px-3 py-1 text-white hover:bg-blue-700">
                    Edit
                  </button>
                </td>

                <td className="px-4 py-3">
                  <button className="rounded bg-red-600 px-3 py-1 text-white hover:bg-red-700">
                    Delete
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Enquiry;
