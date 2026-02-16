export default function DashboardStats({ jobs }) {
    const total = jobs.length;
    const interviews = jobs.filter((j) => j.status === 'Interview').length;
    const offers = jobs.filter((j) => j.status === 'Offer').length;
    const rejections = jobs.filter((j) => j.status === 'Rejected').length;

    const stats = [
        {
            label: 'Total Applications',
            value: total,
            icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                </svg>
            ),
            gradient: 'from-teal-500 to-cyan-400',
            bgLight: 'bg-teal-50',
            bgDark: 'dark:bg-teal-950/30',
            textColor: 'text-teal-600 dark:text-teal-400',
        },
        {
            label: 'Interviews',
            value: interviews,
            icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
                </svg>
            ),
            gradient: 'from-amber-500 to-yellow-400',
            bgLight: 'bg-amber-50',
            bgDark: 'dark:bg-amber-950/30',
            textColor: 'text-amber-600 dark:text-amber-400',
        },
        {
            label: 'Offers',
            value: offers,
            icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
                </svg>
            ),
            gradient: 'from-emerald-500 to-lime-400',
            bgLight: 'bg-emerald-50',
            bgDark: 'dark:bg-emerald-950/30',
            textColor: 'text-emerald-600 dark:text-emerald-400',
        },
        {
            label: 'Rejections',
            value: rejections,
            icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                </svg>
            ),
            gradient: 'from-rose-500 to-pink-400',
            bgLight: 'bg-rose-50',
            bgDark: 'dark:bg-rose-950/30',
            textColor: 'text-rose-600 dark:text-rose-400',
        },
    ];

    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {stats.map((stat) => (
                <div
                    key={stat.label}
                    className={`relative overflow-hidden rounded-2xl ${stat.bgLight} ${stat.bgDark} border border-gray-200/50 dark:border-gray-700/30 p-5 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 group`}
                >
                    {/* Gradient accent bar */}
                    <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${stat.gradient} opacity-80`} />

                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">{stat.label}</p>
                            <p className={`text-3xl font-bold ${stat.textColor} tracking-tight`}>{stat.value}</p>
                        </div>
                        <div className={`p-2.5 rounded-xl ${stat.bgLight} ${stat.bgDark} ${stat.textColor} opacity-60 group-hover:opacity-100 transition-opacity`}>
                            {stat.icon}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
