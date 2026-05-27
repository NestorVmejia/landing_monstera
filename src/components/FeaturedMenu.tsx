// items is the  little data base for the menu, in a real app this would come from an API or a database
const items =[
    {
        name:"Espresso Tonic",
        image:"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085",
    },
    {
        name: "Matcha Latte",
        image: 
        "https://images.unsplash.com/photo-1509440159596-0249088772ff",
    },
    {
        name:" Americano Coffee",
        image:"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085",
    }
];

export default function FeaturedMenu(){
    return(
        <section id="menu" className="bg-[#432616] py-32">
            <div className="max-w-7xl mx-auto px-10">
                <p className="uppercase tracking-[6px] text-gray-400">
                    Featured Menu
                </p>
                <h2 className="text-6xl mt-6">
                    Crafter for 
                    every taste.
                </h2>
                <div className="mt-10">
                    <button 
                    className="
                    px-8
                    py-4
                    border
                    border-[#DCC9A9]/50
                    text-[#DCC9A9]
                    hover:bg-[#DCC9A9]
                    hover:text-black
                    transition
                    duration-400
                    uppercase
                    tracking-[3px]
                    text-sm
                    rounded-full
                    ">
                        Show All menu
                    </button>
                </div>
                <div className="grid md:grid-cols-3 gap-10 mt-20 ">
                    {items.map((item)=>(
                        <div
                        key={item.name}
                        className="
                        bg-[#111111]
                        group
                        overflow-hidden
                        rounded-3xl

                        ">
                            <div 
                            className="
                            h-[500px]
                            bg-cover
                            bg-center
                            transition
                            duration-700
                            group-hover:scale-105
                            py-
                            "
                            style={{
                                backgroundImage:
                                `url(${item.image})`,
                            }}
                            />
                            <h3 className="mt-8 px-8 pb-8 text-center text-2xl">
                                {item.name}
                            </h3>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
}