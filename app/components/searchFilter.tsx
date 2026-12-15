export default function SearchFilter({
  query,
  onChangeQuery,
  onChangecurrentPage,
}: {
  query: string;
  onChangeQuery: React.Dispatch<React.SetStateAction<string>>;
  onChangecurrentPage: React.Dispatch<React.SetStateAction<number>>;
}) {
  return (
    <div>
      <input
        type="text"
        value={query}
        onChange={(e) => {
          onChangeQuery(e.target.value);
          onChangecurrentPage(1);
        }}
        placeholder="Search Posts...."
        className="px-4 py-2 focus:outline-none text-white focus:ring-1 focus:ring-blue-500 border border-gray-700 bg-gray-800 rounded-lg mb-6 w-full "
      />
    </div>
  );
}
