import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import { atualizar, buscar, cadastrar } from "../../../services/Service";
import type Categoria from "../../../models/Categoria";

function FormCategoria() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const [categoria, setCategoria] = useState<Categoria>({
    id: 0,
    nome: "",
    descricao: "",
  });

  const [isLoading, setIsLoading] = useState<boolean>(false);


  useEffect(() => {
    if (!id) return;
    (async () => {
      try {
        await buscar(`/categorias/${id}`, setCategoria, {});
      } catch (e) {
        alert("Erro ao carregar a categoria para edição.");
      }
    })();
  }, [id]);

  function atualizarEstado(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setCategoria((prev) => ({ ...prev, [name]: value }));
  }

  function retornar() {
    navigate("/categorias");
  }

  async function gerarNovaCategoria(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!categoria.nome?.trim()) {
      alert("Informe o nome da categoria.");
      return;
    }
    if (!categoria.descricao?.trim()) {
      alert("Informe a descrição da categoria.");
      return;
    }

    setIsLoading(true);
    try {
      if (id !== undefined) {
       
        const body = { ...categoria, id: Number(id) };

       
        await atualizar(`/categorias/${id}`, body, setCategoria, {
          headers: { "Content-Type": "application/json" },
        });

        alert("A Categoria foi atualizada com sucesso!");
      } else {
        
        const { id: _ignore, ...body } = categoria;
        await cadastrar(`/categorias`, body, setCategoria, {
          headers: { "Content-Type": "application/json" },
        });
        alert("A Categoria foi cadastrada com sucesso!");
      }
      retornar();
    } catch (error: any) {
      console.error("Salvar categoria falhou:", error?.response || error);
      const msg =
        error?.response?.data?.message ||
        error?.response?.data?.erro ||
        error?.message ||
        (id ? "Erro ao salvar a categoria." : "Erro ao cadastrar a categoria.");
      alert(msg);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="container flex flex-col items-center justify-center mx-auto">
      <h1 className="text-4xl text-center my-8">
        {id === undefined ? "Cadastrar Categoria" : "Editar Categoria"}
      </h1>

      <form className="w-1/2 flex flex-col gap-4" onSubmit={gerarNovaCategoria}>
      
        <div className="flex flex-col gap-2">
          <label htmlFor="nome">Nome da Categoria</label>
          <input
            id="nome"
            type="text"
            placeholder="Ex.: Higiene, Beleza, Fit"
            name="nome"
            className="border-2 border-slate-700 rounded p-2"
            value={categoria.nome}
            onChange={atualizarEstado}
            disabled={isLoading}
          />
        </div>

       
        <div className="flex flex-col gap-2">
          <label htmlFor="descricao">Descrição da Categoria</label>
          <textarea
            id="descricao"
            placeholder="Descreva a categoria"
            name="descricao"
            className="border-2 border-slate-700 rounded p-2 min-h-[100px]"
            value={categoria.descricao}
            onChange={atualizarEstado}
            disabled={isLoading}
          />
        </div>

        <button
          className="rounded text-slate-100 bg-indigo-400 hover:bg-indigo-800 w-1/2 py-2 mx-auto flex justify-center disabled:opacity-60"
          type="submit"
          disabled={isLoading}
        >
          {isLoading ? <ClipLoader color="#ffffff" size={24} /> : <span>{id === undefined ? "Cadastrar" : "Atualizar"}</span>}
        </button>
      </form>
    </div>
  );
}

export default FormCategoria;
