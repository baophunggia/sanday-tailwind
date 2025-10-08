export const UserProfile = () => {
    return (
        <div className="w-[36rem] bg-white rounded-lg p-12 flex gap-x-4">
            <img src="https://placewaifu.com/image/200"
                className="w-32 rounded-full border-[11px] border-[#E6EFFA] self-start"
                alt="" />
            <div className="space-y-7 text-[#1C2862]">
                <div>
                    <h1 className="text-3xl font-bold font-poppins">David Grant</h1>
                    <h2 className="mt-1">3D Artist</h2>
                </div>
                <div className="space-y-4">
                    <p className="flex items-center">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="1.5"
                            stroke="currentColor"
                            className="h-6 w-6 inline-block mr-1">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"
                            />
                        </svg>
                        4.7 Rating
                    </p>
                    <p>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="1.5"
                            stroke="currentColor" className="h-6 w-6 inline-block mr-1">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6"
                            />
                        </svg>
                        4,447 Reviews</p>
                    <p>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="1.5"
                            stroke="currentColor" className="h-6 w-6 inline-block mr-1">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                        </svg>
                        478 Students</p>
                </div>
                <p className="text-lg">David Grant is a talented 3D artist with a passion for creating stunning visuals.
                    With over 10 years of experience in the industry, he has worked on a variety of projects,
                    from video games to animated films. David is known for his attention to detail and ability
                    to bring characters and environments to life. In addition to his technical skills, David is also
                    a great communicator and collaborator, making him a valuable asset to any team.
                    Whether working on a solo project or as part of a larger team, David always strives to deliver
                    high-quality work that exceeds expectations.
                </p>
                <button className="rounded-md border-2 border-[#C4CADF] p-2">Show more</button>
            </div>
        </div>
    );
}