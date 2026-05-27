export default function Experience(){
    return(
        <section id="experience" className="bg-[#141414] min-h-screen flex items-center py-15">
            <div className="max-w-7xl-mx-auto px-10">
                <div className="grid md:grid-cols-2 gap-20 items-center">
                    {/* imagen */}
                    <div 
                        className="
                        h-[700px]
                        rounded-3xl
                        bg-cover
                        bg-center"
                        style={{
                            backgroundImage:
                            "url('https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1800&auto=format&fit=crop')",
                        }}
                    />
                    {/* texto */}
                    <div>
                        <p className="mt-8 text-gray-400 text-lg leading-9s">
                            Experience
                        </p>
                        <h2 className="mt-6 text-6xl leading-tight">
                            More than coffe,
                            <br />
                            a place to stay.
                        </h2>
                        <p className="mt-8 text-gray-400 text-lg leading-9">
                            Designes for slow mornings,
                            focused work sessions and
                            cozy evenings with friends.
                        </p>
                        <button 
                            className="
                            mt-10
                            border
                            border-white/25
                            px-8
                            py-4
                            hover:bg-white
                            hover:text-black
                            transition
                            duration-500
                            uppercase
                            tracking-[3px]
                            ">
                                discover more
                        </button>
                    </div>
                </div>
            </div>
            
        </section>
    );
}