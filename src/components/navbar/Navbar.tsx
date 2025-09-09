function Navbar() {
    return (
        <>
            <div className='w-full flex justify-center py-4 
                            bg-gradient-to-b from-blue-300 to-blue-500 text-white'>
            
                <div className="container flex justify-between text-lg mx-8">
                    PharmaDev

                    <div className='flex gap-4'>
                        Produtos
                        Categorias
                        Sair
                    </div>
                </div>
            </div>
        </>
    )
}

export default Navbar
