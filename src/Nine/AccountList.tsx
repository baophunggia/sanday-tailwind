interface Account {
    logo: string;
    name: string;
    subtitle: string;
    account: number;
}

const accounts: Account[] = [
    {
        name: "Dropbox",
        subtitle: "dropbox.com",
        account: 24,
        logo: "https://upload.wikimedia.org/wikipedia/commons/b/bb/Dropbox_logo.svg",
    },
    {
        name: "Microsoft",
        subtitle: "microsoft.com",
        account: 18,
        logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg"
    },
    {
        name: "Facebook",
        subtitle: "facebook.com",
        account: 18,
        logo: "https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg"
    },
    {
        name: "Google",
        subtitle: "google.com",
        account: 12,
        logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg"
    },
    {
        name: "Apple",
        subtitle: "apple.com",
        account: 10,
        logo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg"
    }
]

export const AccountList = () => {
    return (
        <div className="w-[60rem] rounded-3xl bg-white p-4">
            <div className="flex items-center">
                <div className="relative rounded-xl border-2 border-gray-300">
                    <input
                        type="text"
                        className="mr-2 w-full p-4 py-3 pl-10"
                        placeholder="Search for a part-time jobs"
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

                <div className="ml-auto flex items-center">
                    <button className="inline-flex h-16 w-16 cursor-pointer items-center justify-center rounded-full p-2 text-[#0E0D46]">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="1.5"
                            stroke="currentColor"
                            className="h-10 w-10"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"
                            />
                        </svg>
                    </button>
                    <button className="h-16 w-16 cursor-pointer rounded-full bg-[#8598FC] p-2 text-white">
                        <span className="font-poppins text-3xl font-medium">IG</span>
                    </button>
                </div>
            </div>
            <h1 className="pt-10 font-merriweather text-2xl font-bold">Accounts</h1>
            <div className="mt-7 w-full">
                {accounts.map((account) => (
                    <div className="flex justify-between items-center rounded-3xl p-5 hover:bg-[#FAF2FE] cursor-pointer">
                        <div className="w-[220px] flex gap-x-4">
                            <img
                                className="h-16 w-16 rounded-full"
                                src={account.logo}
                                alt=""
                            />
                            <div>
                                <h2 className="font-merriweather text-2xl font-bold">{account.name}</h2>
                                <p>{account.subtitle}</p>
                            </div>
                        </div>

                        <div>{account.account} accounts</div>

                        <button className="flex h-10 w-10 items-center justify-center bg-white">
                            <svg
                                className="h-6 w-6 text-gray-800"
                                aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                fill="none"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    stroke="currentColor"
                                    stroke-linecap="round"
                                    stroke-width="2"
                                    d="M6 12h.01m6 0h.01m5.99 0h.01"
                                />
                            </svg>
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};
