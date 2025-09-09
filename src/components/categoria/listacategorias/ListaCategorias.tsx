import { useEffect, useState } from "react";
import { SyncLoader } from "react-spinners";
import type Categoria from "../../../models/Categoria";
import { buscar } from "../../../services/Service";
import CardCategoria from "../cardCategoria/CardCategoria";

function ListaCategorias() {

    const [isLoading, setIsLoading] = useState<boolean>(false);

    const [categorias, setCategorias] = useState<Categoria[]>([]);

    const [erro, setErro] = useState<string>("");

    useEffect(() => {
        buscarCategorias();
    }, []);

    async function buscarCategorias() {
        try {
            setIsLoading(true);
            setErro("");

            await buscar("/categorias", setCategorias, {});
        } catch (error) {
            setErro("Erro ao carregar categorias.");
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <>
            {isLoading && (
                <div className="flex justify-center w-full my-8">
                    <SyncLoader size={32} />
                </div>
            )}

            <div className="flex justify-center w-full my-4">
                <div className="container flex flex-col">
                    {!isLoading && erro && (
                        <span className="text-center text-red-600 my-4">{erro}</span>
                    )}

                    {!isLoading && !erro && categorias.length === 0 && (
                        <span className="text-3xl text-center my-8">
                            Nenhuma Categoria foi encontrada!
                        </span>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {categorias.map((categoria) => (
                            <CardCategoria key={categoria.id} categoria={categoria} />
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}

export default ListaCategorias;
