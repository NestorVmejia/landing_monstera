const events=[
    {
        tittle:"Coffe Workshop",
        date:"Monthly Event",
    },
    {
        tittle:"Latte Art Session",
        date:"Special Experience",
    },
    {
        tittle:"Creative comminity meet",
        date:"Upcoming",
    },    
];

export default function Workshops(){
    return(
        <section id="workshops" className="bg-[#432616] py-40 ">
            <div className="max-w-7xl mx-auto px-10">
                <p className="uppercase tracking-[6px] text-gray-400">
                    Events.
                </p>
                <h2 className="text-6xl mt-6">
                    More than
                    just coffee.
                </h2>
                <div className="mt-20 space-y-6">
                    {events.map((event)=>(
                        <div
                        key={event.tittle}
                        className="
                        group
                        border-white/10
                        rounded-3xl
                        px-10
                        py-8
                        flex
                        justify-between
                        items-center
                        hover:border-[#DCC9A9]
                        transition
                        duration-500
                        "
                        >
                            <div>
                                <h3 
                                className="
                                text-3xl
                                group-hover:text-[#DCC9A9]
                                transition
                                "
                                >
                                    {event.tittle}
                                </h3>
                                <p className="mt-2 text-gray-400">
                                    {event.date}
                                </p>
                            </div>
                            <div 
                            className="
                            opacity-40
                            group-hover:translate-x-3
                            transition"
                            >
                                →

                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}