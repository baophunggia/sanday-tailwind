import { useState } from "react";

interface User {
  name: string;
  job: string;
  avatar: string;
  tags: string[];
}

const users: User[] = [
  {
    name: "Sarah Johnson",
    job: "Frontend Developer",
    avatar:
      "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=150&h=150&fit=crop&crop=face",
    tags: ["React", "TypeScript", "CSS"],
  },
  {
    name: "Michael Chen",
    job: "Backend Engineer",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    tags: ["Node.js", "Python", "Database"],
  },
  {
    name: "Emily Rodriguez",
    job: "UI/UX Designer",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    tags: ["Figma", "Adobe XD", "Prototyping"],
  },
  {
    name: "David Kim",
    job: "DevOps Engineer",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    tags: ["AWS", "Docker", "Kubernetes"],
  },
  {
    name: "Jessica Brown",
    job: "Product Manager",
    avatar:
      "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=150&h=150&fit=crop&crop=face",
    tags: ["Strategy", "Analytics", "Agile"],
  },
  {
    name: "Alex Thompson",
    job: "Full Stack Developer",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    tags: ["JavaScript", "React", "MongoDB"],
  },
];

export const UserList = () => {
  const [query, setQuery] = useState("");

  const FILTERS: string[] = [
    "Reputation",
    "New users",
    "Voters",
    "Editors",
    "Moderators",
  ];

  const filteredUsers: User[] =
    query.length === 0
      ? users
      : users.filter((user) => {
          return user.name.toLowerCase().includes(query.toLowerCase());
        });

  return (
    <div className="min-w-[45rem] rounded-lg bg-white p-16 shadow">
      <h1 className="font-merriweather text-3xl font-black">Users</h1>

      <div className="mt-6 flex flex-col gap-4 md:flex-row">
        <div>
          <div className="relative grow rounded-md border-2 border-gray-300">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="mr-2 w-full p-4 py-3 pl-10"
              placeholder="Search for users"
            />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="absolute top-3.5 left-3 h-5 w-5 text-gray-400"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
              />
            </svg>
          </div>
        </div>
        <div className="space-x-2">
          {FILTERS.map((filter: string) => (
            <a
              className="mb-2 inline-block cursor-pointer rounded-lg bg-white px-4 py-3 hover:bg-[#849FFF] hover:text-white"
              id={filter}
            >
              {filter}
            </a>
          ))}
        </div>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredUsers.map((user: User) => (
          <div
            key={user.name}
            className="flex cursor-pointer gap-x-4 rounded-xl bg-[#FBFCFF] p-6 hover:border-[1px] hover:border-[#BFC8E5] hover:shadow-lg"
          >
            <img
              src={user.avatar}
              alt={user.name}
              className="h-24 w-24 rounded-full"
            />

            <div>
              <h3 className="font-merriweather font-black">{user.name}</h3>
              <p className="font-poppins text-sm">{user.job}</p>

              <div className="mt-4 space-x-2">
                {user.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-block rounded-full border-[1px] border-slate-500 px-1 text-xs text-[#516FD4]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
