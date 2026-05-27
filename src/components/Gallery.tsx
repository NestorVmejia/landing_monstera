const images=[
    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085",
    "https://images.unsplash.com/photo-1442512595331-e89e73853f31",
    "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb",
    "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
    "https://images.unsplash.com/photo-1521017432531-fbd92d768814",
];

export default function Gallery(){
    return(
        <section id="gallery" className="bg-[#0D0D0D] py-40">
            <div className="max-w-7xl mx-auto px-10">
                <p className=" uppercase tracking-[6px] text-gray-400">
                    Gallery.
                </p>
                <h2 className="text-6xl mt-6">
                    Spaces.
                    Coffee.
                    Moments.
                </h2>
                <div className="grid md:grid-cols-3 gap-6 mt-20">
                    {images.map((img,index)=>(
                    <div
                    key={index}
                    className={
                        `
                        overflow-hidden
                        rounded-3xl
                        ${
                            index ===0
                            ?"md:col-span-2"
                            :""
                        }
                        `}
                    >
                        <div 
                        className="
                        h-[500px]
                        bg-cover
                        bg-center
                        hover:scale-105
                        transition
                        duration-700"
                        style={{
                            backgroundImage:`url(${img})`
                        }}
                        />

                    </div>  
                   ))}
                </div>
            </div>

        </section>
    )
}