import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type Categoria from "../../../models/Categoria";
import { buscar, deletar } from "../../../services/Service";
import { ClipLoader } from "react-spinners";

function DeletarCategoria() {
    
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();

    const [categoria, setCategoria] = useState<Categoria>({} as Categoria);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    async function buscarPorId(id: string) {
        try {
            await buscar(`/categorias/${id}`, setCategoria, {});
        } catch {
            alert("Erro ao carregar a categoria para exclusão.");
            retornar();
        }
    }

    useEffect(() => {
        if (id !== undefined) {
            buscarPorId(id);
        }
    }, [id]);

    async function deletarCategoria() {
        if (!id) return;
        setIsLoading(true);
        try {
            await deletar(`/categorias/${id}`, {});
            alert("Categoria deletada com sucesso");
        } catch {
            alert("Erro ao deletar a categoria.");
        } finally {
            setIsLoading(false);
            retornar();
        }
    }

    function retornar() {
        navigate("/categorias");
    }

    return (
        <div className="container w-1/3 mx-auto">
            <h1 className="text-4xl text-center my-4">Deletar categoria</h1>
            <p className="text-center font-semibold mb-4">
                Você tem certeza de que deseja apagar a categoria a seguir?
            </p>

            <div className="border flex flex-col rounded-2xl overflow-hidden justify-between">
                <header className="py-2 px-6 bg-indigo-600 text-white font-bold text-2xl">
                    Categoria
                </header>

                <div className="p-8 bg-slate-200 h-full">
                    <h2 className="text-2xl font-semibold">{categoria.nome}</h2>
                    <p className="text-lg mt-2">{categoria.descricao}</p>
                </div>

                <div className="flex">
                    <button
                        className="text-slate-100 bg-red-400 hover:bg-red-600 w-full py-2"
                        onClick={retornar}
                        disabled={isLoading}
                    >
                        Não
                    </button>

                    <button
                        className="w-full text-slate-100 bg-indigo-400 hover:bg-indigo-600 flex items-center justify-center disabled:opacity-60"
                        onClick={deletarCategoria}
                        disabled={isLoading}
                    >
                        {isLoading ? <ClipLoader color="#ffffff" size={24} /> : <span>Sim</span>}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default DeletarCategoria;
