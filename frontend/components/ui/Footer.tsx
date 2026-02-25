import Logo from "./Logo"

export const Footer = () => {
    return (
        <div className="footer-container bg-purple-950 border-t border-purple-800 font-poppins">
            <footer className="max-w-6xl mx-auto py-12 px-4 xl:px-0">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">

                    <div className="flex flex-col items-center lg:items-start gap-4" translate="no">
                        <div className="w-52 lg:w-72 ">
                            <Logo />
                        </div>

                        <div className="text-center lg:text-left lg:max-w-3/4">
                            <p className="text-[#EBECF2] text-sm lg:text-base leading-relaxed">
                                Todas tus redes sociales en un solo enlace con DevTree.
                            </p>
                        </div>

                    </div>

                    <div className="flex flex-col items-center lg:items-end gap-3">
                        <h3 className="text-amber-500 font-semibold uppercase text-lg">Redes Sociales</h3>
                        <div className="flex gap-4 text-[#dde1e9]  ">
                            <a href="https://www.linkedin.com/in/francisco-gabriel-inda-lomeli-3ab9b0323" target="_blank" rel="noopener noreferrer" className="hover:text-amber-500transition-colors duration-300">
                                <i className="fab fa-linkedin-in text-2xl"></i>
                            </a>
                            <a href="https://github.com/chinnnoo06" target="_blank" rel="noopener noreferrer" className="hover:text-amber-500 transition-colors duration-300">
                                <i className="fab fa-github text-2xl"></i>
                            </a>
                            <a href="https://wa.me/523318237277?text=Hola%20Francisco%2C%20quiero%20más%20información." target="_blank" rel="noopener noreferrer" className="hover:text-amber-500 transition-colors duration-300">
                                <i className="fab fa-whatsapp text-2xl"></i>
                            </a>
                            <a href="mailto:franciscoinda@codemx.net" target="_blank" rel="noopener noreferrer" className="hover:text-amber-500 transition duration-300 text-2xl">
                                <i className="fas fa-envelope"></i>
                            </a>
                        </div>
                        <p className="text-[#dde1e9] text-base mt-2 hidden lg:block">
                            inda5054@gmail.com
                        </p>
                    </div>
                </div>

                {/* Sección inferior */}
                <div className="border-t border-[#EBECF2]/20 pt-8">
                    <div className="flex flex-col lg:flex-row justify-between items-center gap-4">

                        {/* Derechos de autor */}
                        <div className="text-center lg:text-left">
                            <p className="text-[#EBECF2] text-sm">
                                &copy; {new Date().getFullYear()} Todos los derechos reservados.
                            </p>
                        </div>


                        {/* Información adicional */}
                        <div className="text-center lg:text-right">
                            <p className="text-[#EBECF2] text-sm">
                                <i className="fa-solid fa-shield-halved text-amber-500 mr-1"></i>
                                Sitio web seguro
                            </p>
                        </div>
                    </div>
                </div>

            </footer >
        </div >
    )
}
