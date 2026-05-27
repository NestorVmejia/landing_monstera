const posts = [
    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085",
    "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
    "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb",
];

export default function Instagram() {

    return (

        <section id="instagram" className="bg-[#0D0D0D] py-40">

            <div className="max-w-7xl mx-auto px-10">

                <div className="text-center">

                    <p className="uppercase tracking-[6px] text-gray-400">

                        Community

                    </p>

                    <h2 className="text-6xl mt-6">

                        Follow the atmosphere.

                    </h2>

                    <p
                        className="
                        mt-8
                        text-gray-400
                        text-lg
                        leading-9
                        max-w-2xl
                        mx-auto
                        "
                    >

                        Coffee moments, workshops,
                        creative spaces and everyday life
                        inside Monstera.

                    </p>

                </div>

                <div className="grid md:grid-cols-3 gap-6 mt-20">

                    {posts.map((post, index) => (

                        <div
                            key={index}

                            className="
                            overflow-hidden
                            rounded-3xl
                            group
                            "
                        >

                            <div

                                className="
                                h-[400px]
                                bg-cover
                                bg-center
                                group-hover:scale-105
                                transition
                                duration-700
                                "

                                style={{
                                    backgroundImage: `url(${post})`
                                }}

                            />

                        </div>

                    ))}

                </div>

                <div className="text-center">

                    <button
                        className="
                        mt-14
                        px-10
                        py-5
                        rounded-full
                        border
                        border-[#DCC9A9]/50
                        text-[#DCC9A9]
                        hover:bg-[#DCC9A9]
                        hover:text-black
                        transition
                        duration-500
                        tracking-[3px]
                        uppercase
                        "
                    >

                        @monstera.coffeeshop

                    </button>

                </div>

            </div>

        </section>

    )

}