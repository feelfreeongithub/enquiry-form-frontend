function EnquiryList({ data }) {
  console.log(data,"data");
  
  return (
    <div className="rounded-xl bg-white p-6 shadow-lg overflow-x-auto">
      <h2 className="mb-6 text-2xl font-bold text-slate-800">Enquiry List</h2>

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
          {data?.length >= 1 ? (
            data.map((items, index) => {
              return (
                <tr className="border-b" key={items?._id}>
                  <td className="px-4 py-3">{index + 1}</td>
                  <td className="px-4 py-3">{items.name}</td>
                  <td className="px-4 py-3">{items.email}</td>
                  <td className="px-4 py-3">{items.phone}</td>
                  <td className="px-4 py-3">{items.message}</td>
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
              );
            })
          ) : (
            <div>No data found</div>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default EnquiryList;
