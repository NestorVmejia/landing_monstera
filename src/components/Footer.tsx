export default function Footer(){
    return(
        <footer id="footer"className="bg-[#432616] py-24 border-t border-white/10">
            <div className="max-w-7xl mx-auto px-10">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-16 text-center">
                    {/* branding */}
                    <div>
                        <h2 className="text-3xl tracking-[5px]">
                            MONSTERA
                        </h2>
                        <p className="
                        mt-6 text-gray-400 leading-8 text-sm max-w-sm mx-auto
                        max-w-sm">
                            Coffe, breakery, croquery and more 
                            creative events and beuty community space 
                            in aguascalientes.
                        </p>
                    </div>
                    {/* hours */}
                    <div>
                        <h3 className="uppercase tracking-[4px] text-sm text-gray-500">
                            Opening ours
                        </h3>
                        <p>Thuesday-Thursday</p>
                        <p>8:00 A.M-3:00 P.M</p>
                        <p className="pt-4">
                            Friday-Sunday
                        </p>
                        <p>8:00 A.M - 8:00 P.M</p>
                        <div>
                            <h3 className="uppercase tracking-[4px] text-sm text-gray-500">
                                Connect with us
                            </h3>
                            <div className="mt-6 space-y-4">
                                <p className="text-gray-300 hover:text-white transition cursor-pointer">
                                    Instagram
                                </p>
                                <p className="text-gray-300 hover:text-white transition cursor-pointer">
                                    Visit Us
                                </p>
                                <p className="text-gray-300 hover:text-white transition cursor-pointer">
                                    Contact
                                </p>

                            </div>
                        </div>
                    </div>
                    <div className="border-t border-white/10 mt-20 pt-8 text-gray-400 text-center text-sm space-y-3">
                        <p>© 2024 Monstera. All rights reserved.</p>
                        <p>Designed with ❤️ in Aguascalientes</p>
                    </div>
                </div>
            </div>

        </footer>
    )
}